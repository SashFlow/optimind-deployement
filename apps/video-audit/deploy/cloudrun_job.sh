#!/usr/bin/env bash
# Build the GPU image and deploy it as a Cloud Run Job (1x L4).
#
#   export PROJECT_ID=... REGION=asia-southeast1 BUCKET=...
#   ./deploy/cloudrun_job.sh
#
# Per-run args (--video/--transcript/--out + flags) are supplied by the API service via
# run-time overrides; the job itself needs no secrets (weights are baked, HF_HUB_OFFLINE=1).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

PROJECT_ID="${PROJECT_ID:-optimind-511408}"
REGION="${REGION:-asia-southeast1}"
REPO="${REPO:-video-audit}"
JOB_NAME="${JOB_NAME:-video-audit-xr}"
JOB_SA="${JOB_SA:-video-audit-job@${PROJECT_ID}.iam.gserviceaccount.com}"
IMAGE="${REGION}-docker.pkg.dev/${PROJECT_ID}/${REPO}/video-audit:latest"
# L4 allows 4-8 vCPU / 16-32 GiB. The pipeline is CPU-bound: benchmark 8 vs 4 with
# scripts/benchmark_cloudrun.py --vcpu N before changing the default.
CPU="${CPU:-4}"
MEMORY="${MEMORY:-16Gi}"

for f in models/face_detection_yunet_2023mar.onnx models/L2CSNet_gaze360.pt \
         models/pure_MTDVocaLiST.pth third_party/MTDVocaLiST; do
  [[ -e "$f" ]] || { echo "Missing $f (needed by the Dockerfile; run scripts/setup_lipsync_alt.ps1 / download_assets.py)" >&2; exit 1; }
done

echo "==> Cloud Build -> $IMAGE"
gcloud builds submit --project="$PROJECT_ID" --region="$REGION" \
  --config=deploy/cloudbuild.yaml --substitutions="_IMAGE=${IMAGE}" .

echo "==> Deploy Cloud Run Job ($JOB_NAME, L4, ${CPU} vCPU, ${MEMORY})"
gcloud run jobs deploy "$JOB_NAME" \
  --project="$PROJECT_ID" --region="$REGION" \
  --image="$IMAGE" \
  --service-account="$JOB_SA" \
  --gpu=1 --gpu-type=nvidia-l4 --no-gpu-zonal-redundancy \
  --cpu="$CPU" --memory="$MEMORY" \
  --tasks=1 --parallelism=1 \
  --task-timeout=30m --max-retries=0

echo "Deployed job $JOB_NAME in $REGION."
