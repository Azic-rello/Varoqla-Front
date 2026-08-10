import { useMemo } from "react"

interface PasswordStrengthProps {
  password: string
}

export function PasswordStrength({ password }: PasswordStrengthProps) {
  const score = useMemo(() => {
    if (!password) return 0

    let value = 0
    if (password.length >= 10) value += 1
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) value += 1
    if (/\d/.test(password)) value += 1
    if (/[^A-Za-z0-9]/.test(password)) value += 1
    return value
  }, [password])

  const labels = ["", "Zaif", "O‘rtacha", "Yaxshi", "Kuchli"]
  const colors = [
    "bg-[var(--line)]",
    "bg-red-500",
    "bg-amber-500",
    "bg-lime-600",
    "bg-emerald-600",
  ]

  if (!password) return null

  return (
    <div className="mt-2" aria-live="polite">
      <div className="grid grid-cols-4 gap-1">
        {[1, 2, 3, 4].map((step) => (
          <span
            key={step}
            className={`h-1 rounded-full ${step <= score ? colors[score] : "bg-[var(--line)]"}`}
          />
        ))}
      </div>
      <p className="mt-1.5 text-xs text-[var(--muted)]">
        Parol kuchi: <span className="font-semibold">{labels[score]}</span>
      </p>
    </div>
  )
}
