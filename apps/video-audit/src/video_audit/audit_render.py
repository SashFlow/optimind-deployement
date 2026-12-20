"""Render a session video with audit reports overlaid, synced to timestamps."""

from __future__ import annotations

import bisect
import json
import subprocess
from dataclasses import dataclass
from pathlib import Path
from typing import Any

import cv2
import numpy as np
from tqdm import tqdm

from video_audit.human_count import format_timestamp

# BGR
COLOR_AGENT = (210, 180, 60)  # teal-ish
COLOR_APPLICANT = (40, 165, 255)  # amber
COLOR_BG = (160, 140, 100)
COLOR_NOISE = (60, 60, 200)
COLOR_PRIMARY = (40, 220, 90)
COLOR_OTHER = (200, 200, 200)
COLOR_HUD_BG = (18, 18, 18)
COLOR_TEXT = (245, 245, 245)
COLOR_MUTED = (180, 180, 180)
COLOR_AWAY = (70, 70, 230)
COLOR_ON = (70, 200, 90)
COLOR_DESYNC = (40, 40, 255)

CLASS_COLORS = {
    "agent": COLOR_AGENT,
    "applicant": COLOR_APPLICANT,
    "background_speech": COLOR_BG,
    "noise": COLOR_NOISE,
}


@dataclass
class Interval:
    start: float
    end: float
    payload: dict[str, Any]


class IntervalIndex:
    """Non-overlapping or lightly overlapping intervals queried by time."""

    def __init__(self, intervals: list[Interval]):
        self.intervals = sorted(intervals, key=lambda x: (x.start, x.end))
        self._starts = [iv.start for iv in self.intervals]

    def at(self, t: float) -> list[Interval]:
        if not self.intervals:
            return []
        i = bisect.bisect_right(self._starts, t) - 1
        hits: list[Interval] = []
        # Walk a small window; turns can nest/overlap slightly.
        lo = max(0, i - 2)
        hi = min(len(self.intervals), i + 4)
        for j in range(lo, hi):
            iv = self.intervals[j]
            if iv.start <= t <= iv.end:
                hits.append(iv)
            elif iv.start > t:
                break
        if hits:
            return hits
        # Fallback full scan for rare overlaps outside window.
        return [iv for iv in self.intervals if iv.start <= t <= iv.end]

    def primary_at(self, t: float) -> Interval | None:
        hits = self.at(t)
        if not hits:
            return None
        return max(hits, key=lambda iv: iv.end - iv.start)


class SampleIndex:
    """Nearest-previous sample lookup by time_sec."""

    def __init__(self, samples: list[dict[str, Any]], time_key: str = "time_sec"):
        ordered = sorted(samples, key=lambda s: float(s.get(time_key, 0.0)))
        self.samples = ordered
        self._times = [float(s.get(time_key, 0.0)) for s in ordered]

    def at(self, t: float) -> dict[str, Any] | None:
        if not self.samples:
            return None
        i = bisect.bisect_right(self._times, t) - 1
        if i < 0:
            return self.samples[0]
        return self.samples[i]


def _load_json(path: Path) -> dict[str, Any]:
    return json.loads(path.read_text(encoding="utf-8"))


def load_audit_bundle(audit_dir: Path, video: Path | None = None) -> dict[str, Any]:
    """Load audit artifacts from an output directory (or audit.json)."""
    audit_dir = Path(audit_dir)
    audit_path = audit_dir if audit_dir.is_file() else audit_dir / "audit.json"
    if audit_path.is_file() and audit_path.name == "audit.json":
        root = audit_path.parent
        audit = _load_json(audit_path)
    elif audit_dir.is_dir():
        root = audit_dir
        audit = _load_json(root / "audit.json") if (root / "audit.json").exists() else {}
    else:
        raise FileNotFoundError(f"Audit dir/json not found: {audit_dir}")

    def maybe(name: str) -> dict[str, Any] | None:
        p = root / name
        if p.exists():
            return _load_json(p)
        return audit.get(name.replace(".json", "")) if isinstance(audit, dict) else None

    human = maybe("human_count.json") or audit.get("human_count") or {}
    attr = maybe("attribution.json") or audit.get("attribution") or {}
    lips = maybe("lipsync.json") or audit.get("lipsync") or {}
    gaze = maybe("gaze.json") or audit.get("gaze") or {}
    transcript = maybe("transcript.json") or audit.get("transcript") or {}
    primary = audit.get("primary_speaker") or {
        "track_id": lips.get("primary_track_id"),
        "selection_reason": lips.get("selection_reason"),
    }

    src_video = Path(video) if video else None
    if src_video is None:
        for candidate in (
            audit.get("video"),
            human.get("video"),
            lips.get("video"),
            gaze.get("video"),
        ):
            if candidate and Path(candidate).exists():
                src_video = Path(candidate)
                break
    if src_video is None or not src_video.exists():
        raise FileNotFoundError("Could not resolve source video path")

    return {
        "root": root,
        "video": src_video,
        "human_count": human,
        "attribution": attr,
        "lipsync": lips,
        "gaze": gaze,
        "transcript": transcript,
        "primary_speaker": primary,
        "duration_sec": float(
            audit.get("video_duration_sec")
            or attr.get("session_duration_sec")
            or 0.0
        ),
    }


def _wrap_text(text: str, max_chars: int = 56) -> list[str]:
    text = " ".join((text or "").split())
    if not text:
        return []
    words = text.split(" ")
    lines: list[str] = []
    cur = ""
    for w in words:
        trial = w if not cur else f"{cur} {w}"
        if len(trial) <= max_chars:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines[:3]


def _draw_translucent_rect(
    frame: np.ndarray,
    x1: int,
    y1: int,
    x2: int,
    y2: int,
    color: tuple[int, int, int],
    alpha: float = 0.55,
) -> None:
    x1, y1 = max(0, x1), max(0, y1)
    x2, y2 = min(frame.shape[1], x2), min(frame.shape[0], y2)
    if x2 <= x1 or y2 <= y1:
        return
    roi = frame[y1:y2, x1:x2]
    overlay = np.full_like(roi, color)
    cv2.addWeighted(overlay, alpha, roi, 1.0 - alpha, 0, roi)


def _put(
    frame: np.ndarray,
    text: str,
    org: tuple[int, int],
    *,
    scale: float = 0.55,
    color: tuple[int, int, int] = COLOR_TEXT,
    thickness: int = 1,
) -> None:
    cv2.putText(
        frame,
        text,
        org,
        cv2.FONT_HERSHEY_SIMPLEX,
        scale,
        color,
        thickness,
        cv2.LINE_AA,
    )


class AuditOverlayRenderer:
    def __init__(self, bundle: dict[str, Any]):
        self.bundle = bundle
        self.primary_id = bundle.get("primary_speaker", {}).get("track_id")
        if self.primary_id is not None:
            self.primary_id = int(self.primary_id)

        hc = bundle.get("human_count") or {}
        self.hc_index = SampleIndex(list(hc.get("samples") or []))

        gaze = bundle.get("gaze") or {}
        self.gaze_index = SampleIndex(list(gaze.get("samples") or []))

        attr = bundle.get("attribution") or {}
        self.attr_index = IntervalIndex(
            [
                Interval(
                    float(s["start"]),
                    float(s["end"]),
                    {"class": s.get("class"), "diar_label": s.get("diar_label")},
                )
                for s in attr.get("segments") or []
            ]
        )
        self.attr_segments = list(attr.get("segments") or [])
        self.attr_totals = dict(attr.get("totals_sec") or {})
        self.speaker_map = dict(attr.get("speaker_map") or {})

        tr = bundle.get("transcript") or {}
        self.tr_index = IntervalIndex(
            [
                Interval(
                    float(t["start_sec"]),
                    float(t["end_sec"]),
                    {"role": t.get("role"), "text": t.get("text") or ""},
                )
                for t in tr.get("turns") or []
            ]
        )

        lips = bundle.get("lipsync") or {}
        self.lips_index = IntervalIndex(
            [
                Interval(
                    float(r["start_sec"]),
                    float(r["end_sec"]),
                    {
                        "quality": r.get("quality"),
                        "offset_frames": r.get("offset_frames"),
                        "confidence": r.get("confidence"),
                    },
                )
                for r in lips.get("results") or []
            ]
        )
        self.desync_index = IntervalIndex(
            [
                Interval(
                    float(e["start_sec"]),
                    float(e["end_sec"]),
                    {
                        "quality": e.get("quality"),
                        "offset_frames": e.get("offset_frames"),
                    },
                )
                for e in lips.get("desync_events") or []
            ]
        )
        self.duration = float(bundle.get("duration_sec") or 0.0)

    def _draw_boxes(self, frame: np.ndarray, t: float) -> None:
        sample = self.hc_index.at(t)
        if not sample:
            return
        boxes = list(sample.get("boxes") or [])
        # If duplicate primary ids slipped through, highlight only the largest box.
        primary_idx = None
        if self.primary_id is not None:
            best_area = -1.0
            for i, box in enumerate(boxes):
                if int(box.get("track_id", -1)) != self.primary_id:
                    continue
                xyxy = box.get("xyxy") or []
                if len(xyxy) != 4:
                    continue
                area = max(0.0, float(xyxy[2]) - float(xyxy[0])) * max(
                    0.0, float(xyxy[3]) - float(xyxy[1])
                )
                if area > best_area:
                    best_area = area
                    primary_idx = i
        for i, box in enumerate(boxes):
            tid = int(box.get("track_id", -1))
            xyxy = box.get("xyxy") or []
            if len(xyxy) != 4:
                continue
            x1, y1, x2, y2 = [int(round(v)) for v in xyxy]
            is_primary = primary_idx is not None and i == primary_idx
            color = COLOR_PRIMARY if is_primary else COLOR_OTHER
            thickness = 3 if is_primary else 1
            cv2.rectangle(frame, (x1, y1), (x2, y2), color, thickness)
            label = f"#{tid}" + (" PRIMARY" if is_primary else "")
            _put(frame, label, (x1, max(18, y1 - 8)), scale=0.5, color=color, thickness=2)

    def _draw_timeline(self, frame: np.ndarray, t: float) -> None:
        h, w = frame.shape[:2]
        bar_h = 18
        y1 = h - bar_h - 8
        y2 = h - 8
        _draw_translucent_rect(frame, 8, y1, w - 8, y2, COLOR_HUD_BG, 0.7)
        dur = self.duration if self.duration > 1e-3 else max(t, 1.0)
        inner_w = w - 20
        for seg in self.attr_segments:
            s0 = float(seg["start"])
            s1 = float(seg["end"])
            cls = str(seg.get("class") or "noise")
            color = CLASS_COLORS.get(cls, COLOR_MUTED)
            xa = 10 + int(inner_w * (s0 / dur))
            xb = 10 + int(inner_w * (s1 / dur))
            if xb <= xa:
                xb = xa + 1
            cv2.rectangle(frame, (xa, y1 + 3), (xb, y2 - 3), color, -1)
        play_x = 10 + int(inner_w * min(1.0, max(0.0, t / dur)))
        cv2.line(frame, (play_x, y1), (play_x, y2), (255, 255, 255), 2)

    def _draw_hud(self, frame: np.ndarray, t: float) -> None:
        h, w = frame.shape[:2]
        panel_h = 132
        _draw_translucent_rect(frame, 8, 8, w - 8, 8 + panel_h, COLOR_HUD_BG, 0.62)

        hc = self.hc_index.at(t) or {}
        gaze = self.gaze_index.at(t) or {}
        attr = self.attr_index.primary_at(t)
        tr = self.tr_index.primary_at(t)
        lips = self.lips_index.primary_at(t)
        desync = self.desync_index.primary_at(t)

        humans = int(hc.get("humans") or 0)
        audio_cls = str(attr.payload.get("class")) if attr else "—"
        diar = str(attr.payload.get("diar_label") or "") if attr else ""
        audio_color = CLASS_COLORS.get(audio_cls, COLOR_MUTED)

        looking_away = bool(gaze.get("looking_away"))
        has_face = bool(gaze.get("has_face"))
        yaw = gaze.get("yaw_deg")
        pitch = gaze.get("pitch_deg")
        if has_face:
            gaze_label = "AWAY" if looking_away else "ON SCREEN"
            gaze_color = COLOR_AWAY if looking_away else COLOR_ON
            gaze_detail = (
                f"yaw={float(yaw):+.0f} pitch={float(pitch):+.0f}"
                if yaw is not None and pitch is not None
                else ""
            )
        else:
            gaze_label = "NO FACE"
            gaze_color = COLOR_MUTED
            gaze_detail = ""

        _put(frame, f"t={format_timestamp(t)}", (20, 34), scale=0.65, thickness=2)
        _put(frame, f"humans={humans}", (220, 34), scale=0.55, color=COLOR_MUTED)
        if self.primary_id is not None:
            _put(
                frame,
                f"primary=#{self.primary_id}",
                (340, 34),
                scale=0.55,
                color=COLOR_PRIMARY,
            )

        _put(frame, "AUDIO", (20, 62), scale=0.45, color=COLOR_MUTED)
        cv2.rectangle(frame, (78, 48), (98, 68), audio_color, -1)
        label = audio_cls if audio_cls != "background_speech" else "background"
        _put(frame, f"{label}  {diar}".strip(), (108, 62), scale=0.55, color=audio_color)

        _put(frame, "GAZE", (20, 88), scale=0.45, color=COLOR_MUTED)
        _put(frame, gaze_label, (78, 88), scale=0.55, color=gaze_color, thickness=2)
        if gaze_detail:
            _put(frame, gaze_detail, (220, 88), scale=0.45, color=COLOR_MUTED)

        if lips is not None:
            q = str(lips.payload.get("quality") or "?")
            off = lips.payload.get("offset_frames")
            conf = lips.payload.get("confidence")
            lips_txt = f"LIPSYNC {q}"
            if off is not None:
                lips_txt += f"  off={off}f"
            if conf is not None:
                lips_txt += f"  conf={float(conf):.2f}"
            _put(frame, lips_txt, (20, 114), scale=0.5, color=COLOR_APPLICANT)
        else:
            _put(frame, "LIPSYNC —", (20, 114), scale=0.5, color=COLOR_MUTED)

        if desync is not None:
            _draw_translucent_rect(frame, w - 170, 14, w - 16, 44, COLOR_DESYNC, 0.75)
            _put(frame, "DESYNC", (w - 150, 36), scale=0.6, color=COLOR_TEXT, thickness=2)

        # Transcript strip under HUD
        if tr is not None:
            role = str(tr.payload.get("role") or "")
            text = str(tr.payload.get("text") or "")
            role_color = COLOR_AGENT if role == "agent" else COLOR_APPLICANT
            lines = _wrap_text(f"[{role}] {text}", max_chars=70)
            ty = 8 + panel_h + 8
            box_h = 18 + 18 * max(1, len(lines))
            _draw_translucent_rect(frame, 8, ty, w - 8, ty + box_h, COLOR_HUD_BG, 0.55)
            for i, line in enumerate(lines or ["[transcript]"]):
                _put(
                    frame,
                    line,
                    (20, ty + 20 + i * 18),
                    scale=0.5,
                    color=role_color if i == 0 else COLOR_TEXT,
                )

        # Legend bottom-left above timeline
        legend_y = h - 34
        x = 16
        for name, color in (
            ("agent", COLOR_AGENT),
            ("applicant", COLOR_APPLICANT),
            ("bg", COLOR_BG),
            ("noise", COLOR_NOISE),
        ):
            cv2.rectangle(frame, (x, legend_y - 10), (x + 12, legend_y + 2), color, -1)
            _put(frame, name, (x + 16, legend_y), scale=0.4, color=COLOR_MUTED)
            x += 90

    def annotate(self, frame: np.ndarray, t: float) -> np.ndarray:
        out = frame.copy()
        self._draw_boxes(out, t)
        self._draw_hud(out, t)
        self._draw_timeline(out, t)
        return out


def _mux_audio(video_no_audio: Path, source: Path, output: Path) -> None:
    cmd = [
        "ffmpeg",
        "-y",
        "-i",
        str(video_no_audio),
        "-i",
        str(source),
        "-map",
        "0:v:0",
        "-map",
        "1:a:0?",
        "-c:v",
        "copy",
        "-c:a",
        "aac",
        "-shortest",
        str(output),
    ]
    subprocess.run(cmd, check=True, capture_output=True)


def render_audit_video(
    *,
    audit_dir: Path,
    video: Path | None = None,
    output: Path | None = None,
    fps: float = 10.0,
    max_seconds: float | None = None,
    mux_audio: bool = True,
) -> Path:
    bundle = load_audit_bundle(audit_dir, video=video)
    renderer = AuditOverlayRenderer(bundle)
    src = Path(bundle["video"])
    root = Path(bundle["root"])
    out = Path(output) if output else root / f"{src.stem}_audit_overlay.mp4"
    out.parent.mkdir(parents=True, exist_ok=True)

    cap = cv2.VideoCapture(str(src))
    if not cap.isOpened():
        raise RuntimeError(f"Could not open video: {src}")
    src_fps = float(cap.get(cv2.CAP_PROP_FPS) or 30.0)
    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    total = int(cap.get(cv2.CAP_PROP_FRAME_COUNT) or 0)
    duration = total / src_fps if src_fps > 0 else float(bundle.get("duration_sec") or 0.0)
    if max_seconds is not None:
        duration = min(duration, float(max_seconds))

    out_fps = float(fps) if fps and fps > 0 else src_fps
    stride = max(1, int(round(src_fps / out_fps)))
    tmp = out.with_suffix(".noaudio.mp4")
    writer = cv2.VideoWriter(
        str(tmp),
        cv2.VideoWriter_fourcc(*"mp4v"),
        out_fps,
        (width, height),
    )
    if not writer.isOpened():
        raise RuntimeError(f"Could not open writer: {tmp}")

    frame_idx = 0
    written = 0
    pbar = tqdm(total=max(1, int(duration * out_fps)), desc="audit overlay", unit="f")
    try:
        while True:
            ok, frame = cap.read()
            if not ok:
                break
            t = frame_idx / src_fps
            if t > duration + 1e-3:
                break
            if frame_idx % stride == 0:
                annotated = renderer.annotate(frame, t)
                writer.write(annotated)
                written += 1
                pbar.update(1)
            frame_idx += 1
    finally:
        pbar.close()
        writer.release()
        cap.release()

    if mux_audio:
        try:
            _mux_audio(tmp, src, out)
            tmp.unlink(missing_ok=True)
        except Exception:
            # Fall back to silent annotated video.
            if out.exists():
                out.unlink()
            tmp.replace(out)
    else:
        if out.exists():
            out.unlink()
        tmp.replace(out)

    meta = {
        "video": str(src),
        "output": str(out),
        "fps": out_fps,
        "frames_written": written,
        "duration_sec": round(duration, 3),
        "primary_track_id": renderer.primary_id,
        "speaker_map": renderer.speaker_map,
        "attr_totals_sec": renderer.attr_totals,
    }
    (root / f"{src.stem}_audit_overlay.json").write_text(
        json.dumps(meta, indent=2), encoding="utf-8"
    )
    return out
