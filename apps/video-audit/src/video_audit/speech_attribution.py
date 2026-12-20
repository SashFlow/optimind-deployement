"""Attribute session audio into agent / applicant / background_speech / noise."""

from __future__ import annotations

from dataclasses import asdict, dataclass, field
from pathlib import Path
from typing import Any, Literal

import numpy as np
import soundfile as sf

from video_audit.human_count import format_timestamp
from video_audit.transcript import Role, TranscriptReport, TranscriptTurn

AudioClass = Literal["agent", "applicant", "background_speech", "noise"]
SAMPLE_RATE = 16000


@dataclass
class AttributedSegment:
    start: float
    end: float
    audio_class: AudioClass
    diar_label: str | None = None
    untranscribed: bool = False

    @property
    def duration(self) -> float:
        return max(0.0, self.end - self.start)

    def to_dict(self) -> dict[str, Any]:
        return {
            "start": round(self.start, 3),
            "end": round(self.end, 3),
            "start_ts": format_timestamp(self.start),
            "end_ts": format_timestamp(self.end),
            "duration_sec": round(self.duration, 3),
            "class": self.audio_class,
            "diar_label": self.diar_label,
            "untranscribed": self.untranscribed,
        }


@dataclass
class OverlapFlag:
    start: float
    end: float
    overlap_class: AudioClass
    applicant_start: float
    applicant_end: float

    def to_dict(self) -> dict[str, Any]:
        return {
            "start": round(self.start, 3),
            "end": round(self.end, 3),
            "start_ts": format_timestamp(self.start),
            "end_ts": format_timestamp(self.end),
            "duration_sec": round(max(0.0, self.end - self.start), 3),
            "overlap_class": self.overlap_class,
            "applicant_start": round(self.applicant_start, 3),
            "applicant_end": round(self.applicant_end, 3),
        }


@dataclass
class AttributionReport:
    speaker_map: dict[str, Role]
    segments: list[AttributedSegment] = field(default_factory=list)
    totals_sec: dict[str, float] = field(default_factory=dict)
    percentages: dict[str, float] = field(default_factory=dict)
    overlaps: list[OverlapFlag] = field(default_factory=list)
    session_duration_sec: float = 0.0
    params: dict[str, Any] = field(default_factory=dict)

    def to_dict(self) -> dict[str, Any]:
        return {
            "speaker_map": self.speaker_map,
            "session_duration_sec": round(self.session_duration_sec, 3),
            "totals_sec": {k: round(v, 3) for k, v in self.totals_sec.items()},
            "percentages": {k: round(v, 2) for k, v in self.percentages.items()},
            "segments": [s.to_dict() for s in self.segments],
            "overlaps": [o.to_dict() for o in self.overlaps],
            "params": self.params,
        }


def _overlap(a0: float, a1: float, b0: float, b1: float) -> float:
    return max(0.0, min(a1, b1) - max(a0, b0))


def _merge_intervals(
    intervals: list[tuple[float, float]],
    *,
    gap: float = 0.05,
) -> list[tuple[float, float]]:
    if not intervals:
        return []
    ordered = sorted(intervals, key=lambda x: x[0])
    out = [list(ordered[0])]
    for s, e in ordered[1:]:
        if s <= out[-1][1] + gap:
            out[-1][1] = max(out[-1][1], e)
        else:
            out.append([s, e])
    return [(float(s), float(e)) for s, e in out]


def _role_intervals(turns: list[TranscriptTurn], role: Role) -> list[tuple[float, float]]:
    return _merge_intervals(
        [(t.start_sec, t.end_sec) for t in turns if t.role == role],
        gap=0.05,
    )


def _subtract_intervals(
    base: list[tuple[float, float]],
    cut: list[tuple[float, float]],
) -> list[tuple[float, float]]:
    """Return base intervals with cut intervals removed."""
    if not base:
        return []
    if not cut:
        return list(base)
    out: list[tuple[float, float]] = []
    for b0, b1 in base:
        pieces = [(b0, b1)]
        for c0, c1 in cut:
            next_pieces: list[tuple[float, float]] = []
            for p0, p1 in pieces:
                if c1 <= p0 or c0 >= p1:
                    next_pieces.append((p0, p1))
                    continue
                if c0 > p0:
                    next_pieces.append((p0, c0))
                if c1 < p1:
                    next_pieces.append((c1, p1))
            pieces = next_pieces
            if not pieces:
                break
        out.extend(pieces)
    return [(s, e) for s, e in out if e - s > 1e-3]


def _overlap_with_intervals(
    start: float,
    end: float,
    intervals: list[tuple[float, float]],
) -> float:
    return sum(_overlap(start, end, a, b) for a, b in intervals)


def map_speakers_to_roles(
    diar_segments: list[dict[str, Any]],
    turns: list[TranscriptTurn],
) -> dict[str, Role]:
    """Assign diarization labels to agent/applicant via transcript overlap.

    Agent TTS windows are scored in full (usually reliable). Applicant windows are
    scored exclusive of agent so a hold-open STT span that engulfs TTS cannot steal
    the agent label. Claim agent first, then applicant.
    """
    agent_iv = _role_intervals(turns, "agent")
    appl_iv = _role_intervals(turns, "applicant")
    appl_excl = _subtract_intervals(appl_iv, agent_iv)

    labels = sorted({str(s["speaker"]) for s in diar_segments})
    scores: dict[str, dict[Role, float]] = {
        lab: {"agent": 0.0, "applicant": 0.0} for lab in labels
    }
    for seg in diar_segments:
        lab = str(seg["speaker"])
        s0, s1 = float(seg["start"]), float(seg["end"])
        scores[lab]["agent"] += _overlap_with_intervals(s0, s1, agent_iv)
        scores[lab]["applicant"] += _overlap_with_intervals(s0, s1, appl_excl)

    speaker_map: dict[str, Role] = {}
    claimed: set[str] = set()
    # Agent first avoids mapping the dominant mixed label to applicant and leaving
    # a weak residual as "agent" (swapped vs manual GT on the sample session).
    for role in ("agent", "applicant"):
        best_lab = None
        best_score = 0.0
        for lab, role_scores in scores.items():
            if lab in claimed:
                continue
            sc = role_scores[role]
            if sc > best_score:
                best_score = sc
                best_lab = lab
        if best_lab is not None and best_score > 0.0:
            speaker_map[best_lab] = role
            claimed.add(best_lab)
    return speaker_map


def _segment_role_from_transcript(
    start: float,
    end: float,
    *,
    agent_excl: list[tuple[float, float]],
    appl_excl: list[tuple[float, float]],
    agent_iv: list[tuple[float, float]],
    appl_iv: list[tuple[float, float]],
    min_frac: float = 0.5,
    min_sec: float = 0.45,
) -> Role | None:
    """Pick agent/applicant for one diar segment from transcript coverage.

    Requires a clear majority so a short STT stub cannot override the global
    speaker map on a long diar segment.
    """
    dur = max(end - start, 1e-6)
    a_ex = _overlap_with_intervals(start, end, agent_excl)
    p_ex = _overlap_with_intervals(start, end, appl_excl)
    best_ex = max(a_ex, p_ex)
    if best_ex >= min_sec and best_ex / dur >= min_frac:
        if a_ex > p_ex:
            return "agent"
        if p_ex > a_ex:
            return "applicant"
    a_ov = _overlap_with_intervals(start, end, agent_iv)
    p_ov = _overlap_with_intervals(start, end, appl_iv)
    best_ov = max(a_ov, p_ov)
    if best_ov >= min_sec and best_ov / dur >= min_frac:
        if a_ov > p_ov:
            return "agent"
        if p_ov > a_ov:
            return "applicant"
    return None


def _turn_covers(role_turns: list[TranscriptTurn], start: float, end: float) -> bool:
    mid = 0.5 * (start + end)
    for t in role_turns:
        if t.start_sec <= mid <= t.end_sec:
            return True
        if _overlap(start, end, t.start_sec, t.end_sec) >= 0.5 * (end - start):
            return True
    return False


def detect_noise_regions(
    wav: np.ndarray,
    sr: int,
    *,
    speech_intervals: list[tuple[float, float]],
    frame_ms: float = 50.0,
    floor_percentile: float = 10.0,
    db_above_floor: float = 12.0,
    min_region_sec: float = 0.3,
) -> list[tuple[float, float]]:
    """RMS energy above noise floor, excluding diarized speech."""
    if wav.ndim > 1:
        wav = wav.mean(axis=1)
    if len(wav) == 0:
        return []

    frame = max(1, int(sr * frame_ms / 1000.0))
    n_frames = len(wav) // frame
    if n_frames == 0:
        return []

    rms = np.zeros(n_frames, dtype=np.float64)
    for i in range(n_frames):
        chunk = wav[i * frame : (i + 1) * frame]
        rms[i] = float(np.sqrt(np.mean(chunk.astype(np.float64) ** 2) + 1e-12))

    db = 20.0 * np.log10(rms + 1e-12)
    floor = float(np.percentile(db, floor_percentile))
    threshold = floor + db_above_floor

    speech = _merge_intervals(speech_intervals, gap=0.05)
    noisy_flags = db >= threshold
    # Zero out frames covered by speech.
    for s0, s1 in speech:
        i0 = max(0, int(s0 * sr / frame))
        i1 = min(n_frames, int(np.ceil(s1 * sr / frame)))
        noisy_flags[i0:i1] = False

    regions: list[tuple[float, float]] = []
    i = 0
    while i < n_frames:
        if not noisy_flags[i]:
            i += 1
            continue
        j = i
        while j < n_frames and noisy_flags[j]:
            j += 1
        start = i * frame / sr
        end = j * frame / sr
        if end - start >= min_region_sec:
            regions.append((start, end))
        i = j
    return _merge_intervals(regions, gap=0.1)


def _intersect_with_turns(
    start: float,
    end: float,
    turns: list[TranscriptTurn],
) -> list[OverlapFlag]:
    flags: list[OverlapFlag] = []
    for turn in turns:
        ov0 = max(start, turn.start_sec)
        ov1 = min(end, turn.end_sec)
        if ov1 - ov0 > 1e-3:
            flags.append(
                OverlapFlag(
                    start=ov0,
                    end=ov1,
                    overlap_class="noise",  # overwritten by caller
                    applicant_start=turn.start_sec,
                    applicant_end=turn.end_sec,
                )
            )
    return flags


def attribute_audio(
    *,
    diar_segments: list[dict[str, Any]],
    transcript: TranscriptReport,
    wav_path: str | Path | None = None,
    wav: np.ndarray | None = None,
    sr: int = SAMPLE_RATE,
    session_duration_sec: float | None = None,
    background_min_sec: float = 0.5,
    noise_db_above_floor: float = 12.0,
    noise_min_sec: float = 0.3,
    noise_frame_ms: float = 50.0,
) -> AttributionReport:
    """Classify audio into agent / applicant / background_speech / noise."""
    speaker_map = map_speakers_to_roles(diar_segments, transcript.turns)
    agent_turns = transcript.turns_for("agent")
    applicant_turns = transcript.turns_for("applicant")
    agent_iv = _role_intervals(transcript.turns, "agent")
    appl_iv = _role_intervals(transcript.turns, "applicant")
    agent_excl = _subtract_intervals(agent_iv, appl_iv)
    appl_excl = _subtract_intervals(appl_iv, agent_iv)

    attributed: list[AttributedSegment] = []
    speech_intervals: list[tuple[float, float]] = []

    for seg in diar_segments:
        lab = str(seg["speaker"])
        s0, s1 = float(seg["start"]), float(seg["end"])
        dur = s1 - s0
        if dur <= 0:
            continue
        speech_intervals.append((s0, s1))
        # Prefer per-segment transcript evidence so a mixed diar label (same
        # SPEAKER_* for agent TTS and applicant) can flip role over time.
        role = _segment_role_from_transcript(
            s0,
            s1,
            agent_excl=agent_excl,
            appl_excl=appl_excl,
            agent_iv=agent_iv,
            appl_iv=appl_iv,
        )
        if role is None:
            role = speaker_map.get(lab)
        if role in ("agent", "applicant"):
            role_turns = agent_turns if role == "agent" else applicant_turns
            untranscribed = not _turn_covers(role_turns, s0, s1)
            attributed.append(
                AttributedSegment(
                    start=s0,
                    end=s1,
                    audio_class=role,
                    diar_label=lab,
                    untranscribed=untranscribed,
                )
            )
        elif dur >= background_min_sec:
            attributed.append(
                AttributedSegment(
                    start=s0,
                    end=s1,
                    audio_class="background_speech",
                    diar_label=lab,
                )
            )
        else:
            # Short unmapped diarization → noise (clicks / bursts).
            attributed.append(
                AttributedSegment(
                    start=s0,
                    end=s1,
                    audio_class="noise",
                    diar_label=lab,
                )
            )

    # Load wav for energy-based noise if needed.
    wav_arr = wav
    if wav_arr is None and wav_path is not None:
        path = Path(wav_path)
        if path.exists():
            wav_arr, file_sr = sf.read(str(path), dtype="float32")
            if wav_arr.ndim > 1:
                wav_arr = wav_arr.mean(axis=1)
            sr = int(file_sr)

    if wav_arr is not None:
        energy_noise = detect_noise_regions(
            wav_arr,
            sr,
            speech_intervals=speech_intervals,
            frame_ms=noise_frame_ms,
            db_above_floor=noise_db_above_floor,
            min_region_sec=noise_min_sec,
        )
        for s0, s1 in energy_noise:
            attributed.append(
                AttributedSegment(
                    start=s0,
                    end=s1,
                    audio_class="noise",
                    diar_label=None,
                )
            )

    attributed.sort(key=lambda s: (s.start, s.end))

    if session_duration_sec is None:
        ends = [s.end for s in attributed]
        if wav_arr is not None:
            ends.append(len(wav_arr) / float(sr))
        for t in transcript.turns:
            ends.append(t.end_sec)
        session_duration_sec = max(ends) if ends else 0.0

    totals = {
        "agent": 0.0,
        "applicant": 0.0,
        "background_speech": 0.0,
        "noise": 0.0,
    }
    for seg in attributed:
        totals[seg.audio_class] += seg.duration

    duration = max(session_duration_sec, 1e-6)
    percentages = {k: 100.0 * v / duration for k, v in totals.items()}

    overlaps: list[OverlapFlag] = []
    for seg in attributed:
        if seg.audio_class not in ("background_speech", "noise"):
            continue
        for flag in _intersect_with_turns(seg.start, seg.end, applicant_turns):
            flag.overlap_class = seg.audio_class
            overlaps.append(flag)
    overlaps.sort(key=lambda o: (o.start, o.end))

    return AttributionReport(
        speaker_map=speaker_map,
        segments=attributed,
        totals_sec=totals,
        percentages=percentages,
        overlaps=overlaps,
        session_duration_sec=float(session_duration_sec),
        params={
            "background_min_sec": background_min_sec,
            "noise_db_above_floor": noise_db_above_floor,
            "noise_min_sec": noise_min_sec,
            "noise_frame_ms": noise_frame_ms,
        },
    )
