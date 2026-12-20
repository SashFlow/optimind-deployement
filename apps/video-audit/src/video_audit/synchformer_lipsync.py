"""AV sync scoring via Synchformer (Iashin et al.).

Requires a local checkout at third_party/Synchformer and pretrained weights.
"""

from __future__ import annotations

import shutil
import subprocess
import sys
import tempfile
from dataclasses import dataclass
from pathlib import Path
from typing import Any

from video_audit.syncnet_lipsync import (
    DesyncEvent,
    LipsyncResult,
    TimelineWindow,
    format_ts,
    probe_duration_seconds,
)

ROOT = Path(__file__).resolve().parents[2]
DEFAULT_SYNCHFORMER_ROOT = ROOT / "third_party" / "Synchformer"
# LRS3 model is best for talking-head / speech lipsync
DEFAULT_EXP_NAME = "23-12-23T18-33-57"
# AudioSet model is broader AV events
AUDIOSET_EXP_NAME = "24-01-04T16-39-21"


@dataclass
class SynchformerWindowScore:
    offset_seconds: float
    confidence: float
    offset_class: int
    topk: list[dict[str, float | int]]


def ensure_synchformer_on_path(repo_root: Path) -> Path:
    repo_root = Path(repo_root).resolve()
    if not repo_root.exists():
        raise FileNotFoundError(
            f"Synchformer checkout missing: {repo_root}\n"
            "Run: git clone --depth 1 https://github.com/v-iashin/Synchformer.git third_party/Synchformer"
        )
    # motionformer imports `motionformer_src.*` as a top-level package
    visual_dir = repo_root / "model" / "modules" / "feat_extractors" / "visual"
    for path in (repo_root, visual_dir):
        path_str = str(path)
        if path_str not in sys.path:
            sys.path.insert(0, path_str)
    return repo_root


def _patch_which_ffmpeg() -> None:
    """Synchformer uses Unix `which`; replace with shutil.which on Windows."""
    import utils.utils as synch_utils

    def _which_ffmpeg() -> str:
        path = shutil.which("ffmpeg")
        return path or ""

    synch_utils.which_ffmpeg = _which_ffmpeg


def ensure_weights(repo_root: Path, exp_name: str) -> tuple[Path, Path]:
    ensure_synchformer_on_path(repo_root)
    from utils.utils import check_if_file_exists_else_download

    cfg_path = repo_root / "logs" / "sync_models" / exp_name / f"cfg-{exp_name}.yaml"
    ckpt_path = repo_root / "logs" / "sync_models" / exp_name / f"{exp_name}.pt"
    check_if_file_exists_else_download(str(cfg_path))
    check_if_file_exists_else_download(str(ckpt_path))
    return cfg_path, ckpt_path


def reencode_for_synchformer(
    video_path: Path,
    out_path: Path,
    *,
    vfps: int = 25,
    afps: int = 16000,
    in_size: int = 256,
) -> Path:
    out_path.parent.mkdir(parents=True, exist_ok=True)
    ffmpeg = shutil.which("ffmpeg")
    if not ffmpeg:
        raise RuntimeError("ffmpeg not found on PATH")
    vf = (
        f"fps={vfps},"
        f"scale=iw*{in_size}/'min(iw,ih)':ih*{in_size}/'min(iw,ih)',"
        "crop='trunc(iw/2)'*2:'trunc(ih/2)'*2"
    )
    cmd = [
        ffmpeg,
        "-hide_banner",
        "-loglevel",
        "error",
        "-y",
        "-i",
        str(video_path),
        "-vf",
        vf,
        "-ar",
        str(afps),
        "-ac",
        "1",
        str(out_path),
    ]
    proc = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if proc.returncode != 0 or not out_path.exists():
        raise RuntimeError(f"Synchformer reencode failed: {proc.stderr[-800:]}")
    return out_path


class SynchformerAuditor:
    def __init__(
        self,
        *,
        repo_root: Path | None = None,
        exp_name: str = DEFAULT_EXP_NAME,
        device: str = "cuda:0",
    ) -> None:
        import torch
        from omegaconf import OmegaConf

        self.repo_root = ensure_synchformer_on_path(repo_root or DEFAULT_SYNCHFORMER_ROOT)
        _patch_which_ffmpeg()
        from scripts.train_utils import get_model

        self.exp_name = exp_name
        self.device = torch.device(device if torch.cuda.is_available() or "cpu" in device else "cpu")
        cfg_path, ckpt_path = ensure_weights(self.repo_root, exp_name)
        cfg = OmegaConf.load(str(cfg_path))
        cfg = self._patch_config(cfg)
        self.cfg = cfg

        _, model = get_model(cfg, self.device)
        ckpt = torch.load(str(ckpt_path), map_location="cpu", weights_only=False)
        model.load_state_dict(ckpt["model"])
        model.eval()
        self.model = model

        from dataset.transforms import make_class_grid

        max_off_sec = float(cfg.data.max_off_sec)
        num_cls = int(cfg.model.params.transformer.params.off_head_cfg.params.out_features)
        self.grid = make_class_grid(-max_off_sec, max_off_sec, num_cls)
        self.max_off_sec = max_off_sec
        self.vfps = 25
        self.afps = 16000
        self.in_size = 256

    @staticmethod
    def _patch_config(cfg: Any) -> Any:
        cfg.model.params.afeat_extractor.params.ckpt_path = None
        cfg.model.params.vfeat_extractor.params.ckpt_path = None
        cfg.model.params.transformer.target = cfg.model.params.transformer.target.replace(
            ".modules.feature_selector.", ".sync_model."
        )
        return cfg

    @staticmethod
    def _load_video_audio(path: Path) -> tuple[Any, Any, dict[str, Any]]:
        """Load TCHW RGB + mono audio without torchvision.io (av API mismatch on Windows)."""
        import cv2
        import numpy as np
        import soundfile as sf
        import torch

        path = Path(path)
        cap = cv2.VideoCapture(str(path))
        if not cap.isOpened():
            raise RuntimeError(f"Cannot open video: {path}")
        fps = float(cap.get(cv2.CAP_PROP_FPS) or 25.0)
        frames: list[np.ndarray] = []
        while True:
            ok, bgr = cap.read()
            if not ok:
                break
            rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
            frames.append(rgb)
        cap.release()
        if not frames:
            raise RuntimeError(f"No frames in {path}")
        # (T, H, W, C) → (T, C, H, W) uint8
        arr = np.stack(frames, axis=0)
        rgb_t = torch.from_numpy(arr).permute(0, 3, 1, 2).contiguous()

        wav_path = path.with_suffix(".wav")
        if not wav_path.exists():
            # extract sidecar wav next to mp4
            ffmpeg = shutil.which("ffmpeg")
            if not ffmpeg:
                raise RuntimeError("ffmpeg not found")
            cmd = [
                ffmpeg,
                "-y",
                "-hide_banner",
                "-loglevel",
                "error",
                "-i",
                str(path),
                "-vn",
                "-ac",
                "1",
                "-ar",
                "16000",
                "-c:a",
                "pcm_s16le",
                str(wav_path),
            ]
            proc = subprocess.run(cmd, capture_output=True, text=True, check=False)
            if proc.returncode != 0:
                raise RuntimeError(f"wav extract failed: {proc.stderr[-400:]}")
        wav, sr = sf.read(str(wav_path), dtype="float32")
        if wav.ndim > 1:
            wav = wav.mean(axis=1)
        audio_t = torch.from_numpy(wav).float()
        meta = {
            "video": {"fps": [fps]},
            "audio": {"framerate": [float(sr)]},
        }
        return rgb_t, audio_t, meta

    def score_clip(
        self,
        video_path: Path,
        *,
        v_start_i_sec: float = 0.0,
        offset_sec: float = 0.0,
    ) -> SynchformerWindowScore:
        import torch
        from scripts.train_utils import get_transforms, prepare_inputs

        rgb, audio, meta = self._load_video_audio(Path(video_path))
        item = {
            "video": rgb,
            "audio": audio,
            "meta": meta,
            "path": str(video_path),
            "split": "test",
            "targets": {"v_start_i_sec": float(v_start_i_sec), "offset_sec": float(offset_sec)},
        }
        item = get_transforms(self.cfg, ["test"])["test"](item)
        batch = torch.utils.data.default_collate([item])
        aud, vid, _targets = prepare_inputs(batch, self.device)

        with torch.set_grad_enabled(False):
            with torch.autocast("cuda", enabled=bool(self.cfg.training.use_half_precision) and self.device.type == "cuda"):
                _, logits = self.model(vid, aud)

        probs = torch.softmax(logits, dim=-1)[0]
        pred_idx = int(torch.argmax(probs).item())
        conf = float(probs[pred_idx].item())
        offset_seconds = float(self.grid[pred_idx].item())

        k = min(5, probs.numel())
        topk_vals, topk_idx = torch.topk(probs, k)
        topk = [
            {
                "offset_seconds": float(self.grid[int(i)].item()),
                "confidence": float(p.item()),
                "class": int(i),
            }
            for p, i in zip(topk_vals, topk_idx)
        ]
        return SynchformerWindowScore(
            offset_seconds=offset_seconds,
            confidence=conf,
            offset_class=pred_idx,
            topk=topk,
        )

    def score_timeline(
        self,
        video_path: Path,
        *,
        start_seconds: float = 0.0,
        max_seconds: float | None = 30.0,
        window_seconds: float = 5.0,
        hop_seconds: float = 5.0,
        offset_threshold_seconds: float = 0.2,
        min_confidence: float = 0.25,
        work_dir: Path | None = None,
    ) -> LipsyncResult:
        video_path = Path(video_path)
        duration = probe_duration_seconds(video_path)
        if duration is None:
            raise RuntimeError(f"Could not read duration for {video_path}")

        analysis_start = max(0.0, start_seconds)
        analysis_end = duration if max_seconds is None else min(duration, analysis_start + max_seconds)
        if analysis_end <= analysis_start:
            raise ValueError("Empty analysis range")

        cleanup = False
        if work_dir is None:
            work_dir = Path(tempfile.mkdtemp(prefix="synchformer_"))
            cleanup = True
        else:
            work_dir.mkdir(parents=True, exist_ok=True)

        # Reencode once for the analysis span (Synchformer expects 25fps / 16kHz / 256 side).
        span_path = work_dir / f"{video_path.stem}_synch_span.mp4"
        cut = work_dir / f"{video_path.stem}_raw_span.mp4"
        from video_audit.syncnet_lipsync import extract_clip

        extract_clip(
            video_path,
            cut,
            start_seconds=analysis_start,
            duration_seconds=analysis_end - analysis_start,
            prefer_copy=False,
        )
        reencode_for_synchformer(cut, span_path, vfps=self.vfps, afps=self.afps, in_size=self.in_size)
        # sidecar wav for our loader
        wav_side = span_path.with_suffix(".wav")
        if not wav_side.exists():
            ffmpeg = shutil.which("ffmpeg")
            subprocess.run(
                [
                    ffmpeg or "ffmpeg",
                    "-y",
                    "-hide_banner",
                    "-loglevel",
                    "error",
                    "-i",
                    str(span_path),
                    "-vn",
                    "-ac",
                    "1",
                    "-ar",
                    str(self.afps),
                    "-c:a",
                    "pcm_s16le",
                    str(wav_side),
                ],
                check=False,
            )

        windows: list[TimelineWindow] = []
        events: list[DesyncEvent] = []
        t = 0.0
        span_dur = analysis_end - analysis_start
        idx = 0
        last_error: str | None = None
        try:
            while t < span_dur - 1e-6:
                win_end = min(t + window_seconds, span_dur)
                if win_end - t < max(2.0, window_seconds * 0.5):
                    break
                try:
                    score = self.score_clip(span_path, v_start_i_sec=t, offset_sec=0.0)
                    offset_sec = score.offset_seconds
                    conf = score.confidence
                    quality = "GOOD" if conf >= 0.5 else ("FAIR" if conf >= min_confidence else "POOR")
                    has_face = True
                except Exception as exc:
                    last_error = str(exc)
                    offset_sec = None
                    conf = 0.0
                    quality = "NO_TRACKS"
                    has_face = False

                abs_start = analysis_start + t
                abs_end = analysis_start + win_end
                uncertain = offset_sec is not None and conf < min_confidence
                large = offset_sec is not None and abs(offset_sec) >= offset_threshold_seconds
                desynced = bool(large and not uncertain)

                # Approximate frames @ 25fps for shared schema
                offset_frames = None if offset_sec is None else int(round(offset_sec * self.vfps))
                win = TimelineWindow(
                    index=idx,
                    start_sec=round(abs_start, 3),
                    end_sec=round(abs_end, 3),
                    start_ts=format_ts(abs_start),
                    end_ts=format_ts(abs_end),
                    quality=quality,
                    lse_c=conf,
                    lse_d=0.0 if offset_sec is None else abs(offset_sec),
                    offset_frames=offset_frames,
                    offset_seconds=offset_sec,
                    has_face=has_face,
                    track_count=1 if has_face else 0,
                    desynced=desynced,
                    uncertain=uncertain,
                )
                windows.append(win)

                if large and offset_sec is not None and offset_frames is not None:
                    sign = "audio ahead of visuals" if offset_sec > 0 else "visuals ahead of audio"
                    note = f"|offset|={abs(offset_sec):.2f}s; {sign}"
                    if uncertain:
                        note += "; LOW CONFIDENCE"
                    events.append(
                        DesyncEvent(
                            start_sec=win.start_sec,
                            end_sec=win.end_sec,
                            start_ts=win.start_ts,
                            end_ts=win.end_ts,
                            offset_frames=offset_frames,
                            offset_seconds=offset_sec,
                            confidence=conf,
                            min_distance=abs(offset_sec),
                            quality=quality,
                            note=note,
                        )
                    )

                idx += 1
                t += hop_seconds
        finally:
            if cleanup:
                shutil.rmtree(work_dir, ignore_errors=True)

        if windows:
            scored = [w for w in windows if w.offset_seconds is not None]
            if scored:
                best = max(scored, key=lambda w: w.lse_c)
                lse_c = max(w.lse_c for w in scored)
                lse_d = min(w.lse_d for w in scored)
                best_offset = best.offset_frames
                quality = best.quality
                has_face = any(w.has_face for w in windows)
            else:
                lse_c, lse_d, best_offset, quality, has_face = 0.0, float("inf"), None, "NO_TRACKS", False
        else:
            lse_c, lse_d, best_offset, quality, has_face = 0.0, float("inf"), None, "NO_TRACKS", False

        return LipsyncResult(
            video=str(video_path),
            device=str(self.device),
            has_face=has_face,
            quality=quality,
            lse_c=lse_c,
            lse_d=lse_d,
            best_offset_frames=best_offset,
            tracks=[],
            analysis_start_sec=analysis_start,
            analysis_end_sec=analysis_end,
            windows=windows,
            desync_events=events,
        )
