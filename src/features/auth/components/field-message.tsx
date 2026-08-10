import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

interface FieldMessageProps {
  id: string
  children?: ReactNode
  className?: string
}

export function FieldMessage({
  id,
  children,
  className,
}: FieldMessageProps) {
  if (!children) return null

  return (
    <p
      id={id}
      role="alert"
      className={cn("mt-1.5 text-xs font-medium text-[var(--danger)]", className)}
    >
      {children}
    </p>
  )
}
