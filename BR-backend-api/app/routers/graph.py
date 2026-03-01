"""Graph endpoint exposing the current in-memory nodes and edges."""

from __future__ import annotations

from fastapi import APIRouter

from app.db import crud
from app.models.graph import GraphResponse


router = APIRouter(tags=["graph"])


@router.get("/graph", response_model=GraphResponse)
def get_graph():
    nodes, edges = crud.get_graph()
    return {"nodes": nodes, "edges": edges}


