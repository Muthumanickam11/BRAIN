"use client"

import type React from "react"

/**
 * RootProviders
 * Wraps the entire app with:
 * - GoogleOAuthProvider (for Google Sign-In)
 * - AuthProvider (custom auth state via localStorage)
 */
import { GoogleOAuthProvider } from "@react-oauth/google"
import { AuthProvider } from "@/context/auth-context"

export default function RootProviders({ children }: { children: React.ReactNode }) {
  const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || ""
  return (
    <GoogleOAuthProvider clientId={googleClientId || "placeholder-google-client-id"}>
      <AuthProvider>{children}</AuthProvider>
    </GoogleOAuthProvider>
  )
}
