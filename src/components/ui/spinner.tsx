import { LoaderCircle } from "lucide-react"

import { cn } from "@/lib/utils"

interface SpinnerProps {
  className?: string
  label?: string
}

export function Spinner({
  className,
  label = "Yuklanmoqda",
}: SpinnerProps) {
  return (
    <LoaderCircle
      role="status"
      aria-label={label}
      className={cn("size-5 animate-spin", className)}
    />
  )
}
