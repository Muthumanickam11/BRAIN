/**
 * Auth API
 * Placeholder endpoints for email/password auth.
 */
import { api } from "./client"

export async function loginApi(email: string, password: string) {
  try {
    const { data } = await api.post("/auth/login", { email, password })
    return data
  } catch (e) {
    throw e
  }
}

export async function signupApi(email: string, password: string) {
  try {
    const { data } = await api.post("/auth/signup", { email, password })
    return data
  } catch (e) {
    throw e
  }
}
