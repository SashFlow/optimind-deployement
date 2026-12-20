#!/usr/bin/env python
"""Execute the Cloud Run video-audit job N times and estimate cost.

Reads wall-clock from the Job execution and in-container timings from the
uploaded audit.json (gs://.../audit.json).

Pricing defaults (Cloud Run GPU, non-zonal redundancy, approx USD):
  L4 GPU:   $0.0001867 / second
  vCPU:     $0.000018 / vCPU-second
  Memory:   $0.000002 / GiB-second
  (GPU instances also bill a 1-minute minimum — reflected in cost_billed_sec)

Example:
  uv run python scripts/benchmark_cloudrun.py \\
    --project my-proj --region us-central1 --job video-audit --runs 2 \\
    --video gs://bucket/input/session.mp4 \\
    --transcript gs://bucket/input/chat_history.json \\
    --out-prefix gs://bucket/bench/
"""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
import time
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))

# Approx Cloud Run GPU prices (USD / second), non-zonal L4.
PRICE_L4_PER_SEC = 0.0001867
PRICE_VCPU_PER_SEC = 0.000018
PRICE_GIB_PER_SEC = 0.000002
GPU_MIN_BILL_SEC = 60.0
DEFAULT_VCPU = 4
DEFAULT_GIB = 16.0


def parse_args() -> argparse.Namespace:
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--project", required=True)
    p.add_argument("--region", default="us-central1")
    p.add_argument("--job", default="video-audit")
    p.add_argument("--runs", type=int, default=2)
    p.add_argument("--video", required=True, help="gs:// path to session video")
    p.add_argument("--transcript", required=True, help="gs:// path to chat_history.json")
    p.add_argument(
        "--out-prefix",
        required=True,
        help="gs:// prefix; each run writes to <prefix>/run_<i>/",
    )
    p.add_argument("--device", default="cuda")
    p.add_argument("--vcpu", type=int, default=DEFAULT_VCPU)
    p.add_argument("--memory-gib", type=float, default=DEFAULT_GIB)
    p.add_argument(
        "--output",
        type=Path,
        default=ROOT / "outputs" / "cloudrun_benchmark.json",
    )
    p.add_argument(
        "--poll-seconds",
        type=float,
        default=15.0,
        help="Seconds between execution status polls",
    )
    return p.parse_args()


def _run(cmd: list[str]) -> str:
    proc = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if proc.returncode != 0:
        raise RuntimeError(
            f"Command failed ({proc.returncode}): {' '.join(cmd)}\n{proc.stderr}"
        )
    return proc.stdout


def execute_job(
    *,
    project: str,
    region: str,
    job: str,
    video: str,
    transcript: str,
    out_uri: str,
    device: str,
) -> str:
    """Start a job execution; return execution name."""
    args = (
        f"--video,{video},"
        f"--transcript,{transcript},"
        f"--out,{out_uri},"
        f"--device,{device}"
    )
    out = _run(
        [
            "gcloud",
            "run",
            "jobs",
            "execute",
            job,
            f"--project={project}",
            f"--region={region}",
            f"--args={args}",
            "--format=value(metadata.name)",
        ]
    )
    name = out.strip().splitlines()[-1].strip()
    if not name:
        raise RuntimeError("gcloud did not return an execution name")
    return name


def wait_execution(
    *,
    project: str,
    region: str,
    execution: str,
    poll_seconds: float,
) -> dict:
    """Poll until the execution completes; return status JSON."""
    while True:
        raw = _run(
            [
                "gcloud",
                "run",
                "jobs",
                "executions",
                "describe",
                execution,
                f"--project={project}",
                f"--region={region}",
                "--format=json",
            ]
        )
        data = json.loads(raw)
        conds = data.get("status", {}).get("conditions") or []
        completed = next((c for c in conds if c.get("type") == "Completed"), None)
        if completed and completed.get("status") in ("True", "False"):
            return data
        time.sleep(poll_seconds)


def _parse_rfc3339(ts: str | None) -> float | None:
    if not ts:
        return None
    # 2026-01-01T00:00:00.123456Z
    ts = ts.replace("Z", "+00:00")
    try:
        return datetime.fromisoformat(ts).timestamp()
    except ValueError:
        return None


def wall_seconds(execution: dict) -> float | None:
    start = _parse_rfc3339(
        (execution.get("status") or {}).get("startTime")
        or (execution.get("metadata") or {}).get("creationTimestamp")
    )
    end = _parse_rfc3339((execution.get("status") or {}).get("completionTime"))
    if start is None or end is None:
        return None
    return max(0.0, end - start)


def download_audit_json(uri: str, dest: Path) -> dict:
    from video_audit.gcs_io import download_gcs

    path = download_gcs(uri, dest)
    return json.loads(path.read_text(encoding="utf-8"))


def estimate_cost(wall_sec: float, *, vcpu: int, memory_gib: float) -> dict:
    billed = max(wall_sec, GPU_MIN_BILL_SEC)
    gpu = billed * PRICE_L4_PER_SEC
    cpu = billed * vcpu * PRICE_VCPU_PER_SEC
    mem = billed * memory_gib * PRICE_GIB_PER_SEC
    total = gpu + cpu + mem
    return {
        "wall_sec": round(wall_sec, 3),
        "billed_sec": round(billed, 3),
        "gpu_usd": round(gpu, 6),
        "cpu_usd": round(cpu, 6),
        "memory_usd": round(mem, 6),
        "total_usd": round(total, 6),
        "prices": {
            "l4_per_sec": PRICE_L4_PER_SEC,
            "vcpu_per_sec": PRICE_VCPU_PER_SEC,
            "gib_per_sec": PRICE_GIB_PER_SEC,
            "gpu_min_bill_sec": GPU_MIN_BILL_SEC,
        },
    }


def main() -> int:
    args = parse_args()
    runs: list[dict] = []
    prefix = args.out_prefix.rstrip("/")

    for i in range(1, args.runs + 1):
        out_uri = f"{prefix}/run_{i}"
        print(f"\n=== Run {i}/{args.runs} -> {out_uri} ===")
        t0 = time.perf_counter()
        execution = execute_job(
            project=args.project,
            region=args.region,
            job=args.job,
            video=args.video,
            transcript=args.transcript,
            out_uri=out_uri,
            device=args.device,
        )
        print(f"execution: {execution}")
        status = wait_execution(
            project=args.project,
            region=args.region,
            execution=execution,
            poll_seconds=args.poll_seconds,
        )
        wall = wall_seconds(status)
        ok = False
        conds = (status.get("status") or {}).get("conditions") or []
        completed = next((c for c in conds if c.get("type") == "Completed"), None)
        if completed and completed.get("status") == "True":
            ok = True
        audit = None
        audit_uri = f"{out_uri}/audit.json"
        try:
            dest = ROOT / "outputs" / "cloudrun_bench_tmp" / f"run_{i}_audit.json"
            dest.parent.mkdir(parents=True, exist_ok=True)
            audit = download_audit_json(audit_uri, dest)
        except Exception as exc:
            print(f"[warn] could not download audit.json: {exc}")

        cost = estimate_cost(
            wall or (time.perf_counter() - t0),
            vcpu=args.vcpu,
            memory_gib=args.memory_gib,
        )
        video_dur = None if not audit else audit.get("video_duration_sec")
        per_min = None
        if video_dur and video_dur > 0:
            per_min = round(cost["total_usd"] / (video_dur / 60.0), 6)

        entry = {
            "run": i,
            "execution": execution,
            "ok": ok,
            "wall_sec_gcloud": wall,
            "cost": cost,
            "cost_per_video_minute_usd": per_min,
            "timings_sec": None
            if not audit
            else {
                t["name"]: {"seconds": t["seconds"], "ok": t["ok"], "error": t.get("error")}
                for t in (audit.get("timings") or [])
            },
            "realtime_factor": None if not audit else audit.get("realtime_factor"),
            "video_duration_sec": video_dur,
            "audit_uri": audit_uri,
            "cold_or_warm": "cold" if i == 1 else "warm",
        }
        runs.append(entry)
        print(
            f"  ok={ok} wall={wall}s billed={cost['billed_sec']}s "
            f"cost=${cost['total_usd']:.4f} per_min=${per_min}"
        )

    ok_runs = [r for r in runs if r["ok"]]
    summary = {
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "project": args.project,
        "region": args.region,
        "job": args.job,
        "video": args.video,
        "transcript": args.transcript,
        "runs": runs,
        "mean_wall_sec": None,
        "mean_cost_usd": None,
        "mean_cost_per_video_minute_usd": None,
        "cold_start_wall_sec": runs[0]["wall_sec_gcloud"] if runs else None,
        "warm_mean_wall_sec": None,
    }
    if ok_runs:
        walls = [r["wall_sec_gcloud"] for r in ok_runs if r["wall_sec_gcloud"] is not None]
        costs = [r["cost"]["total_usd"] for r in ok_runs]
        per_mins = [
            r["cost_per_video_minute_usd"]
            for r in ok_runs
            if r["cost_per_video_minute_usd"] is not None
        ]
        if walls:
            summary["mean_wall_sec"] = round(sum(walls) / len(walls), 3)
        if costs:
            summary["mean_cost_usd"] = round(sum(costs) / len(costs), 6)
        if per_mins:
            summary["mean_cost_per_video_minute_usd"] = round(
                sum(per_mins) / len(per_mins), 6
            )
        warm = [
            r["wall_sec_gcloud"]
            for r in ok_runs[1:]
            if r["wall_sec_gcloud"] is not None
        ]
        if warm:
            summary["warm_mean_wall_sec"] = round(sum(warm) / len(warm), 3)

    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(summary, indent=2), encoding="utf-8")
    print(f"\nWrote {args.output}")
    print(
        f"mean_wall={summary['mean_wall_sec']}s "
        f"mean_cost=${summary['mean_cost_usd']} "
        f"per_video_min=${summary['mean_cost_per_video_minute_usd']}"
    )
    return 0 if all(r["ok"] for r in runs) else 1


if __name__ == "__main__":
    raise SystemExit(main())
