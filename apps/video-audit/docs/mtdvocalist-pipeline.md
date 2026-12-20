# MTDVocaLiST lipsync pipeline

How the current **MTDVocaLiST** path scores audio–visual sync in this repo, including the SPEAKER-gated / no-pad workflow used for session audits.

## What it is for

Detect whether **visible mouth motion** lines up with **speech audio** in a session video. Output per speech turn:

| Field | Meaning |
|-------|---------|
| `offset_frames` | Estimated AV offset in frames at 25 fps (`0` ≈ aligned) |
| `offset_seconds` | Same offset in seconds (`frames / 25`) |
| `confidence` | Median sync score (higher ≈ stronger lip–voice match) |
| `quality` | Coarse band: `GOOD` / `FAIR` / `POOR` / `NO_FACE` / `NO_TRACKS` |

This is **detection / QC**, not lip-sync generation.

## Model choice

| Piece | Detail |
|-------|--------|
| Paper family | VocaLiST (Interspeech 2022) → **MTDVocaLiST** (ICASSP 2024 distilled student) |
| Why MTD | Original VocaLiST Drive weights are often unavailable; MTD is ~16% of the parameter count with similar reported sync accuracy |
| Checkpoint | `models/pure_MTDVocaLiST.pth` ([GitHub release](https://github.com/xjchenGit/MTDVocaLiST/releases/download/v1.0/pure_MTDVocaLiST.pth)) |
| Code checkout | `third_party/MTDVocaLiST` |
| Architecture | `SyncTransformer(d_model=200)` from `models/student_thin_200_all.py` |
| Face detector | OpenCV **YuNet** (`models/face_detection_yunet_2023mar.onnx`) |
| Implementation | `src/video_audit/vocalist_lipsync.py` (`VocalistAuditor`) |

Setup: `.\scripts\setup_lipsync_alt.ps1`

## Fixed rates (do not change lightly)

These match the pretrained model’s train/eval protocol:

| Constant | Value | Role |
|----------|-------|------|
| Video rate | **25 fps** | Mouth crops are subsampled to ~25 fps from the source |
| Audio | **16 kHz**, mono PCM | Mel spectrogram input |
| Visual context | **5 frames** (`V_CONTEXT`) | One model view = 5 consecutive mouth crops |
| Mouth crop | **48×96** BGR | Lower half of a 96×96 face resize |
| Mel window | **16** frames (`MEL_STEP_SIZE`) | Audio slice paired with each visual window |
| Offset search | `v_shift` (default **15**, fast path often **5**) | Search ±`v_shift` frames around alignment |

**Accuracy note:** Keeping **25 fps** is required for a guarantee against the published MTDVocaLiST setup. Lower FPS is unsupported without a measured bake-off.

## End-to-end flow

```text
Session video + diarization (e.g. SPEAKER_06 turns)
        │
        ▼
┌───────────────────────┐
│ 1. Merge nearby turns │  gap ≤ merge_gap_sec (default 0.75s)
│ 2. Drop short turns   │  duration < min_seconds (default 0.4s) — no padding
└───────────┬───────────┘
            ▼
┌───────────────────────┐
│ One ffmpeg WAV extract│  entire file → 16 kHz mono
└───────────┬───────────┘
            ▼
   For each usable turn:
            │
            ├─ Slice WAV [start, end]
            ├─ Seek video; sample frames @ ~25 fps in [start, end]
            ├─ YuNet face → 96×96 → lower 48×96 mouth crop
            │     (optional: restrict search to a person-track ROI)
            ▼
┌───────────────────────┐
│ Build AV windows      │  5 mouth frames + aligned mel slice
│ Batched offset search │  score sync at each candidate lag
│ Aggregate             │  median offset + median confidence
└───────────┬───────────┘
            ▼
   Per-turn JSON (+ optional desync flags)
```

## Stage details

### 1. Segment selection (no pad)

`score_speaker_segments()` / the SPEAKER_06 benchmark path:

1. Take diarization rows for the target speaker (e.g. from `outputs/BG/community.1.json`).
2. **Merge** turns separated by ≤ `merge_gap_sec` (default `0.75`).
3. **Skip** turns shorter than `min_seconds` (default `0.4`) — required so there are enough 25 fps frames for a 5-frame context. Short turns are **not** expanded.

### 2. Audio

- Once per video: ffmpeg → mono 16 kHz WAV.
- Per turn: sample-accurate slice of that buffer (no re-extract).

### 3. Mouth crops

`extract_mouth_crops()`:

1. Seek to segment start.
2. Read frames until segment end.
3. Subsample so effective rate ≈ **25 fps** (`src_fps / 25`).
4. Detect largest face with YuNet (optionally inside a track ROI).
5. Resize face to 96×96; keep **lower half** (48×96) as the mouth region used by VocaLiST-style eval.
6. Missing face → zero crop for that frame (segment may still score if enough faces exist).

### 4. Mel spectrogram

Same hparams as MTDVocaLiST / Wav2Lip-style preprocessing:

- STFT → Mel (80 bins) → dB normalize / clip to `±max_abs_value`.
- For visual frame index `v`, mel starts at `int(80 * v / 25)` with length 16.

### 5. Offset search (`_calc_pdist`)

For each time index along the turn:

1. Pack **5** mouth crops into one visual tensor `(15, 48, 96)` (RGB channels stacked).
2. Take the matching mel slice `(1, 80, 16)`.
3. Score sync against audio shifted by each lag in `[-v_shift, +v_shift]` frames.
4. Best lag at that index = `v_shift - argmax(scores)`.

Then:

- **`offset_frames`** = median of per-index lags  
- **`confidence`** = median of max scores  
- **`quality`**: `GOOD` if conf > 2, `FAIR` if conf > 0, else `POOR`

GPU batching groups several time indices per forward for speed.

Sign convention (same family as SyncNet-style eval): non-zero offset means mouth and voice are shifted relative to each other; magnitude is in 25 fps frames (`1 frame ≈ 40 ms`).

## APIs in this repo

| Method | Use |
|--------|-----|
| `VocalistAuditor.score_clip` | One clip or `[start_sec, end_sec]` range |
| `VocalistAuditor.score_speaker_segments` | Diarization turns only (merge + min length, no pad) |
| `VocalistAuditor.score_tracks` | Multi-person: vote primary track via lipsync on longest turns, then full timeline on winner |
| `VocalistAuditor.score_timeline` | Sliding windows over a time range (heavier; re-encodes clips) |
| `run_compare_lipsync.py` | Side-by-side SyncNet / Synchformer / MTDVocaLiST |

## Optimized SPEAKER-gated path (session audit)

Used for benchmarks such as SPEAKER_06 on `community.1.json`:

| Setting | Typical value | Why |
|---------|---------------|-----|
| No padding | — | Don’t invent video around short utterances |
| `min_seconds` | `0.4` | Skip turns too short for 5-frame context |
| `merge_gap_sec` | `0.75` | Glue fragmented diarization |
| `v_shift` | `5` (±200 ms) | Faster than default 15; enough for many session offsets |
| One WAV | — | Avoid per-turn ffmpeg |
| Seek-only crops | — | Avoid per-turn video re-encode |

Example measured on this session (SPEAKER_06, no pad, `v_shift=5`): ~24 s of scored speech in ~49 s wall time (~2× realtime), median offset ~0 frames. See `outputs/lipsync_compare/.../speaker06_mtdvocalist/benchmark_nopad_fast.json`.

## Quality bands and desync

- Confidence scales are **model-specific** — do not compare raw MTD scores to SyncNet LSE-C.
- A practical desync flag (used in track mode): `|offset_frames| ≥ 3` (~120 ms) **and** confidence above a minimum.
- Very short or face-missing turns → `NO_FACE` / `NO_TRACKS`; treat as inconclusive, not “in sync”.

## Dependencies / artifacts

```text
models/pure_MTDVocaLiST.pth
models/face_detection_yunet_2023mar.onnx
third_party/MTDVocaLiST/          # Python package path for SyncTransformer + hparams
ffmpeg on PATH
CUDA torch recommended
```

## Related docs in repo

- `README.md` — session audit overview + `run_compare_lipsync.py`
- `scripts/setup_lipsync_alt.ps1` — clone checkouts + download weights
- Upstream: [MTDVocaLiST](https://github.com/xjchenGit/MTDVocaLiST), [VocaLiST](https://github.com/vskadandale/vocalist)
