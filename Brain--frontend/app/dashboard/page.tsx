"use client"

/**
 * /dashboard
 * Main app page. Requires auth; redirects unauthenticated users to /login.
 * Contains: File Upload, Semantic Search, Chat, Knowledge Graph.
 */
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import Header from "@/components/header"
import Footer from "@/components/footer"
import FileUpload from "@/components/file-upload"
import SearchBar from "@/components/search-bar"
import ChatInterface from "@/components/chat-interface"
import KnowledgeGraph from "@/components/knowledge-graph"

export default function DashboardPage() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) router.replace("/login")
  }, [loading, user, router])

  if (!user) return null

  return (
    <main className="min-h-dvh bg-background">
      <Header />
      <section className="mx-auto max-w-6xl px-4 py-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <FileUpload />
          <SearchBar />
          <ChatInterface />
          <KnowledgeGraph />
        </div>
      </section>
      <Footer />
    </main>
  )
}
