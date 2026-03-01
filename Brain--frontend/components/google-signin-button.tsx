"use client"

/**
 * GoogleSignInButton
 * Renders a Google sign-in button using @react-oauth/google.
 */
import { GoogleLogin } from "@react-oauth/google"
import { useAuth } from "@/context/auth-context"

export default function GoogleSignInButton() {
  const { loginWithGoogle } = useAuth()
  return (
    <div className="flex justify-center">
      <GoogleLogin
        onSuccess={(cred) => cred.credential && loginWithGoogle(cred.credential)}
        onError={() => console.log("[v0] Google login error")}
      />
    </div>
  )
}
