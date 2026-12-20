"""Input/output helpers for Cloud Run jobs: ``gs://`` objects and signed ``https://`` URLs."""

from __future__ import annotations

import ipaddress
import os
import socket
import tempfile
from pathlib import Path
from urllib.parse import unquote, urljoin, urlparse


def is_gcs_uri(path: str | Path) -> bool:
    return str(path).startswith("gs://")


def _split_gcs(uri: str) -> tuple[str, str]:
    raw = uri[len("gs://") :]
    bucket, _, key = raw.partition("/")
    if not bucket or not key:
        raise ValueError(f"Invalid GCS URI: {uri}")
    return bucket, key


def download_gcs(uri: str, dest: Path | None = None) -> Path:
    """Download ``gs://bucket/key`` to ``dest`` (or a temp file) and return the local path."""
    from google.cloud import storage

    bucket_name, key = _split_gcs(uri)
    client = storage.Client()
    blob = client.bucket(bucket_name).blob(key)
    if dest is None:
        suffix = Path(key).suffix or ".bin"
        tmp = tempfile.NamedTemporaryFile(prefix="gcs_", suffix=suffix, delete=False)
        dest = Path(tmp.name)
        tmp.close()
    else:
        dest = Path(dest)
        dest.parent.mkdir(parents=True, exist_ok=True)
    blob.download_to_filename(str(dest))
    return dest


def upload_gcs(local_path: Path, uri: str) -> str:
    """Upload a local file to ``gs://bucket/key``."""
    from google.cloud import storage

    local_path = Path(local_path)
    bucket_name, key = _split_gcs(uri)
    client = storage.Client()
    blob = client.bucket(bucket_name).blob(key)
    blob.upload_from_filename(str(local_path))
    return uri


def upload_dir_gcs(local_dir: Path, uri_prefix: str) -> list[str]:
    """Upload all files under ``local_dir`` to ``gs://bucket/prefix/``."""
    local_dir = Path(local_dir)
    prefix = uri_prefix.rstrip("/")
    uploaded: list[str] = []
    for path in local_dir.rglob("*"):
        if not path.is_file():
            continue
        rel = path.relative_to(local_dir).as_posix()
        dest = f"{prefix}/{rel}"
        upload_gcs(path, dest)
        uploaded.append(dest)
    return uploaded


def is_http_url(path: str | Path) -> bool:
    return str(path).lower().startswith(("http://", "https://"))


def is_remote(path: str | Path) -> bool:
    """True when ``path`` must be fetched (gs:// or http(s)://) before use."""
    return is_gcs_uri(path) or is_http_url(path)


def _allowed_hosts() -> list[str]:
    raw = os.environ.get("ALLOWED_URL_HOSTS", "")
    return [h.strip().lower().lstrip(".") for h in raw.split(",") if h.strip()]


def validate_download_url(url: str) -> None:
    """Reject URLs the job must not fetch (SSRF guard).

    https only (``ALLOW_HTTP_URLS=1`` to permit http), optional host allow-list
    via ``ALLOWED_URL_HOSTS`` (suffix match), and no private/loopback/link-local
    addresses (blocks the metadata server). DNS is re-resolved by ``requests``,
    so this is a best-effort guard, not a complete rebinding defence.
    """
    parsed = urlparse(url)
    allow_http = os.environ.get("ALLOW_HTTP_URLS") == "1"
    if parsed.scheme != "https" and not (allow_http and parsed.scheme == "http"):
        raise ValueError(f"Only https URLs are allowed: {parsed.scheme or 'none'}://")
    host = (parsed.hostname or "").lower()
    if not host:
        raise ValueError("URL has no host")
    allow = _allowed_hosts()
    if allow and not any(host == h or host.endswith("." + h) for h in allow):
        raise ValueError(f"Host not in ALLOWED_URL_HOSTS: {host}")
    port = parsed.port or (443 if parsed.scheme == "https" else 80)
    for info in socket.getaddrinfo(host, port, proto=socket.IPPROTO_TCP):
        ip = ipaddress.ip_address(info[4][0])
        if (
            ip.is_private
            or ip.is_loopback
            or ip.is_link_local
            or ip.is_reserved
            or ip.is_multicast
            or ip.is_unspecified
        ):
            raise ValueError(f"Refusing to fetch non-public address for {host}")


def download_http(
    url: str,
    dest: Path,
    *,
    max_bytes: int | None = None,
    max_redirects: int = 3,
    timeout: tuple[float, float] = (10.0, 60.0),
) -> Path:
    """Stream a (signed) https URL to ``dest`` with size and redirect limits."""
    import requests

    limit = int(max_bytes or os.environ.get("MAX_DOWNLOAD_BYTES", 4 * 1024**3))
    dest = Path(dest)
    dest.parent.mkdir(parents=True, exist_ok=True)
    part = dest.with_suffix(dest.suffix + ".part")
    current = url
    for _ in range(max_redirects + 1):
        validate_download_url(current)
        with requests.get(
            current, stream=True, allow_redirects=False, timeout=timeout
        ) as resp:
            if resp.is_redirect or resp.status_code in (301, 302, 303, 307, 308):
                loc = resp.headers.get("Location")
                if not loc:
                    raise RuntimeError("Redirect without Location header")
                current = urljoin(current, loc)
                continue
            resp.raise_for_status()
            declared = int(resp.headers.get("Content-Length") or 0)
            if declared > limit:
                raise ValueError(f"Download too large: {declared} > {limit} bytes")
            written = 0
            with part.open("wb") as f:
                for chunk in resp.iter_content(chunk_size=1024 * 1024):
                    written += len(chunk)
                    if written > limit:
                        part.unlink(missing_ok=True)
                        raise ValueError(f"Download exceeded {limit} bytes")
                    f.write(chunk)
            part.replace(dest)
            return dest
    raise RuntimeError(f"Too many redirects (>{max_redirects})")


def _name_from_url(url: str, default: str) -> str:
    name = Path(unquote(urlparse(url).path)).name
    return name or default


def resolve_input(path: str | Path, work_dir: Path) -> Path:
    """Return a local path, downloading gs:// objects or https URLs into ``work_dir``."""
    path_str = str(path)
    if is_gcs_uri(path_str):
        work_dir.mkdir(parents=True, exist_ok=True)
        name = Path(_split_gcs(path_str)[1]).name
        return download_gcs(path_str, work_dir / name)
    if is_http_url(path_str):
        work_dir.mkdir(parents=True, exist_ok=True)
        return download_http(path_str, work_dir / _name_from_url(path_str, "input.bin"))
    return Path(path_str)
