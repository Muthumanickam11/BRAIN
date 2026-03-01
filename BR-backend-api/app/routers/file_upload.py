"""File and URL upload endpoints.

POST /upload accepts multipart files (.pdf, .txt) or a JSON body with a URL.
It extracts mock text, stores a document and embedding in memory, and returns
status metadata for frontend integration.
"""

from __future__ import annotations

from typing import Optional

from fastapi import APIRouter, File, Form, HTTPException, UploadFile
from fastapi import Body

from app.db import crud
from app.models.document import DocumentCreate
from app.models.embedding import EmbeddingCreate
from app.services.embedding_service import generate_dummy_embedding
from app.services.text_extraction import (
    extract_text_from_pdf,
    extract_text_from_text_file,
    extract_text_from_url,
)
from app.services.graph_builder import build_graph_from_documents
from app.utils.file_utils import has_allowed_extension


router = APIRouter(tags=["upload"])


@router.post("/upload")
async def upload(
    file: Optional[UploadFile] = File(default=None),
    url: Optional[str] = Form(default=None),
):
    """Upload a PDF/TXT file or provide a URL to ingest content."""

    if not file and not url:
        raise HTTPException(status_code=400, detail="Provide a file or a url")

    if file:
        filename = file.filename or "uploaded"
        if not has_allowed_extension(filename):
            raise HTTPException(status_code=400, detail="Unsupported file type")
        content = await file.read()
        if filename.lower().endswith(".pdf"):
            text = extract_text_from_pdf(filename, content)
        else:
            text = extract_text_from_text_file(filename, content)
        metadata = {"source": "file", "filename": filename}
    else:
        assert url is not None
        text = extract_text_from_url(url)
        metadata = {"source": "url", "url": url}

    # Store document
    doc = crud.create_document(DocumentCreate(title=metadata.get("filename") or metadata.get("url") or "Untitled", text=text, metadata=metadata))

    # Create embedding
    emb = crud.create_embedding(EmbeddingCreate(document_id=doc.id, vector=generate_dummy_embedding(doc.text)))

    # Update a tiny mock graph
    nodes, edges = build_graph_from_documents([doc.id])
    crud.upsert_graph(nodes, edges)

    return {
        "status": "ok",
        "document": doc.dict(),
        "embedding_id": emb.id,
    }


