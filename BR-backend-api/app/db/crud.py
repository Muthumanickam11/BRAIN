"""
In-memory CRUD utilities for documents, embeddings, and a simple graph.

This module uses process-local dictionaries and lists to simulate a database.
It is intentionally simple and synchronous to keep the prototype easy to test
and iterate on. Replace these structures with real database models later.
"""

from __future__ import annotations

import math
import threading
import uuid
from typing import Dict, List, Optional, Tuple

from app.models.document import Document, DocumentCreate
from app.models.embedding import Embedding, EmbeddingCreate
from app.models.graph import GraphEdge, GraphNode


# Simple in-memory stores guarded by a lock for basic thread-safety
_lock = threading.RLock()

_documents: Dict[str, Document] = {}
_embeddings: Dict[str, Embedding] = {}
_doc_to_embedding_ids: Dict[str, List[str]] = {}
_graph_nodes: Dict[str, GraphNode] = {}
_graph_edges: List[GraphEdge] = []


def _generate_id(prefix: str) -> str:
    return f"{prefix}_{uuid.uuid4().hex}"


# Documents CRUD
def create_document(data: DocumentCreate) -> Document:
    """Create and store a new document and return it."""

    with _lock:
        doc_id = _generate_id("doc")
        document = Document(id=doc_id, title=data.title, text=data.text, metadata=data.metadata or {})
        _documents[doc_id] = document
        return document


def get_document(document_id: str) -> Optional[Document]:
    with _lock:
        return _documents.get(document_id)


def list_documents() -> List[Document]:
    with _lock:
        return list(_documents.values())


# Embeddings CRUD
def create_embedding(data: EmbeddingCreate) -> Embedding:
    with _lock:
        emb_id = _generate_id("emb")
        embedding = Embedding(id=emb_id, document_id=data.document_id, vector=data.vector)
        _embeddings[emb_id] = embedding
        _doc_to_embedding_ids.setdefault(data.document_id, []).append(emb_id)
        return embedding


def list_embeddings_by_document(document_id: str) -> List[Embedding]:
    with _lock:
        ids = _doc_to_embedding_ids.get(document_id, [])
        return [
            _embeddings[eid]
            for eid in ids
            if eid in _embeddings
        ]


def _cosine_similarity(a: List[float], b: List[float]) -> float:
    if not a or not b or len(a) != len(b):
        return 0.0
    dot = sum(x * y for x, y in zip(a, b))
    na = math.sqrt(sum(x * x for x in a))
    nb = math.sqrt(sum(y * y for y in b))
    if na == 0 or nb == 0:
        return 0.0
    return dot / (na * nb)


def search_embeddings(query_vector: List[float], top_k: int = 5) -> List[Tuple[Embedding, float]]:
    """Return top_k embeddings by cosine similarity to query_vector."""

    with _lock:
        scored: List[Tuple[Embedding, float]] = []
        for emb in _embeddings.values():
            score = _cosine_similarity(query_vector, emb.vector)
            scored.append((emb, score))
        scored.sort(key=lambda x: x[1], reverse=True)
        return scored[:top_k]


# Graph operations
def upsert_graph(nodes: List[GraphNode], edges: List[GraphEdge]) -> None:
    """Merge provided nodes and edges into the in-memory graph."""

    with _lock:
        for node in nodes:
            _graph_nodes[node.id] = node
        # naive edge dedup by tuple key
        existing = {(e.source, e.target, e.relation) for e in _graph_edges}
        for edge in edges:
            key = (edge.source, edge.target, edge.relation)
            if key not in existing:
                _graph_edges.append(edge)
                existing.add(key)


def get_graph() -> Tuple[List[GraphNode], List[GraphEdge]]:
    with _lock:
        return list(_graph_nodes.values()), list(_graph_edges)


