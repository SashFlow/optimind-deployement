#!/usr/bin/env bash
# One-time infrastructure for the video-audit Cloud Run GPU job + API.
#
# Prerequisites: `gcloud auth login` and a billing-enabled project.
#   export PROJECT_ID=voice-ai-493817
#   export REGION=asia-southeast1      # must offer L4 on Cloud Run (see docs/cloud-run.md)
#   export BUCKET=${PROJECT_ID}-video-audit
#   export HF_TOKEN=hf_...             # only used to create the build-time secret
#   ./deploy/setup_infra.sh
set -euo pipefail

PROJECT_ID="${PROJECT_ID:?set PROJECT_ID}"
REGION="${REGION:-asia-southeast1}"
BUCKET="${BUCKET:-${PROJECT_ID}-video-audit}"
REPO="${REPO:-video-audit}"
JOB_SA="video-audit-job"
API_SA="video-audit-api"
gc() { gcloud --project="$PROJECT_ID" "$@"; }

gcloud auth print-access-token >/dev/null || { echo "Run: gcloud auth login" >&2; exit 1; }
PROJECT_NUMBER="$(gc projects describe "$PROJECT_ID" --format='value(projectNumber)')"

echo "==> Enable APIs"
gc services enable run.googleapis.com cloudbuild.googleapis.com \
  artifactregistry.googleapis.com secretmanager.googleapis.com storage.googleapis.com

echo "==> Artifact Registry repo ($REGION)"
gc artifacts repositories describe "$REPO" --location="$REGION" >/dev/null 2>&1 \
  || gc artifacts repositories create "$REPO" --location="$REGION" --repository-format=docker

echo "==> Bucket gs://$BUCKET (same region as the job; reports auto-expire after 7 days)"
gc storage buckets describe "gs://$BUCKET" >/dev/null 2>&1 \
  || gc storage buckets create "gs://$BUCKET" --location="$REGION" --uniform-bucket-level-access
cat > /tmp/lifecycle.json <<JSON
{"rule":[{"action":{"type":"Delete"},"condition":{"age":7,"matchesPrefix":["audits/"]}}]}
JSON
gc storage buckets update "gs://$BUCKET" --lifecycle-file=/tmp/lifecycle.json

echo "==> Service accounts"
for sa in "$JOB_SA" "$API_SA"; do
  gc iam service-accounts describe "$sa@$PROJECT_ID.iam.gserviceaccount.com" >/dev/null 2>&1 \
    || gc iam service-accounts create "$sa" --display-name="$sa"
done
JOB_EMAIL="$JOB_SA@$PROJECT_ID.iam.gserviceaccount.com"
API_EMAIL="$API_SA@$PROJECT_ID.iam.gserviceaccount.com"
for email in "$JOB_EMAIL" "$API_EMAIL"; do
  gc storage buckets add-iam-policy-binding "gs://$BUCKET" \
    --member="serviceAccount:$email" --role=roles/storage.objectAdmin >/dev/null
done
# job image is pulled with the job's identity
gc artifacts repositories add-iam-policy-binding "$REPO" --location="$REGION" \
  --member="serviceAccount:$JOB_EMAIL" --role=roles/artifactregistry.reader >/dev/null
# API may start the job (with arg overrides), read executions, and act as the job SA
gc iam service-accounts add-iam-policy-binding "$JOB_EMAIL" \
  --member="serviceAccount:$API_EMAIL" --role=roles/iam.serviceAccountUser >/dev/null

echo "==> HF token secret (build-time only: bakes pyannote weights into the image)"
if ! gc secrets describe hf-token >/dev/null 2>&1; then
  : "${HF_TOKEN:?set HF_TOKEN to create the hf-token secret}"
  printf %s "$HF_TOKEN" | gc secrets create hf-token --data-file=-
fi
gc secrets add-iam-policy-binding hf-token \
  --member="serviceAccount:${PROJECT_NUMBER}@cloudbuild.gserviceaccount.com" \
  --role=roles/secretmanager.secretAccessor >/dev/null
gc secrets add-iam-policy-binding hf-token \
  --member="serviceAccount:${PROJECT_NUMBER}-compute@developer.gserviceaccount.com" \
  --role=roles/secretmanager.secretAccessor >/dev/null || true

echo "Done. Next: ./deploy/cloudrun_job.sh then ./deploy/deploy_api.sh"
