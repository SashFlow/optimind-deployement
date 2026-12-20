# Session worker (track-merge + post-processing)

BullMQ consumers for:

1. **merge-tracks** — merge per-role LiveKit track egress into one session recording
2. **post-processing** — Gemini section analysis, optional face matching, PDF report

## Track merge

Alignment and mix match `python_compose/` (egress-canvas compose):

1. Prefer each track's `fileStartedAtNs`, else `startedAtNs`
2. Earliest align time → session `t=0`
3. Place user + agent audio on a shared 48 kHz canvas (additive mix + soft clip)
4. Pad user video with `tpad`, then mux with the mixed audio

The Node worker downloads tracks (LiveKit listEgress + DB fallback), then shells
out to `python_compose/compose_merge.py`.

## Post-processing

Runs `@repo/post-processing` for a session: resolve media variables, call Gemini
per enabled section, optional AWS Rekognition face match, then upload
`post-processing-report.pdf` to the end-user files bucket.

## Requirements

- `REDIS_URL` pointing at a Redis instance
- `DATABASE_URL`
- Recordings S3 credentials (`S3_BUCKET_RECORDINGS` + access keys; see root `.env.example`)
- End-user files bucket credentials (for PDF upload)
- LiveKit credentials (track merge)
- `GOOGLE_GENERATIVE_AI_API_KEY` or `GEMINI_API_KEY` (post-processing sections)
- Optional: `AWS_RECOGNITION_ACCESS_KEY_ID` / `AWS_RECOGNITION_SECRET_ACCESS_KEY` (face matching)
- Session audit: `VIDEO_AUDIT_API_URL`, `GCP_SERVICE_ACCOUNT_JSON` (Cloud Run invoker)
- Deploy/update the audit images: `apps/video-audit/deploy/deploy.ps1`
- System `ffmpeg` on `PATH`
- Python 3 with `numpy`, `soundfile`, `scipy` (see `python_compose/requirements.txt`)

## Run

Start **separately** from the web app (recommended for prod and local):

```bash
# terminal 1 — Next.js API / web
pnpm dev
# or: pnpm start

# terminal 2 — worker (needs REDIS_URL + ffmpeg + Python + Gemini)
pnpm dev:worker
# or: pnpm start:worker
```

Both together (optional):

```bash
pnpm dev:all
pnpm start:all
```

## Docker

Build from the monorepo root (worker image includes `ffmpeg` + compose Python deps):

```bash
pnpm docker:build:web      # Dockerfile → optimind-saas
pnpm docker:build:worker   # Dockerfile.worker → optimind-worker
```

```bash
docker run --env-file .env.local optimind-worker
```

Required runtime env: `REDIS_URL`, `DATABASE_URL`, recordings + end-user storage
credentials, LiveKit credentials, Gemini API key (and Rekognition if face matching
is enabled).

## Local sample

```bash
pnpm --filter @repo/worker merge:local -- --session <sessionId> [--out <dir>]
```

Offline compose against local files / LiveKit timestamps:

```bash
python apps/worker/python_compose/compose_session.py <room>
```
