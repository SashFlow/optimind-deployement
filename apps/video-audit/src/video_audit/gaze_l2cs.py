from __future__ import annotations

from pathlib import Path

import cv2
import numpy as np
import torch
import torch.nn as nn
from torchvision import transforms

from l2cs import getArch


class L2CSGazeEstimator:
    """L2CS-Net gaze estimator for face crops (YuNet provides the boxes)."""

    def __init__(
        self,
        weights: str | Path,
        arch: str = "ResNet50",
        device: torch.device | str = "cpu",
    ) -> None:
        self.device = torch.device(device)
        self.weights = Path(weights)
        if not self.weights.exists():
            raise FileNotFoundError(f"L2CS weights not found: {self.weights}")

        self.model = getArch(arch, 90)
        state = torch.load(self.weights, map_location=self.device, weights_only=False)
        if isinstance(state, dict) and "state_dict" in state:
            state = state["state_dict"]
        self.model.load_state_dict(state)
        self.model.to(self.device)
        self.model.eval()

        self.softmax = nn.Softmax(dim=1)
        self.idx_tensor = torch.arange(90, dtype=torch.float32, device=self.device)
        self.transform = transforms.Compose(
            [
                transforms.ToTensor(),
                transforms.Normalize(
                    mean=[0.485, 0.456, 0.406],
                    std=[0.229, 0.224, 0.225],
                ),
            ]
        )

    def _prep_faces(self, face_bgrs: list[np.ndarray]) -> torch.Tensor:
        tensors = []
        for face in face_bgrs:
            rgb = cv2.cvtColor(face, cv2.COLOR_BGR2RGB)
            rgb = cv2.resize(rgb, (224, 224))
            tensors.append(self.transform(rgb))
        return torch.stack(tensors, dim=0).to(self.device)

    @torch.inference_mode()
    def estimate(self, face_bgrs: list[np.ndarray]) -> tuple[np.ndarray, np.ndarray]:
        """Return pitch, yaw in radians for each face crop."""
        if not face_bgrs:
            return np.empty((0,), dtype=np.float32), np.empty((0,), dtype=np.float32)

        batch = self._prep_faces(face_bgrs)
        gaze_pitch, gaze_yaw = self.model(batch)
        pitch = self.softmax(gaze_pitch)
        yaw = self.softmax(gaze_yaw)
        pitch = (torch.sum(pitch * self.idx_tensor, dim=1) * 4 - 180) * (np.pi / 180.0)
        yaw = (torch.sum(yaw * self.idx_tensor, dim=1) * 4 - 180) * (np.pi / 180.0)
        return pitch.cpu().numpy().astype(np.float32), yaw.cpu().numpy().astype(np.float32)


def draw_gaze(
    frame: np.ndarray,
    bbox_xyxy: np.ndarray,
    pitch: float,
    yaw: float,
    length: float = 80.0,
    color: tuple[int, int, int] = (0, 255, 255),
) -> None:
    """Draw a gaze arrow from the face center (in-place)."""
    x1, y1, x2, y2 = [int(v) for v in bbox_xyxy]
    cx = (x1 + x2) // 2
    cy = (y1 + y2) // 2
    dx = -length * np.sin(pitch) * np.cos(yaw)
    dy = -length * np.sin(yaw)
    ex = int(cx + dx)
    ey = int(cy + dy)
    cv2.arrowedLine(frame, (cx, cy), (ex, ey), color, 2, tipLength=0.25)
