"""Search endpoint returning top-k results by dummy embedding similarity."""

from __future__ import annotations

from fastapi import APIRouter, HTTPException, Query

from app.db import crud
from app.services.embedding_service import generate_dummy_embedding


router = APIRouter(tags=["search"])


@router.get("/search")
def search(query: str = Query(..., description="User search query"), k: int = 5):
    if not query.strip():
        raise HTTPException(status_code=400, detail="Query cannot be empty")

    qvec = generate_dummy_embedding(query)
    results = crud.search_embeddings(qvec, top_k=k)

    payload = []
    for emb, score in results:
        doc = crud.get_document(emb.document_id)
        if not doc:
            continue
        payload.append({
            "document": doc.dict(),
            "embedding_id": emb.id,
            "score": score,
        })
    return {"results": payload}


