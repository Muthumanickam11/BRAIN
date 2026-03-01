"use client"

import type React from "react"
import PasswordInput from "@/components/password-input"

/**
 * /signup
 * Email/password signup + link to login.
 */
import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { useAuth } from "@/context/auth-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function SignupPage() {
  const { signup } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const passwordsMatch = confirmPassword === "" || password === confirmPassword
  const [busy, setBusy] = useState(false)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    if (!passwordsMatch || !password || !email) {
      setBusy(false)
      return
    }
    await signup(email, password)
    setBusy(false)
  }

  return (
    <main className="min-h-dvh bg-background">
      <Header />
      <section className="mx-auto max-w-md px-4 py-10">
        <Card className="shadow-md hover:shadow-lg transition">
          <CardHeader>
            <CardTitle className="text-primary text-center">Create your account</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <PasswordInput
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                />
              </div>
              <div>
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <PasswordInput
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  aria-invalid={confirmPassword ? (!passwordsMatch).toString() : undefined}
                  required
                />
                {!passwordsMatch && confirmPassword ? (
                  <p className="mt-1 text-sm text-destructive">Passwords do not match.</p>
                ) : null}
              </div>
              <Button
                type="submit"
                disabled={busy || !email || !password || !passwordsMatch}
                className="w-full rounded-lg shadow-md hover:shadow-lg transition"
              >
                {busy ? "Signing up..." : "Sign up"}
              </Button>
            </form>
            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="text-primary underline underline-offset-4">
                Login
              </Link>
            </p>
          </CardContent>
        </Card>
      </section>
      <Footer />
    </main>
  )
}
