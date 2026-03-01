"""Pydantic schemas for documents."""

from __future__ import annotations

from typing import Any, Dict, Optional

from pydantic import BaseModel, Field


class Document(BaseModel):
    """Represents an ingested document in the knowledge brain.

    Fields
    ------
    id: str
        Unique identifier of the document.
    title: str
        Human-friendly title of the document.
    text: str
        Raw or cleaned text content of the document.
    metadata: dict[str, Any]
        Arbitrary metadata such as filename, source URL, content type, etc.
    """

    id: str = Field(..., description="Unique document ID")
    title: str = Field(..., description="Document title")
    text: str = Field(..., description="Document text content")
    metadata: Dict[str, Any] = Field(default_factory=dict, description="Metadata")


class DocumentCreate(BaseModel):
    """Schema for creating a document in memory."""

    title: str
    text: str
    metadata: Optional[Dict[str, Any]] = None


