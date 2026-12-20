# CPU-only API in front of the GPU job (no torch). Build from the repo root:
#   docker build -f api/Dockerfile -t video-audit-api .
FROM python:3.12-slim

ENV PYTHONUNBUFFERED=1 PYTHONDONTWRITEBYTECODE=1
WORKDIR /srv

COPY api/requirements.txt ./requirements.txt
RUN pip install --no-cache-dir -r requirements.txt

# Only the stdlib-only helper (URL validation) from the main package.
COPY src/video_audit/__init__.py src/video_audit/gcs_io.py ./video_audit/
COPY api/app.py ./app.py

# 1 vCPU / 512Mi is plenty: requests mostly wait on the GPU job.
CMD exec uvicorn app:app --host 0.0.0.0 --port ${PORT:-8080} --timeout-keep-alive 650
