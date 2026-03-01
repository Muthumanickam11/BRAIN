"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { useAuth } from "@/context/auth-context"

type Prefs = {
  compact: boolean
}

const PREFS_KEY = "pkb_prefs"

function loadPrefs(): Prefs {
  try {
    const raw = localStorage.getItem(PREFS_KEY)
    if (!raw) return { compact: false }
    const parsed = JSON.parse(raw)
    return { compact: Boolean(parsed.compact) }
  } catch {
    return { compact: false }
  }
}

function savePrefs(prefs: Prefs) {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs))
  } catch {}
}

export default function SettingsPage() {
  const { user, logout, loading, updateUser } = useAuth()
  const [name, setName] = useState(user?.name ?? "")
  const [prefs, setPrefs] = useState<Prefs>({ compact: false })

  useEffect(() => {
    setPrefs(loadPrefs())
  }, [])

  useEffect(() => {
    if (user?.name && !name) setName(user.name)
  }, [user?.name])

  const apiBaseUrl = useMemo(() => process.env.NEXT_PUBLIC_API_BASE_URL || "Not set", [])

  if (loading) {
    return (
      <main className="container mx-auto p-6">
        <div className="animate-pulse h-6 w-40 rounded bg-muted" />
      </main>
    )
  }

  if (!user) {
    return (
      <main className="container mx-auto p-6">
        <div className="rounded-lg border p-6">
          <h1 className="mb-2 text-xl font-semibold text-pretty">You are not signed in</h1>
          <p className="text-sm text-muted-foreground">Please login to access Settings.</p>
          <div className="mt-4">
            <Link
              href="/login"
              className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-primary-foreground"
            >
              Go to Login
            </Link>
          </div>
        </div>
      </main>
    )
  }

  const onSaveProfile = () => {
    updateUser({ name: name.trim() || undefined })
  }

  const onToggleCompact = () => {
    const next = { ...prefs, compact: !prefs.compact }
    setPrefs(next)
    savePrefs(next)
  }

  return (
    <main className="container mx-auto p-6 space-y-6">
      <header>
        <h1 className="text-2xl font-semibold text-pretty">Settings</h1>
        <p className="text-muted-foreground">Manage your profile and preferences.</p>
      </header>

      <section className="rounded-lg border p-6">
        <h2 className="mb-4 text-lg font-medium">Profile</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">Email</label>
            <div className="rounded-md border bg-background px-3 py-2 text-sm">{user.email}</div>
          </div>
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm text-muted-foreground">
              Display name
            </label>
            <input
              id="name"
              className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        </div>
        <div className="mt-4">
          <button
            onClick={onSaveProfile}
            className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Save profile
          </button>
        </div>
      </section>

      <section className="rounded-lg border p-6">
        <h2 className="mb-4 text-lg font-medium">Preferences</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Compact mode</p>
            <p className="text-sm text-muted-foreground">Reduce paddings and spacing across the app.</p>
          </div>
          <button
            type="button"
            onClick={onToggleCompact}
            aria-pressed={prefs.compact}
            className="inline-flex items-center rounded-full border px-3 py-1 text-sm"
          >
            {prefs.compact ? "On" : "Off"}
          </button>
        </div>
      </section>

      <section className="rounded-lg border p-6">
        <h2 className="mb-2 text-lg font-medium">Environment</h2>
        <p className="text-sm text-muted-foreground">API base URL</p>
        <code className="mt-1 block rounded bg-muted px-2 py-1 text-xs">{apiBaseUrl}</code>
      </section>

      <div className="flex items-center justify-between">
        <Link href="/dashboard" className="text-sm underline underline-offset-4">
          ← Back to Dashboard
        </Link>
        <button onClick={logout} className="inline-flex items-center rounded-md border px-4 py-2 text-sm">
          Logout
        </button>
      </div>
    </main>
  )
}
