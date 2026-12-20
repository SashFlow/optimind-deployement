"""Local speaker diarization via pyannote community-1."""

from __future__ import annotations

import contextlib
import json
import os
import subprocess
import time
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import Any

import torch

DEFAULT_MODEL = "pyannote/speaker-diarization-community-1"


@dataclass
class DiarizationSegment:
    start: float
    end: float
    speaker: str


@dataclass
class DiarizationResult:
    video: str
    audio: str
    model: str
    device: str
    num_speakers: int
    segments: list[DiarizationSegment]
    exclusive_segments: list[DiarizationSegment]

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


def load_dotenv(path: Path | None = None) -> None:
    """Load KEY=VALUE pairs from a .env file into os.environ (no overwrite)."""
    env_path = path or Path(__file__).resolve().parents[2] / ".env"
    if not env_path.is_file():
        return
    for raw in env_path.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, _, value = line.partition("=")
        key = key.strip()
        value = value.strip().strip("'").strip('"')
        if key and key not in os.environ:
            os.environ[key] = value


def resolve_hf_token(explicit: str | None = None) -> str | None:
    if explicit:
        return explicit
    load_dotenv()
    for key in ("HF_TOKEN", "HUGGINGFACE_TOKEN", "HUGGING_FACE_HUB_TOKEN"):
        value = os.environ.get(key)
        if value:
            return value
    try:
        from huggingface_hub import get_token

        return get_token()
    except Exception:
        return None


def has_audio_stream(video_path: Path) -> bool:
    cmd = [
        "ffprobe",
        "-v",
        "error",
        "-select_streams",
        "a",
        "-show_entries",
        "stream=codec_type",
        "-of",
        "csv=p=0",
        str(video_path),
    ]
    proc = subprocess.run(cmd, capture_output=True, text=True, check=False)
    return bool(proc.stdout.strip())


def extract_audio_wav(
    video_path: Path,
    wav_path: Path,
    sample_rate: int = 16000,
) -> Path:
    """Extract mono 16 kHz WAV for pyannote (ffmpeg)."""
    wav_path.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        "ffmpeg",
        "-y",
        "-i",
        str(video_path),
        "-vn",
        "-ac",
        "1",
        "-ar",
        str(sample_rate),
        "-c:a",
        "pcm_s16le",
        str(wav_path),
    ]
    proc = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if proc.returncode != 0 or not wav_path.exists():
        raise RuntimeError(
            f"ffmpeg failed extracting audio from {video_path}:\n{proc.stderr[-2000:]}"
        )
    return wav_path


def _load_waveform(audio_path: Path) -> tuple[torch.Tensor, int]:
    """Load mono float32 waveform as (1, time). Prefer soundfile, then torchaudio."""
    try:
        import soundfile as sf

        data, sample_rate = sf.read(str(audio_path), always_2d=True, dtype="float32")
        # soundfile returns (time, channels)
        waveform = torch.from_numpy(data.T)
    except Exception:
        import torchaudio

        waveform, sample_rate = torchaudio.load(str(audio_path))

    if waveform.shape[0] > 1:
        waveform = waveform.mean(dim=0, keepdim=True)
    return waveform.contiguous(), int(sample_rate)


def _iter_annotation(annotation: Any) -> list[DiarizationSegment]:
    segments: list[DiarizationSegment] = []
    for turn, _, speaker in annotation.itertracks(yield_label=True):
        segments.append(
            DiarizationSegment(
                start=float(turn.start),
                end=float(turn.end),
                speaker=str(speaker),
            )
        )
    return segments


def _segments_from_output(output: Any) -> tuple[list[DiarizationSegment], list[DiarizationSegment]]:
    # pyannote.audio 4.x community-1 returns a structured object
    if hasattr(output, "speaker_diarization"):
        diar = output.speaker_diarization
        exclusive = getattr(output, "exclusive_speaker_diarization", None)
        return (
            _iter_annotation(diar),
            _iter_annotation(exclusive) if exclusive is not None else [],
        )
    # Legacy Annotation API (3.x)
    return _iter_annotation(output), []


class SpeakerDiarizer:
    """Lazy-loaded pyannote community-1 pipeline."""

    def __init__(
        self,
        model_id: str = DEFAULT_MODEL,
        device: torch.device | None = None,
        token: str | None = None,
        use_fp16: bool = False,
    ) -> None:
        from pyannote.audio import Pipeline

        self.model_id = model_id
        self.device = device or torch.device(
            "cuda" if torch.cuda.is_available() else "cpu"
        )
        self.use_fp16 = bool(use_fp16 and self.device.type == "cuda")
        hf_token = resolve_hf_token(token)
        # With HF_HUB_OFFLINE=1 (the Cloud Run image) the weights come from the baked
        # cache and no token is needed.
        offline = os.environ.get("HF_HUB_OFFLINE") == "1"
        if not hf_token and not offline:
            raise RuntimeError(
                "Hugging Face token required for pyannote community-1.\n"
                "1) Accept terms: https://huggingface.co/pyannote/speaker-diarization-community-1\n"
                "2) Create a token: https://huggingface.co/settings/tokens\n"
                "3) Set HF_TOKEN or run: hf auth login"
            )

        print(f"[init] Loading {model_id} on {self.device}" + (" (fp16)" if self.use_fp16 else ""))
        self.pipeline = Pipeline.from_pretrained(model_id, token=hf_token)
        if self.pipeline is None:
            raise RuntimeError(
                f"Failed to load {model_id}. Accept the model terms on Hugging Face "
                "and verify your token has access."
            )
        self.pipeline.to(self.device)

    def diarize_audio(
        self,
        audio_path: Path,
        num_speakers: int | None = None,
        min_speakers: int | None = None,
        max_speakers: int | None = None,
        progress: bool = True,
    ) -> tuple[list[DiarizationSegment], list[DiarizationSegment]]:
        kwargs: dict[str, Any] = {}
        if num_speakers is not None:
            kwargs["num_speakers"] = num_speakers
        if min_speakers is not None:
            kwargs["min_speakers"] = min_speakers
        if max_speakers is not None:
            kwargs["max_speakers"] = max_speakers

        # Preload in-memory — torchcodec/torchaudio backends are flaky on Windows.
        # Keep waveform on CPU; pyannote moves batches to device as needed.
        waveform, sample_rate = _load_waveform(audio_path)
        audio_input = {"waveform": waveform, "sample_rate": int(sample_rate)}

        autocast = (
            torch.autocast(device_type="cuda", dtype=torch.float16)
            if self.use_fp16
            else contextlib.nullcontext()
        )

        # pyannote turns TF32 off globally on its first inference and never restores it,
        # which slows every later conv in the process (headcount/gaze/lipsync). Restore.
        tf32_cudnn = torch.backends.cudnn.allow_tf32
        tf32_matmul = torch.backends.cuda.matmul.allow_tf32
        try:
            with torch.inference_mode(), autocast:
                if progress:
                    from pyannote.audio.pipelines.utils.hook import ProgressHook

                    with ProgressHook() as hook:
                        output = self.pipeline(audio_input, hook=hook, **kwargs)
                else:
                    output = self.pipeline(audio_input, **kwargs)
            return _segments_from_output(output)
        finally:
            torch.backends.cudnn.allow_tf32 = tf32_cudnn
            torch.backends.cuda.matmul.allow_tf32 = tf32_matmul
            del waveform, audio_input

    def diarize_video(
        self,
        video_path: Path,
        output_dir: Path,
        keep_wav: bool = True,
        num_speakers: int | None = None,
        min_speakers: int | None = None,
        max_speakers: int | None = None,
        progress: bool = True,
        wav_path: Path | None = None,
    ) -> DiarizationResult:
        video_path = Path(video_path)
        output_dir = Path(output_dir)
        output_dir.mkdir(parents=True, exist_ok=True)

        if wav_path is not None:
            wav_path = Path(wav_path)
            if not wav_path.exists():
                raise FileNotFoundError(f"Pre-extracted WAV missing: {wav_path}")
        else:
            if not has_audio_stream(video_path):
                raise RuntimeError(f"No audio stream in {video_path}")
            wav_path = output_dir / f"{video_path.stem}_audio_16k.wav"
            extract_audio_wav(video_path, wav_path)

        segments, exclusive = self.diarize_audio(
            wav_path,
            num_speakers=num_speakers,
            min_speakers=min_speakers,
            max_speakers=max_speakers,
            progress=progress,
        )
        speakers = sorted({s.speaker for s in segments})
        result = DiarizationResult(
            video=str(video_path),
            audio=str(wav_path),
            model=self.model_id,
            device=str(self.device),
            num_speakers=len(speakers),
            segments=segments,
            exclusive_segments=exclusive,
        )

        json_path = output_dir / f"{video_path.stem}_diarization.json"
        json_path.write_text(
            json.dumps(result.to_dict(), indent=2),
            encoding="utf-8",
        )
        rttm_path = output_dir / f"{video_path.stem}_diarization.rttm"
        _write_rttm(rttm_path, video_path.stem, segments)

        if not keep_wav and wav_path.exists():
            wav_path.unlink()

        print(f"[diarize] {len(segments)} turns, {len(speakers)} speakers -> {json_path}")
        return result


def _write_rttm(path: Path, uri: str, segments: list[DiarizationSegment]) -> None:
    lines = []
    for seg in segments:
        dur = max(0.0, seg.end - seg.start)
        lines.append(
            f"SPEAKER {uri} 1 {seg.start:.3f} {dur:.3f} <NA> <NA> {seg.speaker} <NA> <NA>"
        )
    path.write_text("\n".join(lines) + ("\n" if lines else ""), encoding="utf-8")
