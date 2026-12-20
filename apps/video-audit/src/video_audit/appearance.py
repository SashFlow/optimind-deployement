"""Lightweight person-crop appearance embeddings (torchvision) for ID stability."""

from __future__ import annotations

from dataclasses import dataclass

import cv2
import numpy as np
import torch
import torch.nn.functional as F
import torchvision.transforms as T
from torchvision.models import MobileNet_V3_Small_Weights, mobilenet_v3_small


@dataclass
class AppearanceMatch:
    track_id: int
    similarity: float
    xyxy: list[float]


class AppearanceEncoder:
    """MobileNetV3-Small embedding of a person crop (L2-normalized)."""

    def __init__(self, device: torch.device | str = "cpu") -> None:
        self.device = torch.device(device)
        weights = MobileNet_V3_Small_Weights.DEFAULT
        model = mobilenet_v3_small(weights=weights)
        model.classifier = torch.nn.Identity()
        model.eval().to(self.device)
        self.model = model
        self._resize = T.Compose(
            [
                T.ToPILImage(),
                T.Resize((224, 224)),
                T.ToTensor(),
                T.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225]),
            ]
        )

    @torch.inference_mode()
    def embed_bgr_crop(self, crop_bgr: np.ndarray) -> np.ndarray | None:
        if crop_bgr is None or crop_bgr.size == 0:
            return None
        h, w = crop_bgr.shape[:2]
        if h < 16 or w < 16:
            return None
        rgb = cv2.cvtColor(crop_bgr, cv2.COLOR_BGR2RGB)
        tensor = self._resize(rgb).unsqueeze(0).to(self.device)
        feat = self.model(tensor)
        if feat.ndim > 2:
            feat = feat.flatten(1)
        feat = F.normalize(feat, p=2, dim=1)
        return feat.squeeze(0).detach().cpu().numpy().astype(np.float32)

    @torch.inference_mode()
    def embed_frame_boxes(
        self, frame_bgr: np.ndarray, boxes: list[list[float]]
    ) -> list[np.ndarray | None]:
        """Embed several boxes of one frame with a single forward pass.

        Resize/normalize run on the device (antialiased bilinear, matching the
        PIL path closely), so only one small H2D copy per crop is needed.
        """
        h, w = frame_bgr.shape[:2]
        out: list[np.ndarray | None] = [None] * len(boxes)
        batch: list[torch.Tensor] = []
        slots: list[int] = []
        for i, xyxy in enumerate(boxes):
            x1, y1, x2, y2 = [int(round(v)) for v in xyxy]
            x1, y1, x2, y2 = max(0, x1), max(0, y1), min(w, x2), min(h, y2)
            if x2 <= x1 or y2 <= y1 or (y2 - y1) < 16 or (x2 - x1) < 16:
                continue
            crop = cv2.cvtColor(frame_bgr[y1:y2, x1:x2], cv2.COLOR_BGR2RGB)
            t = torch.from_numpy(crop).to(self.device, non_blocking=True)
            t = t.permute(2, 0, 1).unsqueeze(0).float().div_(255.0)
            t = F.interpolate(
                t, size=(224, 224), mode="bilinear", align_corners=False, antialias=True
            )
            batch.append(t)
            slots.append(i)
        if not batch:
            return out
        x = torch.cat(batch, dim=0)
        mean = torch.tensor([0.485, 0.456, 0.406], device=x.device).view(1, 3, 1, 1)
        std = torch.tensor([0.229, 0.224, 0.225], device=x.device).view(1, 3, 1, 1)
        feat = self.model((x - mean) / std)
        if feat.ndim > 2:
            feat = feat.flatten(1)
        feat = F.normalize(feat, p=2, dim=1).detach().cpu().numpy().astype(np.float32)
        for slot, vec in zip(slots, feat):
            out[slot] = vec
        return out

    def embed_frame_box(
        self, frame_bgr: np.ndarray, xyxy: list[float] | tuple[float, ...]
    ) -> np.ndarray | None:
        h, w = frame_bgr.shape[:2]
        x1, y1, x2, y2 = [int(round(v)) for v in xyxy]
        x1, y1 = max(0, x1), max(0, y1)
        x2, y2 = min(w, x2), min(h, y2)
        if x2 <= x1 or y2 <= y1:
            return None
        return self.embed_bgr_crop(frame_bgr[y1:y2, x1:x2])


def cosine(a: np.ndarray, b: np.ndarray) -> float:
    denom = float(np.linalg.norm(a) * np.linalg.norm(b)) + 1e-8
    return float(np.dot(a, b) / denom)


def mean_embedding(vectors: list[np.ndarray]) -> np.ndarray | None:
    if not vectors:
        return None
    stacked = np.stack(vectors, axis=0)
    mean = stacked.mean(axis=0)
    n = float(np.linalg.norm(mean)) + 1e-8
    return (mean / n).astype(np.float32)


def merge_track_ids_by_appearance(
    samples: list[dict],
    *,
    sim_threshold: float = 0.72,
) -> dict[int, int]:
    """Map fragmented track IDs → canonical IDs using appearance + non-overlap.

    Tracks that never co-occur in the same sample and have high mean-embedding
    similarity are merged into the earlier/lower ID.

    Merges are conflict-aware across the whole union-find component so we never
    transitively collapse two people who appear together (A~C and B~C must not
    force A==B when A and B co-occur).
    """
    embs: dict[int, list[np.ndarray]] = {}
    presence: dict[int, set[int]] = {}
    for i, sample in enumerate(samples):
        for box in sample.get("boxes") or []:
            tid = int(box.get("track_id", -1))
            emb = box.get("embedding")
            if tid < 0 or emb is None:
                continue
            vec = np.asarray(emb, dtype=np.float32)
            embs.setdefault(tid, []).append(vec)
            presence.setdefault(tid, set()).add(i)

    ids = sorted(embs)
    means = {tid: mean_embedding(vecs) for tid, vecs in embs.items()}
    parent = {tid: tid for tid in ids}

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def members(root: int) -> list[int]:
        return [tid for tid in ids if find(tid) == root]

    def components_conflict(ra: int, rb: int) -> bool:
        for x in members(ra):
            px = presence.get(x) or set()
            for y in members(rb):
                if px & (presence.get(y) or set()):
                    return True
        return False

    # Greedy best-first merges: strongest appearance first, reject conflicts.
    pairs: list[tuple[float, int, int]] = []
    for i, a in enumerate(ids):
        ma = means[a]
        if ma is None:
            continue
        for b in ids[i + 1 :]:
            mb = means[b]
            if mb is None:
                continue
            sim = cosine(ma, mb)
            if sim >= sim_threshold:
                pairs.append((sim, a, b))
    pairs.sort(key=lambda x: -x[0])

    for _sim, a, b in pairs:
        ra, rb = find(a), find(b)
        if ra == rb:
            continue
        if components_conflict(ra, rb):
            continue
        parent[max(ra, rb)] = min(ra, rb)

    return {tid: find(tid) for tid in ids}


def apply_track_id_map(samples: list[dict], id_map: dict[int, int]) -> list[dict]:
    if not id_map:
        return samples
    out: list[dict] = []
    for sample in samples:
        boxes = []
        tids = []
        for box in sample.get("boxes") or []:
            tid = int(box.get("track_id", -1))
            mapped = int(id_map.get(tid, tid))
            new_box = dict(box)
            new_box["track_id"] = mapped
            boxes.append(new_box)
            tids.append(mapped)
        item = dict(sample)
        item["boxes"] = boxes
        item["track_ids"] = tids
        out.append(item)
    return out


def lock_primary_track(
    samples: list[dict],
    *,
    seed_track_id: int,
    min_similarity: float = 0.55,
) -> tuple[list[dict], dict[str, float]]:
    """Rewrite each sample so the appearance-nearest box keeps the seed track id.

    Helps when the applicant briefly gets a new ByteTrack/BoT-SORT id mid-session.
    Uses an ID swap so two boxes never share the seed id in the same frame.
    """
    seed = int(seed_track_id)
    seed_vecs: list[np.ndarray] = []
    for sample in samples:
        for box in sample.get("boxes") or []:
            if int(box.get("track_id", -1)) != seed:
                continue
            emb = box.get("embedding")
            if emb is not None:
                seed_vecs.append(np.asarray(emb, dtype=np.float32))
    prototype = mean_embedding(seed_vecs)
    if prototype is None:
        return samples, {}

    remaps: dict[str, float] = {}
    out: list[dict] = []
    next_temp = 10_000
    for sample in samples:
        boxes = [dict(b) for b in (sample.get("boxes") or [])]
        if not boxes:
            out.append(sample)
            continue
        best_i = None
        best_sim = -1.0
        for i, box in enumerate(boxes):
            emb = box.get("embedding")
            if emb is None:
                continue
            sim = cosine(prototype, np.asarray(emb, dtype=np.float32))
            if sim > best_sim:
                best_sim = sim
                best_i = i
        if best_i is not None and best_sim >= min_similarity:
            old = int(boxes[best_i].get("track_id", -1))
            if old != seed:
                # Swap with any existing seed-id box so IDs stay unique in-frame.
                seed_j = next(
                    (
                        j
                        for j, b in enumerate(boxes)
                        if j != best_i and int(b.get("track_id", -1)) == seed
                    ),
                    None,
                )
                if seed_j is not None:
                    boxes[seed_j]["track_id"] = old
                else:
                    # Avoid colliding with another box that already has `old`.
                    used = {
                        int(b.get("track_id", -1))
                        for j, b in enumerate(boxes)
                        if j != best_i
                    }
                    if old in used:
                        while next_temp in used:
                            next_temp += 1
                        # no-op rename path; best just takes seed
                    remaps[str(old)] = float(best_sim)
                boxes[best_i]["track_id"] = seed
        # Safety: if duplicates remain, keep seed on the closest-to-prototype box.
        counts: dict[int, list[int]] = {}
        for i, box in enumerate(boxes):
            counts.setdefault(int(box.get("track_id", -1)), []).append(i)
        for tid, idxs in counts.items():
            if len(idxs) < 2:
                continue
            keep = idxs[0]
            if tid == seed and prototype is not None:
                best_local = -1.0
                for i in idxs:
                    emb = boxes[i].get("embedding")
                    if emb is None:
                        continue
                    sim = cosine(prototype, np.asarray(emb, dtype=np.float32))
                    if sim > best_local:
                        best_local = sim
                        keep = i
            used = {int(b.get("track_id", -1)) for b in boxes}
            for i in idxs:
                if i == keep:
                    continue
                while next_temp in used:
                    next_temp += 1
                boxes[i]["track_id"] = next_temp
                used.add(next_temp)
                next_temp += 1
        item = dict(sample)
        item["boxes"] = boxes
        item["track_ids"] = [int(b["track_id"]) for b in boxes]
        out.append(item)
    return out, remaps


def ensure_unique_track_ids(samples: list[dict]) -> list[dict]:
    """Guarantee at most one box per track_id within each sample."""
    out: list[dict] = []
    next_temp = 20_000
    for sample in samples:
        boxes = [dict(b) for b in (sample.get("boxes") or [])]
        seen: set[int] = set()
        for box in boxes:
            tid = int(box.get("track_id", -1))
            if tid in seen:
                while next_temp in seen:
                    next_temp += 1
                box["track_id"] = next_temp
                seen.add(next_temp)
                next_temp += 1
            else:
                seen.add(tid)
        item = dict(sample)
        item["boxes"] = boxes
        item["track_ids"] = [int(b["track_id"]) for b in boxes]
        out.append(item)
    return out
