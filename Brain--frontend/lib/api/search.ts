/**
 * Search API
 * Calls /search for semantic results.
 */
import { api } from "./client"

export type SearchResult = { id: string; title: string; snippet: string; score?: number; url?: string }

export async function search(query: string): Promise<SearchResult[]> {
  const { data } = await api.get("/search", { params: { q: query } })
  return data?.results ?? []
}
