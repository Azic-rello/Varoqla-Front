import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-28 w-full resize-y rounded-xl border border-[var(--line)] bg-white/80 px-3.5 py-3 text-[15px] leading-6 text-[var(--text)] shadow-[0_1px_2px_rgba(16,46,36,.04)] outline-none transition placeholder:text-[var(--muted)]/70 hover:border-[var(--forest)]/30 focus:border-[var(--forest)] focus:ring-4 focus:ring-[color:var(--ring)] disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-[var(--danger)] aria-invalid:ring-[rgba(180,35,24,.12)]",
        className,
      )}
      {...props}
    />
  )
}

export { Textarea }

