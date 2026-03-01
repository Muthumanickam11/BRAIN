/**
 * Placeholder test for Login page using React Testing Library
 */
import { render, screen } from "@testing-library/react"
import LoginPage from "@/app/login/page"

describe("LoginPage", () => {
  it("renders login title", () => {
    render(<LoginPage />)
    expect(screen.getByText(/Welcome back/i)).toBeInTheDocument()
  })
})
