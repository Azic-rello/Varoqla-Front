import type { LucideIcon } from "lucide-react"
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  KeyRound,
  Library,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react"
import { motion } from "motion/react"
import { Link } from "react-router"
import { Navigate } from "react-router"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ROLE_LABELS, type UserRole } from "@/features/auth/types/auth.types"
import { useAuthStore } from "@/features/auth/store/auth.store"

interface RoleOverview {
  eyebrow: string
  title: string
  description: string
  primaryAction: string
  primaryUrl: string
  primaryIcon: LucideIcon
}

const ROLE_OVERVIEW: Record<UserRole, RoleOverview> = {
  SUPER_ADMIN: {
    eyebrow: "Platforma nazorati",
    title: "Varaqla ekotizimini boshqaring",
    description:
      "Kutubxonalar, foydalanuvchilar va tizim xavfsizligini yagona markazdan kuzating.",
    primaryAction: "Kutubxonalarni ko‘rish",
    primaryUrl: "/app/libraries",
    primaryIcon: Building2,
  },
  ADMIN: {
    eyebrow: "Kutubxona boshqaruvi",
    title: "Jamoangiz va fondingiz doim nazoratda",
    description:
      "Katalog, xodimlar va kitob aylanishini qulay ish maydonidan boshqaring.",
    primaryAction: "Katalogga o‘tish",
    primaryUrl: "/app/books",
    primaryIcon: Library,
  },
  LIBRARIAN: {
    eyebrow: "Bugungi ish maydoni",
    title: "Kitob berish jarayoni endi tezroq",
    description:
      "A’zoni toping, nusxani skanerlang va operatsiyani bir necha qadamda yakunlang.",
    primaryAction: "Kitob berishni boshlash",
    primaryUrl: "/app/checkout",
    primaryIcon: ScanLine,
  },
  MEMBER: {
    eyebrow: "Sizning mutolaa olamingiz",
    title: "Keyingi sevimli kitobingizni toping",
    description:
      "Kutubxonalar katalogini kashf eting, kitoblarni saqlang va rezerv qiling.",
    primaryAction: "Kitoblarni kashf etish",
    primaryUrl: "/app/books",
    primaryIcon: BookOpen,
  },
}

const foundationCards = [
  {
    title: "Sessiya himoyasi",
    description: "HttpOnly refresh cookie va token rotation oqimi ulangan.",
    icon: ShieldCheck,
    accent: "text-emerald-700 bg-emerald-50",
  },
  {
    title: "4 ta rol",
    description: "Har bir rol faqat o‘ziga kerakli navigatsiyani ko‘radi.",
    icon: Users,
    accent: "text-[var(--gold-dark)] bg-[var(--gold)]/15",
  },
  {
    title: "Kengayadigan yadro",
    description: "Services, store, hooks, schemas va pagelar ajratilgan.",
    icon: KeyRound,
    accent: "text-[var(--forest)] bg-[var(--paper-muted)]",
  },
]

export function DashboardPage() {
  const user = useAuthStore((state) => state.user)

  if (!user) return null
  if (user.role === "ADMIN") return <Navigate to="/app/analytics" replace />

  const overview = ROLE_OVERVIEW[user.role]
  const firstName = user.fullName.split(" ")[0]
  const PrimaryIcon = overview.primaryIcon

  return (
    <div className="grid gap-6">
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-[2rem] bg-[var(--forest)] px-6 py-8 text-white shadow-[0_22px_60px_rgba(6,67,50,.18)] sm:px-9 sm:py-10"
      >
        <div className="paper-grain absolute inset-0 opacity-15" />
        <div className="absolute top-[-70%] right-[-8%] size-96 rounded-full border-[44px] border-white/5" />
        <div className="relative z-10 max-w-3xl">
          <Badge className="mb-5 bg-[var(--gold)] text-[var(--forest-dark)]">
            <Sparkles className="size-3" />
            {overview.eyebrow}
          </Badge>
          <p className="mb-1 text-sm text-white/58">Assalomu alaykum, {firstName}</p>
          <h1 className="font-display text-3xl font-black tracking-[-0.035em] sm:text-4xl lg:text-5xl">
            {overview.title}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-white/65 sm:text-base">
            {overview.description}
          </p>
          <Button asChild variant="gold" size="lg" className="mt-7">
            <Link to={overview.primaryUrl}>
              <PrimaryIcon />
              {overview.primaryAction}
              <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </motion.section>

      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--ink)]">
              Auth poydevori tayyor
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Qolgan modullar shu strukturaga bosqichma-bosqich ulanadi.
            </p>
          </div>
          <Badge variant="outline">{ROLE_LABELS[user.role]}</Badge>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {foundationCards.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 * index }}
            >
              <Card className="h-full rounded-2xl shadow-[0_10px_35px_rgba(16,46,36,.055)]">
                <CardHeader className="p-5 pb-3">
                  <span className={`grid size-10 place-items-center rounded-xl ${item.accent}`}>
                    <item.icon className="size-5" />
                  </span>
                  <CardTitle className="pt-2 text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="px-5 pb-5">
                  <CardDescription>{item.description}</CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}
