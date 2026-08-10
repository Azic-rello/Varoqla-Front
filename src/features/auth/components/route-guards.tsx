import { Navigate, Outlet, useLocation } from "react-router"

import { AppLoadingScreen } from "@/features/auth/components/app-loading-screen"
import { useAuthStore } from "@/features/auth/store/auth.store"

export function ProtectedRoute() {
  const status = useAuthStore((state) => state.status)
  const location = useLocation()

  if (status === "booting") return <AppLoadingScreen />

  if (status !== "authenticated") {
    return (
      <Navigate
        to="/auth/login"
        replace
        state={{ from: location.pathname }}
      />
    )
  }

  return <Outlet />
}

export function GuestRoute() {
  const status = useAuthStore((state) => state.status)

  if (status === "booting") return <AppLoadingScreen />
  if (status === "authenticated") return <Navigate to="/app" replace />

  return <Outlet />
}
