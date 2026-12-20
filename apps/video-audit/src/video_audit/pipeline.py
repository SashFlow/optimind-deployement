from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path

import cv2
import numpy as np
import supervision as sv
import torch
from rfdetr import RFDETRSmall
from trackers import ByteTrackTracker
from tqdm import tqdm

from .face_yunet import YuNetFaceDetector
from .gaze_l2cs import L2CSGazeEstimator, draw_gaze


COCO_PERSON = "person"


@dataclass
class PipelineConfig:
    yunet_path: Path
    l2cs_path: Path
    device: torch.device
    person_threshold: float = 0.4
    face_threshold: float = 0.55
    max_faces_per_frame: int = 8
    person_only: bool = True
    draw_traces: bool = True


class VideoAuditPipeline:
    """RF-DETR Small → ByteTrack → YuNet → L2CS-Net."""

    def __init__(self, cfg: PipelineConfig) -> None:
        self.cfg = cfg
        print(f"[init] RF-DETR Small on {cfg.device}")
        # torchscript compile keeps VRAM lower than cudagraph on 4GB cards
        base = RFDETRSmall(device=str(cfg.device))
        self.detector = base.inference(
            compile=True,
            batch_size=1,
            compile_backend="torchscript",
        )
        self.tracker = ByteTrackTracker(
            track_activation_threshold=0.25,
            minimum_consecutive_frames=1,
        )
        # YuNet stays on CPU OpenCV DNN (fast enough; avoids GPU memory fight on 4GB cards)
        self.faces = YuNetFaceDetector(
            cfg.yunet_path,
            conf_threshold=cfg.face_threshold,
        )
        print(f"[init] L2CS-Net on {cfg.device}")
        self.gaze = L2CSGazeEstimator(cfg.l2cs_path, device=cfg.device)

        self.box_annotator = sv.BoxAnnotator(thickness=2)
        self.label_annotator = sv.LabelAnnotator(text_scale=0.5, text_thickness=1)
        self.trace_annotator = sv.TraceAnnotator(thickness=2, trace_length=40)

    def _filter_detections(self, detections: sv.Detections) -> sv.Detections:
        detections = detections[detections.confidence >= self.cfg.person_threshold]
        if self.cfg.person_only and detections.data is not None:
            names = detections.data.get("class_name")
            if names is not None:
                mask = np.array([n == COCO_PERSON for n in names])
                detections = detections[mask]
        return detections

    def _crop_faces(
        self, frame: np.ndarray, face_xyxy: np.ndarray
    ) -> list[np.ndarray]:
        h, w = frame.shape[:2]
        crops = []
        for x1, y1, x2, y2 in face_xyxy:
            xa, ya = max(0, int(x1)), max(0, int(y1))
            xb, yb = min(w, int(x2)), min(h, int(y2))
            if xb - xa < 10 or yb - ya < 10:
                continue
            crops.append(frame[ya:yb, xa:xb].copy())
        return crops

    def process_frame(self, frame_bgr: np.ndarray) -> np.ndarray:
        # RF-DETR expects RGB
        rgb = frame_bgr[:, :, ::-1]
        detections = self.detector.predict(rgb, threshold=self.cfg.person_threshold)
        detections = self._filter_detections(detections)
        detections = self.tracker.update(detections)
        if detections.tracker_id is not None:
            detections = detections[detections.tracker_id != -1]

        annotated = frame_bgr.copy()
        if self.cfg.draw_traces and len(detections) > 0:
            annotated = self.trace_annotator.annotate(annotated, detections)

        labels = []
        if len(detections) > 0:
            class_names = detections.data.get("class_name", ["obj"] * len(detections))
            for name, tid, conf in zip(
                class_names, detections.tracker_id, detections.confidence
            ):
                labels.append(f"#{int(tid)} {name} {conf:.2f}")
            annotated = self.box_annotator.annotate(annotated, detections)
            annotated = self.label_annotator.annotate(
                annotated, detections, labels=labels
            )

        faces = self.faces.detect(frame_bgr)
        if faces.shape[0] > self.cfg.max_faces_per_frame:
            order = np.argsort(-faces[:, -1])[: self.cfg.max_faces_per_frame]
            faces = faces[order]

        face_xyxy = YuNetFaceDetector.faces_to_xyxy(faces)
        crops = self._crop_faces(frame_bgr, face_xyxy)
        # Align crops with boxes if some were skipped for size
        if len(crops) != len(face_xyxy):
            # re-crop with same filter for pairing
            valid_boxes = []
            h, w = frame_bgr.shape[:2]
            for box in face_xyxy:
                x1, y1, x2, y2 = [int(v) for v in box]
                xa, ya = max(0, x1), max(0, y1)
                xb, yb = min(w, x2), min(h, y2)
                if xb - xa >= 10 and yb - ya >= 10:
                    valid_boxes.append(box)
            face_xyxy = np.array(valid_boxes, dtype=np.float32) if valid_boxes else np.empty((0, 4))

        pitch, yaw = self.gaze.estimate(crops)
        for i, box in enumerate(face_xyxy):
            x1, y1, x2, y2 = [int(v) for v in box]
            cv2.rectangle(annotated, (x1, y1), (x2, y2), (255, 128, 0), 2)
            if i < len(pitch):
                draw_gaze(annotated, box, float(pitch[i]), float(yaw[i]))
                cv2.putText(
                    annotated,
                    f"p={np.degrees(pitch[i]):.0f} y={np.degrees(yaw[i]):.0f}",
                    (x1, max(15, y1 - 6)),
                    cv2.FONT_HERSHEY_SIMPLEX,
                    0.45,
                    (255, 200, 0),
                    1,
                    cv2.LINE_AA,
                )

        return annotated

    def process_video(
        self,
        source: str | Path,
        target: str | Path,
        max_frames: int | None = None,
        preview: bool = False,
    ) -> Path:
        source = Path(source)
        target = Path(target)
        target.parent.mkdir(parents=True, exist_ok=True)

        info = sv.VideoInfo.from_video_path(str(source))
        total = info.total_frames if max_frames is None else min(info.total_frames, max_frames)

        frames = sv.get_video_frames_generator(str(source))
        with sv.VideoSink(str(target), video_info=info) as sink:
            for idx, frame in enumerate(tqdm(frames, total=total, desc=source.name)):
                if max_frames is not None and idx >= max_frames:
                    break
                out = self.process_frame(frame)
                sink.write_frame(out)
                if preview:
                    cv2.imshow("video-audit", out)
                    if cv2.waitKey(1) & 0xFF == ord("q"):
                        break

        if preview:
            cv2.destroyAllWindows()
        return target
