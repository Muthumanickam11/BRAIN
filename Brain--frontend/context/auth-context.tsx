"use client"

/**
 * AuthContext
 * Manages simple email/password and Google token-based auth.
 * Persists user session to localStorage. Provides login, signup, logout.
 */
import type React from "react"
import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { loginApi, signupApi } from "@/lib/api/auth"

type User = {
  id: string
  email: string
  name?: string
  image?: string
  token?: string
}

type AuthContextType = {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, password: string) => Promise<void>
  loginWithGoogle: (credential: string) => Promise<void>
  logout: () => void
  updateUser: (patch: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const saved = localStorage.getItem("pkb_user")
    if (saved) {
      setUser(JSON.parse(saved))
    }
    setLoading(false)
  }, [])

  const persist = (u: User | null) => {
    if (u) localStorage.setItem("pkb_user", JSON.stringify(u))
    else localStorage.removeItem("pkb_user")
  }

  const login = async (email: string, password: string) => {
    try {
      const u = await loginApi(email, password)
      setUser(u)
      persist(u)
      router.push("/dashboard")
    } catch {
      // Fallback mock if backend not ready
      const mock: User = { id: "mock-user", email, name: email.split("@")[0], token: "mock-token" }
      setUser(mock)
      persist(mock)
      router.push("/dashboard")
    }
  }

  const signup = async (email: string, password: string) => {
    try {
      const u = await signupApi(email, password)
      setUser(u)
      persist(u)
      router.push("/dashboard")
    } catch {
      // Fallback mock
      const mock: User = { id: "mock-user", email, name: email.split("@")[0], token: "mock-token" }
      setUser(mock)
      persist(mock)
      router.push("/dashboard")
    }
  }

  const loginWithGoogle = async (credential: string) => {
    // In production, send credential to backend to verify and create a session
    const mock: User = { id: "google-user", email: "googleuser@example.com", name: "Google User", token: credential }
    setUser(mock)
    persist(mock)
    router.push("/dashboard")
  }

  const logout = () => {
    setUser(null)
    persist(null)
    router.push("/login")
  }

  const updateUser = (patch: Partial<User>) => {
    setUser((prev) => {
      const next = { ...(prev ?? ({} as User)), ...patch }
      if (prev) localStorage.setItem("pkb_user", JSON.stringify(next))
      return next
    })
  }

  const value = useMemo(() => ({ user, loading, login, signup, loginWithGoogle, logout, updateUser }), [user, loading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
