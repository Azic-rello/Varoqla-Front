import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all outline-none disabled:pointer-events-none disabled:opacity-55 focus-visible:ring-4 focus-visible:ring-[color:var(--ring)] [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--forest)] text-white shadow-[0_8px_24px_rgba(6,67,50,.18)] hover:bg-[var(--leaf)] hover:-translate-y-0.5",
        gold:
          "bg-[var(--gold)] text-[var(--forest-dark)] shadow-[0_8px_24px_rgba(247,182,37,.2)] hover:bg-[#ffc441] hover:-translate-y-0.5",
        outline:
          "border border-[var(--line)] bg-white/70 text-[var(--text)] hover:border-[var(--forest)]/30 hover:bg-[var(--paper)]",
        ghost:
          "text-[var(--muted)] hover:bg-[var(--paper-muted)] hover:text-[var(--forest)]",
        danger: "bg-[var(--danger)] text-white hover:bg-[#921d14]",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 rounded-lg px-3",
        lg: "h-12 rounded-xl px-6 text-[15px]",
        icon: "size-10 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button }
