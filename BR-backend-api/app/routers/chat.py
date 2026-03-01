"""Chat endpoint that returns a mock answer based on similar documents."""

from __future__ import annotations

from typing import Any, Dict

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.db import crud
from app.services.embedding_service import generate_dummy_embedding


router = APIRouter(tags=["chat"])


class ChatRequest(BaseModel):
    query: str
    top_k: int = 3


@router.post("/chat")
def chat(req: ChatRequest) -> Dict[str, Any]:
    if not req.query.strip():
        raise HTTPException(status_code=400, detail="Query cannot be empty")

    qvec = generate_dummy_embedding(req.query)
    results = crud.search_embeddings(qvec, top_k=req.top_k)

    contexts = []
    for emb, score in results:
        doc = crud.get_document(emb.document_id)
        if doc:
            contexts.append({"title": doc.title, "snippet": doc.text[:200], "score": score})

    answer = (
        "This is a mock answer synthesized from your knowledge brain. "
        f"I considered {len(contexts)} relevant context(s)."
    )

    return {"answer": answer, "contexts": contexts}


