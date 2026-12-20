"""Download YuNet, L2CS-Net, SyncNet weights, and a couple of sample videos."""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

import requests
from tqdm import tqdm

ROOT = Path(__file__).resolve().parents[1]
MODELS = ROOT / "models"
VIDEOS = ROOT / "data" / "videos"

YUNET_URL = (
    "https://huggingface.co/opencv/face_detection_yunet/resolve/main/"
    "face_detection_yunet_2023mar.onnx"
)
YUNET_PATH = MODELS / "face_detection_yunet_2023mar.onnx"

# Prefer safetensors re-host (avoids Google Drive friction). Convert to .pt for L2CS loaders.
L2CS_SAFETENSORS = MODELS / "l2cs_gaze360_resnet50.safetensors"
L2CS_PT = MODELS / "L2CSNet_gaze360.pt"

# Chung & Zisserman SyncNet (Oxford VGG lipsync page)
SYNCNET_MODEL_URL = (
    "https://www.robots.ox.ac.uk/~vgg/software/lipsync/data/syncnet_v2.model"
)
S3FD_WEIGHTS_URL = (
    "https://www.robots.ox.ac.uk/~vgg/software/lipsync/data/sfd_face.pth"
)
SYNCNET_MODEL_PATH = MODELS / "syncnet_v2.model"
S3FD_WEIGHTS_PATH = MODELS / "sfd_face.pth"

SAMPLE_VIDEOS = {
    "people_walking.mp4": (
        "https://media.roboflow.com/supervision/video-examples/people-walking.mp4"
    ),
    "vehicles.mp4": (
        "https://media.roboflow.com/supervision/video-examples/vehicles.mp4"
    ),
}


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


def ensure_yunet() -> None:
    download_file(YUNET_URL, YUNET_PATH, "YuNet ONNX")


def ensure_l2cs() -> None:
    MODELS.mkdir(parents=True, exist_ok=True)
    if L2CS_PT.exists() and L2CS_PT.stat().st_size > 0:
        print(f"[skip] {L2CS_PT.name} already exists")
        return

    from huggingface_hub import hf_hub_download

    print("[get] L2CS-Net Gaze360 ResNet50 (Hugging Face safetensors)")
    path = hf_hub_download(
        repo_id="py-feat/l2cs",
        filename="l2cs_gaze360_resnet50.safetensors",
        local_dir=str(MODELS),
    )
    src = Path(path)
    if src.resolve() != L2CS_SAFETENSORS.resolve():
        L2CS_SAFETENSORS.write_bytes(src.read_bytes())

    from safetensors.torch import load_file
    import torch

    state = load_file(str(L2CS_SAFETENSORS))
    torch.save(state, L2CS_PT)
    print(f"[ok] wrote {L2CS_PT}")


def ensure_videos() -> None:
    for name, url in SAMPLE_VIDEOS.items():
        download_file(url, VIDEOS / name, f"sample video {name}")


def ensure_syncnet() -> None:
    download_file(SYNCNET_MODEL_URL, SYNCNET_MODEL_PATH, "SyncNet v2 weights")
    download_file(S3FD_WEIGHTS_URL, S3FD_WEIGHTS_PATH, "S3FD face detector")


def ensure_mediapipe() -> None:
    sys.path.insert(0, str(ROOT / "src"))
    from video_audit.mediapipe_assets import ensure_mediapipe_models

    ensure_mediapipe_models()


def main() -> int:
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument(
        "--syncnet-only",
        action="store_true",
        help="Only download SyncNet + S3FD weights",
    )
    p.add_argument(
        "--mediapipe-only",
        action="store_true",
        help="Only download MediaPipe EfficientDet + Face Landmarker",
    )
    args = p.parse_args()

    if args.syncnet_only:
        ensure_syncnet()
    elif args.mediapipe_only:
        ensure_mediapipe()
    else:
        ensure_yunet()
        ensure_l2cs()
        ensure_videos()
        ensure_syncnet()
        ensure_mediapipe()
    print("Assets ready.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
