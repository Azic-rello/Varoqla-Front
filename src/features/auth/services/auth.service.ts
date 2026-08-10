import { authClient } from "@/lib/api/api-client"
import type {
  AuthSessionResponse,
  LoginInput,
  RegisterInput,
  RegisterResponse,
} from "@/features/auth/types/auth.types"

export const authService = {
  async login(payload: LoginInput) {
    const { data } = await authClient.post<AuthSessionResponse>(
      "/auth/login",
      payload,
    )
    return data
  },

  async register(payload: RegisterInput) {
    const { data } = await authClient.post<RegisterResponse>(
      "/auth/register",
      payload,
    )
    return data
  },

  async refresh() {
    const { data } = await authClient.post<AuthSessionResponse>(
      "/auth/refresh",
    )
    return data
  },

  async logout() {
    await authClient.post("/auth/logout")
  },
}
