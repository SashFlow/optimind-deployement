"""End-to-end session audit v2.

Pipeline: transcript → RF-DETR Nano headcount → diarize → audio attribution →
VocaLiST primary-speaker vote → gaze on primary track.

Independent stages run in parallel waves when ``SessionAuditConfig.parallel``
is enabled (default):
  wave 1: transcript || human_count || diarize
  wave 2: attribution → primary-track select
  wave 3: lipsync || gaze
"""

from __future__ import annotations

import gc
import json
import threading
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from dataclasses import asdict, dataclass, field
from pathlib import Path
from typing import Any, Callable, Sequence

import torch

from video_audit.device import resolve_device
from video_audit.diarize import (
    DEFAULT_MODEL,
    SpeakerDiarizer,
    extract_audio_wav,
    has_audio_stream,
)
from video_audit.gaze_attention import GazeAttentionAuditor, write_gaze_report
from video_audit.human_count import HumanCounter, format_timestamp, write_report
from video_audit.speech_attribution import AttributionReport, attribute_audio
from video_audit.transcript import TranscriptReport, TranscriptTurn, parse_transcript
from video_audit.vocalist_lipsync import (
    DEFAULT_VOCALIST_ROOT,
    DEFAULT_VOCALIST_WEIGHTS,
    VocalistAuditor,
)


def _cuda_cleanup() -> None:
    gc.collect()
    if torch.cuda.is_available():
        torch.cuda.empty_cache()
        torch.cuda.ipc_collect()


@dataclass
class StageTiming:
    name: str
    seconds: float
    ok: bool
    error: str | None = None


@dataclass
class SessionAuditResult:
    video: str
    device: str
    output_dir: str
    timings: list[StageTiming] = field(default_factory=list)
    transcript: dict[str, Any] | None = None
    human_count: dict[str, Any] | None = None
    diarization: dict[str, Any] | None = None
    attribution: dict[str, Any] | None = None
    primary_speaker: dict[str, Any] | None = None
    lipsync: dict[str, Any] | None = None
    gaze: dict[str, Any] | None = None
    video_duration_sec: float | None = None
    realtime_factor: float | None = None
    artifacts: dict[str, str] = field(default_factory=dict)

    def to_dict(self) -> dict[str, Any]:
        return {
            "video": self.video,
            "device": self.device,
            "output_dir": self.output_dir,
            "video_duration_sec": self.video_duration_sec,
            "realtime_factor": self.realtime_factor,
            "timings": [asdict(t) for t in self.timings],
            "transcript": self.transcript,
            "human_count": self.human_count,
            "diarization": self.diarization,
            "attribution": self.attribution,
            "primary_speaker": self.primary_speaker,
            "lipsync": self.lipsync,
            "gaze": self.gaze,
            "artifacts": self.artifacts,
        }


def _diarization_with_timestamps(raw: dict[str, Any]) -> dict[str, Any]:
    out = dict(raw)
    for key in ("segments", "exclusive_segments"):
        enriched = []
        for seg in raw.get(key) or []:
            item = dict(seg)
            item["start_ts"] = format_timestamp(float(item["start"]))
            item["end_ts"] = format_timestamp(float(item["end"]))
            enriched.append(item)
        out[key] = enriched
    return out


def _probe_duration(video: Path) -> float | None:
    try:
        import supervision as sv

        info = sv.VideoInfo.from_video_path(str(video))
        if info.total_frames and info.fps:
            return float(info.total_frames) / float(info.fps)
    except Exception:
        pass
    return None


def _roi_provider_for_track(
    samples: list[dict[str, Any]],
    track_id: int | None,
):
    """Build a gaze/lipsync ROI callback for a ByteTrack id."""
    if track_id is None or not samples:
        return None

    prepared: list[tuple[float, list[float]]] = []
    for s in samples:
        t = float(s["time_sec"])
        for b in s.get("boxes") or []:
            if int(b["track_id"]) != int(track_id):
                continue
            xyxy = b.get("xyxy")
            if xyxy is None:
                continue
            prepared.append((t, [float(v) for v in xyxy]))
    if not prepared:
        return None
    prepared.sort(key=lambda x: x[0])

    def _provider(t: float) -> Sequence[float] | None:
        best = min(prepared, key=lambda item: abs(item[0] - t))
        if abs(best[0] - t) > 1.5:
            return None
        return best[1]

    return _provider


@dataclass
class SessionAuditConfig:
    device: str = "auto"
    person_threshold: float = 0.4
    sample_every: int | None = None
    every_frame: bool = False
    optimize_detector: bool = True
    use_fp16: bool | None = None  # None = on for CUDA
    human_model_size: str = "nano"
    person_tracker: str = "botsort"  # botsort | bytetrack
    appearance_reid: bool = True
    appearance_merge: bool = True
    track_every_n: int | None = None  # None ≈ 5 Hz
    # Gaze / looking-away
    face_threshold: float = 0.55
    yaw_away_deg: float = 25.0
    pitch_away_deg: float = 20.0
    no_face_counts_as_away: bool = True
    gaze_min_event_sec: float = 1.0
    yunet_path: Path | None = None
    l2cs_path: Path | None = None
    # Diarization
    diarize_model: str = DEFAULT_MODEL
    hf_token: str | None = None
    num_speakers: int | None = None
    min_speakers: int | None = None
    max_speakers: int | None = None
    keep_wav: bool = True
    # Transcript / attribution
    transcript_offset_sec: float | None = None
    background_min_sec: float = 0.5
    noise_db_above_floor: float = 12.0
    noise_min_sec: float = 0.3
    # Lipsync (VocaLiST)
    vocalist_weights: Path | None = None
    vocalist_repo: Path | None = None
    lipsync_max_tracks: int = 4
    lipsync_min_seconds: float = 0.4
    lipsync_min_confidence: float = 0.0
    lipsync_max_vote_segments: int = 12
    lipsync_max_score_seconds: float = 5.0
    # Orchestration
    parallel: bool = True
    # Stage toggles
    skip_human_count: bool = False
    shared_decode: bool = False  # ffmpeg/NVDEC single pass; gaze reuses cached frames
    detect_batch: int = 1  # RF-DETR batch size (compiled fixed-size)
    lipsync_detect_every: int = 1  # YuNet every Kth mouth crop, interpolate between
    cmc_downscale: int = 2  # BoT-SORT camera-motion compensation downscale
    skip_gaze: bool = False
    skip_diarize: bool = False
    skip_attribution: bool = False
    skip_lipsync: bool = False
    skip_transcript: bool = False


class SessionAuditor:
    """Runs transcript → headcount → diarize → attribution → lipsync vote → gaze."""

    def __init__(self, root: Path, cfg: SessionAuditConfig) -> None:
        self.root = Path(root)
        self.cfg = cfg
        self.device = resolve_device(cfg.device)
        if cfg.use_fp16 is None:
            self.use_fp16 = self.device.type == "cuda"
        else:
            self.use_fp16 = bool(cfg.use_fp16 and self.device.type == "cuda")
        models = self.root / "models"
        self.yunet_path = cfg.yunet_path or (
            models / "face_detection_yunet_2023mar.onnx"
        )
        self.l2cs_path = cfg.l2cs_path or (models / "L2CSNet_gaze360.pt")
        self.vocalist_weights = cfg.vocalist_weights or DEFAULT_VOCALIST_WEIGHTS
        self.vocalist_repo = cfg.vocalist_repo or DEFAULT_VOCALIST_ROOT
        self._shared_wav: Path | None = None
        self._wav_error: str | None = None
        self._wav_thread: threading.Thread | None = None
        self._wav_lock = threading.Lock()
        self._result_lock = threading.Lock()
        self._hc_samples: list[dict[str, Any]] = []
        self._frame_cache: dict[int, bytes] = {}
        self._detector_ready = threading.Event()
        self._transcript: TranscriptReport | None = None
        self._attribution: AttributionReport | None = None
        self._primary_track_id: int | None = None
        self._primary_selection_reason: str | None = None
        self._primary_presence: dict[int, float] = {}

    def _make_vocalist(self):
        from video_audit.vocalist_lipsync import VocalistAuditor

        device_str = str(self.device)
        return VocalistAuditor(
            weights=self.vocalist_weights,
            repo_root=self.vocalist_repo,
            yunet=self.yunet_path,
            device=device_str if device_str.startswith("cuda") else "cpu",
            v_shift=5,
            detect_every=self.cfg.lipsync_detect_every,
        )

    def _sample_every(self, video: Path) -> int:
        import supervision as sv

        info = sv.VideoInfo.from_video_path(str(video))
        if self.cfg.every_frame:
            return 1
        if self.cfg.sample_every is not None:
            return max(1, self.cfg.sample_every)
        return max(1, int(round(float(info.fps) or 25.0)))

    def _needs_audio(self) -> bool:
        return (
            not self.cfg.skip_diarize
            or not self.cfg.skip_lipsync
            or not self.cfg.skip_attribution
        )

    def _start_wav_extract(self, video: Path, out: Path) -> None:
        if not self._needs_audio():
            return
        wav_path = out / f"{video.stem}_audio_16k.wav"
        self._shared_wav = None
        self._wav_error = None

        # Warm start: reuse a prior 16 kHz extract when present.
        if wav_path.exists() and wav_path.stat().st_size > 0:
            self._shared_wav = wav_path
            print(f"[session] reusing WAV -> {wav_path.name}")
            return

        def _worker() -> None:
            try:
                if not has_audio_stream(video):
                    self._wav_error = "no audio"
                    return
                extract_audio_wav(video, wav_path)
                with self._wav_lock:
                    self._shared_wav = wav_path
            except Exception as exc:
                self._wav_error = str(exc)

        self._wav_thread = threading.Thread(
            target=_worker, name="session-wav-extract", daemon=True
        )
        self._wav_thread.start()
        print(f"[session] extracting WAV in background -> {wav_path.name}")

    def _await_shared_wav(self) -> Path | None:
        with self._wav_lock:
            thread = self._wav_thread
        if thread is not None:
            thread.join()
            with self._wav_lock:
                self._wav_thread = None
        with self._wav_lock:
            if self._shared_wav is not None and self._shared_wav.exists():
                return self._shared_wav
        return None

    def _append_timing(self, result: SessionAuditResult, timing: StageTiming) -> None:
        with self._result_lock:
            result.timings.append(timing)

    def _run_wave(
        self,
        wave_name: str,
        jobs: list[tuple[str, Callable[..., None]]],
        video: Path,
        out: Path,
        result: SessionAuditResult,
        *,
        parallel: bool,
    ) -> None:
        if not jobs:
            return
        labels = ", ".join(name for name, _ in jobs)
        if parallel and len(jobs) > 1:
            print(f"\n=== {wave_name} (parallel): {labels} ===")
            with ThreadPoolExecutor(max_workers=len(jobs)) as pool:
                futures = {
                    pool.submit(fn, video, out, result, f"{wave_name}/{name}"): name
                    for name, fn in jobs
                }
                for fut in as_completed(futures):
                    name = futures[fut]
                    try:
                        fut.result()
                    except Exception as exc:
                        print(f"[{name}] FAILED (uncaught): {exc}")
                        self._append_timing(
                            result, StageTiming(name, 0.0, False, str(exc))
                        )
        else:
            print(f"\n=== {wave_name}: {labels} ===")
            for name, fn in jobs:
                fn(video, out, result, stage_label=f"{wave_name}/{name}")

    def run(
        self,
        video: Path,
        output_dir: Path | None = None,
        transcript_path: Path | None = None,
    ) -> SessionAuditResult:
        video = Path(video)
        if not video.exists():
            raise FileNotFoundError(video)

        out = Path(output_dir) if output_dir else (
            self.root / "outputs" / "session_audit" / video.stem
        )
        out.mkdir(parents=True, exist_ok=True)

        result = SessionAuditResult(
            video=str(video),
            device=str(self.device),
            output_dir=str(out),
        )
        wall0 = time.perf_counter()
        duration = _probe_duration(video)
        result.video_duration_sec = (
            None if duration is None else round(float(duration), 3)
        )

        self._start_wav_extract(video, out)
        self._detector_ready.clear()
        if self.cfg.skip_human_count or not self.cfg.parallel:
            self._detector_ready.set()  # nothing to wait for / sequential order
        self._transcript_path = Path(transcript_path) if transcript_path else None

        stage_defs: list[tuple[str, bool, Callable[..., None]]] = [
            ("transcript", self.cfg.skip_transcript, self._run_transcript),
            ("human_count", self.cfg.skip_human_count, self._run_human_count),
            ("diarize", self.cfg.skip_diarize, self._run_diarize),
            ("attribution", self.cfg.skip_attribution, self._run_attribution),
            ("lipsync", self.cfg.skip_lipsync, self._run_lipsync),
            ("gaze", self.cfg.skip_gaze, self._run_gaze),
        ]
        enabled = {n for n, skip, _ in stage_defs if not skip}
        for name, skip, _ in stage_defs:
            if not skip:
                continue
            loaded = self._load_skipped_stage(name, video, out, result)
            note = "skipped+loaded" if loaded else "skipped"
            result.timings.append(StageTiming(name, 0.0, True, note))

        parallel = bool(self.cfg.parallel)
        if parallel:
            print("[session] parallel waves enabled")

        fn_by_name = {n: fn for n, skip, fn in stage_defs if not skip}
        wave1 = [
            (n, fn_by_name[n])
            for n in ("transcript", "human_count", "diarize")
            if n in fn_by_name
        ]
        self._run_wave("wave1", wave1, video, out, result, parallel=parallel)

        if "attribution" in fn_by_name:
            self._run_wave(
                "wave2",
                [("attribution", fn_by_name["attribution"])],
                video,
                out,
                result,
                parallel=False,
            )

        # Primary track is shared by lipsync + gaze; select once before wave 3.
        if ("lipsync" in enabled or "gaze" in enabled) and not (
            self.cfg.skip_human_count and not self._hc_samples
        ):
            self._select_primary_track(result)

        wave3 = [
            (n, fn_by_name[n]) for n in ("lipsync", "gaze") if n in fn_by_name
        ]
        self._run_wave("wave3", wave3, video, out, result, parallel=parallel)

        order = {
            "transcript": 0,
            "human_count": 1,
            "diarize": 2,
            "attribution": 3,
            "lipsync": 4,
            "gaze": 5,
        }
        result.timings.sort(key=lambda t: order.get(t.name, 99))

        wall = time.perf_counter() - wall0
        if result.video_duration_sec and result.video_duration_sec > 0:
            result.realtime_factor = round(wall / result.video_duration_sec, 4)

        audit_path = out / "audit.json"
        audit_path.write_text(
            json.dumps(result.to_dict(), indent=2),
            encoding="utf-8",
        )
        result.artifacts["audit"] = str(audit_path)
        print(f"\n[session] combined report -> {audit_path}")
        if result.realtime_factor is not None:
            print(
                f"[session] duration={result.video_duration_sec:.1f}s "
                f"wall={wall:.1f}s rtf={result.realtime_factor:.3f}"
            )
        return result

    def _applicant_segments(self) -> list[dict[str, float]]:
        if self._attribution is not None:
            return [
                {"start": s.start, "end": s.end}
                for s in self._attribution.segments
                if s.audio_class == "applicant"
            ]
        if self._transcript is not None:
            return [
                {"start": t.start_sec, "end": t.end_sec}
                for t in self._transcript.turns_for("applicant")
            ]
        return []

    def _select_primary_track(self, result: SessionAuditResult) -> None:
        """Pick the on-screen primary face once for lipsync + gaze."""
        from video_audit.vocalist_lipsync import (
            _normalize_track_box_samples,
            _track_presence_during,
        )

        segments = self._applicant_segments()
        samples = _normalize_track_box_samples(self._hc_samples)
        presence = _track_presence_during(segments, samples) if segments else {}
        self._primary_presence = {int(k): float(v) for k, v in presence.items()}

        if presence:
            self._primary_track_id = int(max(presence, key=presence.get))
            selection_reason = "most_present_during_applicant"
            try:
                from video_audit.appearance import lock_primary_track

                locked, remaps = lock_primary_track(
                    self._hc_samples,
                    seed_track_id=int(self._primary_track_id),
                )
                if remaps:
                    self._hc_samples = locked
                    selection_reason = "most_present+appearance_lock"
                    print(
                        f"[primary] appearance-locked "
                        f"#{self._primary_track_id} remaps={remaps}"
                    )
            except Exception as exc:
                print(f"[primary] appearance lock skipped: {exc}")
        else:
            self._primary_track_id = None
            selection_reason = "no_tracks"

        self._primary_selection_reason = selection_reason
        result.primary_speaker = {
            "track_id": self._primary_track_id,
            "selection_reason": selection_reason,
            "track_presence_sec": {
                str(k): round(v, 3) for k, v in self._primary_presence.items()
            },
        }
        print(
            f"[primary] track={self._primary_track_id} reason={selection_reason}"
        )

    def _load_skipped_stage(
        self,
        name: str,
        video: Path,
        out: Path,
        result: SessionAuditResult,
    ) -> bool:
        """Hydrate in-memory state from prior artifacts when a stage is skipped."""
        try:
            if name == "transcript":
                path = out / "transcript.json"
                if not path.exists():
                    return False
                raw = json.loads(path.read_text(encoding="utf-8"))
                turns = [
                    TranscriptTurn(
                        role=t["role"],
                        start_sec=float(t["start_sec"]),
                        end_sec=float(t["end_sec"]),
                        text=t.get("text") or "",
                        confidence=t.get("confidence"),
                        item_id=t.get("item_id"),
                    )
                    for t in raw.get("turns") or []
                ]
                self._transcript = TranscriptReport(
                    path=str(raw.get("path") or path),
                    offset_method=str(raw.get("offset_method") or "loaded"),
                    video_epoch_start=raw.get("video_epoch_start"),
                    offset_sec=float(raw.get("offset_sec") or 0.0),
                    turns=turns,
                )
                result.transcript = {
                    "offset_method": self._transcript.offset_method,
                    "offset_sec": self._transcript.offset_sec,
                    "num_turns": len(turns),
                    "agent_turns": len(self._transcript.turns_for("agent")),
                    "applicant_turns": len(self._transcript.turns_for("applicant")),
                    "turns": [t.to_dict() for t in turns],
                }
                result.artifacts["transcript_json"] = str(path)
                return True

            if name == "human_count":
                path = out / "human_count.json"
                if not path.exists():
                    return False
                raw = json.loads(path.read_text(encoding="utf-8"))
                samples = list(raw.get("samples") or [])
                self._hc_samples = samples
                result.human_count = {
                    "max_humans": raw.get("max_humans"),
                    "mean_humans": raw.get("mean_humans"),
                    "unique_track_ids": raw.get("unique_track_ids"),
                    "frames_analyzed": raw.get("frames_analyzed"),
                    "sample_every_n": raw.get("sample_every_n"),
                    "fps": raw.get("fps"),
                    "device": raw.get("device"),
                    "model_size": self.cfg.human_model_size,
                    "samples": samples,
                }
                result.artifacts["human_count_json"] = str(path)
                return True

            if name == "diarize":
                path = out / f"{video.stem}_diarization.json"
                if not path.exists():
                    return False
                raw = json.loads(path.read_text(encoding="utf-8"))
                result.diarization = {
                    "model": raw.get("model"),
                    "num_speakers": raw.get("num_speakers"),
                    "segments": raw.get("segments") or [],
                    "exclusive_segments": raw.get("exclusive_segments") or [],
                }
                result.artifacts["diarization_json"] = str(path)
                wav = out / f"{video.stem}_audio_16k.wav"
                if wav.exists():
                    self._shared_wav = wav
                    result.artifacts["audio_wav"] = str(wav)
                return True

            if name == "attribution":
                path = out / "attribution.json"
                if not path.exists() or self._transcript is None:
                    return False
                raw = json.loads(path.read_text(encoding="utf-8"))
                from video_audit.speech_attribution import (
                    AttributedSegment,
                    AttributionReport,
                    OverlapFlag,
                )

                segs = [
                    AttributedSegment(
                        start=float(s["start"]),
                        end=float(s["end"]),
                        audio_class=s["class"],
                        diar_label=s.get("diar_label"),
                        untranscribed=bool(s.get("untranscribed")),
                    )
                    for s in raw.get("segments") or []
                ]
                overlaps = [
                    OverlapFlag(
                        start=float(o["start"]),
                        end=float(o["end"]),
                        overlap_class=o["overlap_class"],
                        applicant_start=float(o["applicant_start"]),
                        applicant_end=float(o["applicant_end"]),
                    )
                    for o in raw.get("overlaps") or []
                ]
                self._attribution = AttributionReport(
                    speaker_map=dict(raw.get("speaker_map") or {}),
                    segments=segs,
                    totals_sec=dict(raw.get("totals_sec") or {}),
                    percentages=dict(raw.get("percentages") or {}),
                    overlaps=overlaps,
                    session_duration_sec=float(raw.get("session_duration_sec") or 0.0),
                    params=dict(raw.get("params") or {}),
                )
                result.attribution = raw
                result.artifacts["attribution_json"] = str(path)
                return True
        except Exception as exc:
            print(f"[session] could not load skipped {name}: {exc}")
            return False
        return False

    def _run_transcript(
        self,
        video: Path,
        out: Path,
        result: SessionAuditResult,
        stage_label: str = "1/6",
    ) -> None:
        print(f"\n=== Stage {stage_label}: transcript ===")
        t0 = time.perf_counter()
        try:
            if self._transcript_path is None:
                raise ValueError(
                    "transcript path required (pass --transcript chat_history.json)"
                )
            if not self._transcript_path.exists():
                raise FileNotFoundError(self._transcript_path)

            report = parse_transcript(
                self._transcript_path,
                video_path=video,
                offset_sec=self.cfg.transcript_offset_sec,
            )
            self._transcript = report
            path = out / "transcript.json"
            path.write_text(json.dumps(report.to_dict(), indent=2), encoding="utf-8")
            result.transcript = {
                "offset_method": report.offset_method,
                "offset_sec": report.offset_sec,
                "num_turns": len(report.turns),
                "agent_turns": len(report.turns_for("agent")),
                "applicant_turns": len(report.turns_for("applicant")),
                "turns": [t.to_dict() for t in report.turns],
            }
            with self._result_lock:
                result.artifacts["transcript_json"] = str(path)
            self._append_timing(
                result, StageTiming("transcript", time.perf_counter() - t0, True)
            )
            print(
                f"[transcript] turns={len(report.turns)} "
                f"agent={len(report.turns_for('agent'))} "
                f"applicant={len(report.turns_for('applicant'))} "
                f"offset={report.offset_method} "
                f"({time.perf_counter() - t0:.1f}s)"
            )
        except Exception as exc:
            self._append_timing(
                result,
                StageTiming("transcript", time.perf_counter() - t0, False, str(exc)),
            )
            print(f"[transcript] FAILED: {exc}")

    def _run_human_count(
        self,
        video: Path,
        out: Path,
        result: SessionAuditResult,
        stage_label: str = "2/6",
    ) -> None:
        print(f"\n=== Stage {stage_label}: human count (RF-DETR {self.cfg.human_model_size}) ===")
        t0 = time.perf_counter()
        try:
            sample_every = self._sample_every(video)
            tracker_kind = str(self.cfg.person_tracker or "botsort").strip().lower()
            if tracker_kind not in ("botsort", "bytetrack"):
                tracker_kind = "botsort"
            counter = HumanCounter(
                device=self.device,
                person_threshold=self.cfg.person_threshold,
                optimize=self.cfg.optimize_detector,
                use_fp16=self.use_fp16,
                model_size=self.cfg.human_model_size,
                tracker=tracker_kind,  # type: ignore[arg-type]
                appearance=self.cfg.appearance_reid,
                appearance_merge=self.cfg.appearance_merge,
                track_every_n=self.cfg.track_every_n,
                detect_batch=self.cfg.detect_batch,
                shared_decode=self.cfg.shared_decode,
                frame_cache=self._frame_cache if self.cfg.shared_decode else None,
                cmc_downscale=self.cfg.cmc_downscale,
            )
            self._detector_ready.set()  # torchscript trace done; GPU diarize may start
            report = counter.analyze(video, sample_every_n=sample_every)
            json_path, csv_path, txt_path = write_report(report, out / "human_count")

            del counter
            _cuda_cleanup()

            samples = []
            for s in report.samples:
                item = asdict(s)
                samples.append(item)
            self._hc_samples = samples

            slim_samples = []
            for s in samples:
                item = dict(s)
                boxes = []
                for b in item.get("boxes") or []:
                    bb = dict(b)
                    bb.pop("embedding", None)
                    boxes.append(bb)
                item["boxes"] = boxes
                slim_samples.append(item)

            result.human_count = {
                "max_humans": report.max_humans,
                "mean_humans": report.mean_humans,
                "unique_track_ids": report.unique_track_ids,
                "frames_analyzed": report.frames_analyzed,
                "sample_every_n": report.sample_every_n,
                "fps": report.fps,
                "device": report.device,
                "model_size": self.cfg.human_model_size,
                "tracker": report.tracker,
                "appearance": report.appearance,
                "id_merge_map": report.id_merge_map,
                "samples": slim_samples,
            }
            with self._result_lock:
                result.artifacts["human_count_json"] = str(json_path)
                result.artifacts["human_count_csv"] = str(csv_path)
                result.artifacts["human_count_txt"] = str(txt_path)
            self._append_timing(
                result, StageTiming("human_count", time.perf_counter() - t0, True)
            )
            print(
                f"[human_count] max={report.max_humans} mean={report.mean_humans} "
                f"ids={len(report.unique_track_ids)} ({time.perf_counter() - t0:.1f}s)"
            )
        except Exception as exc:
            _cuda_cleanup()
            self._append_timing(
                result,
                StageTiming("human_count", time.perf_counter() - t0, False, str(exc)),
            )
            print(f"[human_count] FAILED: {exc}")
        finally:
            self._detector_ready.set()  # never block diarize on a failed/skipped headcount

    def _run_diarize(
        self,
        video: Path,
        out: Path,
        result: SessionAuditResult,
        stage_label: str = "3/6",
    ) -> None:
        print(f"\n=== Stage {stage_label}: diarization ===")
        t0 = time.perf_counter()
        try:
            wav_path = self._await_shared_wav()
            if wav_path is None:
                if self._wav_error == "no audio" or not has_audio_stream(video):
                    self._append_timing(
                        result,
                        StageTiming(
                            "diarize", time.perf_counter() - t0, True, "no audio"
                        ),
                    )
                    print("[diarize] skip: no audio stream")
                    return
                if self._wav_error:
                    print(f"[diarize] background WAV failed ({self._wav_error}); retrying")
                wav_path = None

            # RF-DETR's torchscript trace has a sanity check that failed when it
            # overlapped with pyannote on the same GPU; wait for the detector build.
            if not self._detector_ready.wait(timeout=180):
                print("[diarize] warning: detector not ready after 180 s; continuing")
            diarizer = SpeakerDiarizer(
                model_id=self.cfg.diarize_model,
                device=self.device,
                token=self.cfg.hf_token,
                # fp32 only: fp16 autocast collapsed 7 speakers into 2 on the
                # reference session (speaker embeddings/clustering are precision-sensitive).
                use_fp16=False,
            )
            dia = diarizer.diarize_video(
                video,
                out,
                keep_wav=True,
                num_speakers=self.cfg.num_speakers,
                min_speakers=self.cfg.min_speakers,
                max_speakers=self.cfg.max_speakers,
                wav_path=wav_path,
            )
            with self._wav_lock:
                self._shared_wav = Path(dia.audio) if dia.audio else self._shared_wav
            del diarizer
            _cuda_cleanup()

            enriched = _diarization_with_timestamps(dia.to_dict())
            dia_json = out / f"{video.stem}_diarization.json"
            dia_json.write_text(json.dumps(enriched, indent=2), encoding="utf-8")

            result.diarization = {
                "model": enriched["model"],
                "num_speakers": enriched["num_speakers"],
                "segments": enriched["segments"],
                "exclusive_segments": enriched["exclusive_segments"],
            }
            with self._result_lock:
                result.artifacts["diarization_json"] = str(dia_json)
                result.artifacts["diarization_rttm"] = str(
                    out / f"{video.stem}_diarization.rttm"
                )
                if self.cfg.keep_wav and self._shared_wav and self._shared_wav.exists():
                    result.artifacts["audio_wav"] = str(self._shared_wav)
            self._append_timing(
                result, StageTiming("diarize", time.perf_counter() - t0, True)
            )
            print(
                f"[diarize] speakers={dia.num_speakers} turns={len(dia.segments)} "
                f"({time.perf_counter() - t0:.1f}s)"
            )
        except Exception as exc:
            _cuda_cleanup()
            self._append_timing(
                result,
                StageTiming("diarize", time.perf_counter() - t0, False, str(exc)),
            )
            print(f"[diarize] FAILED: {exc}")

    def _run_attribution(
        self,
        video: Path,
        out: Path,
        result: SessionAuditResult,
        stage_label: str = "4/6",
    ) -> None:
        print(f"\n=== Stage {stage_label}: audio attribution ===")
        t0 = time.perf_counter()
        try:
            if self._transcript is None:
                raise RuntimeError("transcript stage required before attribution")
            if not result.diarization:
                raise RuntimeError("diarization stage required before attribution")

            wav_path = self._await_shared_wav()
            if wav_path is None:
                wav_path = out / f"{video.stem}_audio_16k.wav"
                if not wav_path.exists():
                    extract_audio_wav(video, wav_path)
                self._shared_wav = wav_path

            duration = result.video_duration_sec
            report = attribute_audio(
                diar_segments=result.diarization["segments"],
                transcript=self._transcript,
                wav_path=wav_path,
                session_duration_sec=duration,
                background_min_sec=self.cfg.background_min_sec,
                noise_db_above_floor=self.cfg.noise_db_above_floor,
                noise_min_sec=self.cfg.noise_min_sec,
            )
            self._attribution = report
            attr_path = out / "attribution.json"
            attr_path.write_text(
                json.dumps(report.to_dict(), indent=2), encoding="utf-8"
            )
            result.attribution = report.to_dict()
            with self._result_lock:
                result.artifacts["attribution_json"] = str(attr_path)
            self._append_timing(
                result, StageTiming("attribution", time.perf_counter() - t0, True)
            )
            totals = report.totals_sec
            print(
                f"[attribution] map={report.speaker_map} "
                f"agent={totals.get('agent', 0):.1f}s "
                f"applicant={totals.get('applicant', 0):.1f}s "
                f"bg={totals.get('background_speech', 0):.1f}s "
                f"noise={totals.get('noise', 0):.1f}s "
                f"overlaps={len(report.overlaps)} "
                f"({time.perf_counter() - t0:.1f}s)"
            )
        except Exception as exc:
            self._append_timing(
                result,
                StageTiming("attribution", time.perf_counter() - t0, False, str(exc)),
            )
            print(f"[attribution] FAILED: {exc}")

    def _run_lipsync(
        self,
        video: Path,
        out: Path,
        result: SessionAuditResult,
        stage_label: str = "5/6",
    ) -> None:
        print(f"\n=== Stage {stage_label}: VocaLiST (applicant speech only) ===")
        t0 = time.perf_counter()
        try:
            wav_path = self._await_shared_wav()
            if wav_path is None and (
                self._wav_error == "no audio" or not has_audio_stream(video)
            ):
                self._append_timing(
                    result,
                    StageTiming("lipsync", time.perf_counter() - t0, True, "no audio"),
                )
                print("[lipsync] skip: no audio stream")
                return
            if wav_path is None:
                wav_path = out / f"{video.stem}_audio_16k.wav"
                if not wav_path.exists():
                    extract_audio_wav(video, wav_path)
                with self._wav_lock:
                    self._shared_wav = wav_path

            if not self.vocalist_weights.exists():
                raise FileNotFoundError(
                    f"MTDVocaLiST weights missing: {self.vocalist_weights}"
                )
            if not self.yunet_path.exists():
                raise FileNotFoundError(f"YuNet missing: {self.yunet_path}")

            segments = self._applicant_segments()
            if not segments and self._attribution is None and self._transcript is None:
                raise RuntimeError(
                    "attribution or transcript required for applicant lipsync"
                )
            if not segments:
                self._append_timing(
                    result,
                    StageTiming(
                        "lipsync",
                        time.perf_counter() - t0,
                        True,
                        "no applicant segments",
                    ),
                )
                print("[lipsync] skip: no applicant segments")
                return

            from video_audit.vocalist_lipsync import (
                _normalize_track_box_samples,
                _lookup_track_xyxy,
            )

            samples = _normalize_track_box_samples(self._hc_samples)
            primary_id = self._primary_track_id
            selection_reason = self._primary_selection_reason or "no_tracks"
            presence = self._primary_presence
            roi = None
            if primary_id is not None:

                def roi(t: float, _tid: int = int(primary_id)):
                    return _lookup_track_xyxy(samples, t, _tid)

            # v_shift=5 matches docs/mtdvocalist-pipeline.md fast SPEAKER-gated path.
            auditor = self._make_vocalist()
            lips = auditor.score_speaker_segments(
                video,
                segments,
                wav_path=wav_path,
                min_seconds=max(0.4, self.cfg.lipsync_min_seconds),
                roi_provider=roi,
                # YuNet inside primary track ROI (person box ≠ face; don't skip detector).
                prefer_roi=False,
                min_confidence=self.cfg.lipsync_min_confidence,
            )
            del auditor
            _cuda_cleanup()

            lips["primary_track_id"] = primary_id
            lips["selection_reason"] = selection_reason
            lips["track_presence_sec"] = {
                str(k): round(v, 3) for k, v in presence.items()
            }

            lips_json = out / "lipsync.json"
            lips_json.write_text(json.dumps(lips, indent=2), encoding="utf-8")

            result.primary_speaker = {
                "track_id": primary_id,
                "selection_reason": selection_reason,
                "track_presence_sec": lips["track_presence_sec"],
            }
            result.lipsync = lips
            with self._result_lock:
                result.artifacts["lipsync_json"] = str(lips_json)
                if self.cfg.keep_wav and self._shared_wav and self._shared_wav.exists():
                    result.artifacts["audio_wav"] = str(self._shared_wav)
                elif (
                    not self.cfg.keep_wav
                    and self._shared_wav
                    and self._shared_wav.exists()
                ):
                    self._shared_wav.unlink(missing_ok=True)
                    self._shared_wav = None

            self._append_timing(
                result, StageTiming("lipsync", time.perf_counter() - t0, True)
            )
            print(
                f"[lipsync] primary_track={primary_id} reason={selection_reason} "
                f"turns={lips.get('scored_segments')} "
                f"speech={lips.get('speech_sec')}s "
                f"median_off={lips.get('median_offset_frames')} "
                f"desync={len(lips.get('desync_events') or [])} "
                f"({time.perf_counter() - t0:.1f}s)"
            )
        except Exception as exc:
            _cuda_cleanup()
            self._append_timing(
                result,
                StageTiming("lipsync", time.perf_counter() - t0, False, str(exc)),
            )
            print(f"[lipsync] FAILED: {exc}")

    def _run_gaze(
        self,
        video: Path,
        out: Path,
        result: SessionAuditResult,
        stage_label: str = "6/6",
    ) -> None:
        print(f"\n=== Stage {stage_label}: gaze (primary track) ===")
        t0 = time.perf_counter()
        try:
            for path, label in ((self.yunet_path, "YuNet"), (self.l2cs_path, "L2CS")):
                if not path.exists():
                    raise FileNotFoundError(
                        f"{label} weights missing: {path}\n"
                        "Run: uv run python scripts/download_assets.py"
                    )

            sample_every = self._sample_every(video)
            auditor = GazeAttentionAuditor(
                yunet_path=self.yunet_path,
                l2cs_path=self.l2cs_path,
                device=self.device,
                face_threshold=self.cfg.face_threshold,
                yaw_away_deg=self.cfg.yaw_away_deg,
                pitch_away_deg=self.cfg.pitch_away_deg,
                no_face_counts_as_away=self.cfg.no_face_counts_as_away,
                min_event_sec=self.cfg.gaze_min_event_sec,
            )
            roi = _roi_provider_for_track(self._hc_samples, self._primary_track_id)
            if roi is None and self._primary_track_id is not None:
                print(
                    f"[gaze] warning: no boxes for primary track "
                    f"{self._primary_track_id}; falling back to largest face"
                )
            elif self._primary_track_id is None:
                print("[gaze] warning: no primary track; using largest face")

            report = auditor.analyze(
                video,
                sample_every_n=sample_every,
                roi_provider=roi,
                cached_frames=self._frame_cache or None,
            )
            self._frame_cache.clear()
            json_path, csv_path, events_path = write_gaze_report(report, out / "gaze")

            del auditor
            _cuda_cleanup()

            result.gaze = {
                "primary_track_id": self._primary_track_id,
                "looking_away_ratio": report.looking_away_ratio,
                "on_screen_ratio": report.on_screen_ratio,
                "no_face_ratio": report.no_face_ratio,
                "total_away_sec": report.total_away_sec,
                "yaw_away_deg": report.yaw_away_deg,
                "pitch_away_deg": report.pitch_away_deg,
                "frames_analyzed": report.frames_analyzed,
                "looking_away_events": [asdict(e) for e in report.looking_away_events],
                "samples": [asdict(s) for s in report.samples],
            }
            with self._result_lock:
                result.artifacts["gaze_json"] = str(json_path)
                result.artifacts["gaze_csv"] = str(csv_path)
                result.artifacts["gaze_events_csv"] = str(events_path)
            self._append_timing(
                result, StageTiming("gaze", time.perf_counter() - t0, True)
            )
            print(
                f"[gaze] away={report.looking_away_ratio:.0%} "
                f"on_screen={report.on_screen_ratio:.0%} "
                f"events={len(report.looking_away_events)} "
                f"away_sec={report.total_away_sec:.1f} "
                f"({time.perf_counter() - t0:.1f}s)"
            )
        except Exception as exc:
            _cuda_cleanup()
            self._append_timing(
                result,
                StageTiming("gaze", time.perf_counter() - t0, False, str(exc)),
            )
            print(f"[gaze] FAILED: {exc}")
