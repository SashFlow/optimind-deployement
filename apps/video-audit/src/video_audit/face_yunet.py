from __future__ import annotations

from pathlib import Path

import cv2
import numpy as np


class YuNetFaceDetector:
    """OpenCV YuNet face detector wrapper."""

    def __init__(
        self,
        model_path: str | Path,
        conf_threshold: float = 0.6,
        nms_threshold: float = 0.3,
        top_k: int = 5000,
        backend_id: int = cv2.dnn.DNN_BACKEND_OPENCV,
        target_id: int = cv2.dnn.DNN_TARGET_CPU,
    ) -> None:
        self.model_path = Path(model_path)
        if not self.model_path.exists():
            raise FileNotFoundError(f"YuNet model not found: {self.model_path}")

        self.conf_threshold = conf_threshold
        self.nms_threshold = nms_threshold
        self.top_k = top_k
        self.backend_id = backend_id
        self.target_id = target_id
        self._detector: cv2.FaceDetectorYN | None = None
        self._input_size: tuple[int, int] | None = None

    def _ensure(self, width: int, height: int) -> cv2.FaceDetectorYN:
        size = (width, height)
        if self._detector is None:
            self._detector = cv2.FaceDetectorYN.create(
                model=str(self.model_path),
                config="",
                input_size=size,
                score_threshold=self.conf_threshold,
                nms_threshold=self.nms_threshold,
                top_k=self.top_k,
                backend_id=self.backend_id,
                target_id=self.target_id,
            )
            self._input_size = size
        elif self._input_size != size:
            # Rebuilding the network per ROI size costs ~2x; just resize the input.
            self._detector.setInputSize(size)
            self._input_size = size
        return self._detector

    def detect(self, bgr: np.ndarray) -> np.ndarray:
        """Return faces as (N, 15): x,y,w,h, landmarks..., score."""
        h, w = bgr.shape[:2]
        detector = self._ensure(w, h)
        _, faces = detector.detect(bgr)
        if faces is None:
            return np.empty((0, 15), dtype=np.float32)
        return faces.astype(np.float32)

    @staticmethod
    def faces_to_xyxy(faces: np.ndarray) -> np.ndarray:
        if faces.size == 0:
            return np.empty((0, 4), dtype=np.float32)
        xyxy = faces[:, :4].copy()
        xyxy[:, 2] = xyxy[:, 0] + xyxy[:, 2]
        xyxy[:, 3] = xyxy[:, 1] + xyxy[:, 3]
        return xyxy
