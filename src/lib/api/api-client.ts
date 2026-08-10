import axios, {
  AxiosError,
  type InternalAxiosRequestConfig,
} from "axios"

import { env } from "@/config/env"
import type { AuthSessionResponse } from "@/features/auth/types/auth.types"

interface RetryConfig extends InternalAxiosRequestConfig {
  _retry?: boolean
}

interface AuthBridge {
  getAccessToken: () => string | null
  onSession: (session: AuthSessionResponse) => void
  onUnauthorized: () => void
}

let authBridge: AuthBridge | null = null
let refreshPromise: Promise<AuthSessionResponse> | null = null

export const authClient = axios.create({
  baseURL: env.apiBaseUrl,
  withCredentials: true,
  timeout: 15_000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
})

export const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  withCredentials: true,
  timeout: 15_000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
})

export function registerAuthBridge(bridge: AuthBridge) {
  authBridge = bridge
}

apiClient.interceptors.request.use((config) => {
  const accessToken = authBridge?.getAccessToken()

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`
  }

  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const config = error.config as RetryConfig | undefined

    if (error.response?.status !== 401 || !config || config._retry) {
      return Promise.reject(error)
    }

    config._retry = true

    try {
      refreshPromise ??= authClient
        .post<AuthSessionResponse>("/auth/refresh")
        .then((response) => response.data)
        .finally(() => {
          refreshPromise = null
        })

      const session = await refreshPromise
      authBridge?.onSession(session)
      config.headers.Authorization = `Bearer ${session.accessToken}`

      return apiClient(config)
    } catch (refreshError) {
      authBridge?.onUnauthorized()
      return Promise.reject(refreshError)
    }
  },
)
