"""Lip-sync scoring via SyncNet (Chung & Zisserman, 2016)."""

from __future__ import annotations

import contextlib
import io
import json
import subprocess
import tempfile
from dataclasses import asdict, dataclass, field
from pathlib import Path
from typing import Any, Iterator

from video_audit.diarize import has_audio_stream

DEFAULT_SYNCNET_WEIGHTS = "syncnet_v2.model"
DEFAULT_S3FD_WEIGHTS = "sfd_face.pth"
SYNCNET_FPS = 25.0


@dataclass
class FaceTrackScore:
    track_index: int
    offset_frames: int
    confidence: float
    min_distance: float
    offset_seconds: float = 0.0

    def __post_init__(self) -> None:
        self.offset_seconds = self.offset_frames / SYNCNET_FPS


@dataclass
class TimelineWindow:
    """One SyncNet score over a time window (absolute source-video times)."""

    index: int
    start_sec: float
    end_sec: float
    start_ts: str
    end_ts: str
    quality: str
    lse_c: float
    lse_d: float
    offset_frames: int | None
    offset_seconds: float | None
    has_face: bool
    track_count: int
    desynced: bool
    uncertain: bool
    tracks: list[FaceTrackScore] = field(default_factory=list)


@dataclass
class DesyncEvent:
    """Compact desync hit for validation / scrubbing."""

    start_sec: float
    end_sec: float
    start_ts: str
    end_ts: str
    offset_frames: int
    offset_seconds: float
    confidence: float
    min_distance: float
    quality: str
    note: str


@dataclass
class LipsyncResult:
    video: str
    device: str
    has_face: bool
    quality: str
    lse_c: float
    lse_d: float
    best_offset_frames: int | None
    tracks: list[FaceTrackScore]
    clip_used: str | None = None
    analysis_start_sec: float = 0.0
    analysis_end_sec: float | None = None
    windows: list[TimelineWindow] = field(default_factory=list)
    desync_events: list[DesyncEvent] = field(default_factory=list)

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


def format_ts(seconds: float) -> str:
    if seconds < 0:
        seconds = 0.0
    ms = int(round(seconds * 1000))
    h, rem = divmod(ms, 3_600_000)
    m, rem = divmod(rem, 60_000)
    s, milli = divmod(rem, 1000)
    return f"{h:02d}:{m:02d}:{s:02d}.{milli:03d}"


def assess_quality(lse_c: float, lse_d: float, has_face: bool, has_tracks: bool) -> str:
    if not has_face:
        return "NO_FACE"
    if not has_tracks:
        return "NO_TRACKS"
    if lse_c > 3.5 and lse_d < 7.0:
        return "GOOD"
    if lse_c > 2.0 and lse_d < 10.0:
        return "FAIR"
    return "POOR"


def probe_duration_seconds(video_path: Path) -> float | None:
    cmd = [
        "ffprobe",
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "default=noprint_wrappers=1:nokey=1",
        str(video_path),
    ]
    proc = subprocess.run(cmd, capture_output=True, text=True, check=False)
    try:
        return float(proc.stdout.strip())
    except ValueError:
        return None


def _ffmpeg_cut(
    video_path: Path,
    out_path: Path,
    *,
    start_seconds: float,
    duration_seconds: float | None,
    codec_args: list[str],
) -> None:
    cmd = [
        "ffmpeg",
        "-y",
        "-hide_banner",
        "-loglevel",
        "error",
        "-ss",
        str(start_seconds),
        "-i",
        str(video_path),
    ]
    if duration_seconds is not None:
        cmd.extend(["-t", str(duration_seconds)])
    cmd.extend(codec_args)
    cmd.append(str(out_path))
    proc = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if proc.returncode != 0 or not out_path.exists() or out_path.stat().st_size == 0:
        raise RuntimeError(f"ffmpeg clip failed: {proc.stderr[-800:]}")


def extract_clip(
    video_path: Path,
    out_path: Path,
    *,
    start_seconds: float = 0.0,
    duration_seconds: float | None = None,
    prefer_copy: bool = True,
    video_only: bool = False,
) -> Path:
    """Cut a short clip. Prefer stream-copy; fall back to ultrafast re-encode."""
    out_path.parent.mkdir(parents=True, exist_ok=True)
    if out_path.exists():
        out_path.unlink()

    copy_args = ["-an", "-c:v", "copy"] if video_only else ["-c", "copy"]
    # ultrafast re-encode — accurate enough for SyncNet windows, much faster than veryfast/crf23
    if video_only:
        reencode_args = [
            "-an",
            "-c:v",
            "libx264",
            "-preset",
            "ultrafast",
            "-crf",
            "28",
        ]
    else:
        reencode_args = [
            "-c:v",
            "libx264",
            "-preset",
            "ultrafast",
            "-crf",
            "28",
            "-c:a",
            "aac",
            "-b:a",
            "128k",
        ]

    if prefer_copy:
        try:
            _ffmpeg_cut(
                video_path,
                out_path,
                start_seconds=start_seconds,
                duration_seconds=duration_seconds,
                codec_args=copy_args,
            )
            return out_path
        except RuntimeError:
            if out_path.exists():
                out_path.unlink()

    _ffmpeg_cut(
        video_path,
        out_path,
        start_seconds=start_seconds,
        duration_seconds=duration_seconds,
        codec_args=reencode_args,
    )
    return out_path


def slice_wav_window(
    wav_path: Path,
    out_path: Path,
    *,
    start_seconds: float,
    duration_seconds: float,
) -> Path:
    """Sample-accurate mono WAV slice (fast; no video remux)."""
    out_path.parent.mkdir(parents=True, exist_ok=True)
    try:
        import soundfile as sf

        with sf.SoundFile(str(wav_path), "r") as src:
            sr = int(src.samplerate)
            start = max(0, int(round(start_seconds * sr)))
            frames = max(1, int(round(duration_seconds * sr)))
            src.seek(start)
            data = src.read(frames, dtype="float32", always_2d=True)
            sf.write(str(out_path), data, sr, subtype="PCM_16")
    except Exception:
        # ffmpeg fallback
        cmd = [
            "ffmpeg",
            "-y",
            "-hide_banner",
            "-loglevel",
            "error",
            "-ss",
            str(start_seconds),
            "-i",
            str(wav_path),
            "-t",
            str(duration_seconds),
            "-ac",
            "1",
            "-c:a",
            "pcm_s16le",
            str(out_path),
        ]
        proc = subprocess.run(cmd, capture_output=True, text=True, check=False)
        if proc.returncode != 0 or not out_path.exists():
            raise RuntimeError(f"WAV slice failed: {proc.stderr[-800:]}")
    return out_path


@contextlib.contextmanager
def _quiet_stdio() -> Iterator[None]:
    """Mute SyncNet/ffmpeg chatter during batch window scoring."""
    buf_out, buf_err = io.StringIO(), io.StringIO()
    with contextlib.redirect_stdout(buf_out), contextlib.redirect_stderr(buf_err):
        yield


def _tracks_from_inference(
    offsets: list[Any],
    confs: list[Any],
    dists: list[Any],
) -> list[FaceTrackScore]:
    tracks: list[FaceTrackScore] = []
    for i, (off, conf, dist) in enumerate(zip(offsets or [], confs or [], dists or [])):
        tracks.append(
            FaceTrackScore(
                track_index=i,
                offset_frames=int(off),
                confidence=float(conf),
                min_distance=float(dist),
            )
        )
    return tracks


class LipsyncAuditor:
    def __init__(
        self,
        *,
        syncnet_weights: Path,
        s3fd_weights: Path,
        device: str = "cuda",
    ) -> None:
        from syncnet_python import SyncNetPipeline

        if not syncnet_weights.exists():
            raise FileNotFoundError(f"SyncNet weights missing: {syncnet_weights}")
        if not s3fd_weights.exists():
            raise FileNotFoundError(f"S3FD weights missing: {s3fd_weights}")

        self.device = device
        self.pipeline = SyncNetPipeline(
            {
                "s3fd_weights": str(s3fd_weights),
                "syncnet_weights": str(syncnet_weights),
            },
            device=device,
        )

    def _score_path(
        self,
        scored_path: Path,
        *,
        audio_path: Path | None = None,
        cache_dir: Path | None = None,
        quiet: bool = False,
    ) -> tuple[list[FaceTrackScore], bool, float, float, str]:
        cache = None if cache_dir is None else str(cache_dir)
        ctx = _quiet_stdio() if quiet else contextlib.nullcontext()
        with ctx:
            offsets, confs, dists, max_conf, min_dist, _s3fd_json, has_face = (
                self.pipeline.inference(
                    video_path=str(scored_path),
                    audio_path=str(audio_path) if audio_path else None,
                    cache_dir=cache,
                )
            )
        tracks = _tracks_from_inference(offsets, confs, dists)
        has_tracks = bool(tracks)
        lse_c = float(max_conf) if has_tracks else 0.0
        lse_d = float(min_dist) if has_tracks else float("inf")
        quality = assess_quality(lse_c, lse_d, bool(has_face), has_tracks)
        return tracks, bool(has_face), lse_c, lse_d, quality

    def score_video(
        self,
        video_path: Path,
        *,
        audio_path: Path | None = None,
        cache_dir: Path | None = None,
        start_seconds: float = 0.0,
        max_seconds: float | None = None,
        work_dir: Path | None = None,
        quiet: bool = False,
    ) -> LipsyncResult:
        video_path = Path(video_path)
        if not video_path.exists():
            raise FileNotFoundError(video_path)
        if not has_audio_stream(video_path) and audio_path is None:
            raise RuntimeError(f"No audio stream in {video_path}")

        clip_path: Path | None = None
        scored_path = video_path
        tmp_ctx = None
        analysis_end = None

        try:
            if start_seconds > 0 or max_seconds is not None:
                if work_dir is not None:
                    work_dir.mkdir(parents=True, exist_ok=True)
                    clip_path = work_dir / f"{video_path.stem}_clip.mp4"
                else:
                    tmp_ctx = tempfile.TemporaryDirectory(prefix="syncnet_clip_")
                    clip_path = Path(tmp_ctx.name) / f"{video_path.stem}_clip.mp4"
                extract_clip(
                    video_path,
                    clip_path,
                    start_seconds=start_seconds,
                    duration_seconds=max_seconds,
                )
                scored_path = clip_path
                if max_seconds is not None:
                    analysis_end = start_seconds + max_seconds

            tracks, has_face, lse_c, lse_d, quality = self._score_path(
                scored_path,
                audio_path=audio_path,
                cache_dir=cache_dir,
                quiet=quiet,
            )

            best_offset = None
            if tracks:
                best = max(tracks, key=lambda t: t.confidence)
                best_offset = best.offset_frames

            return LipsyncResult(
                video=str(video_path),
                device=self.device,
                has_face=has_face,
                quality=quality,
                lse_c=lse_c,
                lse_d=lse_d,
                best_offset_frames=best_offset,
                tracks=tracks,
                clip_used=str(clip_path) if clip_path else None,
                analysis_start_sec=start_seconds,
                analysis_end_sec=analysis_end,
            )
        finally:
            if tmp_ctx is not None:
                tmp_ctx.cleanup()

    def score_timeline(
        self,
        video_path: Path,
        *,
        start_seconds: float = 0.0,
        max_seconds: float | None = None,
        window_seconds: float = 10.0,
        hop_seconds: float = 10.0,
        offset_threshold_frames: int = 3,
        min_confidence: float = 1.5,
        work_dir: Path | None = None,
        audio_path: Path | None = None,
    ) -> LipsyncResult:
        """Score sliding windows and emit timestamped desync events."""
        video_path = Path(video_path)
        if window_seconds <= 0 or hop_seconds <= 0:
            raise ValueError("window_seconds and hop_seconds must be > 0")

        duration = probe_duration_seconds(video_path)
        if duration is None:
            raise RuntimeError(f"Could not read duration for {video_path}")

        analysis_start = max(0.0, start_seconds)
        analysis_end = duration if max_seconds is None else min(
            duration, analysis_start + max_seconds
        )
        if analysis_end <= analysis_start:
            raise ValueError("Empty analysis range")

        if work_dir is None:
            work_dir = Path(tempfile.mkdtemp(prefix="syncnet_timeline_"))
            cleanup_work = True
        else:
            work_dir.mkdir(parents=True, exist_ok=True)
            cleanup_work = False

        windows: list[TimelineWindow] = []
        events: list[DesyncEvent] = []
        t = analysis_start
        idx = 0

        shared_wav: Path | None = None
        if audio_path is not None:
            candidate = Path(audio_path)
            if candidate.exists():
                shared_wav = candidate
        use_shared_audio = shared_wav is not None

        try:
            while t < analysis_end - 1e-6:
                win_end = min(t + window_seconds, analysis_end)
                win_dur = win_end - t
                if win_dur < max(2.0, window_seconds * 0.4):
                    break

                clip_path = work_dir / f"win_{idx:04d}_{t:.1f}_{win_end:.1f}.mp4"
                win_wav: Path | None = None
                if shared_wav is not None:
                    win_wav = work_dir / f"win_{idx:04d}_{t:.1f}_{win_end:.1f}.wav"
                    slice_wav_window(
                        shared_wav,
                        win_wav,
                        start_seconds=t,
                        duration_seconds=win_dur,
                    )

                extract_clip(
                    video_path,
                    clip_path,
                    start_seconds=t,
                    duration_seconds=win_dur,
                    prefer_copy=True,
                    video_only=use_shared_audio,
                )

                try:
                    tracks, has_face, lse_c, lse_d, quality = self._score_path(
                        clip_path,
                        audio_path=win_wav if use_shared_audio else None,
                        quiet=True,
                    )
                except Exception:
                    # Keyframe/copy issues: force re-encode once, then give up.
                    try:
                        if clip_path.exists():
                            clip_path.unlink()
                        extract_clip(
                            video_path,
                            clip_path,
                            start_seconds=t,
                            duration_seconds=win_dur,
                            prefer_copy=False,
                            video_only=use_shared_audio,
                        )
                        tracks, has_face, lse_c, lse_d, quality = self._score_path(
                            clip_path,
                            audio_path=win_wav if use_shared_audio else None,
                            quiet=True,
                        )
                    except Exception:
                        tracks, has_face, lse_c, lse_d, quality = (
                            [],
                            False,
                            0.0,
                            float("inf"),
                            "NO_TRACKS",
                        )

                best_off: int | None = None
                best_conf = 0.0
                if tracks:
                    best = max(tracks, key=lambda x: x.confidence)
                    best_off = best.offset_frames
                    best_conf = best.confidence

                uncertain = bool(tracks) and best_conf < min_confidence
                large_offset = (
                    best_off is not None and abs(best_off) >= offset_threshold_frames
                )
                desynced = large_offset and not uncertain

                win = TimelineWindow(
                    index=idx,
                    start_sec=round(t, 3),
                    end_sec=round(win_end, 3),
                    start_ts=format_ts(t),
                    end_ts=format_ts(win_end),
                    quality=quality,
                    lse_c=lse_c,
                    lse_d=lse_d,
                    offset_frames=best_off,
                    offset_seconds=(None if best_off is None else best_off / SYNCNET_FPS),
                    has_face=has_face,
                    track_count=len(tracks),
                    desynced=desynced,
                    uncertain=uncertain,
                    tracks=tracks,
                )
                windows.append(win)

                # Emit scrub targets for confident desync AND large-offset uncertain windows
                if large_offset and best_off is not None:
                    sign = "audio ahead of mouth" if best_off > 0 else "mouth ahead of audio"
                    if uncertain:
                        note = (
                            f"|offset|={abs(best_off)}f ({abs(best_off)/SYNCNET_FPS:.2f}s); "
                            f"{sign}; LOW CONFIDENCE - verify manually"
                        )
                    else:
                        note = (
                            f"|offset|={abs(best_off)}f ({abs(best_off)/SYNCNET_FPS:.2f}s); {sign}"
                        )
                    events.append(
                        DesyncEvent(
                            start_sec=win.start_sec,
                            end_sec=win.end_sec,
                            start_ts=win.start_ts,
                            end_ts=win.end_ts,
                            offset_frames=best_off,
                            offset_seconds=best_off / SYNCNET_FPS,
                            confidence=lse_c,
                            min_distance=lse_d,
                            quality=quality,
                            note=note,
                        )
                    )

                idx += 1
                t += hop_seconds
        finally:
            if cleanup_work:
                # keep clips only when user passes work_dir
                import shutil

                shutil.rmtree(work_dir, ignore_errors=True)

        # Aggregate from best-confidence window (or overall if empty)
        if windows:
            scored = [w for w in windows if w.offset_frames is not None]
            if scored:
                best_win = max(scored, key=lambda w: w.lse_c)
                agg_tracks = best_win.tracks
                agg_quality = assess_quality(
                    max(w.lse_c for w in scored),
                    min(w.lse_d for w in scored),
                    any(w.has_face for w in windows),
                    True,
                )
                lse_c = max(w.lse_c for w in scored)
                lse_d = min(w.lse_d for w in scored)
                best_offset = best_win.offset_frames
                has_face = any(w.has_face for w in windows)
            else:
                agg_tracks = []
                agg_quality = "NO_TRACKS"
                lse_c, lse_d, best_offset = 0.0, float("inf"), None
                has_face = any(w.has_face for w in windows)
        else:
            agg_tracks = []
            agg_quality = "NO_TRACKS"
            lse_c, lse_d, best_offset = 0.0, float("inf"), None
            has_face = False

        return LipsyncResult(
            video=str(video_path),
            device=self.device,
            has_face=has_face,
            quality=agg_quality,
            lse_c=lse_c,
            lse_d=lse_d,
            best_offset_frames=best_offset,
            tracks=agg_tracks,
            analysis_start_sec=analysis_start,
            analysis_end_sec=analysis_end,
            windows=windows,
            desync_events=events,
        )


def write_result_json(result: LipsyncResult, path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(result.to_dict(), indent=2), encoding="utf-8")


def write_timeline_csv(result: LipsyncResult, path: Path) -> None:
    """CSV for scrubbing: start/end timestamps + offset + flags."""
    path.parent.mkdir(parents=True, exist_ok=True)
    lines = [
        "index,start_ts,end_ts,start_sec,end_sec,offset_frames,offset_seconds,"
        "lse_c,lse_d,quality,desynced,uncertain,track_count"
    ]
    for w in result.windows:
        lines.append(
            ",".join(
                [
                    str(w.index),
                    w.start_ts,
                    w.end_ts,
                    f"{w.start_sec:.3f}",
                    f"{w.end_sec:.3f}",
                    "" if w.offset_frames is None else str(w.offset_frames),
                    "" if w.offset_seconds is None else f"{w.offset_seconds:.3f}",
                    f"{w.lse_c:.4f}",
                    f"{w.lse_d:.4f}",
                    w.quality,
                    "1" if w.desynced else "0",
                    "1" if w.uncertain else "0",
                    str(w.track_count),
                ]
            )
        )
    path.write_text("\n".join(lines) + "\n", encoding="utf-8")
