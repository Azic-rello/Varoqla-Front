import { useState } from "react"
import { PanelLeftClose, PanelLeftOpen } from "lucide-react"
import { motion } from "motion/react"
import { Outlet } from "react-router"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet"
import { AppSidebar } from "@/features/dashboard/components/app-sidebar"
import { DashboardHeader } from "@/features/dashboard/components/dashboard-header"
import { usePersistentBoolean } from "@/hooks/use-persistent-boolean"

const SIDEBAR_EXPANDED_WIDTH = 256
const SIDEBAR_COLLAPSED_WIDTH = 72

const sidebarTransition = {
  type: "spring",
  stiffness: 320,
  damping: 34,
  mass: 0.85,
} as const

export function DashboardLayout() {
  const [collapsed, setCollapsed] = usePersistentBoolean(
    "varaqla:sidebar-collapsed",
  )
  const [mobileOpen, setMobileOpen] = useState(false)
  const SidebarToggleIcon = collapsed ? PanelLeftOpen : PanelLeftClose

  return (
    <div className="flex min-h-dvh overflow-x-hidden bg-[var(--paper)]">
      <motion.aside
        initial={false}
        animate={{
          width: collapsed
            ? SIDEBAR_COLLAPSED_WIDTH
            : SIDEBAR_EXPANDED_WIDTH,
        }}
        transition={sidebarTransition}
        className="fixed inset-y-0 left-0 z-40 hidden h-dvh overflow-visible lg:block"
        style={{ willChange: "width" }}
      >
        <div className="h-full w-full overflow-hidden">
          <AppSidebar collapsed={collapsed} />
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed((value) => !value)}
          aria-label={collapsed ? "Sidebarni ochish" : "Sidebarni yig‘ish"}
          aria-expanded={!collapsed}
          className="absolute top-[60px] -right-4 z-50 size-8 rounded-full border border-[var(--gold)]/30 bg-[var(--forest)] p-0 text-white shadow-[0_8px_22px_rgba(3,38,29,.28)] hover:scale-105 hover:bg-[var(--leaf)] hover:text-white focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--paper)]"
        >
          <motion.span
            key={collapsed ? "open" : "close"}
            initial={{ opacity: 0, rotate: -35, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            <SidebarToggleIcon className="size-3.5 stroke-[2.2]" />
          </motion.span>
        </Button>
      </motion.aside>

      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          width: collapsed
            ? SIDEBAR_COLLAPSED_WIDTH
            : SIDEBAR_EXPANDED_WIDTH,
        }}
        transition={sidebarTransition}
        className="hidden h-dvh shrink-0 lg:block"
      />

      <motion.div
        layout
        transition={sidebarTransition}
        className="flex min-h-dvh w-0 min-w-0 flex-1 flex-col overflow-x-hidden"
      >
        <DashboardHeader onOpenMenu={() => setMobileOpen(true)} />
        <div className="min-w-0 flex-1 p-4 sm:p-6 xl:p-8">
          <div className="mx-auto w-full min-w-0 max-w-[1440px]">
            <Outlet />
          </div>
        </div>
      </motion.div>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="left"
          showCloseButton
          className="w-[min(88vw,288px)] border-0 p-0"
        >
          <SheetTitle className="sr-only">Varaqla navigatsiyasi</SheetTitle>
          <SheetDescription className="sr-only">
            Rolingizga mos asosiy menyu
          </SheetDescription>
          <AppSidebar
            mobile
            onNavigate={() => setMobileOpen(false)}
          />
        </SheetContent>
      </Sheet>
    </div>
  )
}
