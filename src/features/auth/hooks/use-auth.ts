import { useAuthStore } from "@/features/auth/store/auth.store"

export function useAuth() {
  return useAuthStore((state) => ({
    user: state.user,
    status: state.status,
    initialized: state.initialized,
    login: state.login,
    register: state.register,
    logout: state.logout,
  }))
}
