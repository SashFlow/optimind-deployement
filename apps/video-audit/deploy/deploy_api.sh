#!/usr/bin/env bash
# Build + deploy the CPU API that fronts the GPU job (private; scales to zero).
#
#   export PROJECT_ID=... REGION=asia-southeast1 BUCKET=...
#   ./deploy/deploy_api.sh
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

PROJECT_ID="${PROJECT_ID:-optimind-511408}"
REGION="${REGION:-asia-southeast1}"
BUCKET="${BUCKET:-optimind-511408-video-audit-sg}"
REPO="${REPO:-video-audit}"
JOB_NAME="${JOB_NAME:-video-audit-xr}"
API_NAME="${API_NAME:-video-audit-api}"
API_SA="${API_SA:-video-audit-api@${PROJECT_ID}.iam.gserviceaccount.com}"
IMAGE="${REGION}-docker.pkg.dev/${PROJECT_ID}/${REPO}/video-audit-api:latest"
FLAGS="${AUDIT_FLAGS:---shared-decode --detect-batch 8 --lipsync-detect-every 5 --cmc-downscale 8}"

echo "==> Build API image"
gcloud builds submit --project="$PROJECT_ID" --region="$REGION" \
  --config=deploy/cloudbuild_api.yaml --substitutions="_IMAGE=${IMAGE}" .

echo "==> Let the API run the job (with arg overrides) and read executions"
gcloud run jobs add-iam-policy-binding "$JOB_NAME" --project="$PROJECT_ID" --region="$REGION" \
  --member="serviceAccount:${API_SA}" --role=roles/run.jobsExecutorWithOverrides >/dev/null
gcloud run jobs add-iam-policy-binding "$JOB_NAME" --project="$PROJECT_ID" --region="$REGION" \
  --member="serviceAccount:${API_SA}" --role=roles/run.viewer >/dev/null

echo "==> Deploy API ($API_NAME)"
# AUDIT_FLAGS contains spaces, so use a custom delimiter for --set-env-vars.
gcloud run deploy "$API_NAME" \
  --project="$PROJECT_ID" --region="$REGION" \
  --image="$IMAGE" \
  --service-account="$API_SA" \
  --no-allow-unauthenticated \
  --cpu=1 --memory=512Mi \
  --concurrency=40 --timeout=900 \
  --min-instances=0 --max-instances=10 \
  --set-env-vars="^|^PROJECT_ID=${PROJECT_ID}|REGION=${REGION}|JOB_NAME=${JOB_NAME}|BUCKET=${BUCKET}|WAIT_SECONDS=840|AUDIT_FLAGS=${FLAGS}"

URL="$(gcloud run services describe "$API_NAME" --project="$PROJECT_ID" --region="$REGION" --format='value(status.url)')"
echo
echo "API: $URL"
echo "Grant your worker's identity access:"
echo "  gcloud run services add-iam-policy-binding $API_NAME --region=$REGION \\"
echo "    --member=serviceAccount:WORKER_SA --role=roles/run.invoker"
