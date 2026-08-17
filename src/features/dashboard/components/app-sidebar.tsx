import { useNavigate } from "react-router"
import {
  ChevronUp,
  Home,
  LogOut,
  Settings,
  UserRound,
} from "lucide-react"
import { motion } from "motion/react"
import { NavLink } from "react-router"
import { toast } from "sonner"

import { BrandLogo } from "@/components/brand/brand-logo"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { ROLE_NAVIGATION } from "@/config/role-navigation"
import { ROLE_LABELS } from "@/features/auth/types/auth.types"
import { useAuthStore } from "@/features/auth/store/auth.store"
import { cn, getInitials } from "@/lib/utils"

interface AppSidebarProps {
  collapsed?: boolean
  mobile?: boolean
  onNavigate?: () => void
}

export function AppSidebar({
  collapsed = false,
  mobile = false,
  onNavigate,
}: AppSidebarProps) {
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)

  if (!user) return null

  const sections = ROLE_NAVIGATION[user.role]
  const isCompact = collapsed && !mobile

  const handleLogout = async () => {
    try {
      await logout()
      toast.success("Hisobdan xavfsiz chiqdingiz")
      navigate("/auth/login", { replace: true })
    } catch {
      toast.error("Chiqishda xatolik yuz berdi")
    }
  }

  return (
    <aside
      className={cn(
        "flex h-full min-h-0 flex-col overflow-hidden bg-[var(--forest-dark)] text-white",
        "w-full",
      )}
    >
      <div
        className={cn(
          "flex h-[78px] shrink-0 items-center border-b border-white/8",
          isCompact ? "justify-center px-2.5" : "justify-start px-4",
        )}
      >
        <BrandLogo inverse compact={isCompact} to="/app" />

      </div>

      <div
        className={cn(
          "scrollbar-thin flex-1 overflow-y-auto",
          isCompact ? "px-2 py-4" : "px-2.5 py-4",
        )}
      >
        {!isCompact && (
          <div className="mb-4 rounded-2xl border border-[var(--gold)]/18 bg-[var(--gold)]/8 p-3">
            <Badge variant="gold" className="mb-2 max-w-full bg-[var(--gold)] px-2 text-[10px] text-[var(--forest-dark)]">
              <span className="font-black tracking-[.04em]">{user.role}</span>
              <span className="opacity-55">·</span>
              <span className="truncate">{ROLE_LABELS[user.role]}</span>
            </Badge>
            <p className="text-xs leading-5 text-white/50">
              Rolingizga mos xavfsiz ish maydoni
            </p>
          </div>
        )}

        <nav
          aria-label="Asosiy navigatsiya"
          className={cn("grid", isCompact ? "gap-4" : "gap-4")}
        >
          {sections.map((section) => (
            <div key={section.label}>
              {!isCompact && (
                <p className="mb-2 px-3 text-[10px] font-bold tracking-[0.16em] text-white/35 uppercase">
                  {section.label}
                </p>
              )}
              <ul className="grid w-full gap-1">
                {section.items.map((item) => {
                  const link = (
                    <NavLink
                      to={item.url}
                      end={item.url === "/app"}
                      onClick={onNavigate}
                      className={({ isActive }) =>
                        cn(
                          "group relative flex h-10.5 w-full items-center rounded-xl text-[13px] font-semibold outline-none transition focus-visible:ring-2 focus-visible:ring-[var(--gold)]",
                          isCompact
                            ? "mx-auto size-11 justify-center p-0"
                            : "gap-3 px-3",
                          isActive
                            ? isCompact
                              ? "bg-[var(--gold)]/12 text-[var(--gold)] shadow-[inset_0_0_0_1px_rgba(247,182,37,.12)]"
                              : "bg-white/10 text-white"
                            : "text-white/58 hover:bg-white/[.065] hover:text-white",
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {isActive && (
                            <motion.span
                              layoutId={mobile ? undefined : "sidebar-active"}
                              className="absolute left-0 h-6 w-[3px] rounded-r-full bg-[var(--gold)]"
                            />
                          )}
                          <item.icon
                            className={cn(
                              "size-[19px] shrink-0",
                              isActive && "text-[var(--gold)]",
                            )}
                          />
                          {!isCompact && (
                            <span className="truncate">{item.title}</span>
                          )}
                        </>
                      )}
                    </NavLink>
                  )

                  return (
                    <li key={item.url} className="w-full">
                      {isCompact ? (
                        <Tooltip>
                          <TooltipTrigger asChild>{link}</TooltipTrigger>
                          <TooltipContent side="right">
                            {item.title}
                          </TooltipContent>
                        </Tooltip>
                      ) : (
                        link
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="shrink-0 border-t border-white/8 p-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className={cn(
                "flex w-full items-center rounded-2xl p-2 text-left outline-none transition hover:bg-white/8 focus-visible:ring-2 focus-visible:ring-[var(--gold)]",
                isCompact ? "justify-center" : "gap-3",
              )}
            >
              <Avatar>
                <AvatarFallback>{getInitials(user.fullName)}</AvatarFallback>
              </Avatar>
              {!isCompact && (
                <>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-white">
                      {user.fullName}
                    </span>
                    <span className="block truncate text-xs text-white/42">
                      {user.phone}
                    </span>
                  </span>
                  <ChevronUp className="size-4 text-white/40" />
                </>
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            side={isCompact ? "right" : "top"}
            align="end"
            className="w-64"
          >
            <DropdownMenuLabel>
              <span className="block truncate text-sm text-[var(--ink)]">
                {user.fullName}
              </span>
              <span className="mt-0.5 block font-normal text-[var(--muted)]">
                {ROLE_LABELS[user.role]}
              </span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => navigate("/app/profile")}>
              <UserRound />
              Profil
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => navigate("/")}>
              <Home />
              Bosh sahifaga qaytish
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => navigate("/app/settings")}>
              <Settings />
              Sozlamalar
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="danger" onSelect={handleLogout}>
              <LogOut />
              Hisobdan chiqish
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </aside>
  )
}
