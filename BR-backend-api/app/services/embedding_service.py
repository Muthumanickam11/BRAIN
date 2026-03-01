"""Embedding service with a deterministic dummy embedding generator.

Replace with real providers (OpenAI, HF) later. The current implementation
creates a 1536-dimension vector seeded by a hash of the input text so that
results are stable across runs but non-trivial for testing ranking.
"""

from __future__ import annotations

import hashlib
from typing import List


EMBEDDING_DIMENSIONS = 1536


def _hash_bytes(data: str) -> bytes:
    return hashlib.sha256(data.encode("utf-8")).digest()


def generate_dummy_embedding(text: str) -> List[float]:
    """Return a deterministic pseudo-random embedding vector of fixed size."""

    seed = _hash_bytes(text)
    # Expand seed deterministically to EMBEDDING_DIMENSIONS floats in [-1, 1]
    vector: List[float] = []
    idx = 0
    while len(vector) < EMBEDDING_DIMENSIONS:
        block = hashlib.sha256(seed + idx.to_bytes(4, "big")).digest()
        for b in block:
            # map byte [0,255] -> [-1,1]
            vector.append((b / 255.0) * 2.0 - 1.0)
            if len(vector) == EMBEDDING_DIMENSIONS:
                break
        idx += 1
    return vector


