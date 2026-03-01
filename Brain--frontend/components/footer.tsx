"use client"

/**
 * Footer
 * Optional footer with simple copy.
 */
export default function Footer() {
  return (
    <footer className="w-full border-t bg-card">
      <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-muted-foreground">
        © {new Date().getFullYear()} Personal Knowledge Brain
      </div>
    </footer>
  )
}
