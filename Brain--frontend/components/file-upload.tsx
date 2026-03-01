"use client"

/**
 * FileUpload
 * Upload PDFs, text files, or URLs to backend /upload.
 * Shows progress and status.
 */
import type React from "react"
import { useState } from "react"
import { uploadFile, uploadUrl } from "@/lib/api/upload"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function FileUpload({ onUploaded }: { onUploaded?: () => void }) {
  const [progress, setProgress] = useState<number>(0)
  const [status, setStatus] = useState<string>("")
  const [url, setUrl] = useState<string>("")
  const [busy, setBusy] = useState(false)

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setBusy(true)
    setStatus("Uploading...")
    try {
      await uploadFile(file, setProgress)
      setStatus("Upload complete")
      onUploaded?.()
    } catch {
      setStatus("Upload failed (placeholder ok)")
    } finally {
      setBusy(false)
    }
  }

  const handleUrl = async () => {
    if (!url) return
    setBusy(true)
    setStatus("Submitting URL...")
    try {
      await uploadUrl(url)
      setStatus("URL ingested")
      onUploaded?.()
      setUrl("")
    } catch {
      setStatus("URL ingestion failed (placeholder ok)")
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card className="shadow-md hover:shadow-lg transition">
      <CardHeader>
        <CardTitle className="text-primary text-balance">Upload Content</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="file">File</Label>
          <Input id="file" type="file" accept=".pdf,.txt,.md" onChange={handleFile} disabled={busy} />
          {progress > 0 && (
            <div className="mt-2 h-2 w-full rounded bg-muted">
              <div className="h-2 rounded bg-secondary transition-all" style={{ width: `${progress}%` }} />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-2 md:grid-cols-[1fr_auto]">
          <div>
            <Label htmlFor="url">URL</Label>
            <Input
              id="url"
              placeholder="https://example.com/article"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>
          <Button onClick={handleUrl} className="self-end rounded-lg">
            Ingest URL
          </Button>
        </div>

        <p className="text-sm text-muted-foreground">{status}</p>
      </CardContent>
    </Card>
  )
}
