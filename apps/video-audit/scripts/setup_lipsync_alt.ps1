# Setup Synchformer + MTDVocaLiST (VocaLiST family) for lipsync compare.
$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
Set-Location $Root

New-Item -ItemType Directory -Force -Path "third_party" | Out-Null
New-Item -ItemType Directory -Force -Path "models" | Out-Null

if (-not (Test-Path "third_party\Synchformer\.git")) {
    Write-Host "Cloning Synchformer..."
    git clone --depth 1 https://github.com/v-iashin/Synchformer.git third_party/Synchformer
} else {
    Write-Host "Synchformer already present"
}

# Original VocaLiST Drive weights are often unavailable; use distilled MTDVocaLiST.
if (-not (Test-Path "third_party\MTDVocaLiST\.git")) {
    Write-Host "Cloning MTDVocaLiST (VocaLiST family)..."
    git clone --depth 1 https://github.com/xjchenGit/MTDVocaLiST.git third_party/MTDVocaLiST
} else {
    Write-Host "MTDVocaLiST already present"
}

if (-not (Test-Path "third_party\vocalist\.git")) {
    Write-Host "Cloning original VocaLiST repo (reference only)..."
    git clone --depth 1 https://github.com/vskadandale/vocalist.git third_party/vocalist
}

Write-Host "Ensuring Python deps (omegaconf, timm)..."
uv sync

Write-Host "Downloading Synchformer LRS3 weights..."
uv run python -c @"
from pathlib import Path
import sys
root = Path('third_party/Synchformer').resolve()
sys.path.insert(0, str(root))
from utils.utils import check_if_file_exists_else_download
exp = '23-12-23T18-33-57'
cfg = root / 'logs' / 'sync_models' / exp / f'cfg-{exp}.yaml'
ckpt = root / 'logs' / 'sync_models' / exp / f'{exp}.pt'
check_if_file_exists_else_download(str(cfg))
check_if_file_exists_else_download(str(ckpt))
print('Synchformer OK:', ckpt)
"@

$MtdWeights = "models\pure_MTDVocaLiST.pth"
if (-not (Test-Path $MtdWeights)) {
    Write-Host "Downloading MTDVocaLiST weights from GitHub Releases..."
    Invoke-WebRequest `
        -Uri "https://github.com/xjchenGit/MTDVocaLiST/releases/download/v1.0/pure_MTDVocaLiST.pth" `
        -OutFile $MtdWeights
} else {
    Write-Host "MTDVocaLiST weights already present: $MtdWeights"
}

Write-Host ""
Write-Host "Smoke compare (30s):"
Write-Host "  uv run python run_compare_lipsync.py --device cuda --max-seconds 30"
