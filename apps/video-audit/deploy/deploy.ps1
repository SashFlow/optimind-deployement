# Build and update the video-audit GPU job + private API from this repo.
#
#   cd apps/video-audit
#   .\deploy\deploy.ps1
#
# Optional env overrides:
#   PROJECT_ID REGION JOB_NAME API_NAME BUCKET REPO CPU MEMORY AUDIT_FLAGS
#   SKIP_JOB=1   skip GPU image/job update
#   SKIP_API=1   skip API image/service update
#
# Requires: gcloud auth, Cloud Build, Artifact Registry, and local Docker inputs
# (models + third_party/MTDVocaLiST). Does not create a second stack.

$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent $PSScriptRoot
Set-Location $Root

$ProjectId = if ($env:PROJECT_ID) { $env:PROJECT_ID } else { "optimind-511408" }
$Region = if ($env:REGION) { $env:REGION } else { "asia-southeast1" }
$Repo = if ($env:REPO) { $env:REPO } else { "video-audit" }
$JobName = if ($env:JOB_NAME) { $env:JOB_NAME } else { "video-audit-xr" }
$ApiName = if ($env:API_NAME) { $env:API_NAME } else { "video-audit-api" }
$Bucket = if ($env:BUCKET) { $env:BUCKET } else { "optimind-511408-video-audit-sg" }
$JobSa = if ($env:JOB_SA) { $env:JOB_SA } else { "video-audit-job@$ProjectId.iam.gserviceaccount.com" }
$ApiSa = if ($env:API_SA) { $env:API_SA } else { "video-audit-api@$ProjectId.iam.gserviceaccount.com" }
$Cpu = if ($env:CPU) { $env:CPU } else { "4" }
$Memory = if ($env:MEMORY) { $env:MEMORY } else { "16Gi" }
$Flags = if ($env:AUDIT_FLAGS) { $env:AUDIT_FLAGS } else { "--shared-decode --detect-batch 8 --lipsync-detect-every 5 --cmc-downscale 8" }
$WorkerSa = if ($env:WORKER_SA) { $env:WORKER_SA } else { "bucketaccess@$ProjectId.iam.gserviceaccount.com" }

$JobImage = "$Region-docker.pkg.dev/$ProjectId/$Repo/video-audit:latest"
$ApiImage = "$Region-docker.pkg.dev/$ProjectId/$Repo/video-audit-api:latest"

function Assert-Path($Path, $Hint) {
	if (-not (Test-Path $Path)) {
		throw "Missing $Path. $Hint"
	}
}

Write-Host "==> Checking Docker build inputs"
Assert-Path "models/face_detection_yunet_2023mar.onnx" "Run scripts/download_assets.py"
Assert-Path "models/L2CSNet_gaze360.pt" "Run scripts/download_assets.py"
Assert-Path "models/pure_MTDVocaLiST.pth" "Run scripts/setup_lipsync_alt.ps1"
Assert-Path "third_party/MTDVocaLiST" "Copy or clone MTDVocaLiST into third_party/"

gcloud auth print-access-token | Out-Null

if ($env:SKIP_JOB -ne "1") {
	Write-Host "==> Cloud Build GPU image $JobImage"
	gcloud builds submit --project=$ProjectId --region=$Region `
		--config=deploy/cloudbuild.yaml --substitutions="_IMAGE=$JobImage" .
	if ($LASTEXITCODE -ne 0) { throw "GPU image build failed" }

	Write-Host "==> Deploy Cloud Run Job $JobName"
	gcloud run jobs deploy $JobName `
		--project=$ProjectId --region=$Region `
		--image=$JobImage `
		--service-account=$JobSa `
		--gpu=1 --gpu-type=nvidia-l4 --no-gpu-zonal-redundancy `
		--cpu=$Cpu --memory=$Memory `
		--tasks=1 --parallelism=1 `
		--task-timeout=30m --max-retries=0
	if ($LASTEXITCODE -ne 0) { throw "Cloud Run job deploy failed" }
}

if ($env:SKIP_API -ne "1") {
	Write-Host "==> Cloud Build API image $ApiImage"
	gcloud builds submit --project=$ProjectId --region=$Region `
		--config=deploy/cloudbuild_api.yaml --substitutions="_IMAGE=$ApiImage" .
	if ($LASTEXITCODE -ne 0) { throw "API image build failed" }

	Write-Host "==> Grant API permission to run $JobName"
	gcloud run jobs add-iam-policy-binding $JobName --project=$ProjectId --region=$Region `
		--member="serviceAccount:$ApiSa" --role="roles/run.jobsExecutorWithOverrides" | Out-Null
	gcloud run jobs add-iam-policy-binding $JobName --project=$ProjectId --region=$Region `
		--member="serviceAccount:$ApiSa" --role="roles/run.viewer" | Out-Null

	Write-Host "==> Deploy API $ApiName"
	$EnvVars = "^|^PROJECT_ID=$ProjectId|REGION=$Region|JOB_NAME=$JobName|BUCKET=$Bucket|WAIT_SECONDS=840|AUDIT_FLAGS=$Flags"
	gcloud run deploy $ApiName `
		--project=$ProjectId --region=$Region `
		--image=$ApiImage `
		--service-account=$ApiSa `
		--no-allow-unauthenticated `
		--cpu=1 --memory=512Mi `
		--concurrency=40 --timeout=900 `
		--min-instances=0 --max-instances=10 `
		--set-env-vars=$EnvVars
	if ($LASTEXITCODE -ne 0) { throw "API deploy failed" }
}

$Url = gcloud run services describe $ApiName --project=$ProjectId --region=$Region --format="value(status.url)"
Write-Host ""
Write-Host "API: $Url"
Write-Host "Grant the Optimind worker permission to queue audits:"
Write-Host "  gcloud run services add-iam-policy-binding $ApiName --project=$ProjectId --region=$Region ``"
Write-Host "    --member=serviceAccount:$WorkerSa --role=roles/run.invoker"
Write-Host "Then set VIDEO_AUDIT_API_URL=$Url on the worker."
