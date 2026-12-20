# Session audit v2 — process flow & optimizations

Review doc for the end-to-end session audit pipeline: what runs, in what order, what each stage produces, and which optimizations are already in place.

**Entry point:** `run_session_audit.py` → `SessionAuditor` (`src/video_audit/session_audit.py`)  
**Primary inputs:** session `.mp4` + LiveKit `chat_history.json`  
**Primary output:** `audit.json` (plus per-stage JSON/CSV artifacts)

**Reference session (L4 benchmark):** `SESSION_2026-12-08T07-08-18-288Z_4505` (~289 s video)

**Latency summary:** 145.9 s (RTF 0.505) originally → **72.7 s (RTF ~0.25)** with the fast flags below and local diarization (all measured on an L4 VM with 4 vCPU / 15 GB; see [section 4](#4-measured-latency-same-session-nvidia-l4)).

---

## 1. High-level flow

Logical dependency order (what each stage *needs*):

```text
chat_history.json ──► transcript ──────────────────┐
                                                   ▼
video.mp4 ──► WAV (16 kHz) ──► diarize ──► attribution ──► lipsync (applicant only)
                 ▲                  │              │
                 │                  │              ▼
                 │                  │         primary track select
video.mp4 ──► human_count (RF-DETR + BoT-SORT + appearance) ──┘
                                                              │
                                                              ▼
                                                         gaze (primary ROI)
                                                              │
                                                              ▼
                                                         audit.json
```

**Runtime schedule** (default `parallel=True`) overlaps independent work:

```text
                    ┌── transcript ─────────────────────────────┐
  WAV extract ──►   ├── human_count (GPU) ──────────────────────┤  wave 1
  (bg or reuse)     └── diarize (local GPU, uses WAV) ────────────────┘
                                      │
                                      ▼
                               attribution          wave 2
                                      │
                                      ▼
                            primary-track select
                                      │
                    ┌── lipsync (GPU) ──┐
                    └── gaze (GPU) ─────┘             wave 3
                                      │
                                      ▼
                                 audit.json
```

Disable waves with `--no-parallel` (fully sequential).

---

## 2. Stage-by-stage process

### Stage 0 — Shared WAV

| Item | Detail |
|------|--------|
| What | One 16 kHz mono WAV for diarize, attribution, and lipsync |
| When | Starts at run begin (background thread), **or** reused if already present in the output dir |
| Why | Avoid three separate ffmpeg extracts |

### Stage 1 — Transcript

| Item | Detail |
|------|--------|
| Module | `video_audit.transcript` |
| Input | LiveKit `chat_history.json` |
| Work | Map chat turns → agent/applicant with video timebase (`SESSION_<ISO>Z` filename offset by default) |
| Output | `transcript.json` |
| Cost | Negligible (~0 s) |

### Stage 2 — Human count + tracking

| Item | Detail |
|------|--------|
| Module | `video_audit.human_count` + `video_audit.appearance` |
| Detector | **RF-DETR Nano** (default), CUDA **fp16**, optional **torchscript** compile |
| Tracker | **BoT-SORT** (default) with camera-motion compensation; ByteTrack available |
| Detect/track rate | Default **~5 Hz** (`track_every_n` derived from FPS) |
| Decode (`--shared-decode`) | One ffmpeg pass (**NVDEC** `*_cuvid` when available, software fallback) keeping only the frames needed (`frame_source.FrameReader`), prefetched on a thread. cv2 decoding costs ~17 s per pass on this video |
| Batching (`--detect-batch N`) | RF-DETR torchscript compiled at batch N (last chunk padded); tracker still updates sequentially |
| Camera-motion compensation | BoT-SORT CMC (sparse optical flow) was ~21 s; `--cmc-downscale 8` cuts it to ~4 ms/frame |
| Frame cache | The ~1 Hz frames are JPEG-cached (q95, ~45 MB here) so gaze does not decode the video again |
| Report sample rate | Default **~1 Hz** (`sample_every` ≈ 1 second of video) |
| Appearance | MobileNet embeddings; **conflict-aware ID merge** across fragments |
| Output | `human_count.json` / `.csv` / `.txt` (embeddings stripped from slim audit samples) |
| Cost (L4 warm) | ~88 s originally; ~33 s with shared decode + batch 8 + CMC downscale 8 (~41 s when overlapped with local diarization) |

### Stage 3 — Diarization

| Item | Detail |
|------|--------|
| Module | `video_audit.diarize` |
| Backend | **Local pyannote community-1, fp32** (the pyannote.ai API backend was removed) |
| Precision | fp32 only — fp16 autocast collapsed 7 speakers into 2 on the reference session |
| Input | Shared WAV |
| Output | `{stem}_diarization.json` + `.rttm` (segments + exclusive segments) |
| Cost (L4) | ~16 s — starts after the RF-DETR detector is built, overlapped with human_count in wave 1 |

### Stage 4 — Audio attribution

| Item | Detail |
|------|--------|
| Module | `video_audit.speech_attribution` |
| Needs | Transcript + diarization (+ WAV for noise floor) |
| Classes | `agent` / `applicant` / `background_speech` / `noise` |
| Speaker map | Diar labels ↔ roles via overlap with transcript; **agent claimed first**, then applicant (avoids agent↔applicant swap when STT spans engulf TTS) |
| Output | `attribution.json` |
| Cost | ~0.1 s |

### Primary-track select (between wave 2 and 3)

| Item | Detail |
|------|--------|
| When | After attribution; once for both lipsync and gaze |
| Rule | Track most present during **applicant** speech windows |
| Stability | **Appearance lock** remaps fragmented tracker IDs onto the seed primary |
| Output | `primary_speaker` block on `audit.json` |

### Stage 5 — Lipsync (VocaLiST)

| Item | Detail |
|------|--------|
| Module | `video_audit.vocalist_lipsync` (MTDVocaLiST) |
| Scope | **Applicant speech segments only** (from attribution) |
| Fast path | `v_shift=5`, merge short gaps, drop turns &lt; `lipsync_min_seconds` (default 0.4 s), **no pad** |
| Face | YuNet in primary-track ROI. `--lipsync-detect-every K` detects every Kth mouth crop and linearly interpolates the face box in between (K=1 = every crop). YuNet is created once and resized per ROI (it was being rebuilt per ROI size) |
| Output | `lipsync.json` (offset, confidence, quality, desync events) |
| Cost (L4) | ~44 s alone / ~59 s overlapped originally; **~26 s alone / ~31 s overlapped** with `--lipsync-detect-every 5` |

See also: [`mtdvocalist-pipeline.md`](./mtdvocalist-pipeline.md).

### Stage 6 — Gaze

| Item | Detail |
|------|--------|
| Module | `video_audit.gaze_attention` |
| Models | YuNet (CPU faces) + **L2CS-Net** (CUDA) |
| ROI | Primary track box when available |
| Sample rate | Same ~1 Hz default as headcount reports |
| Output | `gaze.json` / `.csv` / events CSV |
| Cost (L4) | ~29 s alone / ~48 s overlapped originally; **~20 s** when it reuses the cached frames (`--shared-decode`) |

### Final — Combined report

Writes `audit.json` with timings, stage payloads, artifacts map, `video_duration_sec`, and `realtime_factor` (wall / duration).

Optional overlay render is a **separate** path (`run_render_audit.py` / `audit_render.py`), not part of the timed audit core above.

---

## 3. Optimizations already implemented

### Orchestration / latency

| Optimization | Status | Notes |
|--------------|--------|-------|
| Parallel wave 1 (`transcript \|\| human_count \|\| diarize`) | **Done** | Default on; diarize (~21 s locally) overlaps headcount, at a ~7 s cost to headcount from contention |
| Parallel wave 3 (`lipsync \|\| gaze`) | **Done** | Default on; cuts wall vs sequential, but **inflates** each stage’s own clock under GPU contention |
| Background WAV extract overlapping early stages | **Done** | Thread started at run begin |
| Warm WAV reuse if file exists in out dir | **Done** | Skips ffmpeg on re-runs |
| Shared single WAV for diarize + attribution + lipsync | **Done** | |
| CUDA cache cleanup between heavy stages | **Done** | `_cuda_cleanup()` after GPU stages |
| Stage skip + reload prior artifacts | **Done** | `--skip-*` can hydrate from previous JSON |
| `--no-parallel` escape hatch | **Done** | Sequential schedule for debug / contested GPUs |

### Latency work (this pass; all measured on the L4 VM)

| Optimization | Status | Notes |
|--------------|--------|-------|
| Single-pass ffmpeg/NVDEC frame reader (`--shared-decode`) | **Done, opt-in** | Headcount decodes once; gaze reuses JPEG-cached ~1 Hz frames. Wall 145.9 → 129.1 s |
| RF-DETR batching (`--detect-batch 8`) | **Done, opt-in** | Identical output to batch 1; wall → 112.4 s |
| Lipsync sparse face detection (`--lipsync-detect-every 5`) | **Done, opt-in** | 13/14 turn offsets identical, quality ratings identical; wall → 92.9 s |
| YuNet wrapper: create once, `setInputSize` per ROI | **Done** | ~12 → 5.4 ms/call on ROI crops |
| `cv2.cvtColor` for BGR→RGB (was a 7.8 ms strided copy) | **Done** | ~8 s per run |
| Batched appearance embeddings (one forward per frame, GPU resize) | **Done** | Tiny numeric difference vs the PIL resize path |
| Faster RF-DETR weight MD5 check (`hashlib.file_digest`) | **Done** | ~2 s per start |
| BoT-SORT CMC downscale (`--cmc-downscale 8`) | **Done, opt-in** | ~14 s saved. Same track grouping as downscale 2 on the reference session (purity 1.000); downscale 4 fragmented one track. **Validate on more sessions before making it the default** |
| Local pyannote diarization, **fp32 only** | **Done (API removed)** | fp16 collapsed 7 speakers into 2. Output matches the former API run exactly (112 segments, boundaries within 0.001 s) |
| Restore `cudnn.allow_tf32` after diarization | **Done** | pyannote turns TF32 off globally and never restores it; lipsync/gaze were ~9 s/~4 s slower |
| Diarize waits for the RF-DETR detector build | **Done** | RF-DETR's torchscript trace sanity check failed when it overlapped with pyannote on the GPU (2 of 5 runs) |

### Vision / tracking quality (also affects stability, not only speed)

| Optimization | Status | Notes |
|--------------|--------|-------|
| RF-DETR **Nano** default | **Done** | Smaller/faster than small/medium |
| CUDA **fp16** autocast (default on CUDA) | **Done** | `--no-fp16` to disable |
| RF-DETR **torchscript** compile | **Done** | `--no-optimize` to disable |
| Detect+track at **~5 Hz**, report at **~1 Hz** | **Done** | Dense track without scoring every frame |
| **BoT-SORT** + CMC (vs ByteTrack) | **Done** | Better under camera motion / brief exits |
| MobileNet **appearance** embeddings | **Done** | `--no-appearance-reid` to disable |
| Conflict-aware appearance **ID merge** | **Done** | Reduces dual-PRIMARY / ID flip noise |
| **Appearance lock** on primary track | **Done** | Keeps lipsync/gaze ROI on one person across fragments |
| Primary selected **once** for lipsync + gaze | **Done** | Avoids divergent “primary” between stages |

### Audio / attribution correctness

| Optimization | Status | Notes |
|--------------|--------|-------|
| Diarize via **local pyannote community-1 (fp32)** | **Done** | Replaced the pyannote.ai API; same output on the reference session |
| Exclusive / agent-first speaker mapping | **Done** | Fixes agent↔applicant swap |
| Background vs noise via energy floor | **Done** | Configurable dB / min duration |
| Applicant-only lipsync windows | **Done** | Skips agent TTS / silence |
| VocaLiST fast path (`v_shift=5`, no pad, min duration) | **Done** | Matches docs SPEAKER-gated path |

---

## 4. Measured latency (same session, NVIDIA L4)

Reference: `SESSION_2026-12-08T07-08-18-288Z_4505`, 289.1 s, 1280x720 @ 30 fps, L4 VM (4 vCPU, 15 GB). Warm runs (weights cached, WAV extracted in the run).

| Configuration | Wall | RTF | Headcount | Diarize | Lipsync | Gaze |
|---------------|------|-----|-----------|---------|---------|------|
| Original (sequential, cold) | 191.8 s | 0.663 | | | | |
| Original, parallel waves, API diarize | 145.9 s | 0.505 | 87.3 | 17.9 | 58.5 | 48.8 |
| + `--shared-decode` | 129.1 s | 0.446 | 78.9 | 23.6 | 50.0 | 22.2 |
| + `--detect-batch 8` | 112.4 s | 0.389 | 61.9 | 18.4 | 50.3 | 22.3 |
| + `--lipsync-detect-every 5` | 92.9 s | 0.321 | 61.4 | 24.1 | 31.3 | 20.2 |
| + cvtColor, batched embeddings, fast MD5 (CMC downscale 2) | 79.4 s | 0.275 | 48.6 | 19.6 | 30.7 | 20.6 |
| + `--cmc-downscale 8` (API diarize) | 64.4 s | 0.223 | 32.8 | 25.2 | 31.5 | 20.4 |
| **Current: same flags, local fp32 diarize** | **72.7 s** | **0.251** | 40.7 | 21.4 | 31.7 | 20.5 |

Wall is roughly `headcount + max(lipsync, gaze)`: diarization runs next to headcount (wave 1) and is not on the critical path, but running it locally costs headcount ~7 s from CPU/GPU contention on 4 vCPUs (headcount alone is ~33 s).

Quality checks against the original run on this session: human count identical on 287/290 samples (box IoU median 0.998); primary track unchanged; gaze flags agree on 279/290; lipsync offsets 13/14 and all 14 quality ratings identical; 2 desync events unchanged. Track *IDs* are relabeled between runs, but grouping is equivalent.

Interpretation: stage clocks sum to more than wall because of overlap.

---

## 5. Artifacts checklist

Typical output directory contents:

```text
audit.json
transcript.json
human_count.json / .csv / .txt
{stem}_diarization.json / .rttm
{stem}_audio_16k.wav
attribution.json
lipsync.json
gaze.json / .csv / gaze events CSV
```

---

## 6. How to run (current defaults)

```bash
uv run python run_session_audit.py \
  --device cuda \
  --video data/videos/SESSION_….mp4 \
  --transcript data/videos/…_chat_history.json \
  --out outputs/session_audit_v2/<run_id>
```

Useful knobs:

| Flag | Effect |
|------|--------|
| `--no-parallel` | Sequential stages |
| `--diarize-model ID` | Hugging Face diarization model (default community-1) |
| `--rfdetr-size nano\|small\|medium` | Detector size |
| `--person-tracker botsort\|bytetrack` | Tracker |
| `--track-every N` / `--sample-every N` | Temporal density |
| `--no-appearance-reid` | Disable appearance merge/encode |
| `--skip-gaze` / `--skip-lipsync` / … | Drop stages (or reload priors) |
| `--no-fp16` / `--no-optimize` | Debug / compatibility (diarization is always fp32) |
| `--shared-decode` | Single ffmpeg/NVDEC decode; gaze reuses cached frames |
| `--detect-batch N` | RF-DETR batch size (compiled at N) |
| `--lipsync-detect-every K` | YuNet every Kth mouth crop, interpolate between |
| `--cmc-downscale N` | BoT-SORT camera-motion compensation downscale (default 2) |

---

Fastest measured configuration (opt-in flags; defaults are unchanged):

```bash
uv run python run_session_audit.py --device cuda \
  --shared-decode --detect-batch 8 --lipsync-detect-every 5 --cmc-downscale 8 \
  --video ... --transcript ... --out ...
```

Diarization needs `HF_TOKEN` (accept the terms for `pyannote/speaker-diarization-community-1`).

## 7. Review notes / known tradeoffs

1. **Critical path is `headcount + lipsync`** (~40 + ~32 s). Next gains: start lipsync as soon as diarization finishes (it needs applicant windows, not the full headcount), cut the ~5 s of per-turn video seeking, and trim headcount's ~7 s contention with local diarization.
2. **The fast flags are opt-in.** They were validated on one session; check track-ID stability (CMC downscale), lipsync offsets (`--lipsync-detect-every`) and gaze flags (JPEG-cached frames) on more sessions before changing defaults.
3. **fp16 is unsafe for diarization** (2 speakers instead of 7). It is hard-set to fp32; headcount/gaze/lipsync still use fp16 where enabled.
4. **NVDEC on Cloud Run** needs the driver's video library in the container. If it is missing, `FrameReader` silently falls back to software decode (~17 s instead of ~8 s per pass).
5. **Cold start** (image pull, first torchscript compile, ~7 s model load) is not in the warm numbers; bake weights into the image and keep a warm instance.
6. **Frame cache memory:** ~45 MB for 289 s (JPEG q95); a 1-hour session is ~560 MB.
7. **Overlay rendering** is out of band from this timed pipeline.

---

## 8. Review checklist (for you)

- [ ] Stage order / dependencies match product expectations  
- [ ] Applicant-only lipsync scope is correct  
- [ ] Local fp32 diarization output is acceptable (matches the former API on the reference session)  
- [ ] Opt-in fast flags validated on more sessions, then made default  
- [ ] Cloud Run: NVDEC available, 4 vCPU / 16 Gi is enough for headcount + local diarization in parallel  
