"""Pydantic schemas for embeddings."""

from __future__ import annotations

from typing import List

from pydantic import BaseModel, Field


class Embedding(BaseModel):
    """Represents a vector embedding associated with a document."""

    id: str = Field(..., description="Unique embedding ID")
    document_id: str = Field(..., description="Associated document ID")
    vector: List[float] = Field(..., description="Embedding vector values")


class EmbeddingCreate(BaseModel):
    """Schema for creating an embedding."""

    document_id: str
    vector: List[float]


