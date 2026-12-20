from __future__ import annotations

import contextlib
import csv
import json
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import Any, Literal

import cv2
import numpy as np
import supervision as sv
import torch
from rfdetr import RFDETRMedium, RFDETRNano, RFDETRSmall
from trackers import BoTSORTTracker, ByteTrackTracker
from tqdm import tqdm

from video_audit.frame_source import FrameReader


def _patch_fast_md5() -> None:
    """RF-DETR re-hashes its weights with 4 KiB reads on every start (~2.5 s)."""
    try:
        import hashlib

        from rfdetr.utilities import files as _files

        def _fast(filepath: str) -> str:
            with open(filepath, "rb") as f:
                return hashlib.file_digest(f, "md5").hexdigest()

        _files._compute_file_md5 = _fast
    except Exception:  # pragma: no cover - best effort only
        pass


_patch_fast_md5()
from video_audit.appearance import (
    AppearanceEncoder,
    apply_track_id_map,
    ensure_unique_track_ids,
    merge_track_ids_by_appearance,
)

COCO_PERSON = "person"
RFDETR_VARIANTS = {
    "nano": RFDETRNano,
    "small": RFDETRSmall,
    "medium": RFDETRMedium,
}
TrackerKind = Literal["bytetrack", "botsort"]


def format_timestamp(seconds: float) -> str:
    """Format seconds as HH:MM:SS.mmm (always includes hours for scrubbing)."""
    if seconds < 0:
        seconds = 0.0
    ms = int(round(seconds * 1000))
    h, rem = divmod(ms, 3_600_000)
    m, rem = divmod(rem, 60_000)
    s, milli = divmod(rem, 1000)
    return f"{h:02d}:{m:02d}:{s:02d}.{milli:03d}"


@dataclass
class TrackBox:
    track_id: int
    xyxy: list[float]  # [x1, y1, x2, y2]
    embedding: list[float] | None = None


@dataclass
class HumanCountSample:
    frame: int
    time_sec: float
    timestamp: str
    humans: int
    track_ids: list[int]
    boxes: list[TrackBox] | None = None


@dataclass
class HumanCountReport:
    video: str
    fps: float
    width: int
    height: int
    total_frames: int
    frames_analyzed: int
    sample_every_n: int
    person_threshold: float
    device: str
    max_humans: int
    mean_humans: float
    unique_track_ids: list[int]
    samples: list[HumanCountSample]
    tracker: str = "bytetrack"
    appearance: bool = False
    id_merge_map: dict[str, int] | None = None

    def to_dict(self) -> dict:
        return {
            "video": self.video,
            "fps": self.fps,
            "width": self.width,
            "height": self.height,
            "total_frames": self.total_frames,
            "frames_analyzed": self.frames_analyzed,
            "sample_every_n": self.sample_every_n,
            "person_threshold": self.person_threshold,
            "device": self.device,
            "tracker": self.tracker,
            "appearance": self.appearance,
            "id_merge_map": self.id_merge_map,
            "max_humans": self.max_humans,
            "mean_humans": self.mean_humans,
            "unique_track_ids": self.unique_track_ids,
            "samples": [asdict(s) for s in self.samples],
        }


def create_person_tracker(
    kind: TrackerKind = "botsort",
    *,
    frame_rate: float = 30.0,
    cmc_downscale: int = 2,
) -> Any:
    """Build a multi-object tracker. BoT-SORT uses CMC; pass frame= into update()."""
    fps = float(frame_rate) if frame_rate and frame_rate > 0 else 30.0
    if kind == "bytetrack":
        return ByteTrackTracker(
            frame_rate=fps,
            track_activation_threshold=0.25,
            minimum_consecutive_frames=1,
        )
    if kind == "botsort":
        return BoTSORTTracker(
            frame_rate=fps,
            lost_track_buffer=90,  # tolerate brief exits / occlusions
            track_activation_threshold=0.35,
            minimum_consecutive_frames=2,
            enable_cmc=True,
            cmc_downscale=max(1, int(cmc_downscale)),
        )
    raise ValueError(f"Unknown tracker kind: {kind!r}")


class HumanCounter:
    """RF-DETR + BoT-SORT/ByteTrack → timestamped human counts (no video render)."""

    def __init__(
        self,
        device: torch.device,
        person_threshold: float = 0.4,
        optimize: bool = True,
        use_fp16: bool = False,
        model_size: str = "small",
        tracker: TrackerKind = "botsort",
        appearance: bool = True,
        appearance_merge: bool = True,
        appearance_sim_threshold: float = 0.72,
        frame_rate: float | None = None,
        track_every_n: int | None = None,
        detect_batch: int = 1,
        shared_decode: bool = False,
        frame_cache: dict[int, bytes] | None = None,
        cmc_downscale: int = 2,
    ) -> None:
        size = model_size.strip().lower()
        if size not in RFDETR_VARIANTS:
            raise ValueError(
                f"Unknown RF-DETR size {model_size!r}; expected one of {sorted(RFDETR_VARIANTS)}"
            )
        self.device = device
        self.model_size = size
        self.person_threshold = person_threshold
        self.use_fp16 = bool(use_fp16 and device.type == "cuda")
        self.tracker_kind: TrackerKind = tracker
        self.appearance_enabled = bool(appearance)
        self.appearance_merge = bool(appearance_merge)
        self.appearance_sim_threshold = float(appearance_sim_threshold)
        self.frame_rate_override = frame_rate
        self.track_every_n = track_every_n
        self.detect_batch = max(1, int(detect_batch))
        self.cmc_downscale = max(1, int(cmc_downscale))
        self.shared_decode = bool(shared_decode)
        self.frame_cache = frame_cache
        print(
            f"[init] RF-DETR {size} on {device}"
            + (" (fp16)" if self.use_fp16 else "")
            + f" tracker={tracker}"
            + (" +appearance" if self.appearance_enabled else "")
        )
        base = RFDETR_VARIANTS[size](device=str(device))
        if optimize:
            self.detector = base.inference(
                compile=True,
                batch_size=self.detect_batch,
                compile_backend="torchscript",
            )
        else:
            self.detector = base
        self.tracker = create_person_tracker(
            tracker,
            frame_rate=float(frame_rate or 30.0),
            cmc_downscale=self.cmc_downscale,
        )
        self.appearance: AppearanceEncoder | None = None
        if self.appearance_enabled:
            self.appearance = AppearanceEncoder(device=device)

    def _filter_people(self, detections: sv.Detections) -> sv.Detections:
        detections = detections[detections.confidence >= self.person_threshold]
        names = None if detections.data is None else detections.data.get("class_name")
        if names is not None:
            detections = detections[np.array([n == COCO_PERSON for n in names])]
        return detections

    def _predict(self, rgb: np.ndarray) -> sv.Detections:
        autocast = (
            torch.autocast(device_type="cuda", dtype=torch.float16)
            if self.use_fp16
            else contextlib.nullcontext()
        )
        with torch.inference_mode(), autocast:
            return self.detector.predict(rgb, threshold=self.person_threshold)

    def _update_tracker(
        self,
        people: sv.Detections,
        frame_bgr: np.ndarray,
        *,
        timestamp: float | None = None,
    ) -> sv.Detections:
        # BoT-SORT CMC needs the BGR frame; timestamp keeps Kalman dt honest
        # when we skip frames between tracker updates.
        try:
            tracked = self.tracker.update(
                people, frame=frame_bgr, timestamp=timestamp
            )
        except TypeError:
            tracked = self.tracker.update(people)
        if tracked.tracker_id is not None:
            tracked = tracked[tracked.tracker_id != -1]
        return tracked

    def analyze(
        self,
        source: str | Path,
        sample_every_n: int = 1,
        max_frames: int | None = None,
        track_every_n: int | None = None,
    ) -> HumanCountReport:
        source = Path(source)
        info = sv.VideoInfo.from_video_path(str(source))
        fps = float(info.fps) if info.fps else 25.0
        total = info.total_frames
        if max_frames is not None:
            total = min(total, max_frames)

        sample_every_n = max(1, int(sample_every_n))
        # Dense-ish tracking (~5 Hz) by default; reports stay at sample_every_n.
        if track_every_n is None:
            track_every_n = self.track_every_n
        if track_every_n is None:
            track_every_n = max(1, min(sample_every_n, int(round(fps / 5.0))))
        track_every_n = max(1, int(track_every_n))

        # Recreate tracker with correct FPS (lost_track_buffer scales with rate).
        self.tracker = create_person_tracker(
            self.tracker_kind,
            frame_rate=float(self.frame_rate_override or fps),
            cmc_downscale=self.cmc_downscale,
        )

        samples: list[HumanCountSample] = []
        seen_ids: set[int] = set()
        analyzed = 0
        tracked_frames = 0

        expected = (total + sample_every_n - 1) // sample_every_n
        last_tracked: sv.Detections | None = None
        last_people_n = 0
        batch = max(1, int(self.detect_batch))

        reader: FrameReader | None = None
        cap = None
        if self.shared_decode:
            reader = FrameReader(
                source, [track_every_n, sample_every_n], total_frames=total
            )
            frame_iter = iter(reader)
        else:
            cap = cv2.VideoCapture(str(source))
            if not cap.isOpened():
                raise RuntimeError(f"Could not open video: {source}")

            def _cv2_frames():
                i = 0
                while i < total:
                    if (i % track_every_n) and (i % sample_every_n):
                        if not cap.grab():
                            return
                        i += 1
                        continue
                    ok, fr = cap.read()
                    if not ok:
                        return
                    yield i, fr
                    i += 1

            frame_iter = _cv2_frames()

        def _detect_many(frames: list[np.ndarray]) -> list[sv.Detections]:
            if batch == 1:
                return [self._predict(frames[0][:, :, ::-1])]
            imgs = [cv2.cvtColor(f, cv2.COLOR_BGR2RGB) for f in frames]
            n_real = len(imgs)
            imgs += [imgs[-1]] * (batch - n_real)  # compiled for fixed batch size
            autocast = (
                torch.autocast(device_type="cuda", dtype=torch.float16)
                if self.use_fp16
                else contextlib.nullcontext()
            )
            with torch.inference_mode(), autocast:
                out = self.detector.predict(imgs, threshold=self.person_threshold)
            return list(out)[:n_real]

        def _emit_sample(idx: int, frame: np.ndarray) -> None:
            nonlocal analyzed
            tracked = last_tracked
            track_ids: list[int] = []
            boxes: list[TrackBox] = []
            if tracked is not None and tracked.tracker_id is not None and len(tracked) > 0:
                tracked = tracked[tracked.tracker_id != -1]
                box_list = tracked.xyxy.tolist()
                vecs = (
                    self.appearance.embed_frame_boxes(frame, box_list)
                    if self.appearance is not None
                    else [None] * len(box_list)
                )
                for tid, box, vec in zip(
                    tracked.tracker_id.tolist(), box_list, vecs, strict=False
                ):
                    emb = None
                    if vec is not None:
                        emb = [float(x) for x in vec.tolist()]
                    track_ids.append(int(tid))
                    boxes.append(
                        TrackBox(
                            track_id=int(tid),
                            xyxy=[float(v) for v in box],
                            embedding=emb,
                        )
                    )
            seen_ids.update(track_ids)
            time_sec = idx / fps
            samples.append(
                HumanCountSample(
                    frame=idx,
                    time_sec=round(time_sec, 3),
                    timestamp=format_timestamp(time_sec),
                    humans=last_people_n,
                    track_ids=track_ids,
                    boxes=boxes,
                )
            )
            analyzed += 1
            pbar.update(1)
            if self.frame_cache is not None:
                ok_enc, buf = cv2.imencode(
                    ".jpg", frame, [cv2.IMWRITE_JPEG_QUALITY, 95]
                )
                if ok_enc:
                    self.frame_cache[idx] = buf.tobytes()

        # items: (idx, frame, need_track, need_sample); flushed every `batch` tracked frames
        pending: list[tuple[int, np.ndarray, bool, bool]] = []

        def _flush() -> None:
            nonlocal last_tracked, last_people_n, tracked_frames
            if not pending:
                return
            track_frames = [fr for _i, fr, nt, _ns in pending if nt]
            dets = _detect_many(track_frames) if track_frames else []
            di = 0
            for idx, fr, nt, ns in pending:
                if nt:
                    people = self._filter_people(dets[di])
                    di += 1
                    last_people_n = int(len(people))
                    last_tracked = self._update_tracker(
                        people, fr, timestamp=idx / fps
                    )
                    tracked_frames += 1
                if ns:
                    _emit_sample(idx, fr)
            pending.clear()

        try:
            with tqdm(total=expected, desc=source.name) as pbar:
                n_track_pending = 0
                for idx, frame in frame_iter:
                    if idx >= total:
                        break
                    nt = (idx % track_every_n) == 0
                    ns = (idx % sample_every_n) == 0
                    pending.append((idx, frame, nt, ns))
                    n_track_pending += int(nt)
                    if n_track_pending >= batch:
                        _flush()
                        n_track_pending = 0
                _flush()
        finally:
            if cap is not None:
                cap.release()
            if reader is not None:
                print(f"[human_count] decoder={reader.decoder_used}")

        id_merge_map: dict[str, int] | None = None
        if self.appearance_enabled and self.appearance_merge and samples:
            raw_samples = [asdict(s) for s in samples]
            mapping = merge_track_ids_by_appearance(
                raw_samples, sim_threshold=self.appearance_sim_threshold
            )
            if any(k != v for k, v in mapping.items()):
                id_merge_map = {str(k): int(v) for k, v in mapping.items()}
                raw_samples = apply_track_id_map(raw_samples, mapping)
            # Never allow two bodies to share an id in the same frame.
            raw_samples = ensure_unique_track_ids(raw_samples)
            samples = [
                HumanCountSample(
                    frame=int(s["frame"]),
                    time_sec=float(s["time_sec"]),
                    timestamp=str(s["timestamp"]),
                    humans=int(s["humans"]),
                    track_ids=[int(t) for t in s.get("track_ids") or []],
                    boxes=[
                        TrackBox(
                            track_id=int(b["track_id"]),
                            xyxy=[float(v) for v in b["xyxy"]],
                            embedding=b.get("embedding"),
                        )
                        for b in s.get("boxes") or []
                    ],
                )
                for s in raw_samples
            ]
            seen_ids = set()
            for s in samples:
                seen_ids.update(s.track_ids)

        counts = [s.humans for s in samples] or [0]
        print(
            f"[human_count] tracked_frames={tracked_frames} "
            f"track_every={track_every_n} samples={analyzed} "
            f"unique_ids={len(seen_ids)}"
            + (f" merged={id_merge_map}" if id_merge_map else "")
        )
        return HumanCountReport(
            video=str(source),
            fps=fps,
            width=info.width,
            height=info.height,
            total_frames=info.total_frames,
            frames_analyzed=analyzed,
            sample_every_n=sample_every_n,
            person_threshold=self.person_threshold,
            device=f"{self.device}/rfdetr-{self.model_size}/{self.tracker_kind}",
            max_humans=max(counts),
            mean_humans=round(float(np.mean(counts)), 2),
            unique_track_ids=sorted(seen_ids),
            samples=samples,
            tracker=self.tracker_kind,
            appearance=self.appearance_enabled,
            id_merge_map=id_merge_map,
        )


def write_report(report: HumanCountReport, output: Path) -> tuple[Path, Path, Path]:
    output = Path(output)
    output.parent.mkdir(parents=True, exist_ok=True)
    stem = output.with_suffix("")
    json_path = stem.with_suffix(".json")
    csv_path = stem.with_suffix(".csv")
    txt_path = stem.with_suffix(".txt")

    payload = report.to_dict()
    # Embeddings make JSON huge; keep a slim report for disk by default.
    for sample in payload.get("samples") or []:
        for box in sample.get("boxes") or []:
            if isinstance(box, dict) and "embedding" in box:
                box.pop("embedding", None)
    json_path.write_text(json.dumps(payload, indent=2), encoding="utf-8")

    with csv_path.open("w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(["timestamp", "time_sec", "frame", "humans", "track_ids"])
        for s in report.samples:
            writer.writerow(
                [
                    s.timestamp,
                    s.time_sec,
                    s.frame,
                    s.humans,
                    ";".join(str(i) for i in s.track_ids),
                ]
            )

    lines = [
        f"Video: {report.video}",
        f"Resolution: {report.width}x{report.height} @ {report.fps:.2f} fps",
        f"Frames analyzed: {report.frames_analyzed} (every {report.sample_every_n})",
        f"Device: {report.device}",
        f"Tracker: {report.tracker} appearance={report.appearance}",
        f"Max humans in frame: {report.max_humans}",
        f"Mean humans: {report.mean_humans}",
        f"Unique track IDs: {len(report.unique_track_ids)} -> {report.unique_track_ids}",
        "",
        "timestamp\thumans\ttrack_ids",
    ]
    for s in report.samples:
        ids = ",".join(str(i) for i in s.track_ids) if s.track_ids else "-"
        lines.append(f"{s.timestamp}\t{s.humans}\t{ids}")
    txt_path.write_text("\n".join(lines) + "\n", encoding="utf-8")

    return json_path, csv_path, txt_path
