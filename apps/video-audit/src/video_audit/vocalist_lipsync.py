"""AV lip-sync scoring via MTDVocaLiST (distilled VocaLiST, ICASSP 2024).

Original VocaLiST Drive weights are often unavailable; we use MTDVocaLiST
(https://github.com/xjchenGit/MTDVocaLiST) which matches the same mouth-crop
eval path and reports near-parity accuracy at ~16% of the parameter count.

Requires third_party/MTDVocaLiST + models/pure_MTDVocaLiST.pth.
"""

from __future__ import annotations

import math
import shutil
import subprocess
import sys
import tempfile
from collections.abc import Callable, Sequence
from pathlib import Path
from typing import Any

import cv2
import numpy as np
import soundfile as sf
import torch
from torchaudio.transforms import MelScale

from video_audit.face_yunet import YuNetFaceDetector
from video_audit.syncnet_lipsync import (
    DesyncEvent,
    LipsyncResult,
    TimelineWindow,
    extract_clip,
    format_ts,
    probe_duration_seconds,
)

ROOT = Path(__file__).resolve().parents[2]
DEFAULT_VOCALIST_ROOT = ROOT / "third_party" / "MTDVocaLiST"
DEFAULT_VOCALIST_WEIGHTS = ROOT / "models" / "pure_MTDVocaLiST.pth"
DEFAULT_YUNET = ROOT / "models" / "face_detection_yunet_2023mar.onnx"
MTD_WEIGHTS_URL = (
    "https://github.com/xjchenGit/MTDVocaLiST/releases/download/v1.0/pure_MTDVocaLiST.pth"
)

V_CONTEXT = 5
MEL_STEP_SIZE = 16
FPS = 25.0
SAMPLE_RATE = 16000


def ensure_vocalist_on_path(repo_root: Path) -> Path:
    repo_root = Path(repo_root).resolve()
    if not repo_root.exists():
        raise FileNotFoundError(
            f"MTDVocaLiST checkout missing: {repo_root}\n"
            "Run: git clone --depth 1 https://github.com/xjchenGit/MTDVocaLiST.git third_party/MTDVocaLiST"
        )
    root_str = str(repo_root)
    if root_str not in sys.path:
        sys.path.insert(0, root_str)
    return repo_root


def _extract_audio_wav(video_path: Path, wav_path: Path) -> Path:
    wav_path.parent.mkdir(parents=True, exist_ok=True)
    ffmpeg = shutil.which("ffmpeg")
    if not ffmpeg:
        raise RuntimeError("ffmpeg not found on PATH")
    cmd = [
        ffmpeg,
        "-y",
        "-hide_banner",
        "-loglevel",
        "error",
        "-i",
        str(video_path),
        "-vn",
        "-ac",
        "1",
        "-ar",
        str(SAMPLE_RATE),
        "-c:a",
        "pcm_s16le",
        str(wav_path),
    ]
    proc = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if proc.returncode != 0 or not wav_path.exists():
        raise RuntimeError(f"audio extract failed: {proc.stderr[-800:]}")
    return wav_path


def _largest_face_xyxy(faces: np.ndarray) -> tuple[int, int, int, int] | None:
    if faces.size == 0:
        return None
    areas = faces[:, 2] * faces[:, 3]
    i = int(np.argmax(areas))
    x, y, w, h = faces[i, :4]
    return int(x), int(y), int(x + w), int(y + h)


def _mouth_from_xyxy(
    frame: np.ndarray,
    box: tuple[int, int, int, int],
    *,
    img_size: int = 96,
    pad_ratio: float = 0.1,
) -> tuple[np.ndarray, bool]:
    x1, y1, x2, y2 = box
    h, w = frame.shape[:2]
    pad = int(pad_ratio * max(x2 - x1, y2 - y1))
    x1 = max(0, x1 - pad)
    y1 = max(0, y1 - pad)
    x2 = min(w, x2 + pad)
    y2 = min(h, y2 + pad)
    face = frame[y1:y2, x1:x2]
    if face.size == 0 or (x2 - x1) < 8 or (y2 - y1) < 8:
        return np.zeros((48, img_size, 3), dtype=np.uint8), False
    face = cv2.resize(face, (img_size, img_size), interpolation=cv2.INTER_LINEAR)
    return face[48:, :, :], True


def _mouth_from_frame(
    frame: np.ndarray,
    detector: YuNetFaceDetector,
    *,
    img_size: int = 96,
    roi_xyxy: tuple[int, int, int, int] | None = None,
    prefer_roi: bool = False,
) -> tuple[np.ndarray, bool]:
    """Mouth crop from largest YuNet face, optionally restricted to an ROI.

    When ``prefer_roi`` is True and an ROI is provided, skip YuNet and crop
    the mouth band directly from the track box (much faster for multi-track vote).
    """
    if prefer_roi and roi_xyxy is not None:
        return _mouth_from_xyxy(frame, roi_xyxy, img_size=img_size)

    search = frame
    ox = oy = 0
    if roi_xyxy is not None:
        h, w = frame.shape[:2]
        rx1, ry1, rx2, ry2 = roi_xyxy
        pad = int(0.15 * max(rx2 - rx1, ry2 - ry1))
        rx1 = max(0, rx1 - pad)
        ry1 = max(0, ry1 - pad)
        rx2 = min(w, rx2 + pad)
        ry2 = min(h, ry2 + pad)
        if rx2 - rx1 < 16 or ry2 - ry1 < 16:
            return np.zeros((48, img_size, 3), dtype=np.uint8), False
        search = frame[ry1:ry2, rx1:rx2]
        ox, oy = rx1, ry1

    faces = detector.detect(search)
    box = _largest_face_xyxy(faces)
    if box is None:
        # Fall back to ROI itself when YuNet finds nothing inside the track box.
        if roi_xyxy is not None:
            return _mouth_from_xyxy(frame, roi_xyxy, img_size=img_size)
        return np.zeros((48, img_size, 3), dtype=np.uint8), False
    x1, y1, x2, y2 = box
    return _mouth_from_xyxy(
        frame,
        (x1 + ox, y1 + oy, x2 + ox, y2 + oy),
        img_size=img_size,
    )


def _face_box_in_frame(
    frame: np.ndarray,
    detector: YuNetFaceDetector,
    roi_xyxy: tuple[int, int, int, int] | None,
) -> tuple[int, int, int, int] | None:
    """Largest YuNet face (global xyxy), searching only inside ``roi_xyxy`` if given."""
    search = frame
    ox = oy = 0
    if roi_xyxy is not None:
        h, w = frame.shape[:2]
        rx1, ry1, rx2, ry2 = roi_xyxy
        pad = int(0.15 * max(rx2 - rx1, ry2 - ry1))
        rx1 = max(0, rx1 - pad)
        ry1 = max(0, ry1 - pad)
        rx2 = min(w, rx2 + pad)
        ry2 = min(h, ry2 + pad)
        if rx2 - rx1 < 16 or ry2 - ry1 < 16:
            return None
        search = frame[ry1:ry2, rx1:rx2]
        ox, oy = rx1, ry1
    box = _largest_face_xyxy(detector.detect(search))
    if box is None:
        return None
    x1, y1, x2, y2 = box
    return x1 + ox, y1 + oy, x2 + ox, y2 + oy


def _crop_for_box(
    frame: np.ndarray,
    box: tuple[int, int, int, int] | None,
    roi_xyxy: tuple[int, int, int, int] | None,
    img_size: int,
) -> tuple[np.ndarray, bool]:
    if box is not None:
        return _mouth_from_xyxy(frame, box, img_size=img_size)
    if roi_xyxy is not None:
        return _mouth_from_xyxy(frame, roi_xyxy, img_size=img_size)
    return np.zeros((48, img_size, 3), dtype=np.uint8), False


def _lerp_box(
    a: tuple[int, int, int, int] | None,
    b: tuple[int, int, int, int] | None,
    t: float,
) -> tuple[int, int, int, int] | None:
    if a is None or b is None:
        return a if b is None else b
    return tuple(int(round(p + (q - p) * t)) for p, q in zip(a, b))  # type: ignore[return-value]


def extract_mouth_crops(
    video_path: Path,
    detector: YuNetFaceDetector,
    *,
    img_size: int = 96,
    start_sec: float = 0.0,
    end_sec: float | None = None,
    roi_provider: Callable[[float], Sequence[float] | None] | None = None,
    prefer_roi: bool = False,
    target_fps: float = FPS,
    detect_every: int = 1,
) -> tuple[list[np.ndarray], bool]:
    """Return list of BGR mouth crops (48x96) at ``target_fps``; missing faces → empty crop.

    ``roi_provider(t) -> (x1,y1,x2,y2) | None`` optionally restricts face search
    to a person track box at time ``t``.

    ``detect_every=K`` runs YuNet on every Kth output crop only and linearly
    interpolates the face box for the crops in between (K=1: detect every crop).
    """
    cap = cv2.VideoCapture(str(video_path))
    if not cap.isOpened():
        raise RuntimeError(f"Cannot open video: {video_path}")

    src_fps = float(cap.get(cv2.CAP_PROP_FPS) or FPS)
    take_fps = max(1.0, float(target_fps))
    if start_sec > 0:
        cap.set(cv2.CAP_PROP_POS_MSEC, start_sec * 1000.0)

    frame_interval = max(src_fps / take_fps, 1e-6)
    k = 1 if prefer_roi else max(1, int(detect_every))
    crops: list[np.ndarray | None] = []
    # frames waiting for the next detection: (crop_index, frame, roi)
    pending: list[tuple[int, np.ndarray, tuple[int, int, int, int] | None]] = []
    prev_box: tuple[int, int, int, int] | None = None
    prev_ci = -1
    frame_idx = 0
    next_take = 0.0
    had_face = False
    abs_t0 = start_sec

    def _put(ci: int, fr: np.ndarray, roi, box) -> None:
        nonlocal had_face
        mouth, ok_face = _crop_for_box(fr, box, roi, img_size)
        crops[ci] = mouth
        had_face = had_face or ok_face

    while True:
        ok, frame = cap.read()
        if not ok:
            break
        t = abs_t0 + (frame_idx / src_fps)
        if end_sec is not None and t >= end_sec - 1e-6:
            break
        if frame_idx + 1e-6 < next_take:
            frame_idx += 1
            continue
        next_take += frame_interval
        frame_idx += 1

        roi = None
        if roi_provider is not None:
            raw = roi_provider(t)
            if raw is not None:
                roi = tuple(int(v) for v in raw)  # type: ignore[assignment]

        ci = len(crops)
        crops.append(None)
        if prefer_roi and roi is not None:
            _put(ci, frame, roi, roi)
            continue
        if ci % k != 0:
            pending.append((ci, frame, roi))
            continue

        box = _face_box_in_frame(frame, detector, roi)
        for pci, pframe, proi in pending:
            span = max(1, ci - prev_ci)
            _put(pci, pframe, proi, _lerp_box(prev_box, box, (pci - prev_ci) / span))
        pending.clear()
        _put(ci, frame, roi, box)
        prev_box, prev_ci = box, ci

    for pci, pframe, proi in pending:  # tail: hold last detection
        _put(pci, pframe, proi, prev_box)

    cap.release()
    return [c for c in crops if c is not None], had_face


def _normalize_track_box_samples(
    track_boxes: list[dict[str, Any]],
) -> list[dict[str, Any]]:
    """Accept either flat ``{time_sec, track_id, xyxy}`` rows or sample dicts with boxes."""
    if not track_boxes:
        return []
    first = track_boxes[0]
    if "boxes" in first or ("track_ids" in first and "time_sec" in first):
        out: list[dict[str, Any]] = []
        for s in track_boxes:
            boxes = s.get("boxes")
            if boxes is None and s.get("track_ids"):
                boxes = [{"track_id": tid, "xyxy": None} for tid in s["track_ids"]]
            out.append(
                {
                    "time_sec": float(s["time_sec"]),
                    "boxes": [
                        {
                            "track_id": int(b["track_id"]),
                            "xyxy": None
                            if b.get("xyxy") is None
                            else [float(v) for v in b["xyxy"]],
                        }
                        for b in (boxes or [])
                    ],
                }
            )
        return sorted(out, key=lambda s: s["time_sec"])

    # Flat rows → group by time.
    by_t: dict[float, list[dict[str, Any]]] = {}
    for row in track_boxes:
        t = round(float(row["time_sec"]), 3)
        by_t.setdefault(t, []).append(
            {
                "track_id": int(row["track_id"]),
                "xyxy": None
                if row.get("xyxy") is None
                else [float(v) for v in row["xyxy"]],
            }
        )
    return [
        {"time_sec": t, "boxes": boxes}
        for t, boxes in sorted(by_t.items(), key=lambda kv: kv[0])
    ]


def _lookup_track_xyxy(
    samples: list[dict[str, Any]],
    t: float,
    track_id: int,
) -> Sequence[float] | None:
    if not samples:
        return None
    # Nearest sample in time.
    best = min(samples, key=lambda s: abs(float(s["time_sec"]) - t))
    if abs(float(best["time_sec"]) - t) > 1.5:
        return None
    for b in best.get("boxes") or []:
        if int(b["track_id"]) == int(track_id) and b.get("xyxy") is not None:
            return b["xyxy"]
    return None


def _track_presence_during(
    segments: list[dict],
    samples: list[dict[str, Any]],
) -> dict[int, float]:
    """Approximate seconds each track is visible during the given segments."""
    if not samples or not segments:
        return {}
    # Infer sample period from spacing.
    times = [float(s["time_sec"]) for s in samples]
    if len(times) >= 2:
        period = float(np.median(np.diff(times)))
    else:
        period = 1.0
    period = max(period, 0.05)

    presence: dict[int, float] = {}
    for s in samples:
        t = float(s["time_sec"])
        in_seg = any(float(seg["start"]) <= t <= float(seg["end"]) for seg in segments)
        if not in_seg:
            continue
        for b in s.get("boxes") or []:
            tid = int(b["track_id"])
            presence[tid] = presence.get(tid, 0.0) + period
    return presence


def _patch_fast_make_positions() -> None:
    """Sync-free ``make_positions`` for the vendored transformer.

    The original does ``positions[mask]`` + ``masked_scatter_`` (device sync per
    call). ``torch.where(mask, positions, tensor)`` yields identical values.
    """
    import sys

    def _fast(tensor, padding_idx, left_pad):
        max_pos = padding_idx + 1 + tensor.size(1)
        rng = torch.arange(padding_idx + 1, max_pos, device=tensor.device, dtype=tensor.dtype)
        mask = tensor.ne(padding_idx)
        positions = rng[: tensor.size(1)].expand_as(tensor)
        if left_pad:
            positions = positions - mask.size(1) + mask.long().sum(dim=1).unsqueeze(1)
        return torch.where(mask, positions, tensor).long()

    for name, mod in list(sys.modules.items()):
        if name.endswith("transformer_encoder_all") or name.endswith(".transformer_encoder"):
            if hasattr(mod, "make_positions"):
                mod.make_positions = _fast


class VocalistAuditor:
    def __init__(
        self,
        *,
        weights: Path | None = None,
        repo_root: Path | None = None,
        yunet: Path | None = None,
        device: str = "cuda",
        v_shift: int = 15,
        detect_every: int = 1,
    ) -> None:
        self.repo_root = ensure_vocalist_on_path(repo_root or DEFAULT_VOCALIST_ROOT)
        weights = Path(weights or DEFAULT_VOCALIST_WEIGHTS)
        if not weights.exists():
            raise FileNotFoundError(
                f"MTDVocaLiST weights missing: {weights}\n"
                f"Download: {MTD_WEIGHTS_URL}\n"
                "Or run: .\\scripts\\setup_lipsync_alt.ps1"
            )
        yunet = Path(yunet or DEFAULT_YUNET)
        if not yunet.exists():
            raise FileNotFoundError(f"YuNet missing: {yunet}")

        from hparams import hparams
        from models.student_thin_200_all import SyncTransformer

        self.hparams = hparams
        self.v_shift = int(v_shift)
        self.detect_every = max(1, int(detect_every))
        _patch_fast_make_positions()
        self.device = torch.device(
            device if (device.startswith("cuda") and torch.cuda.is_available()) else "cpu"
        )
        self.detector = YuNetFaceDetector(yunet, conf_threshold=0.55)

        self.model = SyncTransformer(d_model=200).to(self.device)
        ckpt = torch.load(str(weights), map_location="cpu", weights_only=False)
        state = ckpt["state_dict"] if isinstance(ckpt, dict) and "state_dict" in ckpt else ckpt
        self.model.load_state_dict(state)
        self.model.eval()

        top_db = -hparams.min_level_db
        self.min_level = float(np.exp(top_db / -20 * np.log(10)))
        self.top_db = top_db
        self.melscale = MelScale(
            n_mels=hparams.num_mels,
            sample_rate=hparams.sample_rate,
            f_min=hparams.fmin,
            f_max=hparams.fmax,
            n_stft=hparams.n_stft,
            norm="slaney",
            mel_scale="slaney",
        )

    def _mel_from_wav(self, wav: np.ndarray) -> torch.Tensor:
        hp = self.hparams
        aud = torch.FloatTensor(wav)
        spec = torch.stft(
            aud,
            n_fft=hp.n_fft,
            hop_length=hp.hop_size,
            win_length=hp.win_size,
            window=torch.hann_window(hp.win_size),
            return_complex=True,
        )
        melspec = self.melscale(torch.abs(spec.detach().clone()).float())
        melspec_tr1 = (20 * torch.log10(torch.clamp(melspec, min=self.min_level))) - hp.ref_level_db
        normalized = torch.clip(
            (2 * hp.max_abs_value) * ((melspec_tr1 + self.top_db) / self.top_db) - hp.max_abs_value,
            -hp.max_abs_value,
            hp.max_abs_value,
        )
        return normalized.unsqueeze(0)  # (1, n_mels, T)

    def _calc_pdist(
        self,
        feat_v: torch.Tensor,
        feat_a: torch.Tensor,
        *,
        forward_batch: int = 64,
    ) -> torch.Tensor:
        """Batched SyncNet-style offset search. Returns (N, 2*v_shift+1) scores."""
        win_size = self.v_shift * 2 + 1
        feat_v = feat_v.to(self.device, non_blocking=True)
        feat_a = feat_a.to(self.device, non_blocking=True)
        feat2p = (
            torch.nn.functional.pad(feat_a.permute(1, 2, 3, 0).contiguous(), (self.v_shift, self.v_shift))
            .permute(3, 0, 1, 2)
            .contiguous()
        )
        num_rows = int(feat_v.shape[0])
        dist_rows: list[torch.Tensor] = []
        # Process several temporal positions per forward when GPU allows
        # Each position expands to win_size samples.
        pos_batch = max(1, forward_batch // win_size)
        for i0 in range(0, num_rows, pos_batch):
            i1 = min(num_rows, i0 + pos_batch)
            vids = []
            auds = []
            for i in range(i0, i1):
                vids.append(feat_v[i].unsqueeze(0).expand(win_size, -1, -1, -1))
                auds.append(feat2p[i : i + win_size])
            vid_b = torch.cat(vids, dim=0)
            aud_b = torch.cat(auds, dim=0)
            out = self.model(vid_b, aud_b)
            raw = out[0] if isinstance(out, tuple) else out
            raw = raw.view(i1 - i0, win_size)
            dist_rows.append(raw)
        dist_tensor = torch.cat(dist_rows, dim=0)
        # Mask invalid edge alignments
        for i in range(num_rows):
            if i < self.v_shift:
                dist_tensor[i, : self.v_shift - i] = -1000.0
            if i >= num_rows - self.v_shift:
                dist_tensor[i, self.v_shift + num_rows - i :] = -1000.0
        return dist_tensor.detach().cpu()

    def _score_crops_wav(self, crops: list[np.ndarray], wav: np.ndarray) -> dict:
        if len(crops) < V_CONTEXT + 2:
            return {
                "has_face": False,
                "offset_frames": None,
                "offset_seconds": None,
                "confidence": 0.0,
                "quality": "NO_FACE",
            }
        lastframe = min(len(crops), math.floor(len(wav) / 640)) - V_CONTEXT
        if lastframe < 2:
            return {
                "has_face": True,
                "offset_frames": None,
                "offset_seconds": None,
                "confidence": 0.0,
                "quality": "NO_TRACKS",
            }

        frames = [img.astype(np.float32) / 255.0 for img in crops[: lastframe + V_CONTEXT]]
        mel = self._mel_from_wav(wav)
        im_batch = []
        cc_batch = []
        for vframe in range(lastframe):
            window = frames[vframe : vframe + V_CONTEXT]
            vid = np.concatenate(window, axis=2).transpose(2, 0, 1)  # (15, 48, 96)
            im_batch.append(torch.from_numpy(vid.copy()))
            mel_start = int(80.0 * (vframe / float(FPS)))
            cc_batch.append(mel[:, :, mel_start : mel_start + MEL_STEP_SIZE])
        lim_in = torch.stack(im_batch, 0)
        lcc_in = torch.stack(cc_batch, 0)

        with torch.no_grad():
            dist_tensor = self._calc_pdist(lim_in, lcc_in)
        offsets = self.v_shift - torch.argmax(dist_tensor, dim=1)
        confs = torch.amax(dist_tensor, dim=1)
        offset_frames = int(torch.median(offsets.float()).round().item())
        confidence = float(torch.median(confs).item())
        if confidence > 2.0:
            quality = "GOOD"
        elif confidence > 0.0:
            quality = "FAIR"
        else:
            quality = "POOR"
        return {
            "has_face": True,
            "offset_frames": offset_frames,
            "offset_seconds": offset_frames / FPS,
            "confidence": confidence,
            "quality": quality,
            "num_windows": int(lastframe),
        }

    def score_clip(
        self,
        video_path: Path,
        *,
        work_dir: Path | None = None,
        wav: np.ndarray | None = None,
        start_sec: float = 0.0,
        end_sec: float | None = None,
    ) -> dict:
        cleanup = False
        if work_dir is None:
            work_dir = Path(tempfile.mkdtemp(prefix="vocalist_"))
            cleanup = True
        else:
            work_dir.mkdir(parents=True, exist_ok=True)

        try:
            if wav is None:
                wav_path = work_dir / "audio.wav"
                _extract_audio_wav(video_path, wav_path)
                wav_arr, sr = sf.read(str(wav_path), dtype="float32")
                if wav_arr.ndim > 1:
                    wav_arr = wav_arr.mean(axis=1)
                if sr != SAMPLE_RATE:
                    raise RuntimeError(f"expected {SAMPLE_RATE}Hz audio, got {sr}")
                # If scoring a subrange of a full-video wav, slice it.
                if start_sec > 0 or end_sec is not None:
                    a0 = int(round(start_sec * SAMPLE_RATE))
                    a1 = int(round((end_sec if end_sec is not None else (len(wav_arr) / SAMPLE_RATE)) * SAMPLE_RATE))
                    wav_arr = wav_arr[a0:a1]
            else:
                wav_arr = wav

            crops, has_face = extract_mouth_crops(
                video_path,
                self.detector,
                start_sec=start_sec,
                end_sec=end_sec,
                detect_every=self.detect_every,
                )
            if not has_face:
                return {
                    "has_face": False,
                    "offset_frames": None,
                    "offset_seconds": None,
                    "confidence": 0.0,
                    "quality": "NO_FACE",
                }
            return self._score_crops_wav(crops, wav_arr)
        finally:
            if cleanup:
                shutil.rmtree(work_dir, ignore_errors=True)

    def score_tracks(
        self,
        video_path: Path,
        segments: list[dict],
        track_boxes: list[dict[str, Any]],
        *,
        wav: np.ndarray | None = None,
        wav_path: Path | None = None,
        max_tracks: int = 4,
        min_seconds: float = 0.4,
        merge_gap_sec: float = 0.75,
        min_confidence: float = 0.0,
        max_vote_segments: int = 12,
        max_score_seconds: float = 5.0,
    ) -> dict[str, Any]:
        """Score each person track during applicant speech; pick primary by lipsync.

        Vote uses the longest ``max_vote_segments`` turns across candidate tracks,
        then re-scores those same segments for the winning primary track.
        Each segment is scored on at most ``max_score_seconds`` of audio/video.
        """
        video_path = Path(video_path)
        samples = _normalize_track_box_samples(track_boxes)
        track_presence = _track_presence_during(segments, samples)
        ranked = sorted(track_presence.items(), key=lambda kv: kv[1], reverse=True)
        candidate_ids = [tid for tid, _ in ranked[: max(1, max_tracks)]]
        if not candidate_ids and samples:
            counts: dict[int, int] = {}
            for s in samples:
                for b in s.get("boxes") or []:
                    tid = int(b["track_id"])
                    counts[tid] = counts.get(tid, 0) + 1
            candidate_ids = [
                tid
                for tid, _ in sorted(counts.items(), key=lambda kv: kv[1], reverse=True)[
                    : max(1, max_tracks)
                ]
            ]

        ordered = sorted(segments, key=lambda s: float(s["start"]))
        merged: list[dict] = []
        for s in ordered:
            start, end = float(s["start"]), float(s["end"])
            if merged and start - merged[-1]["end"] <= merge_gap_sec:
                merged[-1]["end"] = max(merged[-1]["end"], end)
            else:
                merged.append({"start": start, "end": end})
        usable = [s for s in merged if (s["end"] - s["start"]) >= min_seconds]
        vote_segs = sorted(
            usable, key=lambda s: (s["end"] - s["start"]), reverse=True
        )[: max(1, max_vote_segments)]
        vote_segs = sorted(vote_segs, key=lambda s: s["start"])

        work_dir = Path(tempfile.mkdtemp(prefix="vocalist_tracks_"))
        try:
            if wav is not None:
                full_wav = wav
                if full_wav.ndim > 1:
                    full_wav = full_wav.mean(axis=1)
            else:
                src = Path(wav_path) if wav_path else work_dir / "full.wav"
                if wav_path is None or not src.exists():
                    _extract_audio_wav(video_path, src)
                full_wav, file_sr = sf.read(str(src), dtype="float32")
                if full_wav.ndim > 1:
                    full_wav = full_wav.mean(axis=1)
                if int(file_sr) != SAMPLE_RATE:
                    raise RuntimeError(f"expected {SAMPLE_RATE}Hz, got {file_sr}")

            def _score_one(seg: dict, tid: int, index: int) -> dict[str, Any]:
                start = float(seg["start"])
                end = float(seg["end"])
                score_end = (
                    end
                    if max_score_seconds is None or max_score_seconds <= 0
                    else min(end, start + float(max_score_seconds))
                )
                a0 = int(round(start * SAMPLE_RATE))
                a1 = int(round(score_end * SAMPLE_RATE))
                wav_slice = full_wav[a0:a1]

                def _roi(t: float, _tid: int = tid) -> Sequence[float] | None:
                    return _lookup_track_xyxy(samples, t, _tid)

                crops, has_face = extract_mouth_crops(
                    video_path,
                    self.detector,
                    start_sec=start,
                    end_sec=score_end,
                    roi_provider=_roi,
                    detect_every=self.detect_every,
                )
                if not has_face:
                    score = {
                        "has_face": False,
                        "offset_frames": None,
                        "offset_seconds": None,
                        "confidence": 0.0,
                        "quality": "NO_FACE",
                    }
                else:
                    score = self._score_crops_wav(crops, wav_slice)
                return {
                    "index": index,
                    "track_id": tid,
                    "start_sec": round(start, 3),
                    "end_sec": round(end, 3),
                    "scored_end_sec": round(score_end, 3),
                    "duration_sec": round(end - start, 3),
                    **score,
                }

            # Phase 1: multi-track vote on longest segments only.
            track_scores: dict[int, list[dict[str, Any]]] = {
                tid: [] for tid in candidate_ids
            }
            total_vote = max(1, len(vote_segs) * max(1, len(candidate_ids)))
            done = 0
            print(
                f"[vocalist] vote: {len(vote_segs)}/{len(usable)} segments × "
                f"{len(candidate_ids)} tracks ({total_vote} jobs)"
            )
            for i, seg in enumerate(vote_segs):
                for tid in candidate_ids:
                    row = _score_one(seg, tid, i)
                    track_scores[tid].append(row)
                    done += 1
                    if done == 1 or done % 5 == 0 or done == total_vote:
                        print(
                            f"[vocalist] vote {done}/{total_vote} "
                            f"track={tid} quality={row.get('quality')} "
                            f"conf={float(row.get('confidence') or 0):.2f}"
                        )

            weighted: dict[int, float] = {}
            weight_sum: dict[int, float] = {}
            for tid, results in track_scores.items():
                w_sum = 0.0
                c_sum = 0.0
                for r in results:
                    if r.get("offset_frames") is None:
                        continue
                    conf = float(r.get("confidence") or 0.0)
                    if conf < min_confidence:
                        continue
                    dur = float(r["duration_sec"])
                    w_sum += dur
                    c_sum += conf * dur
                weighted[tid] = (c_sum / w_sum) if w_sum > 0 else 0.0
                weight_sum[tid] = w_sum

            primary_id: int | None = None
            selection_reason = "none"
            if any(weight_sum.get(tid, 0.0) > 0 for tid in candidate_ids):
                primary_id = max(
                    candidate_ids,
                    key=lambda tid: (weighted.get(tid, 0.0), weight_sum.get(tid, 0.0)),
                )
                selection_reason = "lipsync_vote"
            elif track_presence:
                primary_id = max(track_presence, key=track_presence.get)
                selection_reason = "most_present_fallback"
            elif candidate_ids:
                primary_id = candidate_ids[0]
                selection_reason = "first_candidate_fallback"

            # Phase 2: lipsync audit on the same vote segments for primary only.
            primary_results: list[dict[str, Any]] = []
            if primary_id is not None and vote_segs:
                print(
                    f"[vocalist] primary track={primary_id}: "
                    f"scoring {len(vote_segs)} segments "
                    f"(cap={max_score_seconds}s each)"
                )
                for i, seg in enumerate(vote_segs):
                    row = _score_one(seg, primary_id, i)
                    primary_results.append(row)
                    print(
                        f"[vocalist] primary {i + 1}/{len(vote_segs)} "
                        f"quality={row.get('quality')} "
                        f"conf={float(row.get('confidence') or 0):.2f}"
                    )

            desync_events = []
            for r in primary_results:
                off = r.get("offset_frames")
                conf = float(r.get("confidence") or 0.0)
                if off is None:
                    continue
                if abs(int(off)) >= 3 and conf >= min_confidence:
                    desync_events.append(
                        {
                            "start_sec": r["start_sec"],
                            "end_sec": r["end_sec"],
                            "offset_frames": int(off),
                            "offset_seconds": float(off) / FPS,
                            "confidence": conf,
                            "quality": r.get("quality"),
                        }
                    )

            return {
                "video": str(video_path),
                "primary_track_id": primary_id,
                "selection_reason": selection_reason,
                "candidate_track_ids": candidate_ids,
                "track_presence_sec": {
                    str(k): round(v, 3) for k, v in track_presence.items()
                },
                "weighted_confidence": {
                    str(k): round(v, 4) for k, v in weighted.items()
                },
                "vote_segments": len(vote_segs),
                "scored_segments": len(usable),
                "primary_results": primary_results,
                "per_track_results": {str(k): v for k, v in track_scores.items()},
                "desync_events": desync_events,
            }
        finally:
            shutil.rmtree(work_dir, ignore_errors=True)

    def score_speaker_segments(
        self,
        video_path: Path,
        segments: list[dict],
        *,
        wav: np.ndarray | None = None,
        wav_path: Path | None = None,
        min_seconds: float = 0.4,
        merge_gap_sec: float = 0.75,
        hop_frames: int = 1,
        roi_provider: Callable[[float], Sequence[float] | None] | None = None,
        prefer_roi: bool = False,
        offset_threshold_frames: int = 3,
        min_confidence: float = 0.0,
    ) -> dict:
        """Score only speech segments (no padding). Skips turns shorter than min_seconds.

        Matches docs/mtdvocalist-pipeline.md SPEAKER-gated path:
        - merge nearby turns, drop short turns (no pad)
        - one WAV + seek-only mouth crops @ 25 fps
        - batched GPU offset search (``v_shift`` from auditor init; session uses 5)
        """
        video_path = Path(video_path)
        ordered = sorted(segments, key=lambda s: float(s["start"]))
        merged: list[dict] = []
        for s in ordered:
            start, end = float(s["start"]), float(s["end"])
            if merged and start - merged[-1]["end"] <= merge_gap_sec:
                merged[-1]["end"] = max(merged[-1]["end"], end)
            else:
                merged.append({"start": start, "end": end})

        usable = [s for s in merged if (s["end"] - s["start"]) >= min_seconds]
        skipped = [s for s in merged if (s["end"] - s["start"]) < min_seconds]

        work_dir = Path(tempfile.mkdtemp(prefix="vocalist_spk_"))
        cleanup_wav = False
        try:
            if wav is not None:
                full_wav = wav
                if full_wav.ndim > 1:
                    full_wav = full_wav.mean(axis=1)
            else:
                src = Path(wav_path) if wav_path else work_dir / "full.wav"
                if wav_path is None or not src.exists():
                    _extract_audio_wav(video_path, src)
                    cleanup_wav = wav_path is None
                full_wav, sr = sf.read(str(src), dtype="float32")
                if full_wav.ndim > 1:
                    full_wav = full_wav.mean(axis=1)
                if int(sr) != SAMPLE_RATE:
                    raise RuntimeError(f"expected {SAMPLE_RATE}Hz, got {sr}")

            print(
                f"[vocalist] speaker-gated: {len(usable)} turns "
                f"(skip_short={len(skipped)}, v_shift={self.v_shift}, "
                f"prefer_roi={prefer_roi})"
            )
            results = []
            for i, s in enumerate(usable):
                a0 = int(round(s["start"] * SAMPLE_RATE))
                a1 = int(round(s["end"] * SAMPLE_RATE))
                wav_slice = full_wav[a0:a1]
                crops, has_face = extract_mouth_crops(
                    video_path,
                    self.detector,
                    start_sec=s["start"],
                    end_sec=s["end"],
                    roi_provider=roi_provider,
                    prefer_roi=prefer_roi,
                    target_fps=FPS,
                    detect_every=self.detect_every,
                )
                if hop_frames > 1 and crops:
                    crops = crops[::hop_frames]
                if not has_face:
                    score = {
                        "has_face": False,
                        "offset_frames": None,
                        "offset_seconds": None,
                        "confidence": 0.0,
                        "quality": "NO_FACE",
                    }
                else:
                    score = self._score_crops_wav(crops, wav_slice)
                results.append(
                    {
                        "index": i,
                        "start_sec": round(s["start"], 3),
                        "end_sec": round(s["end"], 3),
                        "start_ts": format_ts(s["start"]),
                        "end_ts": format_ts(s["end"]),
                        "duration_sec": round(s["end"] - s["start"], 3),
                        **score,
                    }
                )
                if (i + 1) == 1 or (i + 1) % 5 == 0 or (i + 1) == len(usable):
                    print(
                        f"[vocalist] {i + 1}/{len(usable)} "
                        f"{format_ts(s['start'])}-{format_ts(s['end'])} "
                        f"quality={score.get('quality')} "
                        f"conf={float(score.get('confidence') or 0):.2f} "
                        f"off={score.get('offset_frames')}"
                    )

            speech_sec = sum(s["end"] - s["start"] for s in usable)
            scored = [r for r in results if r.get("offset_frames") is not None]
            desync_events = []
            for r in scored:
                off = int(r["offset_frames"])
                conf = float(r.get("confidence") or 0.0)
                if abs(off) >= offset_threshold_frames and conf >= min_confidence:
                    desync_events.append(
                        {
                            "start_sec": r["start_sec"],
                            "end_sec": r["end_sec"],
                            "offset_frames": off,
                            "offset_seconds": off / FPS,
                            "confidence": conf,
                            "quality": r.get("quality"),
                        }
                    )
            summary = {
                "video": str(video_path),
                "mode": "speaker_gated",
                "v_shift": self.v_shift,
                "merged_segments": len(merged),
                "skipped_short": len(skipped),
                "min_seconds": min_seconds,
                "scored_segments": len(usable),
                "speech_sec": round(speech_sec, 3),
                "windows_ok": len(scored),
                "median_offset_frames": None,
                "median_offset_seconds": None,
                "median_confidence": None,
                "desync_events": desync_events,
                "skipped": [
                    {
                        "start": round(s["start"], 3),
                        "end": round(s["end"], 3),
                        "dur": round(s["end"] - s["start"], 3),
                    }
                    for s in skipped
                ],
                "results": results,
            }
            if scored:
                offs = sorted(int(r["offset_frames"]) for r in scored)
                confs = sorted(float(r.get("confidence") or 0.0) for r in scored)
                mid = offs[len(offs) // 2]
                summary["median_offset_frames"] = mid
                summary["median_offset_seconds"] = round(mid / FPS, 3)
                summary["median_confidence"] = round(confs[len(confs) // 2], 4)
            return summary
        finally:
            if cleanup_wav:
                shutil.rmtree(work_dir, ignore_errors=True)
            else:
                shutil.rmtree(work_dir, ignore_errors=True)

    def score_timeline(
        self,
        video_path: Path,
        *,
        start_seconds: float = 0.0,
        max_seconds: float | None = 30.0,
        window_seconds: float = 5.0,
        hop_seconds: float = 5.0,
        offset_threshold_frames: int = 3,
        min_confidence: float = 0.0,
        work_dir: Path | None = None,
    ) -> LipsyncResult:
        video_path = Path(video_path)
        duration = probe_duration_seconds(video_path)
        if duration is None:
            raise RuntimeError(f"Could not read duration for {video_path}")

        analysis_start = max(0.0, start_seconds)
        analysis_end = duration if max_seconds is None else min(duration, analysis_start + max_seconds)

        cleanup = False
        if work_dir is None:
            work_dir = Path(tempfile.mkdtemp(prefix="vocalist_tl_"))
            cleanup = True
        else:
            work_dir.mkdir(parents=True, exist_ok=True)

        windows: list[TimelineWindow] = []
        events: list[DesyncEvent] = []
        t = analysis_start
        idx = 0
        try:
            while t < analysis_end - 1e-6:
                win_end = min(t + window_seconds, analysis_end)
                if win_end - t < max(2.0, window_seconds * 0.5):
                    break
                clip_path = work_dir / f"win_{idx:04d}.mp4"
                extract_clip(
                    video_path,
                    clip_path,
                    start_seconds=t,
                    duration_seconds=win_end - t,
                    prefer_copy=False,
                )
                try:
                    score = self.score_clip(clip_path, work_dir=work_dir / f"score_{idx:04d}")
                except Exception:
                    score = {
                        "has_face": False,
                        "offset_frames": None,
                        "offset_seconds": None,
                        "confidence": 0.0,
                        "quality": "NO_TRACKS",
                    }

                off = score.get("offset_frames")
                conf = float(score.get("confidence") or 0.0)
                quality = str(score.get("quality") or "NO_TRACKS")
                has_face = bool(score.get("has_face"))
                uncertain = off is not None and conf < min_confidence
                large = off is not None and abs(int(off)) >= offset_threshold_frames
                desynced = bool(large and not uncertain)

                win = TimelineWindow(
                    index=idx,
                    start_sec=round(t, 3),
                    end_sec=round(win_end, 3),
                    start_ts=format_ts(t),
                    end_ts=format_ts(win_end),
                    quality=quality,
                    lse_c=conf,
                    lse_d=0.0 if off is None else abs(float(off)) / FPS,
                    offset_frames=None if off is None else int(off),
                    offset_seconds=None if off is None else float(off) / FPS,
                    has_face=has_face,
                    track_count=1 if has_face else 0,
                    desynced=desynced,
                    uncertain=uncertain,
                )
                windows.append(win)

                if large and off is not None:
                    sign = "audio ahead of mouth" if int(off) > 0 else "mouth ahead of audio"
                    note = f"|offset|={abs(int(off))}f ({abs(int(off))/FPS:.2f}s); {sign}"
                    if uncertain:
                        note += "; LOW CONFIDENCE"
                    events.append(
                        DesyncEvent(
                            start_sec=win.start_sec,
                            end_sec=win.end_sec,
                            start_ts=win.start_ts,
                            end_ts=win.end_ts,
                            offset_frames=int(off),
                            offset_seconds=float(off) / FPS,
                            confidence=conf,
                            min_distance=abs(float(off)) / FPS,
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
            scored = [w for w in windows if w.offset_frames is not None]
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
