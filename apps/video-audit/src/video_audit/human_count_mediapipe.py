"""Human count via MediaPipe Object Detector (EfficientDet) + ByteTrack."""

from __future__ import annotations

from pathlib import Path

import cv2
import mediapipe as mp
import numpy as np
import supervision as sv
from mediapipe.tasks import python as mp_python
from mediapipe.tasks.python import vision
from trackers import ByteTrackTracker
from tqdm import tqdm

from video_audit.human_count import (
    HumanCountReport,
    HumanCountSample,
    format_timestamp,
)
from video_audit.mediapipe_assets import EFFICIENTDET_LITE0_PATH, ensure_mediapipe_models

COCO_PERSON = "person"


class MediaPipeHumanCounter:
    """EfficientDet Lite0 person detections + ByteTrack → same report as RF-DETR."""

    def __init__(
        self,
        model_path: str | Path | None = None,
        person_threshold: float = 0.4,
        max_results: int = 25,
    ) -> None:
        self.person_threshold = person_threshold
        path = Path(model_path) if model_path else EFFICIENTDET_LITE0_PATH
        if not path.exists():
            ensure_mediapipe_models(object_detector=True, face_landmarker=False)
        if not path.exists():
            raise FileNotFoundError(f"MediaPipe object detector missing: {path}")

        print(f"[init] MediaPipe ObjectDetector ({path.name}) on CPU")
        options = vision.ObjectDetectorOptions(
            base_options=mp_python.BaseOptions(model_asset_path=str(path)),
            running_mode=vision.RunningMode.IMAGE,
            max_results=max_results,
            score_threshold=person_threshold,
            category_allowlist=[COCO_PERSON],
        )
        self.detector = vision.ObjectDetector.create_from_options(options)
        self.tracker = ByteTrackTracker(
            track_activation_threshold=0.25,
            minimum_consecutive_frames=1,
        )

    def close(self) -> None:
        self.detector.close()

    def __enter__(self) -> MediaPipeHumanCounter:
        return self

    def __exit__(self, *args) -> None:
        self.close()

    def _predict(self, bgr: np.ndarray) -> sv.Detections:
        rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
        mp_image = mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb)
        result = self.detector.detect(mp_image)
        if not result.detections:
            return sv.Detections.empty()

        xyxy: list[list[float]] = []
        conf: list[float] = []
        names: list[str] = []
        h, w = bgr.shape[:2]
        for det in result.detections:
            box = det.bounding_box
            x1 = float(box.origin_x)
            y1 = float(box.origin_y)
            x2 = float(box.origin_x + box.width)
            y2 = float(box.origin_y + box.height)
            # Clamp to frame
            x1, y1 = max(0.0, x1), max(0.0, y1)
            x2, y2 = min(float(w), x2), min(float(h), y2)
            if x2 <= x1 or y2 <= y1:
                continue
            cat = det.categories[0] if det.categories else None
            score = float(cat.score) if cat and cat.score is not None else 0.0
            name = (cat.category_name or COCO_PERSON) if cat else COCO_PERSON
            xyxy.append([x1, y1, x2, y2])
            conf.append(score)
            names.append(name)

        if not xyxy:
            return sv.Detections.empty()

        detections = sv.Detections(
            xyxy=np.array(xyxy, dtype=np.float32),
            confidence=np.array(conf, dtype=np.float32),
        )
        detections.data = {"class_name": np.array(names, dtype=object)}
        return detections

    def analyze(
        self,
        source: str | Path,
        sample_every_n: int = 1,
        max_frames: int | None = None,
    ) -> HumanCountReport:
        source = Path(source)
        info = sv.VideoInfo.from_video_path(str(source))
        fps = float(info.fps) if info.fps else 25.0
        total = info.total_frames
        if max_frames is not None:
            total = min(total, max_frames)

        sample_every_n = max(1, int(sample_every_n))
        samples: list[HumanCountSample] = []
        seen_ids: set[int] = set()
        analyzed = 0

        cap = cv2.VideoCapture(str(source))
        if not cap.isOpened():
            raise RuntimeError(f"Could not open video: {source}")

        expected = (total + sample_every_n - 1) // sample_every_n
        idx = 0
        try:
            with tqdm(total=expected, desc=f"mp-count:{source.name}") as pbar:
                while idx < total:
                    if (idx % sample_every_n) != 0:
                        if not cap.grab():
                            break
                        idx += 1
                        continue

                    ok, frame = cap.read()
                    if not ok:
                        break

                    people = self._predict(frame)
                    tracked = self.tracker.update(people)
                    if tracked.tracker_id is not None:
                        tracked = tracked[tracked.tracker_id != -1]

                    track_ids = (
                        [int(t) for t in tracked.tracker_id.tolist()]
                        if tracked.tracker_id is not None and len(tracked) > 0
                        else []
                    )
                    seen_ids.update(track_ids)
                    time_sec = idx / fps
                    samples.append(
                        HumanCountSample(
                            frame=idx,
                            time_sec=round(time_sec, 3),
                            timestamp=format_timestamp(time_sec),
                            humans=int(len(people)),
                            track_ids=track_ids,
                        )
                    )
                    analyzed += 1
                    pbar.update(1)
                    idx += 1
        finally:
            cap.release()

        counts = [s.humans for s in samples] or [0]
        return HumanCountReport(
            video=str(source),
            fps=fps,
            width=info.width,
            height=info.height,
            total_frames=info.total_frames,
            frames_analyzed=analyzed,
            sample_every_n=sample_every_n,
            person_threshold=self.person_threshold,
            device="cpu/mediapipe",
            max_humans=max(counts),
            mean_humans=round(float(np.mean(counts)), 2),
            unique_track_ids=sorted(seen_ids),
            samples=samples,
        )
