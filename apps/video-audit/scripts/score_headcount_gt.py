"""Score headcount backends against session ground truth.

GT: 2 users present most of the time; 2 users partially present →
counts mostly 2, sometimes 3–4; ~4 unique people over the session.
"""

from __future__ import annotations

import json
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / "outputs" / "backend_compare" / "SESSION_2026-12-08T07-08-18-288Z_4505"
FILES = {
    "rfdetr": BASE / "human_count_rfdetr_session.json",
    "mediapipe": BASE / "human_count_mediapipe_session.json",
}


def score(path: Path) -> dict:
    d = json.loads(path.read_text(encoding="utf-8"))
    counts = [s["humans"] for s in d["samples"]]
    n = len(counts)
    hist = dict(sorted(Counter(counts).items()))
    exact2 = sum(1 for x in counts if x == 2) / n
    in_range = sum(1 for x in counts if 2 <= x <= 4) / n
    under = sum(1 for x in counts if x < 2) / n
    over = sum(1 for x in counts if x > 4) / n
    soft_err = []
    for x in counts:
        if x == 2:
            soft_err.append(0.0)
        elif x in (3, 4):
            soft_err.append(0.5)  # expected for partial guests
        else:
            soft_err.append(float(abs(x - 2)))
    peaks = [(s["timestamp"], s["humans"]) for s in d["samples"] if s["humans"] >= 3]
    return {
        "max": d["max_humans"],
        "mean": d["mean_humans"],
        "unique_tracks": len(d["unique_track_ids"]),
        "hist": hist,
        "pct_eq_2": round(exact2, 3),
        "pct_in_2_4": round(in_range, 3),
        "pct_under_2": round(under, 3),
        "pct_over_4": round(over, 3),
        "mae_vs_2": round(sum(abs(x - 2) for x in counts) / n, 3),
        "soft_mae": round(sum(soft_err) / n, 3),
        "n_peaks_ge3": len(peaks),
        "first_peak": peaks[0] if peaks else None,
        "last_peak": peaks[-1] if peaks else None,
    }


def main() -> None:
    print(
        "Ground truth: mostly 2 present; up to 4 when partial guests appear; "
        "~4 unique people total\n"
    )
    out = {}
    for name, path in FILES.items():
        s = score(path)
        out[name] = s
        print(f"=== {name} ===")
        print(
            f"  max={s['max']} mean={s['mean']} unique_tracks={s['unique_tracks']}"
        )
        print(f"  histogram: {s['hist']}")
        print(f"  pct ==2 (main):     {s['pct_eq_2']:.1%}")
        print(f"  pct in [2,4]:       {s['pct_in_2_4']:.1%}")
        print(f"  pct undercount <2:  {s['pct_under_2']:.1%}")
        print(f"  pct overcount >4:   {s['pct_over_4']:.1%}")
        print(f"  MAE vs 2:           {s['mae_vs_2']}")
        print(f"  soft MAE (3/4=0.5): {s['soft_mae']}")
        print(f"  samples >=3:        {s['n_peaks_ge3']}")
        if s["first_peak"]:
            print(f"  first/last peak:    {s['first_peak']} ... {s['last_peak']}")
        print()

    # Pick better match to GT priors
    better = min(out.items(), key=lambda kv: (kv[1]["soft_mae"], -kv[1]["pct_eq_2"]))
    print(f"Closer to your ground truth: {better[0]}")

    summary_path = BASE / "headcount_gt_score.json"
    summary_path.write_text(
        json.dumps({"ground_truth": "mostly 2; partial to 3-4; ~4 unique", "scores": out}, indent=2),
        encoding="utf-8",
    )
    print(f"Wrote {summary_path}")


if __name__ == "__main__":
    main()
