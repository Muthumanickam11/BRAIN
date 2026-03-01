/**
 * Chat API
 * Sends messages to /chat and returns assistant response.
 */
import { api } from "./client"

export type ChatMessage = { role: "user" | "assistant"; content: string }

export async function sendChat(messages: ChatMessage[]): Promise<ChatMessage> {
  const { data } = await api.post("/chat", { messages })
  return data?.reply ?? { role: "assistant", content: "Hello! (placeholder response)" }
}
