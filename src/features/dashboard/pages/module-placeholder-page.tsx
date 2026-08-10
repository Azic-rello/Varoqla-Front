import { Clock3, Construction, MoveLeft } from "lucide-react"
import { motion } from "motion/react"
import { Link, useLocation } from "react-router"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ROLE_NAVIGATION } from "@/config/role-navigation"
import { useAuthStore } from "@/features/auth/store/auth.store"

export function ModulePlaceholderPage() {
  const user = useAuthStore((state) => state.user)
  const location = useLocation()

  if (!user) return null

  const item = ROLE_NAVIGATION[user.role]
    .flatMap((section) => section.items)
    .find((entry) => location.pathname.startsWith(entry.url))

  const title = item?.title ?? "Ushbu modul"

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card className="overflow-hidden">
        <CardContent className="relative grid min-h-[65vh] place-items-center px-6 py-16 text-center">
          <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[var(--paper-muted)]/75 to-transparent" />
          <div className="relative z-10 max-w-lg">
            <span className="mx-auto grid size-16 place-items-center rounded-3xl bg-[var(--forest)] text-[var(--gold)] shadow-[0_18px_40px_rgba(6,67,50,.18)]">
              <Construction className="size-7" />
            </span>
            <Badge variant="gold" className="mt-6">
              <Clock3 className="size-3" />
              Keyingi bosqich
            </Badge>
            <h1 className="font-display mt-4 text-3xl font-black tracking-[-0.03em] text-[var(--ink)]">
              {title}
            </h1>
            <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
              Auth va role-based navigatsiya production holatida tayyor.
              Ushbu modul backend kontraktiga keyingi bosqichda ulanadi.
            </p>
            <Button asChild variant="outline" className="mt-7">
              <Link to="/app">
                <MoveLeft />
                Boshqaruv paneliga qaytish
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
