#!/usr/bin/env python
"""Run session audit v2: transcript + Nano headcount + diarize + attribution + VocaLiST + gaze."""

from __future__ import annotations

import argparse
import shutil
import sys
import tempfile
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / "src"))

from video_audit.diarize import DEFAULT_MODEL, load_dotenv
from video_audit.gcs_io import is_gcs_uri, is_remote, resolve_input, upload_dir_gcs, upload_gcs
from video_audit.session_audit import SessionAuditConfig, SessionAuditor


def parse_args() -> argparse.Namespace:
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument(
        "--video",
        type=str,
        default=str(
            ROOT / "data" / "videos" / "SESSION_2026-12-08T07-08-18-288Z_4505.mp4"
        ),
        help="Session video path or gs:// URI",
    )
    p.add_argument(
        "--transcript",
        type=str,
        default=str(
            ROOT
            / "data"
            / "videos"
            / "p_1ynt390zaht_RM_2VQGPdZoc68m_chat_history.json"
        ),
        help="LiveKit chat_history JSON path or gs:// URI",
    )
    p.add_argument(
        "--transcript-offset-sec",
        type=float,
        default=None,
        help="Override epoch for video t=0 (default: parse SESSION_<ISO>Z filename)",
    )
    p.add_argument(
        "--out",
        "--output-dir",
        dest="output_dir",
        type=str,
        default=None,
        help="Output folder or gs:// prefix (default: outputs/session_audit/<stem>/)",
    )
    p.add_argument("--device", default="auto", help="auto | cuda | cpu | cuda:0")
    p.add_argument(
        "--fp16",
        action="store_true",
        default=None,
        help="Use CUDA fp16 autocast (default: on for CUDA)",
    )
    p.add_argument("--no-fp16", action="store_true", help="Disable fp16 autocast")

    p.add_argument("--person-threshold", type=float, default=0.4)
    p.add_argument(
        "--rfdetr-size",
        default="nano",
        choices=["nano", "small", "medium"],
        help="RF-DETR model size for headcount (default: nano)",
    )
    p.add_argument(
        "--person-tracker",
        default="botsort",
        choices=["botsort", "bytetrack"],
        help="Multi-person tracker (default: botsort with camera-motion compensation)",
    )
    p.add_argument(
        "--track-every",
        type=int,
        default=None,
        help="Run detect+track every N frames (default: ~5 Hz). Reports still use --sample-every.",
    )
    p.add_argument(
        "--no-appearance-reid",
        action="store_true",
        help="Disable MobileNet appearance embeddings / ID merge",
    )
    p.add_argument(
        "--sample-every",
        type=int,
        default=None,
        help="Sample every Nth frame for human count + gaze (default: ~1 second)",
    )
    p.add_argument("--every-frame", action="store_true")
    p.add_argument(
        "--no-optimize",
        action="store_true",
        help="Skip RF-DETR torchscript compile",
    )

    p.add_argument("--face-threshold", type=float, default=0.55)
    p.add_argument("--yaw-away-deg", type=float, default=25.0)
    p.add_argument("--pitch-away-deg", type=float, default=20.0)
    p.add_argument("--gaze-min-event-sec", type=float, default=1.0)
    p.add_argument(
        "--keep-no-face-on-screen",
        action="store_true",
        help="Do NOT treat missing face as looking away",
    )

    p.add_argument("--diarize-model", default=DEFAULT_MODEL)
    p.add_argument(
        "--token",
        default=None,
        help="HF token for pyannote community-1 (or HF_TOKEN in .env)",
    )
    p.add_argument("--num-speakers", type=int, default=None)
    p.add_argument("--min-speakers", type=int, default=None)
    p.add_argument("--max-speakers", type=int, default=None)
    p.add_argument("--keep-wav", action="store_true", default=True)
    p.add_argument("--no-keep-wav", action="store_false", dest="keep_wav")

    p.add_argument("--background-min-sec", type=float, default=0.5)
    p.add_argument("--noise-db-above-floor", type=float, default=12.0)
    p.add_argument("--noise-min-sec", type=float, default=0.3)

    p.add_argument("--lipsync-max-tracks", type=int, default=4)
    p.add_argument("--lipsync-min-seconds", type=float, default=0.4)
    p.add_argument("--lipsync-min-confidence", type=float, default=0.0)
    p.add_argument(
        "--lipsync-max-vote-segments",
        type=int,
        default=12,
        help="Longest applicant segments used for multi-track primary vote",
    )

    p.add_argument(
        "--shared-decode",
        action="store_true",
        help="Decode once with ffmpeg (NVDEC if available); gaze reuses cached frames",
    )
    p.add_argument(
        "--detect-batch",
        type=int,
        default=1,
        help="RF-DETR batch size (torchscript compiled at this size)",
    )
    p.add_argument(
        "--lipsync-detect-every",
        type=int,
        default=1,
        help="Lipsync: run YuNet every Kth mouth crop and interpolate the box (1 = every crop)",
    )
    p.add_argument(
        "--cmc-downscale",
        type=int,
        default=2,
        help="BoT-SORT camera-motion-compensation downscale (higher = faster, coarser)",
    )
    p.add_argument("--skip-transcript", action="store_true")
    p.add_argument("--skip-human-count", action="store_true")
    p.add_argument("--skip-gaze", action="store_true")
    p.add_argument("--skip-diarize", action="store_true")
    p.add_argument("--skip-attribution", action="store_true")
    p.add_argument("--skip-lipsync", action="store_true")
    p.add_argument(
        "--no-parallel",
        action="store_true",
        help="Run stages sequentially instead of parallel waves",
    )
    return p.parse_args()


def main() -> int:
    load_dotenv(ROOT / ".env")
    args = parse_args()

    work = Path(tempfile.mkdtemp(prefix="session_audit_io_"))
    out_is_gcs = args.output_dir is not None and is_gcs_uri(args.output_dir)
    needs_temp = out_is_gcs or is_remote(args.video) or is_remote(args.transcript)
    try:
        video_local = resolve_input(args.video, work / "inputs")
        transcript_local = resolve_input(args.transcript, work / "inputs")

        if out_is_gcs:
            local_out = work / "outputs"
            local_out.mkdir(parents=True, exist_ok=True)
        elif args.output_dir:
            local_out = Path(args.output_dir)
        else:
            local_out = None

        if args.no_fp16:
            use_fp16: bool | None = False
        elif args.fp16:
            use_fp16 = True
        else:
            use_fp16 = None

        cfg = SessionAuditConfig(
            device=args.device,
            person_threshold=args.person_threshold,
            sample_every=args.sample_every,
            every_frame=args.every_frame,
            optimize_detector=not args.no_optimize,
            use_fp16=use_fp16,
            human_model_size=args.rfdetr_size,
            person_tracker=args.person_tracker,
            appearance_reid=not args.no_appearance_reid,
            appearance_merge=not args.no_appearance_reid,
            track_every_n=args.track_every,
            face_threshold=args.face_threshold,
            yaw_away_deg=args.yaw_away_deg,
            pitch_away_deg=args.pitch_away_deg,
            no_face_counts_as_away=not args.keep_no_face_on_screen,
            gaze_min_event_sec=args.gaze_min_event_sec,
            diarize_model=args.diarize_model,
            hf_token=args.token,
            num_speakers=args.num_speakers,
            min_speakers=args.min_speakers,
            max_speakers=args.max_speakers,
            keep_wav=args.keep_wav,
            transcript_offset_sec=args.transcript_offset_sec,
            background_min_sec=args.background_min_sec,
            noise_db_above_floor=args.noise_db_above_floor,
            noise_min_sec=args.noise_min_sec,
            lipsync_max_tracks=args.lipsync_max_tracks,
            lipsync_min_seconds=args.lipsync_min_seconds,
            lipsync_min_confidence=args.lipsync_min_confidence,
            lipsync_max_vote_segments=args.lipsync_max_vote_segments,
            shared_decode=args.shared_decode,
            detect_batch=args.detect_batch,
            cmc_downscale=args.cmc_downscale,
            lipsync_detect_every=args.lipsync_detect_every,
            skip_transcript=args.skip_transcript,
            skip_human_count=args.skip_human_count,
            skip_gaze=args.skip_gaze,
            skip_diarize=args.skip_diarize,
            skip_attribution=args.skip_attribution,
            skip_lipsync=args.skip_lipsync,
            parallel=not args.no_parallel,
        )

        print(f"Video     : {args.video}")
        print(f"Transcript: {args.transcript}")
        print(f"Device    : {cfg.device}")
        print(f"RF-DETR   : {cfg.human_model_size}")
        print(
            f"Tracker   : {cfg.person_tracker} "
            f"appearance={cfg.appearance_reid} track_every={cfg.track_every_n or '~5Hz'}"
        )
        print(f"Parallel  : {cfg.parallel}")
        print(
            "Stages    : "
            f"transcript={not cfg.skip_transcript} "
            f"human_count={not cfg.skip_human_count} "
            f"diarize={not cfg.skip_diarize} "
            f"attribution={not cfg.skip_attribution} "
            f"lipsync={not cfg.skip_lipsync} "
            f"gaze={not cfg.skip_gaze}"
        )

        t0 = time.perf_counter()
        auditor = SessionAuditor(ROOT, cfg)
        result = auditor.run(
            video_local,
            local_out,
            transcript_path=transcript_local,
        )
        elapsed = time.perf_counter() - t0

        if out_is_gcs:
            uploaded = upload_dir_gcs(Path(result.output_dir), str(args.output_dir))
            audit_uri = f"{str(args.output_dir).rstrip('/')}/audit.json"
            # Prefer explicit audit upload path for clarity
            local_audit = Path(result.output_dir) / "audit.json"
            if local_audit.exists():
                upload_gcs(local_audit, audit_uri)
            print(f"[gcs] uploaded {len(uploaded)} files -> {args.output_dir}")
            result.artifacts["gcs_prefix"] = str(args.output_dir)
            result.artifacts["audit_gcs"] = audit_uri

        print("\n=== Summary ===")
        for timing in result.timings:
            status = "ok" if timing.ok else "FAIL"
            extra = f" ({timing.error})" if timing.error else ""
            print(f"  {timing.name:14s} {status:4s}  {timing.seconds:6.1f}s{extra}")

        if result.attribution:
            a = result.attribution
            totals = a.get("totals_sec") or {}
            print(
                f"  attribution   map={a.get('speaker_map')} "
                f"agent={totals.get('agent', 0):.1f}s "
                f"applicant={totals.get('applicant', 0):.1f}s "
                f"bg={totals.get('background_speech', 0):.1f}s "
                f"noise={totals.get('noise', 0):.1f}s"
            )
        if result.primary_speaker:
            ps = result.primary_speaker
            print(
                f"  primary       track={ps.get('track_id')} "
                f"reason={ps.get('selection_reason')}"
            )
        if result.human_count:
            hc = result.human_count
            print(
                f"  humans        max={hc['max_humans']} mean={hc['mean_humans']} "
                f"unique_ids={len(hc['unique_track_ids'])}"
            )
        if result.gaze:
            g = result.gaze
            print(
                f"  gaze          away={g['looking_away_ratio']:.0%} "
                f"on_screen={g['on_screen_ratio']:.0%} "
                f"events={len(g['looking_away_events'])}"
            )

        dest = result.artifacts.get("audit_gcs") or result.artifacts.get(
            "audit", result.output_dir
        )
        print(f"\nTotal {elapsed:.1f}s -> {dest}")
        if result.realtime_factor is not None:
            print(f"Realtime factor: {result.realtime_factor:.3f}")

        failed = [t for t in result.timings if not t.ok]
        return 1 if failed else 0
    finally:
        if work.exists():  # empty for purely local runs
            shutil.rmtree(work, ignore_errors=True)


if __name__ == "__main__":
    raise SystemExit(main())
