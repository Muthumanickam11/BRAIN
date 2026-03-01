"use client"

/**
 * ChatInterface
 * ChatGPT-like interface with message bubbles, uses /chat.
 */
import { useRef, useState, useEffect } from "react"
import { sendChat, type ChatMessage } from "@/lib/api/chat"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: "Hi! Ask me about your knowledge base." },
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const endRef = useRef<HTMLDivElement | null>(null)

  const send = async () => {
    if (!input.trim()) return
    const next = [...messages, { role: "user", content: input }]
    setMessages(next)
    setInput("")
    setLoading(true)
    try {
      const reply = await sendChat(next)
      setMessages((m) => [...m, reply])
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: "Placeholder reply while backend is offline." }])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  return (
    <Card className="shadow-md hover:shadow-lg transition">
      <CardHeader>
        <CardTitle className="text-primary">Chat</CardTitle>
      </CardHeader>
      <CardContent className="flex h-[420px] flex-col">
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`max-w-[80%] rounded-lg p-3 shadow ${
                m.role === "user" ? "ml-auto bg-secondary text-secondary-foreground" : "bg-muted text-foreground"
              }`}
            >
              {m.content}
            </div>
          ))}
          <div ref={endRef} />
        </div>
        <div className="mt-3 grid grid-cols-1 gap-2 md:grid-cols-[1fr_auto]">
          <Input
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
          />
          <Button onClick={send} disabled={loading} className="rounded-lg">
            {loading ? "Sending..." : "Send"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
