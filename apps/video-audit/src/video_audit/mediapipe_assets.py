"""MediaPipe Tasks model paths + download helpers."""

from __future__ import annotations

from pathlib import Path

import requests
from tqdm import tqdm

ROOT = Path(__file__).resolve().parents[2]
MODELS = ROOT / "models"

EFFICIENTDET_LITE0_URL = (
    "https://storage.googleapis.com/mediapipe-models/object_detector/"
    "efficientdet_lite0/float16/1/efficientdet_lite0.tflite"
)
EFFICIENTDET_LITE0_PATH = MODELS / "efficientdet_lite0.tflite"

FACE_LANDMARKER_URL = (
    "https://storage.googleapis.com/mediapipe-models/face_landmarker/"
    "face_landmarker/float16/1/face_landmarker.task"
)
FACE_LANDMARKER_PATH = MODELS / "face_landmarker.task"


def download_file(url: str, dest: Path, desc: str | None = None) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    if dest.exists() and dest.stat().st_size > 0:
        print(f"[skip] {dest.name} already exists")
        return

    print(f"[get] {desc or dest.name}")
    with requests.get(url, stream=True, timeout=120) as resp:
        resp.raise_for_status()
        total = int(resp.headers.get("content-length", 0))
        with open(dest, "wb") as f, tqdm(
            total=total or None,
            unit="B",
            unit_scale=True,
            desc=dest.name,
        ) as bar:
            for chunk in resp.iter_content(chunk_size=1 << 20):
                if chunk:
                    f.write(chunk)
                    bar.update(len(chunk))


def ensure_mediapipe_models(
    *,
    object_detector: bool = True,
    face_landmarker: bool = True,
) -> dict[str, Path]:
    out: dict[str, Path] = {}
    if object_detector:
        download_file(
            EFFICIENTDET_LITE0_URL,
            EFFICIENTDET_LITE0_PATH,
            "MediaPipe EfficientDet Lite0",
        )
        out["object_detector"] = EFFICIENTDET_LITE0_PATH
    if face_landmarker:
        download_file(
            FACE_LANDMARKER_URL,
            FACE_LANDMARKER_PATH,
            "MediaPipe Face Landmarker",
        )
        out["face_landmarker"] = FACE_LANDMARKER_PATH
    return out
