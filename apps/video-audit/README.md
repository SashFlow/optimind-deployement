# Video Audit Pipeline

Unified session audit v2:

**transcript** → **RF-DETR Nano headcount** → **pyannote community-1 (local, fp32)** → **audio attribution** (agent / applicant / background_speech / noise) → **MTDVocaLiST primary-speaker vote** → **gaze on primary track**.

Inputs: session video + LiveKit `chat_history.json` (local paths or `gs://`).

Optional MediaPipe backends and SyncNet remain available as standalone CLIs.

Tested target: Windows + NVIDIA GPU + Python 3.12 (CUDA torch cu124).  
Package manager: **[uv](https://docs.astral.sh/uv/)**.

## Setup

```powershell
.\scripts\setup.ps1
# Lipsync (VocaLiST) weights + third_party checkout:
.\scripts\setup_lipsync_alt.ps1
```

Or:

```powershell
uv sync
uv run python scripts\download_assets.py
```

## Run session audit

Needs a Hugging Face token for pyannote community-1:

1. Accept: https://huggingface.co/pyannote/speaker-diarization-community-1  
2. Put `HF_TOKEN=hf_...` in `.env` (or pass `--token`)

```powershell
uv run python run_session_audit.py --device cuda `
  --video data\videos\SESSION_2026-12-08T07-08-18-288Z_4505.mp4 `
  --transcript data\videos\p_1ynt390zaht_RM_2VQGPdZoc68m_chat_history.json `
  --out outputs\session_audit_v2\SESSION_2026-12-08T07-08-18-288Z_4505
```

GCS I/O (Cloud Run Job):

```powershell
uv sync --extra gcs
uv run python run_session_audit.py --device cuda `
  --video gs://BUCKET/input/session.mp4 `
  --transcript gs://BUCKET/input/chat_history.json `
  --out gs://BUCKET/output/session/
```

Fast configuration (opt-in flags, ~2x faster on the reference session; see [`docs/session-audit-pipeline.md`](docs/session-audit-pipeline.md)):

```powershell
uv run python run_session_audit.py --device cuda `
  --shared-decode --detect-batch 8 --lipsync-detect-every 5 --cmc-downscale 8 `
  --video ... --transcript ... --out ...
```

Diarization runs locally in fp32 (fp16 merges speakers). It is not available through the pyannote.ai API any more.

Outputs: `outputs/session_audit/<stem>/` (or `--out`)

| File | Contents |
|------|----------|
| `audit.json` | Combined report (all stages + timings + realtime_factor) |
| `transcript.json` | Video-relative agent/applicant turns |
| `human_count.*` | Timestamped headcounts + track boxes (Nano) |
| `*_diarization.json` / `.rttm` | Speakers with `start_ts` / `end_ts` |
| `attribution.json` | agent / applicant / background_speech / noise |
| `lipsync.json` | VocaLiST per-track vote + primary track |
| `gaze.json` / `.csv` / `.events.csv` | Looking-away on the primary track |

**Looking-away heuristic:** webcam ≈ near screen. Face with `|yaw| ≥ 25°` or `|pitch| ≥ 20°` (or no face) counts as away. Tune with `--yaw-away-deg` / `--pitch-away-deg`.

## Cloud Run GPU Job

From this repo (`apps/video-audit`):

```powershell
.\deploy\deploy.ps1
```

Defaults target project `optimind-511408`, job `video-audit-xr`, API `video-audit-api`. `POST /v1/audits` accepts `mode: "audio" | "full"`.

```bash
export PROJECT_ID=optimind-511408 REGION=asia-southeast1 HF_TOKEN=hf_... BUCKET=optimind-511408-video-audit-sg
# one-time: store HF token for Cloud Build
echo -n "$HF_TOKEN" | gcloud secrets create hf-token --data-file=-
./deploy/cloudrun_job.sh

uv run python scripts/benchmark_cloudrun.py \
  --project "$PROJECT_ID" --region "$REGION" --job video-audit --runs 2 \
  --video "gs://$BUCKET/input/session.mp4" \
  --transcript "gs://$BUCKET/input/chat_history.json" \
  --out-prefix "gs://$BUCKET/bench/"
```

## Individual CLIs

```powershell
uv run python run_human_count.py --device cuda --video path\to\session.mp4
uv run python run_human_count.py --backend mediapipe --video data\videos\people_walking.mp4
uv run python run_gaze.py --device cuda --video path\to\session.mp4
uv run python run_gaze.py --backend mediapipe --video path\to\session.mp4
uv run python run_compare_backends.py --device cuda
uv run python run_diarize.py --device cuda --video path\to\session.mp4
uv run python run_syncnet.py --device cuda --timeline --video path\to\session.mp4 --full
uv run python run_compare_lipsync.py --device cuda --max-seconds 30
uv run python run_pipeline.py --device cuda --video data\videos\people_walking.mp4
```

### Lipsync alternatives (SyncNet vs Synchformer vs MTDVocaLiST)

Self-host only — no Google/AWS detection APIs. Setup:

```powershell
.\scripts\setup_lipsync_alt.ps1
uv run python run_compare_lipsync.py --device cuda --max-seconds 30
```

Uses **Synchformer** (LRS3) and **MTDVocaLiST** (distilled VocaLiST; original Drive weights are often unavailable). Writes per-backend JSON/CSV under `outputs/lipsync_compare/<stem>/`. Confidence scales differ across models; compare offsets on shared windows, not raw scores.

How the MTDVocaLiST path works (rates, mouth crops, SPEAKER-gated no-pad scoring): [`docs/mtdvocalist-pipeline.md`](docs/mtdvocalist-pipeline.md).

## Dependencies

| Command | Purpose |
|---------|---------|
| `uv sync` | Create/update `.venv` from lockfile |
| `uv lock` | Refresh lock after editing `pyproject.toml` |
| `uv add` / `uv remove` | Change dependencies |
| `uv run …` | Run inside the project env |

CUDA wheels come from the `pytorch-cu124` index in `pyproject.toml`.

## Layout

| Path | Role |
|------|------|
| `pyproject.toml` / `uv.lock` | Dependencies (source of truth) |
| `run_session_audit.py` | Combined pipeline |
| `run_*.py` | Single-stage CLIs |
| `src/video_audit/` | Library modules |
| `models/` | Weights (downloaded) |
| `scripts/setup.ps1` | `uv sync` + assets + verify |

## Notes

- Stages run sequentially and free GPU memory between them.
- YuNet stays on CPU OpenCV DNN in the gaze render path.
- L2CS Gaze360 weights are research-oriented; check terms for commercial use.
