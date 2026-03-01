/**
 * Placeholder tests for components
 */
import { render } from "@testing-library/react"
import FileUpload from "@/components/file-upload"
import SearchBar from "@/components/search-bar"
import ChatInterface from "@/components/chat-interface"
import KnowledgeGraph from "@/components/knowledge-graph"

describe("Components render", () => {
  it("FileUpload renders", () => {
    render(<FileUpload />)
  })
  it("SearchBar renders", () => {
    render(<SearchBar />)
  })
  it("ChatInterface renders", () => {
    render(<ChatInterface />)
  })
  it("KnowledgeGraph renders", () => {
    render(<KnowledgeGraph />)
  })
})
