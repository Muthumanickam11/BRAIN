"""Graph builder to generate mock nodes and edges from documents.

Later, integrate with NLP entity extraction and relation detection.
"""

from __future__ import annotations

from typing import Iterable, List, Tuple

from app.models.graph import GraphEdge, GraphNode


def build_graph_from_documents(doc_ids: Iterable[str]) -> Tuple[List[GraphNode], List[GraphEdge]]:
    """Create a tiny mock graph that connects provided documents together."""

    nodes: List[GraphNode] = []
    edges: List[GraphEdge] = []
    doc_ids = list(doc_ids)

    for did in doc_ids:
        nodes.append(GraphNode(id=f"node_{did}", label=f"Doc {did[:8]}"))

    # Connect documents in a chain to help frontend visualize something
    for i in range(len(doc_ids) - 1):
        a = f"node_{doc_ids[i]}"
        b = f"node_{doc_ids[i+1]}"
        edges.append(GraphEdge(source=a, target=b, relation="related_to"))

    return nodes, edges


