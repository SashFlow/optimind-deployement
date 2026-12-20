"""Screen-attention audit via YuNet faces + L2CS-Net gaze.

Assumes a webcam near the display: small |yaw|/|pitch| ≈ looking at screen;
larger angles (or missing face) ≈ looking away.
"""

from __future__ import annotations

import csv
import json
from collections.abc import Callable, Sequence
from dataclasses import asdict, dataclass, field
from pathlib import Path

import cv2
import numpy as np
import supervision as sv
import torch
from tqdm import tqdm

from video_audit.face_yunet import YuNetFaceDetector
from video_audit.gaze_l2cs import L2CSGazeEstimator
from video_audit.human_count import format_timestamp


@dataclass
class GazeSample:
    frame: int
    time_sec: float
    timestamp: str
    face_count: int
    has_face: bool
    pitch_deg: float | None
    yaw_deg: float | None
    looking_at_screen: bool
    looking_away: bool
    reason: str  # on_screen | yaw | pitch | both | no_face


@dataclass
class LookingAwayEvent:
    start_sec: float
    end_sec: float
    start_ts: str
    end_ts: str
    duration_sec: float
    reason: str
    sample_count: int


@dataclass
class GazeAttentionReport:
    video: str
    fps: float
    width: int
    height: int
    frames_analyzed: int
    sample_every_n: int
    device: str
    yaw_away_deg: float
    pitch_away_deg: float
    no_face_counts_as_away: bool
    looking_away_ratio: float
    on_screen_ratio: float
    no_face_ratio: float
    total_away_sec: float
    samples: list[GazeSample] = field(default_factory=list)
    looking_away_events: list[LookingAwayEvent] = field(default_factory=list)

    def to_dict(self) -> dict:
        return {
            "video": self.video,
            "fps": self.fps,
            "width": self.width,
            "height": self.height,
            "frames_analyzed": self.frames_analyzed,
            "sample_every_n": self.sample_every_n,
            "device": self.device,
            "yaw_away_deg": self.yaw_away_deg,
            "pitch_away_deg": self.pitch_away_deg,
            "no_face_counts_as_away": self.no_face_counts_as_away,
            "looking_away_ratio": self.looking_away_ratio,
            "on_screen_ratio": self.on_screen_ratio,
            "no_face_ratio": self.no_face_ratio,
            "total_away_sec": self.total_away_sec,
            "samples": [asdict(s) for s in self.samples],
            "looking_away_events": [asdict(e) for e in self.looking_away_events],
        }


def classify_gaze(
    pitch_rad: float | None,
    yaw_rad: float | None,
    *,
    has_face: bool,
    yaw_away_deg: float,
    pitch_away_deg: float,
    no_face_counts_as_away: bool,
) -> tuple[bool, bool, str, float | None, float | None]:
    """Return (looking_at_screen, looking_away, reason, pitch_deg, yaw_deg)."""
    if not has_face or pitch_rad is None or yaw_rad is None:
        away = bool(no_face_counts_as_away)
        return (not away, away, "no_face", None, None)

    pitch_deg = float(np.degrees(pitch_rad))
    yaw_deg = float(np.degrees(yaw_rad))
    yaw_hit = abs(yaw_deg) >= yaw_away_deg
    pitch_hit = abs(pitch_deg) >= pitch_away_deg

    if yaw_hit and pitch_hit:
        reason = "both"
    elif yaw_hit:
        reason = "yaw"
    elif pitch_hit:
        reason = "pitch"
    else:
        reason = "on_screen"

    looking_away = reason != "on_screen"
    return (not looking_away, looking_away, reason, pitch_deg, yaw_deg)


def _merge_away_events(
    samples: list[GazeSample],
    *,
    sample_period_sec: float,
    min_event_sec: float,
) -> list[LookingAwayEvent]:
    events: list[LookingAwayEvent] = []
    if not samples:
        return events

    i = 0
    n = len(samples)
    while i < n:
        if not samples[i].looking_away:
            i += 1
            continue
        j = i
        reasons: list[str] = []
        while j < n and samples[j].looking_away:
            reasons.append(samples[j].reason)
            j += 1
        start = samples[i]
        end = samples[j - 1]
        # Extend end by one sample period so a single tick has duration.
        end_sec = end.time_sec + sample_period_sec
        duration = max(sample_period_sec, end_sec - start.time_sec)
        if duration + 1e-6 >= min_event_sec:
            # Dominant reason in the window
            reason = max(set(reasons), key=reasons.count)
            events.append(
                LookingAwayEvent(
                    start_sec=round(start.time_sec, 3),
                    end_sec=round(end_sec, 3),
                    start_ts=start.timestamp,
                    end_ts=format_timestamp(end_sec),
                    duration_sec=round(duration, 3),
                    reason=reason,
                    sample_count=j - i,
                )
            )
        i = j
    return events


class GazeAttentionAuditor:
    """YuNet + L2CS → timestamped looking-away report."""

    def __init__(
        self,
        *,
        yunet_path: Path,
        l2cs_path: Path,
        device: torch.device,
        face_threshold: float = 0.55,
        yaw_away_deg: float = 25.0,
        pitch_away_deg: float = 20.0,
        no_face_counts_as_away: bool = True,
        min_event_sec: float = 1.0,
        max_faces: int = 4,
    ) -> None:
        self.device = device
        self.yaw_away_deg = yaw_away_deg
        self.pitch_away_deg = pitch_away_deg
        self.no_face_counts_as_away = no_face_counts_as_away
        self.min_event_sec = min_event_sec
        self.max_faces = max_faces

        print(f"[init] YuNet faces (CPU) + L2CS-Net on {device}")
        self.faces = YuNetFaceDetector(yunet_path, conf_threshold=face_threshold)
        self.gaze = L2CSGazeEstimator(l2cs_path, device=device)

    def _crop_from_box(
        self, frame: np.ndarray, box: Sequence[float]
    ) -> tuple[np.ndarray | None, np.ndarray | None]:
        h, w = frame.shape[:2]
        x1, y1, x2, y2 = [int(v) for v in box]
        xa, ya = max(0, x1), max(0, y1)
        xb, yb = min(w, x2), min(h, y2)
        if xb - xa < 10 or yb - ya < 10:
            return None, None
        return frame[ya:yb, xa:xb].copy(), np.array([xa, ya, xb, yb], dtype=np.float32)

    def _primary_face_crop(
        self, frame: np.ndarray, faces: np.ndarray
    ) -> tuple[np.ndarray | None, np.ndarray | None]:
        """Pick the largest face crop (primary user)."""
        if faces.size == 0:
            return None, None
        xyxy = YuNetFaceDetector.faces_to_xyxy(faces)
        areas = (xyxy[:, 2] - xyxy[:, 0]) * (xyxy[:, 3] - xyxy[:, 1])
        idx = int(np.argmax(areas))
        return self._crop_from_box(frame, xyxy[idx])

    def _face_in_roi(
        self,
        frame: np.ndarray,
        roi_xyxy: Sequence[float],
        *,
        pad_ratio: float = 0.15,
    ) -> tuple[np.ndarray | None, np.ndarray | None, int]:
        """Detect faces inside a person-track ROI and return the largest crop."""
        h, w = frame.shape[:2]
        x1, y1, x2, y2 = [int(v) for v in roi_xyxy]
        pad = int(pad_ratio * max(x2 - x1, y2 - y1, 1))
        xa = max(0, x1 - pad)
        ya = max(0, y1 - pad)
        xb = min(w, x2 + pad)
        yb = min(h, y2 + pad)
        if xb - xa < 16 or yb - ya < 16:
            return None, None, 0
        roi = frame[ya:yb, xa:xb]
        faces = self.faces.detect(roi)
        if faces.shape[0] > self.max_faces:
            order = np.argsort(-faces[:, -1])[: self.max_faces]
            faces = faces[order]
        if faces.size == 0:
            # Fall back to the track box itself as a coarse face crop.
            crop, box = self._crop_from_box(frame, (xa, ya, xb, yb))
            return crop, box, 0
        xyxy = YuNetFaceDetector.faces_to_xyxy(faces)
        areas = (xyxy[:, 2] - xyxy[:, 0]) * (xyxy[:, 3] - xyxy[:, 1])
        idx = int(np.argmax(areas))
        local = xyxy[idx]
        global_box = [
            float(local[0] + xa),
            float(local[1] + ya),
            float(local[2] + xa),
            float(local[3] + ya),
        ]
        crop, box = self._crop_from_box(frame, global_box)
        return crop, box, int(faces.shape[0])

    def analyze(
        self,
        source: str | Path,
        sample_every_n: int = 1,
        max_frames: int | None = None,
        roi_provider: Callable[[float], Sequence[float] | None] | None = None,
        cached_frames: dict[int, bytes] | None = None,
    ) -> GazeAttentionReport:
        """Analyze gaze. When ``roi_provider`` is set, run YuNet inside that ROI
        (primary track box) instead of picking the largest face in the full frame.
        Missing ROI / face counts as ``no_face``.
        """
        source = Path(source)
        info = sv.VideoInfo.from_video_path(str(source))
        fps = float(info.fps) if info.fps else 25.0
        total = info.total_frames
        if max_frames is not None:
            total = min(total, max_frames)

        samples: list[GazeSample] = []
        sample_every_n = max(1, int(sample_every_n))
        expected = (total + sample_every_n - 1) // sample_every_n

        cap = None
        if cached_frames:
            # Frames were JPEG-cached by the headcount pass: no second decode.
            def _frames():
                for i in sorted(cached_frames):
                    if i >= total:
                        return
                    arr = np.frombuffer(cached_frames[i], np.uint8)
                    yield i, cv2.imdecode(arr, cv2.IMREAD_COLOR)
        else:
            cap = cv2.VideoCapture(str(source))
            if not cap.isOpened():
                raise RuntimeError(f"Could not open video: {source}")

            def _frames():
                i = 0
                while i < total:
                    if (i % sample_every_n) != 0:
                        if not cap.grab():
                            return
                        i += 1
                        continue
                    ok, fr = cap.read()
                    if not ok:
                        return
                    yield i, fr
                    i += 1

        try:
            with tqdm(total=expected, desc=f"gaze:{source.name}") as pbar:
                for idx, frame in _frames():

                    time_sec = idx / fps
                    crop = None
                    face_count = 0
                    if roi_provider is not None:
                        roi = roi_provider(time_sec)
                        if roi is not None:
                            crop, _box, face_count = self._face_in_roi(frame, roi)
                        # else: primary track missing → no_face
                    else:
                        faces = self.faces.detect(frame)
                        if faces.shape[0] > self.max_faces:
                            order = np.argsort(-faces[:, -1])[: self.max_faces]
                            faces = faces[order]
                        face_count = int(faces.shape[0])
                        crop, _box = self._primary_face_crop(frame, faces)

                    pitch = yaw = None
                    if crop is not None:
                        pitches, yaws = self.gaze.estimate([crop])
                        if len(pitches):
                            pitch = float(pitches[0])
                            yaw = float(yaws[0])

                    on_screen, away, reason, pitch_deg, yaw_deg = classify_gaze(
                        pitch,
                        yaw,
                        has_face=crop is not None,
                        yaw_away_deg=self.yaw_away_deg,
                        pitch_away_deg=self.pitch_away_deg,
                        no_face_counts_as_away=self.no_face_counts_as_away,
                    )
                    samples.append(
                        GazeSample(
                            frame=idx,
                            time_sec=round(time_sec, 3),
                            timestamp=format_timestamp(time_sec),
                            face_count=face_count,
                            has_face=crop is not None,
                            pitch_deg=None if pitch_deg is None else round(pitch_deg, 2),
                            yaw_deg=None if yaw_deg is None else round(yaw_deg, 2),
                            looking_at_screen=on_screen,
                            looking_away=away,
                            reason=reason,
                        )
                    )
                    pbar.update(1)
        finally:
            if cap is not None:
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
            device=str(self.device),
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


def write_gaze_report(
    report: GazeAttentionReport, output: Path
) -> tuple[Path, Path, Path]:
    output = Path(output)
    output.parent.mkdir(parents=True, exist_ok=True)
    stem = output.with_suffix("")
    json_path = stem.with_suffix(".json")
    csv_path = stem.with_suffix(".csv")
    events_path = Path(str(stem) + ".events.csv")

    json_path.write_text(json.dumps(report.to_dict(), indent=2), encoding="utf-8")

    with csv_path.open("w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(
            [
                "timestamp",
                "time_sec",
                "frame",
                "looking_away",
                "looking_at_screen",
                "reason",
                "yaw_deg",
                "pitch_deg",
                "face_count",
            ]
        )
        for s in report.samples:
            writer.writerow(
                [
                    s.timestamp,
                    s.time_sec,
                    s.frame,
                    int(s.looking_away),
                    int(s.looking_at_screen),
                    s.reason,
                    "" if s.yaw_deg is None else s.yaw_deg,
                    "" if s.pitch_deg is None else s.pitch_deg,
                    s.face_count,
                ]
            )

    with events_path.open("w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(
            [
                "start_ts",
                "end_ts",
                "start_sec",
                "end_sec",
                "duration_sec",
                "reason",
                "sample_count",
            ]
        )
        for e in report.looking_away_events:
            writer.writerow(
                [
                    e.start_ts,
                    e.end_ts,
                    e.start_sec,
                    e.end_sec,
                    e.duration_sec,
                    e.reason,
                    e.sample_count,
                ]
            )

    return json_path, csv_path, events_path
