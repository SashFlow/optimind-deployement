"""Tests for the Cloud Run API (api/app.py) and the URL download guard (gcs_io).

GCS and Cloud Run are replaced with in-memory fakes; no network or GCP access needed.
Run: pytest tests/ (needs fastapi, httpx, pytest, requests).
"""

from __future__ import annotations

import http.server
import json
import sys
import threading
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))
sys.path.insert(0, str(ROOT / "api"))

from fastapi.testclient import TestClient  # noqa: E402

import app as api  # noqa: E402
from video_audit import gcs_io  # noqa: E402

CHAT = {"items": [{"id": "i1", "type": "message", "role": "user", "created_at": 1.0}]}
URL = "https://storage.example.com/rec/SESSION_2026-12-08T07-08-18-288Z_4505.mp4?X-Sig=SECRET"


class Fake:
    def __init__(self) -> None:
        self.store: dict[str, object] = {}
        self.started: list[list[str]] = []
        self.states: list[str] = ["running", "succeeded"]
        self.report = {"realtime_factor": 0.25}

    def write(self, key, payload):
        self.store[key] = json.loads(json.dumps(payload))

    def read(self, key):
        return self.store.get(key)

    def start(self, args):
        self.started.append(args)
        n = len(self.started)
        if self.states[-1] == "succeeded":
            # the job would have written its output
            prefix = args[args.index("--out") + 1].split("/", 3)[3]
            self.store[f"{prefix}/audit.json"] = self.report
        return f"projects/p/locations/r/jobs/j/executions/e{n}"

    def state(self, _name):
        s = self.states.pop(0) if len(self.states) > 1 else self.states[0]
        return {"state": s, "log_uri": "https://logs/x"}


@pytest.fixture()
def env(monkeypatch):
    fake = Fake()
    monkeypatch.setenv("BUCKET", "bkt")
    monkeypatch.setenv("PROJECT_ID", "proj")
    monkeypatch.setenv("REGION", "asia-southeast1")
    monkeypatch.setenv("POLL_SECONDS", "0")
    monkeypatch.setenv("WAIT_SECONDS", "30")
    monkeypatch.setattr(api, "_gcs_write_json", fake.write)
    monkeypatch.setattr(api, "_gcs_read_json", fake.read)
    monkeypatch.setattr(api, "_start_execution", fake.start)
    monkeypatch.setattr(api, "_execution_state", fake.state)
    # URL validation needs DNS for public hosts; skip it for the fake host
    monkeypatch.setattr(api, "validate_download_url", lambda u: None)
    return fake, TestClient(api.app)


def test_sync_returns_report_and_builds_job_args(env):
    fake, client = env
    r = client.post("/v1/audits", json={"recording_url": URL, "chat_history": CHAT})
    assert r.status_code == 200, r.text
    body = r.json()
    assert body["status"] == "succeeded" and body["report"] == fake.report
    args = fake.started[0]
    assert args[args.index("--video") + 1] == URL
    assert args[args.index("--transcript") + 1].startswith("gs://bkt/audits/")
    assert "--shared-decode" in args and "--cmc-downscale" in args
    assert "--transcript-offset-sec" not in args  # filename carries SESSION_<ISO>Z
    assert "--skip-human-count" not in args


def test_audio_mode_skips_vision_stages(env):
    fake, client = env
    r = client.post(
        "/v1/audits",
        json={"recording_url": URL, "chat_history": CHAT, "mode": "audio"},
    )
    assert r.status_code == 200, r.text
    args = fake.started[0]
    assert "--skip-human-count" in args
    assert "--skip-lipsync" in args
    assert "--skip-gaze" in args


def test_signed_url_never_persisted(env):
    fake, client = env
    client.post("/v1/audits", json={"recording_url": URL, "chat_history": CHAT})
    assert "SECRET" not in json.dumps(fake.store)


def test_offset_required_when_filename_has_no_session_stamp(env):
    _fake, client = env
    r = client.post(
        "/v1/audits",
        json={"recording_url": "https://h.example.com/rec.mp4", "chat_history": CHAT},
    )
    assert r.status_code == 422
    r = client.post(
        "/v1/audits",
        json={
            "recording_url": "https://h.example.com/rec.mp4",
            "chat_history": CHAT,
            "transcript_offset_sec": 1796713702.5,
        },
    )
    assert r.status_code == 200
    args = _fake.started[0]
    assert args[args.index("--transcript-offset-sec") + 1] == "1796713702.5"


def test_chat_history_must_have_items(env):
    _fake, client = env
    r = client.post("/v1/audits", json={"recording_url": URL, "chat_history": {}})
    assert r.status_code == 422


def test_request_id_is_idempotent(env):
    fake, client = env
    payload = {"recording_url": URL, "chat_history": CHAT, "request_id": "job-1"}
    a = client.post("/v1/audits", json=payload)
    b = client.post("/v1/audits", json=payload)
    assert a.status_code == b.status_code == 200
    assert len(fake.started) == 1  # no second GPU run
    assert b.json()["report"] == fake.report


def test_failed_run_returns_502_and_can_be_retried(env):
    fake, client = env
    fake.states = ["failed"]
    payload = {"recording_url": URL, "chat_history": CHAT, "request_id": "job-2"}
    r = client.post("/v1/audits", json=payload)
    assert r.status_code == 502 and r.json()["status"] == "failed"
    fake.states = ["succeeded"]
    r = client.post("/v1/audits", json=payload)
    assert r.status_code == 200 and len(fake.started) == 2


def test_wait_timeout_returns_202_then_get_completes(env, monkeypatch):
    fake, client = env
    monkeypatch.setenv("WAIT_SECONDS", "0")
    fake.states = ["running"]
    r = client.post("/v1/audits", json={"recording_url": URL, "chat_history": CHAT})
    assert r.status_code == 202
    audit_id = r.json()["id"]
    # job finishes
    fake.states = ["succeeded"]
    prefix = f"audits/{audit_id}/output"
    fake.store[f"{prefix}/audit.json"] = fake.report
    g = client.get(f"/v1/audits/{audit_id}")
    assert g.status_code == 200 and g.json()["status"] == "succeeded"
    assert g.json()["report"] == fake.report


def test_unknown_id_404_and_bad_id_422(env):
    _fake, client = env
    assert client.get("/v1/audits/nope").status_code == 404
    assert client.get("/v1/audits/bad%20id").status_code == 422


# ----------------------------------------------------------------- URL guard
@pytest.mark.parametrize(
    "url",
    [
        "http://example.com/x.mp4",  # not https
        "https://127.0.0.1/x.mp4",  # loopback
        "https://169.254.169.254/computeMetadata/v1/",  # metadata server
        "https://10.0.0.5/x.mp4",  # private
        "ftp://example.com/x.mp4",
    ],
)
def test_url_guard_blocks(url):
    with pytest.raises(ValueError):
        gcs_io.validate_download_url(url)


def test_url_guard_allowlist(monkeypatch):
    monkeypatch.setenv("ALLOWED_URL_HOSTS", "storage.googleapis.com")
    with pytest.raises(ValueError):
        gcs_io.validate_download_url("https://evil.example.com/x")


class _Handler(http.server.BaseHTTPRequestHandler):
    payload = b"x" * 5000

    def do_GET(self):  # noqa: N802
        if self.path == "/redir":
            self.send_response(302)
            self.send_header("Location", "/file.mp4")
            self.end_headers()
            return
        self.send_response(200)
        self.send_header("Content-Length", str(len(self.payload)))
        self.end_headers()
        self.wfile.write(self.payload)

    def log_message(self, *_):
        pass


def _serve():
    srv = http.server.HTTPServer(("127.0.0.1", 0), _Handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


def test_download_follows_redirect_and_enforces_size(tmp_path, monkeypatch):
    monkeypatch.setattr(gcs_io, "validate_download_url", lambda u: None)  # local server
    srv = _serve()
    base = f"http://127.0.0.1:{srv.server_port}"
    try:
        out = gcs_io.download_http(f"{base}/redir", tmp_path / "a.mp4")
        assert out.read_bytes() == _Handler.payload
        with pytest.raises(ValueError):
            gcs_io.download_http(f"{base}/file.mp4", tmp_path / "b.mp4", max_bytes=100)
        assert not (tmp_path / "b.mp4").exists()
    finally:
        srv.shutdown()
