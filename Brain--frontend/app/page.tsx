/**
 * Root page
 * Now immediately redirects to /login to remove the landing hero.
 */
import { redirect } from "next/navigation"

export default function Home() {
  redirect("/login")
}
