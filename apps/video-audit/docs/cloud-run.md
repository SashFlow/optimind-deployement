# Running the audit on Cloud Run (GPU job + API)

```text
worker ──POST {recording_url, chat_history}──►  video-audit-api  (Cloud Run service, CPU, scales to zero)
                                                   │ 1. validate + store chat JSON in GCS
                                                   │ 2. run_job (args override)
                                                   ▼
                                              video-audit  (Cloud Run **Job**, 1× L4, billed only while it runs)
                                                   │ downloads the recording URL, runs the pipeline,
                                                   │ uploads audit.json + artifacts to gs://BUCKET/audits/<id>/output/
worker ◄──────── 200 {report} ────────────────────┘ 3. API waits for the execution, returns audit.json
```

Why a Job behind a thin API: the GPU is billed only for the seconds the job runs. A GPU *Service*
stays billed while idle before it scales down. The API is CPU-only and bills only while a request waits.

## Request / response

`POST /v1/audits` (private: needs an OIDC token, see below)

```json
{
  "recording_url": "https://storage.googleapis.com/.../SESSION_2026-12-08T07-08-18-288Z_4505.mp4?X-Goog-Signature=...",
  "chat_history": { "items": [ ... ] },
  "request_id": "optional-idempotency-key",
  "transcript_offset_sec": 1796713702.5,
  "wait": true,
  "mode": "full"
}
```

- `recording_url`: https only. Private/loopback/metadata addresses are rejected; set
  `ALLOWED_URL_HOSTS` (comma-separated suffixes) on the job and API to restrict hosts further.
  Use short-lived signed URLs: the URL is passed to the job as an argument and is visible in the
  execution's configuration. It is **not** written to the status file.
- `chat_history`: the LiveKit `chat_history.json` object (must contain `items`).
- `transcript_offset_sec`: Unix epoch of video t=0. **Required unless the recording filename
  contains `SESSION_<ISO>Z`** (the pipeline derives the offset from that stamp otherwise).
- `request_id`: re-posting the same id never starts a second GPU run while one is running or has
  succeeded, so queue-worker retries are safe. A failed run is re-run.
- `wait` (default true): hold the request until the job finishes.
- `mode` (`full` default, or `audio`): `audio` skips headcount, lipsync, and gaze.

Responses:

| Code | Meaning |
|------|---------|
| 200 | `{id, status:"succeeded", report:{...audit.json...}, output_prefix, execution}` |
| 202 | Still running (`wait:false` or > `WAIT_SECONDS`, default 840 s). Poll `GET /v1/audits/{id}` |
| 422 | Bad input (no `items`, missing offset, rejected URL) |
| 502 | Job failed. `{status:"failed", log_uri, error?}` |

`GET /v1/audits/{id}` → status, and `report` once succeeded (always HTTP 200; 404 for unknown ids).
Artifacts (JSON/CSV/RTTM/WAV) stay in `gs://BUCKET/audits/<id>/output/` for 7 days (bucket lifecycle).

Worker example:

```python
import google.auth.transport.requests, google.oauth2.id_token, requests

API = "https://video-audit-api-XXXX.a.run.app"
token = google.oauth2.id_token.fetch_id_token(google.auth.transport.requests.Request(), API)
r = requests.post(f"{API}/v1/audits", headers={"Authorization": f"Bearer {token}"},
                  json={"recording_url": url, "chat_history": chat, "request_id": job_id}, timeout=900)
if r.status_code == 202:  # poll GET /v1/audits/{id} every ~10 s
    ...
report = r.json()["report"]
```

## One-time setup

Requires `gcloud auth login` and a billing-enabled project. L4 on Cloud Run is only available in
some regions (docs list `us-central1`, `europe-west1`, `europe-west4`, `asia-southeast1`,
`us-east4`; `asia-south1` was **not** in the current list when checked, so try it first only
if you need Mumbai). Keep the bucket in the same region as the job.

```bash
export PROJECT_ID=voice-ai-493817 REGION=asia-southeast1 BUCKET=voice-ai-493817-video-audit
export HF_TOKEN=hf_...        # build-time only (bakes pyannote weights); accept the community-1 terms first

./deploy/setup_infra.sh       # APIs, Artifact Registry, bucket (+7-day lifecycle), service accounts, IAM, hf-token secret
./deploy/cloudrun_job.sh      # Cloud Build -> image, deploy the GPU job
./deploy/deploy_api.sh        # build + deploy the private API, prints its URL
```

Then allow your worker to call the API:

```bash
gcloud run services add-iam-policy-binding video-audit-api --region=$REGION \
  --member=serviceAccount:WORKER_SA --role=roles/run.invoker
```

IAM summary:

| Identity | Roles |
|----------|-------|
| `video-audit-job` SA | `storage.objectAdmin` on the bucket, `artifactregistry.reader` |
| `video-audit-api` SA | `storage.objectAdmin` on the bucket, `run.jobsExecutorWithOverrides` + `run.viewer` on the job, `iam.serviceAccountUser` on the job SA |
| Worker | `run.invoker` on the API |
| Cloud Build SAs | `secretmanager.secretAccessor` on `hf-token` |

## Operations

- **Concurrency:** each request is one job execution on one L4. New projects start with 3 L4 GPUs of
  quota per region, so keep the worker at ≤ 3 concurrent audits (or request more quota).
- **Cost:** about $0.00029/s while a job runs (L4 + 4 vCPU + 16 GiB) → roughly $0.02 per 5-min video,
  $0.035 per 10-min video of pipeline time, plus cold start. Measure real execution time with
  `scripts/benchmark_cloudrun.py`.
- **Speed:** the pipeline is CPU-bound (≈63% average, 94% p95 on 4 vCPU). L4 jobs allow up to
  8 vCPU / 32 GiB; benchmark `CPU=8 ./deploy/cloudrun_job.sh` — it pays off if wall time drops by more
  than ~20%. Flags live in the API's `AUDIT_FLAGS` env var (default: the fast configuration).
- **Weights:** baked into the image; the job runs with `HF_HUB_OFFLINE=1` and needs no secret at runtime.

## Verified vs not verified

Verified (on the L4 VM / locally): the whole pipeline from an https URL with `HF_HUB_OFFLINE=1` and no
token (72.6 s on the reference session, identical results); pyannote loading offline; the API logic and
URL guard against in-memory fakes (`tests/test_cloudrun_api.py`, 15 tests).

Not verified until the first real deploy: Cloud Build of the new Dockerfile; the Cloud Run Jobs API
calls in `api/app.py` (`run_job` execution name, `get_execution` fields); L4 availability and quota in
your chosen region; whether NVDEC (`h264_cuvid`) is available inside Cloud Run (the job log prints
`decoder=h264_cuvid` or `decoder=software`; software decode costs about 9 s more per pass); cold-start time.
