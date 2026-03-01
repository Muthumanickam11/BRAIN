"use client"

/**
 * Header/NavBar
 * Displays app name, navigation, and logout.
 */
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/context/auth-context"

export default function Header() {
  const { user, logout } = useAuth()
  const pathname = usePathname()

  return (
    <header className="w-full bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href={user ? "/dashboard" : "/login"} className="font-semibold text-lg">
          Personal Knowledge Brain
          <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-xs text-accent-foreground">Beta</span>
        </Link>

        <nav className="flex items-center gap-3">
          {!user && pathname !== "/login" && (
            <Link href="/login" className="underline underline-offset-2">
              Login
            </Link>
          )}
          {!user && pathname !== "/signup" && (
            <Link href="/signup" className="underline underline-offset-2">
              Sign up
            </Link>
          )}
          {user && (
            <>
              <span className="text-sm opacity-90">Hi, {user.name || user.email}</span>
              <Link
                href="/settings"
                className={`rounded-md px-3 py-1.5 text-sm transition ${
                  pathname === "/settings" ? "bg-primary-foreground text-primary" : "underline underline-offset-2"
                }`}
              >
                Settings
              </Link>
              <Button variant="secondary" onClick={logout} className="rounded-lg shadow-md hover:shadow-lg transition">
                Logout
              </Button>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
