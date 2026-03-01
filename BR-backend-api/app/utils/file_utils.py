"""File utility helpers."""

from __future__ import annotations

from typing import Iterable


ALLOWED_EXTENSIONS = {".pdf", ".txt"}


def has_allowed_extension(filename: str, allowed: Iterable[str] = ALLOWED_EXTENSIONS) -> bool:
    lower = filename.lower()
    return any(lower.endswith(ext) for ext in allowed)


