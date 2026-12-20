"""Cloud Run API in front of the GPU audit job.

POST /v1/audits   {recording_url, chat_history, [request_id], [transcript_offset_sec], [wait]}
    -> stores the chat JSON in GCS, starts one execution of the GPU job, waits for it,
       and returns the audit report in the response (200).
       If the job is still running after WAIT_SECONDS (or wait=false) it returns 202 with
       the audit id; poll GET /v1/audits/{id}.
GET  /v1/audits/{id}  -> status, and the report once succeeded.
GET  /healthz

The GPU only bills while the job execution runs; this service is CPU-only and scales
to zero. Deploy it private (no allUnauthenticated) and call it with an OIDC token.
"""

from __future__ import annotations

import json
import logging
import os
import re
import shlex
import time
import uuid
from datetime import datetime, timezone
from typing import Any
from urllib.parse import unquote, urlparse

from fastapi import FastAPI, HTTPException, Response
from pydantic import BaseModel, Field

from video_audit.gcs_io import validate_download_url

log = logging.getLogger("audit-api")
logging.basicConfig(level=logging.INFO)

SESSION_RE = re.compile(
    r"SESSION_\d{4}-\d{2}-\d{2}T\d{2}-\d{2}-\d{2}-\d{3}Z", re.IGNORECASE
)
DEFAULT_FLAGS = (
    "--shared-decode --detect-batch 8 --lipsync-detect-every 5 --cmc-downscale 8"
)
AUDIO_SKIP_FLAGS = ("--skip-human-count", "--skip-lipsync", "--skip-gaze")


def _cfg(name: str, default: str | None = None) -> str:
    value = os.environ.get(name, default)
    if value is None:
        raise RuntimeError(f"Missing required environment variable {name}")
    return value


app = FastAPI(title="video-audit API", version="1")


class AuditRequest(BaseModel):
    recording_url: str = Field(..., description="https URL (e.g. signed) of the recording")
    chat_history: dict[str, Any] = Field(
        ..., description="LiveKit chat_history JSON object (must contain 'items')"
    )
    request_id: str | None = Field(
        None,
        pattern=r"^[A-Za-z0-9_-]{1,64}$",
        description="Idempotency key: re-posting the same id never starts a second run "
        "while one is running or has succeeded",
    )
    transcript_offset_sec: float | None = Field(
        None,
        description="Unix epoch of video t=0. Required unless the recording filename "
        "contains SESSION_<ISO>Z",
    )
    wait: bool = True
    mode: str = Field(
        "full",
        pattern=r"^(audio|full)$",
        description="audio skips vision stages; full runs the complete pipeline",
    )


# ---------------------------------------------------------------- GCS helpers
def _bucket():
    from google.cloud import storage

    return storage.Client().bucket(_cfg("BUCKET"))


def _gcs_write_json(key: str, payload: Any) -> None:
    _bucket().blob(key).upload_from_string(
        json.dumps(payload), content_type="application/json"
    )


def _gcs_read_json(key: str) -> Any | None:
    blob = _bucket().blob(key)
    if not blob.exists():
        return None
    return json.loads(blob.download_as_bytes())


# ------------------------------------------------------------ Cloud Run Jobs
def _start_execution(args: list[str]) -> str:
    """Start one execution of the GPU job with per-run args; return its resource name."""
    from google.cloud import run_v2

    name = (
        f"projects/{_cfg('PROJECT_ID')}/locations/{_cfg('REGION')}"
        f"/jobs/{_cfg('JOB_NAME', 'video-audit')}"
    )
    overrides = run_v2.RunJobRequest.Overrides(
        container_overrides=[
            run_v2.RunJobRequest.Overrides.ContainerOverride(args=args)
        ],
        task_count=1,
    )
    op = run_v2.JobsClient().run_job(
        request=run_v2.RunJobRequest(name=name, overrides=overrides)
    )
    meta = getattr(op, "metadata", None)
    exec_name = getattr(meta, "name", "") or ""
    if not exec_name:
        raise RuntimeError("Cloud Run did not return an execution name")
    return exec_name


def _execution_state(exec_name: str) -> dict[str, Any]:
    """Return {'state': running|succeeded|failed, 'log_uri': ...} for an execution."""
    from google.cloud import run_v2

    ex = run_v2.ExecutionsClient().get_execution(name=exec_name)
    pb = run_v2.Execution.pb(ex)
    done = pb.HasField("completion_time")
    if done and ex.succeeded_count >= 1:
        state = "succeeded"
    elif done or ex.failed_count > 0 or ex.cancelled_count > 0:
        state = "failed"
    else:
        state = "running"
    return {"state": state, "log_uri": ex.log_uri}


# ---------------------------------------------------------------------- core
def _now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def _prefix(audit_id: str) -> str:
    return f"audits/{audit_id}"


def _recording_name(url: str) -> str:
    return os.path.basename(unquote(urlparse(url).path))


def _wait_for(exec_name: str, deadline: float) -> dict[str, Any]:
    poll = float(_cfg("POLL_SECONDS", "5"))
    while True:
        st = _execution_state(exec_name)
        if st["state"] != "running" or time.monotonic() >= deadline:
            return st
        time.sleep(poll)


def _finish(audit_id: str, status_doc: dict[str, Any], st: dict[str, Any]):
    """Record the terminal state and build the response body."""
    status_doc["status"] = st["state"]
    status_doc["log_uri"] = st.get("log_uri") or status_doc.get("log_uri")
    status_doc["updated_at"] = _now()
    if st["state"] == "succeeded":
        report = _gcs_read_json(f"{_prefix(audit_id)}/output/audit.json")
        if report is None:
            status_doc["status"] = "failed"
            status_doc["error"] = "job succeeded but audit.json is missing"
        else:
            _gcs_write_json(f"{_prefix(audit_id)}/status.json", status_doc)
            return 200, {**_public(status_doc), "report": report}
    _gcs_write_json(f"{_prefix(audit_id)}/status.json", status_doc)
    code = 202 if status_doc["status"] == "running" else 502
    return code, _public(status_doc)


def _public(doc: dict[str, Any]) -> dict[str, Any]:
    keys = ("id", "status", "created_at", "updated_at", "execution", "log_uri", "error")
    out = {k: doc[k] for k in keys if doc.get(k) is not None}
    out["output_prefix"] = f"gs://{_cfg('BUCKET')}/{_prefix(doc['id'])}/output/"
    return out


@app.get("/healthz")
def healthz() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/v1/audits")
def create_audit(req: AuditRequest, response: Response) -> dict[str, Any]:
    items = req.chat_history.get("items")
    if not isinstance(items, list) or not items:
        raise HTTPException(422, "chat_history must contain a non-empty 'items' list")
    if (
        req.transcript_offset_sec is None
        and not SESSION_RE.search(_recording_name(req.recording_url))
    ):
        raise HTTPException(
            422,
            "transcript_offset_sec is required unless the recording filename contains "
            "SESSION_<ISO>Z",
        )
    try:
        validate_download_url(req.recording_url)
    except ValueError as exc:
        raise HTTPException(422, f"recording_url rejected: {exc}") from exc

    audit_id = req.request_id or uuid.uuid4().hex[:16]
    status_key = f"{_prefix(audit_id)}/status.json"
    wait_budget = float(_cfg("WAIT_SECONDS", "840"))
    deadline = time.monotonic() + wait_budget

    existing = _gcs_read_json(status_key) if req.request_id else None
    if existing and existing.get("status") in ("running", "succeeded"):
        doc = existing
        if doc["status"] == "running" and req.wait:
            st = _wait_for(doc["execution"], deadline)
        elif doc["status"] == "running":
            st = _execution_state(doc["execution"])
        else:
            st = {"state": "succeeded", "log_uri": doc.get("log_uri")}
        code, body = _finish(audit_id, doc, st)
        response.status_code = code
        return body

    prefix = f"gs://{_cfg('BUCKET')}/{_prefix(audit_id)}"
    _gcs_write_json(f"{_prefix(audit_id)}/input/chat_history.json", req.chat_history)
    args = [
        "--device", "cuda",
        "--video", req.recording_url,
        "--transcript", f"{prefix}/input/chat_history.json",
        "--out", f"{prefix}/output",
        *shlex.split(_cfg("AUDIT_FLAGS", DEFAULT_FLAGS)),
    ]
    if req.mode == "audio":
        args += list(AUDIO_SKIP_FLAGS)
    if req.transcript_offset_sec is not None:
        args += ["--transcript-offset-sec", repr(float(req.transcript_offset_sec))]

    exec_name = _start_execution(args)
    doc = {
        "id": audit_id,
        "status": "running",
        "created_at": _now(),
        "execution": exec_name,
        # never persist the (credentialed) recording URL; keep only its host
        "recording_host": urlparse(req.recording_url).hostname,
        "mode": req.mode,
    }
    _gcs_write_json(status_key, doc)
    log.info("started audit %s execution %s", audit_id, exec_name)

    st = _wait_for(exec_name, deadline) if req.wait else _execution_state(exec_name)
    code, body = _finish(audit_id, doc, st)
    response.status_code = code
    return body


@app.get("/v1/audits/{audit_id}")
def get_audit(audit_id: str, response: Response) -> dict[str, Any]:
    if not re.fullmatch(r"[A-Za-z0-9_-]{1,64}", audit_id):
        raise HTTPException(422, "invalid audit id")
    doc = _gcs_read_json(f"{_prefix(audit_id)}/status.json")
    if doc is None:
        raise HTTPException(404, "unknown audit id")
    if doc["status"] == "running":
        st = _execution_state(doc["execution"])
    else:
        st = {"state": doc["status"], "log_uri": doc.get("log_uri")}
    _code, body = _finish(audit_id, doc, st)
    response.status_code = 200  # GET always reports state in the body
    return body
