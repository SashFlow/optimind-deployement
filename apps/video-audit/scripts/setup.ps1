# Unified environment via uv (CUDA PyTorch + vision + diarization + SyncNet)
$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
Set-Location $Root

if (-not (Get-Command uv -ErrorAction SilentlyContinue)) {
    Write-Error "uv is required. Install: https://docs.astral.sh/uv/getting-started/installation/"
}

$Python = "C:\Program Files\Python312\python.exe"
if (Test-Path $Python) {
    Write-Host "==> Syncing project with uv (Python 3.12 + CUDA torch cu124)"
    & uv sync --python $Python
} else {
    Write-Host "==> Syncing project with uv (CUDA torch cu124)"
    & uv sync --python 3.12
}

$Py = Join-Path $Root ".venv\Scripts\python.exe"

Write-Host "==> Downloading model weights + sample videos"
& uv run python (Join-Path $Root "scripts\download_assets.py")

Write-Host "==> Verifying"
& uv run python -c "import torch; from syncnet_python import SyncNetPipeline; import pyannote.audio; from rfdetr import RFDETRSmall; from video_audit import __version__; print('torch', torch.__version__); print('cuda', torch.cuda.is_available()); print('device', torch.cuda.get_device_name(0) if torch.cuda.is_available() else 'cpu'); print('syncnet-python OK'); print('pyannote.audio', pyannote.audio.__version__); print('rfdetr OK'); print('video_audit', __version__)"

Write-Host ""
Write-Host "Unified setup complete (uv)."
Write-Host "Activate:  .\.venv\Scripts\Activate.ps1"
Write-Host "Or run:    uv run python run_session_audit.py --device cuda --video data\videos\SESSION_....mp4"
