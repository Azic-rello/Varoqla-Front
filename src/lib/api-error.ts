import axios from "axios"

interface ApiErrorBody {
  message?: string | string[]
}

export function getApiErrorMessage(
  error: unknown,
  fallback = "Kutilmagan xatolik yuz berdi",
) {
  if (!axios.isAxiosError<ApiErrorBody>(error)) return fallback

  const message = error.response?.data?.message

  if (Array.isArray(message)) return message[0] ?? fallback
  if (typeof message === "string" && message.trim()) return message

  if (!error.response) {
    return "Server bilan bog‘lanib bo‘lmadi. Internet yoki API manzilini tekshiring."
  }

  return fallback
}
