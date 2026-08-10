import { motion } from "motion/react"

import { BrandLogo } from "@/components/brand/brand-logo"
import { Spinner } from "@/components/ui/spinner"

export function AppLoadingScreen() {
  return (
    <div className="grid min-h-dvh place-items-center bg-[var(--paper)] px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-5"
      >
        <BrandLogo />
        <span className="inline-flex items-center gap-2 text-sm text-[var(--muted)]">
          <Spinner className="text-[var(--forest)]" />
          Sessiya tekshirilmoqda
        </span>
      </motion.div>
    </div>
  )
}
