"""Screen-attention audit via MediaPipe Face Landmarker head pose.

Uses facial transformation matrix → pitch/yaw (head orientation), not eyeball
gaze like L2CS. Same looking-away thresholds / report schema as YuNet+L2CS.
"""

from __future__ import annotations

from pathlib import Path

import cv2
import mediapipe as mp
import numpy as np
import supervision as sv
from mediapipe.tasks import python as mp_python
from mediapipe.tasks.python import vision
from tqdm import tqdm

from video_audit.gaze_attention import (
    GazeAttentionReport,
    GazeSample,
    _merge_away_events,
    classify_gaze,
)
from video_audit.human_count import format_timestamp
from video_audit.mediapipe_assets import FACE_LANDMARKER_PATH, ensure_mediapipe_models


def facial_matrix_to_pitch_yaw(matrix: np.ndarray) -> tuple[float, float]:
    """Extract pitch/yaw radians from MediaPipe 4x4 facial transform."""
    R = np.asarray(matrix, dtype=np.float64)[:3, :3]
    # R ≈ Rz(roll) @ Ry(yaw) @ Rx(pitch)
    sy = float(np.sqrt(R[0, 0] ** 2 + R[1, 0] ** 2))
    pitch = float(np.arctan2(R[2, 1], R[2, 2]))
    yaw = float(np.arctan2(-R[2, 0], sy if sy > 1e-8 else 1e-8))
    return pitch, yaw


class MediaPipeGazeAttentionAuditor:
    """Face Landmarker head-pose → timestamped looking-away report."""

    def __init__(
        self,
        *,
        model_path: Path | None = None,
        face_threshold: float = 0.55,
        yaw_away_deg: float = 25.0,
        pitch_away_deg: float = 20.0,
        no_face_counts_as_away: bool = True,
        min_event_sec: float = 1.0,
        max_faces: int = 4,
    ) -> None:
        self.yaw_away_deg = yaw_away_deg
        self.pitch_away_deg = pitch_away_deg
        self.no_face_counts_as_away = no_face_counts_as_away
        self.min_event_sec = min_event_sec
        self.max_faces = max_faces

        path = Path(model_path) if model_path else FACE_LANDMARKER_PATH
        if not path.exists():
            ensure_mediapipe_models(object_detector=False, face_landmarker=True)
        if not path.exists():
            raise FileNotFoundError(f"MediaPipe face landmarker missing: {path}")

        print(f"[init] MediaPipe FaceLandmarker ({path.name}) on CPU")
        options = vision.FaceLandmarkerOptions(
            base_options=mp_python.BaseOptions(model_asset_path=str(path)),
            running_mode=vision.RunningMode.IMAGE,
            num_faces=max_faces,
            min_face_detection_confidence=face_threshold,
            min_face_presence_confidence=face_threshold,
            min_tracking_confidence=0.5,
            output_facial_transformation_matrixes=True,
            output_face_blendshapes=False,
        )
        self.landmarker = vision.FaceLandmarker.create_from_options(options)

    def close(self) -> None:
        self.landmarker.close()

    def __enter__(self) -> MediaPipeGazeAttentionAuditor:
        return self

    def __exit__(self, *args) -> None:
        self.close()

    def _detect_primary(
        self, bgr: np.ndarray
    ) -> tuple[int, float | None, float | None]:
        """Return (face_count, pitch_rad, yaw_rad) for the primary (largest) face."""
        rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
        mp_image = mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb)
        result = self.landmarker.detect(mp_image)
        n = len(result.face_landmarks) if result.face_landmarks else 0
        if n == 0 or not result.facial_transformation_matrixes:
            return n, None, None

        # Pick face with largest landmark bbox area
        h, w = bgr.shape[:2]
        best_i = 0
        best_area = -1.0
        for i, lms in enumerate(result.face_landmarks):
            xs = [lm.x * w for lm in lms]
            ys = [lm.y * h for lm in lms]
            area = (max(xs) - min(xs)) * (max(ys) - min(ys))
            if area > best_area:
                best_area = area
                best_i = i

        matrix = result.facial_transformation_matrixes[best_i]
        pitch, yaw = facial_matrix_to_pitch_yaw(matrix)
        return n, pitch, yaw

    def analyze(
        self,
        source: str | Path,
        sample_every_n: int = 1,
        max_frames: int | None = None,
    ) -> GazeAttentionReport:
        source = Path(source)
        info = sv.VideoInfo.from_video_path(str(source))
        fps = float(info.fps) if info.fps else 25.0
        total = info.total_frames
        if max_frames is not None:
            total = min(total, max_frames)

        sample_every_n = max(1, int(sample_every_n))
        samples: list[GazeSample] = []

        cap = cv2.VideoCapture(str(source))
        if not cap.isOpened():
            raise RuntimeError(f"Could not open video: {source}")

        expected = (total + sample_every_n - 1) // sample_every_n
        idx = 0
        try:
            with tqdm(total=expected, desc=f"mp-gaze:{source.name}") as pbar:
                while idx < total:
                    if (idx % sample_every_n) != 0:
                        if not cap.grab():
                            break
                        idx += 1
                        continue

                    ok, frame = cap.read()
                    if not ok:
                        break

                    face_count, pitch, yaw = self._detect_primary(frame)
                    on_screen, away, reason, pitch_deg, yaw_deg = classify_gaze(
                        pitch,
                        yaw,
                        has_face=pitch is not None,
                        yaw_away_deg=self.yaw_away_deg,
                        pitch_away_deg=self.pitch_away_deg,
                        no_face_counts_as_away=self.no_face_counts_as_away,
                    )
                    time_sec = idx / fps
                    samples.append(
                        GazeSample(
                            frame=idx,
                            time_sec=round(time_sec, 3),
                            timestamp=format_timestamp(time_sec),
                            face_count=face_count,
                            has_face=pitch is not None,
                            pitch_deg=None if pitch_deg is None else round(pitch_deg, 2),
                            yaw_deg=None if yaw_deg is None else round(yaw_deg, 2),
                            looking_at_screen=on_screen,
                            looking_away=away,
                            reason=reason,
                        )
                    )
                    pbar.update(1)
                    idx += 1
        finally:
            cap.release()

        n = len(samples) or 1
        away_n = sum(1 for s in samples if s.looking_away)
        on_n = sum(1 for s in samples if s.looking_at_screen)
        no_face_n = sum(1 for s in samples if s.reason == "no_face")
        sample_period = sample_every_n / fps
        events = _merge_away_events(
            samples,
            sample_period_sec=sample_period,
            min_event_sec=self.min_event_sec,
        )
        total_away = round(sum(e.duration_sec for e in events), 2)

        return GazeAttentionReport(
            video=str(source),
            fps=fps,
            width=info.width,
            height=info.height,
            frames_analyzed=len(samples),
            sample_every_n=sample_every_n,
            device="cpu/mediapipe",
            yaw_away_deg=self.yaw_away_deg,
            pitch_away_deg=self.pitch_away_deg,
            no_face_counts_as_away=self.no_face_counts_as_away,
            looking_away_ratio=round(away_n / n, 3),
            on_screen_ratio=round(on_n / n, 3),
            no_face_ratio=round(no_face_n / n, 3),
            total_away_sec=total_away,
            samples=samples,
            looking_away_events=events,
        )
