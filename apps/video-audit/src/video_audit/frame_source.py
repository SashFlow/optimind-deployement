"""Single-pass ffmpeg frame reader (NVDEC when available) for the audit stages.

``cv2.VideoCapture`` decodes every frame on CPU even when ``grab()`` skips it,
which costs ~17 s per pass on a 289 s 720p video (4 vCPU). This module decodes
once, optionally on the GPU (``*_cuvid``), keeps only the frame indices a stage
needs (``select`` filter), and prefetches them on a background thread so decode
overlaps GPU inference.
"""

from __future__ import annotations

import queue
import shutil
import subprocess
import threading
from collections.abc import Iterator, Sequence
from functools import lru_cache
from pathlib import Path

import numpy as np

_CUVID = {"h264": "h264_cuvid", "hevc": "hevc_cuvid", "vp9": "vp9_cuvid", "av1": "av1_cuvid"}


@lru_cache(maxsize=1)
def _ffmpeg_decoders() -> str:
    exe = shutil.which("ffmpeg")
    if not exe:
        return ""
    proc = subprocess.run(
        [exe, "-hide_banner", "-decoders"], capture_output=True, text=True, check=False
    )
    return proc.stdout


def probe_video(path: Path) -> dict:
    """Return codec/width/height via ffprobe."""
    exe = shutil.which("ffprobe")
    if not exe:
        raise RuntimeError("ffprobe not found on PATH")
    proc = subprocess.run(
        [
            exe, "-v", "error", "-select_streams", "v:0",
            "-show_entries", "stream=codec_name,width,height",
            "-of", "csv=p=0", str(path),
        ],
        capture_output=True, text=True, check=True,
    )
    codec, w, h = proc.stdout.strip().split(",")[:3]
    return {"codec": codec, "width": int(w), "height": int(h)}


def wanted_indices(total: int, every: Sequence[int]) -> list[int]:
    """Sorted frame indices < total where ``idx % n == 0`` for any n in ``every``."""
    steps = [max(1, int(n)) for n in every]
    return [i for i in range(total) if any(i % n == 0 for n in steps)]


class FrameReader:
    """Iterate ``(frame_idx, bgr_frame)`` for frames where ``idx % n == 0`` for any n.

    Decoding happens in an ffmpeg subprocess and a prefetch thread; the consumer
    sees plain numpy BGR frames identical in layout to ``cv2.VideoCapture.read``.
    Falls back to software decode when NVDEC is unavailable or yields nothing.
    """

    def __init__(
        self,
        path: str | Path,
        every: Sequence[int],
        *,
        total_frames: int,
        prefetch: int = 16,
        use_nvdec: bool = True,
    ) -> None:
        self.path = Path(path)
        self.every = [max(1, int(n)) for n in every]
        self.total = int(total_frames)
        self.prefetch = max(2, int(prefetch))
        self.use_nvdec = use_nvdec
        info = probe_video(self.path)
        self.width, self.height, self.codec = info["width"], info["height"], info["codec"]
        self.decoder_used = "software"

    def _cmd(self, hw: str | None) -> list[str]:
        exe = shutil.which("ffmpeg")
        if not exe:
            raise RuntimeError("ffmpeg not found on PATH")
        expr = "+".join(f"not(mod(n\\,{n}))" for n in self.every)
        cmd = [exe, "-v", "error", "-nostdin"]
        if hw:
            cmd += ["-c:v", hw]
        cmd += [
            "-i", str(self.path),
            "-vf", f"select='{expr}'",
            "-vsync", "0",
            "-frames:v", str(len(wanted_indices(self.total, self.every))),
            "-f", "rawvideo", "-pix_fmt", "bgr24", "pipe:1",
        ]
        return cmd

    def _decode(self, hw: str | None, out: "queue.Queue", stop: threading.Event) -> int:
        proc = subprocess.Popen(
            self._cmd(hw), stdout=subprocess.PIPE, stderr=subprocess.DEVNULL,
            bufsize=self.width * self.height * 3 * 4,
        )
        size = self.width * self.height * 3
        n = 0
        try:
            while not stop.is_set():
                buf = proc.stdout.read(size)  # type: ignore[union-attr]
                if buf is None or len(buf) < size:
                    break
                frame = np.frombuffer(buf, np.uint8).reshape(self.height, self.width, 3)
                out.put(frame)
                n += 1
        finally:
            proc.kill()
            proc.wait()
        return n

    def __iter__(self) -> Iterator[tuple[int, np.ndarray]]:
        idxs = wanted_indices(self.total, self.every)
        q: queue.Queue = queue.Queue(maxsize=self.prefetch)
        stop = threading.Event()
        done = object()

        def _worker() -> None:
            try:
                hw = _CUVID.get(self.codec) if self.use_nvdec else None
                if hw and hw not in _ffmpeg_decoders():
                    hw = None
                n = 0
                if hw:
                    n = self._decode(hw, q, stop)
                    if n:
                        self.decoder_used = hw
                if not n and not stop.is_set():
                    self.decoder_used = "software"
                    self._decode(None, q, stop)
            finally:
                q.put(done)

        t = threading.Thread(target=_worker, daemon=True, name="frame-reader")
        t.start()
        try:
            i = 0
            while True:
                item = q.get()
                if item is done:
                    break
                if i >= len(idxs):
                    break
                yield idxs[i], item
                i += 1
        finally:
            stop.set()
            # unblock a producer stuck on a full queue
            try:
                while True:
                    q.get_nowait()
            except queue.Empty:
                pass
            t.join(timeout=5)
