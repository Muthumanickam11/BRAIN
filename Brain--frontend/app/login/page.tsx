"use client"

import type React from "react"
import PasswordInput from "@/components/password-input"

/**
 * /login
 * Email/password login + Google OAuth. Redirects to /dashboard upon success.
 */
import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import GoogleSignInButton from "@/components/google-signin-button"
import { useAuth } from "@/context/auth-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function LoginPage() {
  const { login } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [busy, setBusy] = useState(false)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    await login(email, password)
    setBusy(false)
  }

  return (
    <main className="min-h-dvh bg-background">
      <Header />
      <section className="mx-auto max-w-md px-4 py-10">
        <Card className="shadow-md hover:shadow-lg transition">
          <CardHeader>
            <CardTitle className="text-primary text-center">Welcome back</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <PasswordInput id="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <Button type="submit" disabled={busy} className="w-full rounded-lg shadow-md hover:shadow-lg transition">
                {busy ? "Logging in..." : "Login"}
              </Button>
            </form>

            <div className="relative my-4">
              <hr />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 bg-card px-2 text-sm text-muted-foreground">
                or
              </span>
            </div>

            <GoogleSignInButton />

            <p className="text-center text-sm text-muted-foreground">
              No account?{" "}
              <Link href="/signup" className="text-primary underline underline-offset-4">
                Sign up
              </Link>
            </p>
          </CardContent>
        </Card>
      </section>
      <Footer />
    </main>
  )
}
