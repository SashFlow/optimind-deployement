from __future__ import annotations

import torch


def resolve_device(requested: str = "auto") -> torch.device:
    """Resolve 'auto' | 'cuda' | 'cpu' | 'cuda:N' to a torch.device."""
    req = requested.strip().lower()
    if req == "auto":
        return torch.device("cuda" if torch.cuda.is_available() else "cpu")
    if req == "cuda":
        if not torch.cuda.is_available():
            raise RuntimeError(
                "CUDA requested but torch.cuda.is_available() is False. "
                "Use the unified venv (scripts/setup.ps1) or pass --device cpu."
            )
        return torch.device("cuda")
    if req.startswith("cuda:"):
        if not torch.cuda.is_available():
            raise RuntimeError("CUDA requested but not available.")
        return torch.device(req)
    if req == "cpu":
        return torch.device("cpu")
    raise ValueError(f"Unknown device: {requested!r}")
