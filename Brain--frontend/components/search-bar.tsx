"use client"

/**
 * SearchBar
 * Semantic search bar calling /search, showing clickable results.
 */
import { useState } from "react"
import { search, type SearchResult } from "@/lib/api/search"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function SearchBar() {
  const [query, setQuery] = useState("")
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<SearchResult[]>([])

  const onSearch = async () => {
    setLoading(true)
    try {
      const r = await search(query)
      setResults(
        r.length
          ? r
          : [{ id: "p1", title: "Placeholder Result", snippet: "Your backend isn't ready yet, showing placeholder." }],
      )
    } catch {
      setResults([{ id: "p1", title: "Placeholder Result", snippet: "Backend unavailable, showing placeholder." }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="shadow-md hover:shadow-lg transition">
      <CardHeader>
        <CardTitle className="text-primary">Semantic Search</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-1 gap-2 md:grid-cols-[1fr_auto]">
          <Input
            placeholder="Ask your knowledge base..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="focus:ring-2 focus:ring-[var(--ring)]"
          />
          <Button onClick={onSearch} disabled={loading} className="rounded-lg">
            {loading ? "Searching..." : "Search"}
          </Button>
        </div>

        <ul className="space-y-2">
          {results.map((r) => (
            <li key={r.id} className="rounded-lg border bg-card p-3 hover:shadow transition">
              <a href={r.url || "#"} className="block">
                <p className="font-medium text-primary">{r.title}</p>
                <p className="text-sm text-muted-foreground">{r.snippet}</p>
              </a>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
