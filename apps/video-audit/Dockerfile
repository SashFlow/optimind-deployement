# syntax=docker/dockerfile:1.7
# Session audit v2 — Cloud Run GPU (L4) job image
# Build (Cloud Build does this via deploy/cloudbuild.yaml):
#   DOCKER_BUILDKIT=1 docker build --secret id=hf_token,env=HF_TOKEN -t video-audit .
#
# All weights are baked in and the image runs with HF_HUB_OFFLINE=1, so the job
# needs no Hugging Face token (or any other secret) at runtime.
FROM nvidia/cuda:12.4.1-cudnn-runtime-ubuntu22.04

ENV DEBIAN_FRONTEND=noninteractive \
    PYTHONUNBUFFERED=1 \
    UV_LINK_MODE=copy \
    UV_COMPILE_BYTECODE=1 \
    UV_PYTHON_INSTALL_DIR=/opt/python \
    HF_HOME=/app/models/hf \
    TORCH_HOME=/app/models/torch \
    RF_HOME=/app/models/roboflow \
    NVIDIA_DRIVER_CAPABILITIES=compute,utility,video \
    PATH="/app/.venv/bin:$PATH"

# Python 3.12 comes from uv (Ubuntu 22.04 apt only ships 3.10).
RUN apt-get update && apt-get install -y --no-install-recommends \
        ffmpeg libgl1 libglib2.0-0 git curl ca-certificates \
    && rm -rf /var/lib/apt/lists/*

COPY --from=ghcr.io/astral-sh/uv:0.7.12 /uv /usr/local/bin/uv

WORKDIR /app

# Dependency layer first for caching
COPY pyproject.toml uv.lock README.md .python-version ./
COPY src ./src
COPY run_session_audit.py ./
COPY scripts ./scripts
COPY third_party/MTDVocaLiST ./third_party/MTDVocaLiST

# CUDA torch (cu124 index from pyproject) + GCS client
RUN uv sync --frozen --no-dev \
    && uv pip install --python /app/.venv "google-cloud-storage>=2.14.0"

# Local weights (YuNet, L2CS gaze, MTDVocaLiST)
COPY models/face_detection_yunet_2023mar.onnx \
     models/L2CSNet_gaze360.pt \
     models/pure_MTDVocaLiST.pth \
     /app/models/

# pyannote community-1 (bundles its segmentation + embedding models) into the
# default hub cache ($HF_HOME/hub). Needs the HF token only at build time.
RUN --mount=type=secret,id=hf_token \
    HF_TOKEN=$(cat /run/secrets/hf_token) \
    /app/.venv/bin/python - <<'PY'
import os
from huggingface_hub import snapshot_download
token = os.environ.get("HF_TOKEN")
if not token:
    raise SystemExit("HF_TOKEN secret required to bake pyannote weights")
snapshot_download("pyannote/speaker-diarization-community-1", token=token)
print("pyannote community-1 cached")
PY

# RF-DETR Nano checkpoint + MobileNetV3 appearance weights (otherwise downloaded at runtime)
RUN /app/.venv/bin/python - <<'PY'
from rfdetr import RFDETRNano
RFDETRNano(device="cpu")
from torchvision.models import MobileNet_V3_Small_Weights, mobilenet_v3_small
mobilenet_v3_small(weights=MobileNet_V3_Small_Weights.DEFAULT)
print("RF-DETR Nano + MobileNetV3 cached")
PY

# From here on nothing may touch the Hub; fail the build if community-1 does not load offline.
ENV HF_HUB_OFFLINE=1
RUN /app/.venv/bin/python - <<'PY'
from pyannote.audio import Pipeline
Pipeline.from_pretrained("pyannote/speaker-diarization-community-1")
print("community-1 loads offline OK")
PY

# Entry point: pass --video / --transcript / --out (local, gs:// or https:// inputs)
ENTRYPOINT ["python", "run_session_audit.py"]
CMD ["--help"]
