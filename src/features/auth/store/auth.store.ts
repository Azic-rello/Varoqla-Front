import { create } from "zustand"

import { registerAuthBridge } from "@/lib/api/api-client"
import { authService } from "@/features/auth/services/auth.service"
import type {
  AuthSessionResponse,
  AuthUser,
  LoginInput,
  RegisterInput,
} from "@/features/auth/types/auth.types"

type AuthStatus = "booting" | "authenticated" | "guest"

interface AuthState {
  user: AuthUser | null
  accessToken: string | null
  accessTokenExpiresIn: number | null
  status: AuthStatus
  initialized: boolean
  initialize: () => Promise<void>
  login: (payload: LoginInput) => Promise<AuthUser>
  register: (payload: RegisterInput) => ReturnType<typeof authService.register>
  logout: () => Promise<void>
  setSession: (session: AuthSessionResponse) => void
  clearSession: () => void
}

let initializePromise: Promise<void> | null = null

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  accessToken: null,
  accessTokenExpiresIn: null,
  status: "booting",
  initialized: false,

  initialize: async () => {
    if (get().initialized) return
    if (initializePromise) return initializePromise

    initializePromise = authService
      .refresh()
      .then((session) => {
        get().setSession(session)
      })
      .catch(() => {
        set({
          user: null,
          accessToken: null,
          accessTokenExpiresIn: null,
          status: "guest",
        })
      })
      .finally(() => {
        set({ initialized: true })
        initializePromise = null
      })

    return initializePromise
  },

  login: async (payload) => {
    const session = await authService.login(payload)
    get().setSession(session)
    set({ initialized: true })
    return session.user
  },

  register: (payload) => authService.register(payload),

  logout: async () => {
    try {
      await authService.logout()
    } finally {
      get().clearSession()
    }
  },

  setSession: (session) => {
    set({
      user: session.user,
      accessToken: session.accessToken,
      accessTokenExpiresIn: session.accessTokenExpiresIn,
      status: "authenticated",
      initialized: true,
    })
  },

  clearSession: () => {
    set({
      user: null,
      accessToken: null,
      accessTokenExpiresIn: null,
      status: "guest",
      initialized: true,
    })
  },
}))

registerAuthBridge({
  getAccessToken: () => useAuthStore.getState().accessToken,
  onSession: (session) => useAuthStore.getState().setSession(session),
  onUnauthorized: () => useAuthStore.getState().clearSession(),
})
