import { lazy, Suspense } from "react";
import { Navigate, Outlet, Route, Routes } from "react-router";

import { AppLoadingScreen } from "@/features/auth/components/app-loading-screen";
import {
  GuestRoute,
  ProtectedRoute,
} from "@/features/auth/components/route-guards";
import { useAuthStore } from "@/features/auth/store/auth.store";

const AuthLayout = lazy(() =>
  import("@/features/auth/components/auth-layout").then((module) => ({
    default: module.AuthLayout,
  })),
);

const LandingPage = lazy(() =>
  import("@/features/landing/pages/landing-page").then((module) => ({
    default: module.LandingPage,
  })),
);

const LoginPage = lazy(() =>
  import("@/features/auth/pages/login-page").then((module) => ({
    default: module.LoginPage,
  })),
);

const RegisterPage = lazy(() =>
  import("@/features/auth/pages/register-page").then((module) => ({
    default: module.RegisterPage,
  })),
);

const DashboardLayout = lazy(() =>
  import("@/features/dashboard/components/dashboard-layout").then((module) => ({
    default: module.DashboardLayout,
  })),
);

const DashboardPage = lazy(() =>
  import("@/features/dashboard/pages/dashboard-page").then((module) => ({
    default: module.DashboardPage,
  })),
);

const ModulePlaceholderPage = lazy(() =>
  import("@/features/dashboard/pages/module-placeholder-page").then(
    (module) => ({
      default: module.ModulePlaceholderPage,
    }),
  ),
);

// Users
const UserPage = lazy(() =>
  import("@/features/admin/pages/foydalanuvchi/UserPage").then((module) => ({
    default: module.default,
  })),
);

// Super Admin
const SuperAdminPage = lazy(() =>
  import("@/features/admin/pages/foydalanuvchi/SuperAdmin").then((module) => ({
    default: module.default,
  })),
);

// Library
const LibraryPage = lazy(() =>
  import("@/features/admin/pages/library/LibraryPage").then((module) => ({
    default: module.default,
  })),
);

function RootRedirect() {
  const status = useAuthStore((state) => state.status);

  if (status === "booting") {
    return <AppLoadingScreen />;
  }

  return (
    <Navigate
      to={status === "authenticated" ? "/app" : "/auth/login"}
      replace
    />
  );
}

function RoleRoute({ allowedRoles }: { allowedRoles: string[] }) {
  const user = useAuthStore((state) => state.user);

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/app" replace />;
  }

  return <Outlet />;
}

export function AppRouter() {
  return (
    <Suspense fallback={<AppLoadingScreen />}>
      <Routes>
        {/* Landing */}
        <Route path="/" element={<LandingPage />} />

        {/* Auth */}
        <Route element={<GuestRoute />}>
          <Route path="/auth" element={<AuthLayout />}>
            <Route index element={<Navigate to="login" replace />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
          </Route>
        </Route>

        {/* Protected */}
        <Route element={<ProtectedRoute />}>
          <Route path="/app" element={<DashboardLayout />}>
            <Route index element={<DashboardPage />} />

            {/* Users */}
            <Route path="users">
              <Route
                element={
                  <RoleRoute
                    allowedRoles={["ADMIN", "SUPER_ADMIN"]}
                  />
                }
              >
                <Route index element={<UserPage />} />
              </Route>

              {/* Super Admin */}
              <Route
                element={
                  <RoleRoute allowedRoles={["SUPER_ADMIN"]} />
                }
              >
                <Route
                  path="superadmin"
                  element={<SuperAdminPage />}
                />
              </Route>
            </Route>

            {/* Library */}
            <Route
              element={
                <RoleRoute
                  allowedRoles={[
                    "ADMIN",
                    "SUPER_ADMIN",
                    "LIBRARIAN",
                    "MEMBER",
                  ]}
                />
              }
            >
              <Route
                path="libraries"
                element={<LibraryPage />}
              />
            </Route>

            {/* Other modules */}
            <Route
              path="*"
              element={<ModulePlaceholderPage />}
            />
          </Route>
        </Route>

        {/* Not Found */}
        <Route path="*" element={<RootRedirect />} />
      </Routes>
    </Suspense>
  );
}