"""Parse LiveKit chat_history JSON into video-relative transcript turns."""

from __future__ import annotations

import json
import re
from dataclasses import asdict, dataclass
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Literal

from video_audit.human_count import format_timestamp

Role = Literal["agent", "applicant"]

SESSION_STEM_RE = re.compile(
    r"SESSION_(?P<iso>\d{4}-\d{2}-\d{2}T\d{2}-\d{2}-\d{2}-\d{3}Z)",
    re.IGNORECASE,
)


@dataclass
class TranscriptTurn:
    role: Role
    start_sec: float
    end_sec: float
    text: str
    confidence: float | None = None
    item_id: str | None = None

    @property
    def duration_sec(self) -> float:
        return max(0.0, self.end_sec - self.start_sec)

    def to_dict(self) -> dict[str, Any]:
        d = asdict(self)
        d["start_ts"] = format_timestamp(self.start_sec)
        d["end_ts"] = format_timestamp(self.end_sec)
        d["duration_sec"] = round(self.duration_sec, 3)
        return d


@dataclass
class TranscriptReport:
    path: str
    offset_method: str
    video_epoch_start: float | None
    offset_sec: float
    turns: list[TranscriptTurn]

    def turns_for(self, role: Role) -> list[TranscriptTurn]:
        return [t for t in self.turns if t.role == role]

    def to_dict(self) -> dict[str, Any]:
        return {
            "path": self.path,
            "offset_method": self.offset_method,
            "video_epoch_start": self.video_epoch_start,
            "offset_sec": self.offset_sec,
            "num_turns": len(self.turns),
            "agent_turns": len(self.turns_for("agent")),
            "applicant_turns": len(self.turns_for("applicant")),
            "turns": [t.to_dict() for t in self.turns],
        }


def _role_from_item(role: str | None) -> Role | None:
    if role == "assistant":
        return "agent"
    if role == "user":
        return "applicant"
    return None


def _join_content(content: Any) -> str:
    if content is None:
        return ""
    if isinstance(content, str):
        return content.strip()
    if isinstance(content, list):
        parts = []
        for c in content:
            if isinstance(c, str):
                parts.append(c)
            elif isinstance(c, dict) and "text" in c:
                parts.append(str(c["text"]))
        return " ".join(p.strip() for p in parts if p and p.strip()).strip()
    return str(content).strip()


def parse_session_epoch_from_filename(video_path: str | Path) -> float | None:
    """Parse SESSION_<ISO>Z from a video filename into Unix epoch seconds (UTC)."""
    stem = Path(video_path).stem
    m = SESSION_STEM_RE.search(stem)
    if not m:
        return None
    raw = m.group("iso")
    # SESSION uses hyphens in the time portion: 2026-12-08T07-08-18-288Z
    # → 2026-12-08T07:08:18.288Z
    try:
        date_part, rest = raw.split("T", 1)
        # rest = HH-MM-SS-mmmZ
        rest = rest.rstrip("Zz")
        bits = rest.split("-")
        if len(bits) != 4:
            return None
        hh, mm, ss, milli = bits
        iso = f"{date_part}T{hh}:{mm}:{ss}.{milli}+00:00"
        dt = datetime.fromisoformat(iso).astimezone(timezone.utc)
        return dt.timestamp()
    except (ValueError, IndexError):
        return None


def load_chat_history(path: str | Path) -> dict[str, Any]:
    path = Path(path)
    data = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(data, dict) or "items" not in data:
        raise ValueError(f"Expected chat_history JSON with 'items': {path}")
    return data


def parse_transcript(
    transcript_path: str | Path,
    *,
    video_path: str | Path | None = None,
    offset_sec: float | None = None,
) -> TranscriptReport:
    """Parse LiveKit chat_history into video-relative turns.

    Offset resolution (first match wins):
      1. Explicit ``offset_sec`` (epoch_time - offset_sec = video seconds)
      2. SESSION_<ISO>Z from ``video_path`` filename
      3. First message item ``created_at``
    """
    transcript_path = Path(transcript_path)
    data = load_chat_history(transcript_path)
    items = data.get("items") or []

    video_epoch: float | None = None
    method = "none"

    if offset_sec is not None:
        video_epoch = float(offset_sec)
        method = "explicit"
    elif video_path is not None:
        video_epoch = parse_session_epoch_from_filename(video_path)
        if video_epoch is not None:
            method = "filename"

    if video_epoch is None:
        for item in items:
            if item.get("type") != "message":
                continue
            created = item.get("created_at")
            if created is not None:
                video_epoch = float(created)
                method = "first_created_at"
                break

    if video_epoch is None:
        raise ValueError(
            "Could not resolve transcript→video offset. "
            "Pass --transcript-offset-sec or a SESSION_<ISO>Z video filename."
        )

    turns: list[TranscriptTurn] = []
    for item in items:
        if item.get("type") != "message":
            continue
        role = _role_from_item(item.get("role"))
        if role is None:
            continue
        metrics = item.get("metrics") or {}
        start_epoch = metrics.get("started_speaking_at")
        end_epoch = metrics.get("stopped_speaking_at")
        if start_epoch is None or end_epoch is None:
            # Fall back to created_at as a zero-length marker.
            created = item.get("created_at")
            if created is None:
                continue
            start_epoch = float(created)
            end_epoch = float(created)

        start_sec = float(start_epoch) - video_epoch
        end_sec = float(end_epoch) - video_epoch
        if end_sec < start_sec:
            start_sec, end_sec = end_sec, start_sec

        text = _join_content(item.get("content"))
        conf = item.get("transcript_confidence")
        start_sec, end_sec = _clamp_turn_window(start_sec, end_sec, text=text, role=role)
        turns.append(
            TranscriptTurn(
                role=role,
                start_sec=round(start_sec, 3),
                end_sec=round(end_sec, 3),
                text=text,
                confidence=None if conf is None else float(conf),
                item_id=item.get("id"),
            )
        )

    turns.sort(key=lambda t: (t.start_sec, t.end_sec))
    turns = _resolve_role_overlaps(turns)
    return TranscriptReport(
        path=str(transcript_path),
        offset_method=method,
        video_epoch_start=video_epoch,
        offset_sec=video_epoch,
        turns=turns,
    )


def _clamp_turn_window(
    start_sec: float,
    end_sec: float,
    *,
    text: str,
    role: Role,
    max_sec: float = 45.0,
    sec_per_word: float = 0.75,
    pad_sec: float = 0.75,
) -> tuple[float, float]:
    """Cap absurd LiveKit speaking windows (e.g. \"Yes.\" spanning 17s)."""
    dur = end_sec - start_sec
    if dur <= 0:
        return start_sec, end_sec
    words = max(1, len([w for w in text.split() if w.strip()]))
    # Agent TTS metrics are usually tighter; keep a higher cap.
    role_cap = max_sec if role == "agent" else min(max_sec, 20.0)
    budget = min(role_cap, words * sec_per_word + pad_sec)
    if dur <= budget:
        return start_sec, end_sec
    return start_sec, start_sec + budget


def _resolve_role_overlaps(turns: list[TranscriptTurn]) -> list[TranscriptTurn]:
    """Prefer agent windows when applicant turns engulf them (STT hold-open)."""
    agent = [t for t in turns if t.role == "agent"]
    if not agent:
        return turns
    fixed: list[TranscriptTurn] = []
    for turn in turns:
        if turn.role != "applicant":
            fixed.append(turn)
            continue
        pieces = [(turn.start_sec, turn.end_sec)]
        for a in agent:
            next_pieces: list[tuple[float, float]] = []
            for p0, p1 in pieces:
                if a.end_sec <= p0 or a.start_sec >= p1:
                    next_pieces.append((p0, p1))
                    continue
                if a.start_sec > p0:
                    next_pieces.append((p0, a.start_sec))
                if a.end_sec < p1:
                    next_pieces.append((a.end_sec, p1))
            pieces = next_pieces
            if not pieces:
                break
        if not pieces:
            # Keep a short stub at the original start so the utterance isn't lost.
            stub_end = min(turn.end_sec, turn.start_sec + 1.0)
            if stub_end > turn.start_sec:
                fixed.append(
                    TranscriptTurn(
                        role=turn.role,
                        start_sec=turn.start_sec,
                        end_sec=stub_end,
                        text=turn.text,
                        confidence=turn.confidence,
                        item_id=turn.item_id,
                    )
                )
            continue
        for i, (p0, p1) in enumerate(pieces):
            if p1 - p0 < 0.05:
                continue
            fixed.append(
                TranscriptTurn(
                    role=turn.role,
                    start_sec=round(p0, 3),
                    end_sec=round(p1, 3),
                    text=turn.text if i == 0 else "",
                    confidence=turn.confidence,
                    item_id=turn.item_id,
                )
            )
    fixed.sort(key=lambda t: (t.start_sec, t.end_sec))
    return fixed
