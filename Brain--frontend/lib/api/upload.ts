/**
 * Upload API
 * Uploads files or URLs to /upload with progress callback.
 */
import { api } from "./client"

export async function uploadFile(file: File, onProgress?: (pct: number) => void) {
  const formData = new FormData()
  formData.append("file", file)

  const { data } = await api.post("/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress: (evt) => {
      if (!evt.total) return
      const pct = Math.round((evt.loaded * 100) / evt.total)
      onProgress?.(pct)
    },
  })
  return data
}

export async function uploadUrl(url: string) {
  const { data } = await api.post("/upload", { url })
  return data
}
