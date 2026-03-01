/**
 * Graph API
 * Fetches nodes/edges from /graph endpoint.
 */
import { api } from "./client"

export type GraphNode = { id: string; label: string; group?: string }
export type GraphEdge = { source: string; target: string }

export async function fetchGraph(): Promise<{ nodes: GraphNode[]; edges: GraphEdge[] }> {
  const { data } = await api.get("/graph")
  const nodes = Array.isArray(data?.nodes) ? (data.nodes as GraphNode[]) : []
  const edges = Array.isArray(data?.edges) ? (data.edges as GraphEdge[]) : []
  return { nodes, edges }
}
