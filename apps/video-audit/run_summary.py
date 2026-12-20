#!/usr/bin/env python
"""Build a markdown review summary from a session audit.json (no GPU needed).

Usage: python run_summary.py <audit_dir_or_audit.json> [--out summary.md]
"""
from __future__ import annotations

import argparse
import json
import statistics as st
import re
from collections import Counter
from pathlib import Path

# tunables
YAW_T, PITCH_T = 25.0, 20.0      # enter threshold (deg from session baseline)
EXIT_FRAC = 0.6                  # hysteresis exit = EXIT_FRAC * threshold
GAZE_MIN_SEC, GAZE_MERGE_GAP = 3.0, 2.0
EXTRA_PERSON_MIN_SEC = 5.0
LIPSYNC_POOR_RUN = 3
LOST_FACE_MIN_SEC = 3.0
MERGE_WINDOW = 3.0
MAX_MOMENT_SEC = 30.0

# Phases where the applicant is busy with the capture UI (moving back, holding an ID,
# waiting for an OTP): gaze / face / lipsync checks are suppressed, and person/background
# flags are downgraded by 1 point.  Face capture and Q&A stay strict.
LENIENT = {"body_capture", "id_capture"}
PHASE_LABEL = {"intro": "Intro", "face_capture": "Face capture", "body_capture": "Full-body capture",
               "id_capture": "ID capture (+OTP wait)", "qa": "Q&A / closing"}
# agent-turn markers (English + Hindi), searched in order after the previous phase starts
RX_FACE = re.compile(r"face the camera|face capture (has )?started|चेहरा", re.I)
RX_BODY = re.compile(r"body scan has started|stand back|full body|पीछे जाइए|पूरा शरीर", re.I)
RX_ID = re.compile(r"बॉडी स्कैन हो गया|body scan (is )?(complete|done|finished)|आधार कार्ड (कैमरे|सामने)|"
                   r"(show|hold)[^.]{0,30}aadhaar", re.I)
RX_QA = re.compile(r"आधार वेरिफिकेशन हो गया|aadhaar verification (is )?(complete|done)|"
                   r"aadhaar (is )?verified and|let'?s confirm your date of birth", re.I)


def detect_phases(turns, dur, overrides):
    """Return list of (name, start, end). Boundaries come from agent-turn markers."""
    agent = [t for t in turns if t["role"] == "agent"]

    def first(rx, after):
        for t in agent:
            if t["start_sec"] >= after and rx.search(t["text"]):
                return t["start_sec"]
        return None

    face = first(RX_FACE, 0.0)
    body = first(RX_BODY, face if face is not None else 0.0)
    idc = first(RX_ID, body) if body is not None else None
    qa = first(RX_QA, idc) if idc is not None else None
    marks = [("intro", 0.0), ("face_capture", face), ("body_capture", body), ("id_capture", idc), ("qa", qa)]
    found = [(n, t) for n, t in marks if t is not None]
    for name, (a, b) in overrides.items():
        found = [(n, t) for n, t in found if n != name] + [(name, a)]
    found.sort(key=lambda x: x[1])
    out = []
    for i, (n, a) in enumerate(found):
        b = found[i + 1][1] if i + 1 < len(found) else dur
        if name_end := overrides.get(n):
            b = name_end[1]
        out.append((n, a, b))
    return out


def phase_of(phases, t):
    for n, a, b in phases:
        if a <= t < b:
            return n
    return "qa"


def ts(sec: float) -> str:
    sec = max(0.0, sec)
    h, r = divmod(int(sec), 3600)
    m, s = divmod(r, 60)
    return f"{h:02d}:{m:02d}:{s:02d}"


def runs(flags, times, step):
    """Yield (start, end) of consecutive True flags; end is exclusive (+step)."""
    start = None
    for i, f in enumerate(flags):
        if f and start is None:
            start = i
        if (not f or i == len(flags) - 1) and start is not None:
            last = i if f else i - 1
            yield times[start], times[last] + step
            start = None


def merge_intervals(iv, gap):
    out = []
    for a, b in sorted(iv):
        if out and a - out[-1][1] <= gap:
            out[-1] = (out[-1][0], max(out[-1][1], b))
        else:
            out.append((a, b))
    return out


def medfilt3(v):
    return [st.median(v[max(0, i - 1): i + 2]) for i in range(len(v))]


class Ctx:
    def __init__(self, audit, attr):
        self.turns = audit["transcript"]["turns"]
        self.segs = attr["segments"] if attr else []

    def speaker(self, a, b):
        c = Counter()
        for s in self.segs:
            ov = min(b, s["end"]) - max(a, s["start"])
            if ov > 0:
                c[s["class"]] += ov
        tot = b - a
        c["silence"] = max(0.0, tot - sum(c.values()))
        return c.most_common(1)[0][0]

    def snippet(self, a, b, n=110):
        best, bo = None, 0
        for t in self.turns:
            ov = min(b, t["end_sec"]) - max(a, t["start_sec"])
            if ov > bo:
                best, bo = t, ov
        if not best:
            return ""
        txt = " ".join(best["text"].split())
        return f'{best["role"]}: "{txt[:n]}{"…" if len(txt) > n else ""}"'


def gaze_episodes(g, is_lenient):
    s = g["samples"]
    times = [x["time_sec"] for x in s]
    step = statistics_step(times)
    ok = [x for x in s if x["has_face"] and x["face_count"] == 1 and x["yaw_deg"] is not None
          and not is_lenient(x["time_sec"])] or \
         [x for x in s if x["has_face"] and x["yaw_deg"] is not None]
    yb = st.median(x["yaw_deg"] for x in ok)
    pb = st.median(x["pitch_deg"] for x in ok)
    yaw, pit, valid = [], [], []
    for x in s:
        v = x["has_face"] and x["yaw_deg"] is not None and not is_lenient(x["time_sec"])
        valid.append(v)
        yaw.append(x["yaw_deg"] - yb if v else 0.0)
        pit.append(x["pitch_deg"] - pb if v else 0.0)
    yaw, pit = medfilt3(yaw), medfilt3(pit)
    away, state = [], False
    for y, p, v in zip(yaw, pit, valid):
        if not v:
            away.append(False)
            state = False
            continue
        if state:
            state = abs(y) > YAW_T * EXIT_FRAC or abs(p) > PITCH_T * EXIT_FRAC
        else:
            state = abs(y) > YAW_T or abs(p) > PITCH_T
        away.append(state)
    iv = merge_intervals(list(runs(away, times, step)), GAZE_MERGE_GAP)
    eps = []
    for a, b in iv:
        if b - a < GAZE_MIN_SEC:
            continue
        idx = [i for i, t in enumerate(times) if a <= t < b]
        my = st.mean(yaw[i] for i in idx)
        mp = st.mean(pit[i] for i in idx)
        if abs(my) / YAW_T >= abs(mp) / PITCH_T:
            kind = "sideways " + ("left" if my < 0 else "right")
            sev = "medium"
        else:
            kind = "down" if mp > 0 else "up"  # pitch sign: L2CS positive = down in this setup (see note)
            sev = "low"
        eps.append(dict(a=a, b=b, kind=kind, sev=sev, yaw=my, pitch=mp))
    raw_ratio = g["looking_away_ratio"]
    strict = [i for i, x in enumerate(s) if not is_lenient(x["time_sec"])]
    new_ratio = sum(1 for i in strict if away[i]) / max(1, len(strict))
    unrel = sum(1 for i in strict if (not s[i]["has_face"]) or s[i]["face_count"] > 1) / max(1, len(strict))
    return eps, dict(yb=yb, pb=pb, raw=raw_ratio, new=new_ratio, unrel=unrel, step=step,
                     strict_sec=len(strict) * step)


def statistics_step(times):
    return st.median(b - a for a, b in zip(times, times[1:])) if len(times) > 1 else 1.0


def flag_summary(items):
    by = {}
    for it in items:
        by.setdefault(it[2], []).append(it)
    parts = []
    for k, v in sorted(by.items()):
        secs = sum(i[1] - i[0] for i in v)
        extra = v[0][4] if len(v) == 1 else (f"x{len(v)}, {secs:.0f}s total")
        if k == "Extra person in frame":
            extra = f"up to {max(int(i[4].split()[0]) for i in v)} people, {secs:.0f}s"
        parts.append(f"{k} ({extra})")
    return "; ".join(parts)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("path")
    ap.add_argument("--out")
    ap.add_argument("--phase", action="append", default=[],
                    help="override a phase window, e.g. --phase id_capture=126:230 (seconds)")
    args = ap.parse_args()
    p = Path(args.path)
    adir = p if p.is_dir() else p.parent
    audit = json.loads((adir / "audit.json").read_text(encoding="utf-8"))
    attr = audit.get("attribution")
    if not attr and (adir / "attribution.json").exists():
        attr = json.loads((adir / "attribution.json").read_text(encoding="utf-8"))
    ctx = Ctx(audit, attr)
    dur = audit["video_duration_sec"]
    overrides = {}
    for o in args.phase:
        k, v = o.split("=")
        a, b = v.split(":")
        overrides[k] = (float(a), float(b))
    phases = detect_phases(audit["transcript"]["turns"], dur, overrides)
    is_len = lambda t: phase_of(phases, t) in LENIENT
    moments = []  # (a, b, type, sev_score, detail)

    def add(a, b, kind, sc, detail, relax_only=False):
        """Add a moment. Lenient phases: drop strict checks, downgrade the rest by 1."""
        if is_len((a + b) / 2):
            if not relax_only:
                return
            sc = max(1, sc - 1)
        moments.append((a, b, kind, sc, detail))

    # --- extra people
    hc = audit["human_count"]["samples"]
    htimes = [x["time_sec"] for x in hc]
    hstep = statistics_step(htimes)
    base = Counter(x["humans"] for x in hc).most_common(1)[0][0]
    extra_iv = [(a, b) for a, b in runs([x["humans"] > base for x in hc], htimes, hstep)
                if b - a >= EXTRA_PERSON_MIN_SEC]
    extra_iv = merge_intervals(extra_iv, 2.0)
    for a, b in extra_iv:
        mx = max(x["humans"] for x in hc if a <= x["time_sec"] < b)
        add(a, b, "Extra person in frame", 3 if mx > base + 1 else 2,
            f"{mx} people detected (session baseline {base})", relax_only=True)

    # --- background speech
    bg_total = 0.0
    if attr:
        bg = [(s["start"], s["end"]) for s in attr["segments"] if s["class"] == "background_speech"]
        bg_total = sum(b - a for a, b in bg)
        for a, b in merge_intervals(bg, 1.5):
            add(a, b, "Background speech", 3 if b - a >= 2 else 2,
                f"third-party voice, {b - a:.1f}s", relax_only=True)

    # --- gaze
    eps, gm = gaze_episodes(audit["gaze"], is_len)
    for e in eps:
        if e["sev"] == "low":  # pitch-only (looking up/down): reported in detail table, not a moment
            continue
        who = ctx.speaker(e["a"], e["b"])
        sc = 2 if e["sev"] == "medium" else 1
        if who == "applicant" and sc == 2:
            sc = 3
        add(e["a"], e["b"], f"Sustained gaze away ({e['kind']})", sc,
            f"yaw {e['yaw']:+.0f}°, pitch {e['pitch']:+.0f}° vs baseline; during {who}")

    # --- no face
    gs = audit["gaze"]["samples"]
    gt = [x["time_sec"] for x in gs]
    for a, b in runs([not x["has_face"] for x in gs], gt, gm["step"]):
        if b - a >= LOST_FACE_MIN_SEC:
            add(a, b, "Primary face not visible", 3, f"{b - a:.0f}s without face")

    # --- lipsync POOR runs
    res = audit["lipsync"]["results"]
    run = []
    for r in res + [None]:
        if r and r["quality"] == "POOR":
            run.append(r)
            continue
        if len(run) >= LIPSYNC_POOR_RUN:
            add(run[0]["start_sec"], run[-1]["end_sec"], "Lipsync poor run", 2,
                f"{len(run)} consecutive POOR turns")
        run = []

    # merge moments within window
    moments.sort()
    merged = []
    for m in moments:
        if merged and m[0] - merged[-1]["b"] <= MERGE_WINDOW and m[0] - merged[-1]["a"] < MAX_MOMENT_SEC:
            c = merged[-1]
            c["b"] = max(c["b"], m[1])
            c["items"].append(m)
        else:
            merged.append(dict(a=m[0], b=m[1], items=[m]))
    for c in merged:
        types = {i[2].split(" (")[0] for i in c["items"]}
        c["score"] = sum(i[3] for i in c["items"]) + (2 if len(types) > 1 else 0)
        c["who"] = ctx.speaker(c["a"], c["b"])
        c["snip"] = ctx.snippet(c["a"], c["b"])
        c["phase"] = PHASE_LABEL[phase_of(phases, (c["a"] + c["b"]) / 2)]
    ranked = sorted(merged, key=lambda c: -c["score"])

    # --- markdown
    L = []
    sess = Path(audit["video"]).stem
    L += [f"# Session review summary — {sess}", ""]
    L += [f"Duration **{ts(dur)}** ({dur:.0f}s) · generated from `audit.json` · thresholds are provisional, pending validation.", ""]
    tr = audit["transcript"]
    hcm = audit["human_count"]
    L += ["## Session phases", ""]
    L += ["| Phase | Time | Checks |", "|---|---|---|"]
    for n, a, b in phases:
        chk = ("relaxed: gaze, face-visible and lipsync checks off; person/background flags −1"
               if n in LENIENT else "strict")
        L += [f"| {PHASE_LABEL[n]} | {ts(a)}–{ts(b)} | {chk} |"]
    L += ["", "Phases are detected from agent-turn wording; override with `--phase name=start:end` if wrong.", ""]
    L += ["## At a glance", ""]
    L += ["| Check | Result |", "|---|---|"]
    L += [f"| Review moments | **{len(merged)}** ({sum(1 for c in merged if c['score'] >= 5)} high-priority) |"]
    L += [f"| People in frame | baseline {base}, max {hcm['max_humans']}; extra person for "
          f"{sum(b - a for a, b in extra_iv):.0f}s ({100 * sum(b - a for a, b in extra_iv) / dur:.0f}% of session) |"]
    if attr:
        t = attr["totals_sec"]
        L += [f"| Speech (s) | agent {t['agent']:.0f} · applicant {t['applicant']:.0f} · "
              f"background {t['background_speech']:.0f} · noise {t['noise']:.0f} |"]
    L += [f"| Gaze (strict phases only, {gm['strict_sec']:.0f}s) | {100 * gm['new']:.0f}% away vs {100 * gm['raw']:.0f}% raw whole-session; "
          f"{len(eps)} sustained episodes (≥{GAZE_MIN_SEC:.0f}s) vs {len(audit['gaze']['looking_away_events'])} raw events |"]
    lp = Counter(r["quality"] for r in res)
    L += [f"| Lipsync | {len(res)} applicant turns: GOOD {lp['GOOD']} · FAIR {lp['FAIR']} · POOR {lp['POOR']}; "
          f"desync events {len(audit['lipsync']['desync_events'])} |"]
    L += [f"| Transcript | {tr['num_turns']} turns (agent {tr['agent_turns']}, applicant {tr['applicant_turns']}) |", ""]

    L += ["## Review moments (by priority)", ""]
    L += ["Score = sum of flag weights (+2 when different signal types coincide). ≥5 is high priority.", ""]
    L += ["| # | Time | Phase | Dur | Score | Flags | Speaking | Context |", "|---|---|---|---|---|---|---|---|"]
    for i, c in enumerate(ranked[:25], 1):
        flags = flag_summary(c["items"])
        L += [f"| {i} | {ts(c['a'])}–{ts(c['b'])} | {c['phase']} | {c['b'] - c['a']:.0f}s | {c['score']} | {flags} | {c['who']} | {c['snip']} |"]
    if len(ranked) > 25:
        L += ["", f"_{len(ranked) - 25} lower-priority moments in the chronological list below._"]

    L += ["", "## Timeline (chronological)", ""]
    for c in merged:
        L += [f"- `{ts(c['a'])}–{ts(c['b'])}` [{c['phase']}] (score {c['score']}) " + flag_summary(c["items"])]

    L += ["", "## Gaze detail", ""]
    L += [f"Baseline (median of single-face samples in strict phases): yaw {gm['yb']:+.1f}°, pitch {gm['pb']:+.1f}°. "
          f"Thresholds: yaw ±{YAW_T:.0f}°, pitch ±{PITCH_T:.0f}° from baseline, 3-sample median filter, "
          f"hysteresis exit at {EXIT_FRAC:.0%}, episodes ≥{GAZE_MIN_SEC:.0f}s, gaps ≤{GAZE_MERGE_GAP:.0f}s merged. "
          f"{100 * gm['unrel']:.0f}% of samples had no face or >1 face in ROI (treated as unreliable).", ""]
    L += ["| Time | Phase | Dur | Direction | Speaking |", "|---|---|---|---|---|"]
    for e in eps:
        ph = PHASE_LABEL[phase_of(phases, (e['a'] + e['b']) / 2)]
        L += [f"| {ts(e['a'])}–{ts(e['b'])} | {ph} | {e['b'] - e['a']:.0f}s | {e['kind']} | {ctx.speaker(e['a'], e['b'])} |"]
    L += ["", "> Pitch sign convention (up/down) is inferred, not verified — check against a frame before relying on it.", ""]

    L += ["## Extra-person intervals", ""]
    L += ["| Time | Phase | Dur | Max people |", "|---|---|---|---|"]
    for a, b in extra_iv:
        L += [f"| {ts(a)}–{ts(b)} | {PHASE_LABEL[phase_of(phases, (a + b) / 2)]} | {b - a:.0f}s | {max(x['humans'] for x in hc if a <= x['time_sec'] < b)} |"]
    L += ["", f"Note: baseline of {base} likely includes the agent tile/presenter; confirm what a 3rd/4th person looks like in these intervals.", ""]

    L += ["## Lipsync (applicant turns)", ""]
    L += ["| Time | Phase | Quality | Offset (s) | Confidence |", "|---|---|---|---|---|"]
    for r in res:
        L += [f"| {r['start_ts'][:8]}–{r['end_ts'][:8]} | {PHASE_LABEL[phase_of(phases, r['start_sec'])]} | {r['quality']} | {r['offset_seconds']:+.2f} | {r['confidence']:.2f} |"]


    out = Path(args.out) if args.out else adir / "summary.md"
    out.write_text("\n".join(L), encoding="utf-8")
    print(f"wrote {out}  ({len(merged)} moments)")


if __name__ == "__main__":
    main()
