import { Link } from "react-router"

import logoMark from "@/assets/brand/varaqla-mark-512-v2.png"
import { brand } from "@/config/brand"
import { cn } from "@/lib/utils"

interface BrandLogoProps {
  compact?: boolean
  className?: string
  to?: string
  inverse?: boolean
}

export function BrandLogo({
  compact = false,
  className,
  to = "/",
  inverse = false,
}: BrandLogoProps) {
  return (
    <Link
      to={to}
      aria-label="Varaqla bosh sahifasi"
      className={cn(
        "group/logo inline-flex min-w-0 items-center rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-4 focus-visible:ring-offset-transparent",
        compact ? "justify-center" : "gap-3",
        className,
      )}
    >
      <img
        src={logoMark}
        alt=""
        aria-hidden="true"
        className={cn(
          "shrink-0 object-contain drop-shadow-[0_5px_12px_rgba(3,38,29,.16)] transition-transform duration-300 group-hover/logo:scale-[1.035]",
          compact ? "size-11" : "size-12",
        )}
      />

      {!compact && (
        <span className="grid min-w-0 content-center leading-none">
          <span
            className={cn(
              "font-display truncate text-[19px] font-black tracking-[0.12em]",
              inverse ? "text-white" : "text-[var(--forest)]",
            )}
          >
            {brand.name.toUpperCase()}
          </span>
          <span
            className={cn(
              "mt-1 truncate text-[9.5px] leading-3 font-semibold tracking-[0.035em]",
              inverse ? "text-white/52" : "text-[var(--muted)]",
            )}
          >
            {brand.tagline}
          </span>
        </span>
      )}
    </Link>
  )
}
