import {
  ArrowRight,
  BookCheck,
  BookOpen,
  CalendarClock,
  Check,
  ChevronRight,
  CircleUserRound,
  Library,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react"
import { motion } from "motion/react"
import { Link } from "react-router"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useAuthStore } from "@/features/auth/store/auth.store"
import { cn } from "@/lib/utils"

const books = [
  { color: "#d8a64c", title: "O'tkan kunlar", author: "A. Qodiriy" },
  { color: "#376c5a", title: "Dunyoning ishlari", author: "O'. Hoshimov" },
  { color: "#9a5746", title: "Mehrobdan chayon", author: "A. Qodiriy" },
] as const

function ProductPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: 1.5 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[590px] lg:ml-auto"
    >
      <div className="absolute -inset-12 rounded-full bg-[var(--gold)]/12 blur-[75px]" />
      <div className="absolute -top-8 right-12 h-24 w-44 rotate-6 rounded-[2rem] border border-[var(--gold)]/25 bg-[var(--gold)]/10 blur-sm" />

      <div className="relative overflow-hidden rounded-[2.1rem] border border-white/15 bg-[var(--forest-dark)] p-2.5 shadow-[0_44px_110px_rgba(3,38,29,.34)] sm:p-4">
        <div className="landing-grid pointer-events-none absolute inset-0 opacity-25" />

        <div className="relative overflow-hidden rounded-[1.55rem] border border-white/8 bg-[var(--paper)]">
          <div className="flex h-12 items-center gap-2 border-b border-[var(--line)] bg-white/80 px-4 backdrop-blur">
            <span className="size-2.5 rounded-full bg-[#ff7d68]" />
            <span className="size-2.5 rounded-full bg-[var(--gold)]" />
            <span className="size-2.5 rounded-full bg-[#54b88a]" />
            <div className="ml-3 flex h-7 flex-1 items-center gap-2 rounded-lg bg-[var(--paper-muted)]/75 px-3">
              <Search className="size-3 text-[var(--muted)]/65" />
              <span className="text-[8px] text-[var(--muted)]/65">Kitob yoki muallifni izlang...</span>
            </div>
          </div>

          <div className="grid min-h-[425px] grid-cols-[62px_1fr] sm:grid-cols-[155px_1fr]">
            <aside className="bg-[var(--forest)] p-2.5 sm:p-3">
              <div className="mb-6 flex items-center gap-2 px-1 py-2">
                <span className="grid size-8 place-items-center rounded-xl bg-[var(--gold)] text-[var(--forest-dark)]">
                  <BookOpen className="size-4" />
                </span>
                <b className="hidden text-[10px] tracking-[.13em] text-white sm:block">VARAQLA</b>
              </div>

              {[
                [Library, "Bosh sahifa"],
                [Search, "Katalog"],
                [BookCheck, "Kitoblarim"],
                [Users, "Hamjamiyat"],
              ].map(([Icon, label], index) => (
                <div
                  key={String(label)}
                  className={cn(
                    "mb-1.5 flex h-10 items-center gap-2 rounded-xl px-2.5",
                    index === 0
                      ? "bg-white/12 text-[var(--gold)] shadow-[inset_0_0_0_1px_rgba(247,182,37,.1)]"
                      : "text-white/43",
                  )}
                >
                  <Icon className="size-4 shrink-0" />
                  <span className="hidden text-[9px] font-semibold sm:block">{String(label)}</span>
                </div>
              ))}
            </aside>

            <div className="min-w-0 p-4 sm:p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[9px] font-bold tracking-[.14em] text-[var(--gold-dark)] uppercase">Mutolaa olami</p>
                  <h3 className="font-display mt-1 text-lg font-black text-[var(--ink)] sm:text-xl">Xush kelibsiz, kitobxon</h3>
                </div>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--paper-muted)] text-[var(--forest)]">
                  <CircleUserRound className="size-4" />
                </span>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2">
                {[["12", "O'qilgan"], ["03", "Jarayonda"], ["07", "Saqlangan"]].map(([value, label]) => (
                  <div key={label} className="rounded-xl border border-[var(--line)] bg-white p-2.5 shadow-[0_5px_15px_rgba(16,46,36,.04)]">
                    <b className="font-display text-lg text-[var(--forest)]">{value}</b>
                    <p className="mt-0.5 text-[8px] text-[var(--muted)]">{label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between">
                <p className="text-[11px] font-extrabold text-[var(--ink)]">Siz uchun tanlangan</p>
                <span className="text-[8px] font-bold text-[var(--gold-dark)]">Barchasi</span>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2.5">
                {books.map((book) => (
                  <div key={book.title}>
                    <div
                      className="relative aspect-[3/4] overflow-hidden rounded-xl p-2.5 shadow-[0_10px_24px_rgba(16,46,36,.13)]"
                      style={{ backgroundColor: book.color }}
                    >
                      <span className="absolute inset-2 rounded-lg border border-white/25" />
                      <BookOpen className="absolute right-2 bottom-2 size-4 text-white/20" />
                      <b className="font-display relative block text-[9px] leading-tight text-white">{book.title}</b>
                    </div>
                    <p className="mt-2 truncate text-[8px] font-bold text-[var(--ink)]">{book.title}</p>
                    <p className="truncate text-[7px] text-[var(--muted)]">{book.author}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-2xl bg-[var(--forest)] p-3 text-white">
                <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-[var(--gold)] text-[var(--forest-dark)]">
                  <Sparkles className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[9px] font-bold">Yangi kitoblarni kashf eting</p>
                  <p className="truncate text-[7px] text-white/50">Keyingi sevimli asaringiz shu yerda</p>
                </div>
                <ChevronRight className="ml-auto size-3.5 text-[var(--gold)]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        className="absolute -right-2 -bottom-7 hidden items-center gap-3 rounded-2xl border border-[var(--line)] bg-white/95 p-3.5 shadow-[0_18px_50px_rgba(16,46,36,.16)] backdrop-blur sm:flex"
      >
        <span className="grid size-10 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
          <Check className="size-5" />
        </span>
        <div>
          <p className="text-xs font-extrabold text-[var(--ink)]">Kitob mavjud</p>
          <p className="mt-0.5 text-[9px] text-[var(--muted)]">Rezerv qilishga tayyor</p>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 5.2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        className="absolute -top-6 -left-5 hidden items-center gap-2 rounded-2xl border border-white/70 bg-[var(--paper)]/90 px-3 py-2.5 shadow-lg backdrop-blur md:flex"
      >
        <ShieldCheck className="size-4 text-[var(--forest)]" />
        <span className="text-[10px] font-bold text-[var(--ink)]">Xavfsiz va ishonchli</span>
      </motion.div>
    </motion.div>
  )
}

export function LandingHero() {
  const authenticated = useAuthStore((state) => state.status) === "authenticated"

  return (
    <section className="relative isolate overflow-hidden pt-28 sm:pt-32">
      <div className="landing-aurora pointer-events-none absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute top-24 right-[-10rem] -z-10 size-[35rem] rounded-full border-[90px] border-[var(--forest)]/[.035]" />
      <div className="pointer-events-none absolute top-48 left-[8%] -z-10 size-64 rounded-full bg-[var(--gold)]/10 blur-[70px]" />

      <div className="mx-auto grid min-h-[calc(100dvh-7rem)] max-w-[1240px] items-center gap-16 px-4 py-14 sm:px-6 sm:py-18 lg:grid-cols-[1.04fr_.96fr] lg:px-8 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <Badge
            variant="gold"
            className="mb-6 border border-[var(--gold)]/25 bg-white/58 px-3 py-1.5 text-[var(--gold-dark)] shadow-[0_8px_25px_rgba(16,46,36,.06)] backdrop-blur"
          >
            <span className="relative mr-0.5 flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[var(--gold)] opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-[var(--gold-dark)]" />
            </span>
            Kutubxona va kitobxon uchun yagona ekotizim
          </Badge>

          <h1 className="font-display text-[clamp(3.45rem,7.4vw,6.5rem)] leading-[.9] font-black tracking-[-.065em] text-[var(--ink)]">
            Kitobni top.
            <span className="relative mt-2 block w-fit text-[var(--forest)]">
              Ol. Varaqla.
              <svg
                viewBox="0 0 370 22"
                aria-hidden="true"
                className="absolute -bottom-4 left-1 h-5 w-[96%] text-[var(--gold)]"
              >
                <motion.path
                  d="M4 13C92 4 249 3 366 9C271 10 153 13 42 19"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.55 }}
                />
              </svg>
            </span>
          </h1>

          <p className="mt-10 max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8">
            Kutubxona jarayonlarini soddalashtiradigan va har bir kitobxonning mutolaa olamini boyitadigan zamonaviy platforma.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Button
            asChild
            size="lg"
            className="h-13 rounded-[.9rem] px-7 text-[15px] !bg-[#064E3B] !text-white hover:!bg-[#053F30]"
          >
            <Link
              to={authenticated ? "/app" : "/auth/register"}
              className="!text-white"
            >
              {authenticated ? "Ish maydoniga o'tish" : "Bepul boshlash"}
              <ArrowRight className="!text-white" />
            </Link>
          </Button>
            <Button asChild variant="outline" size="lg" className="h-13 rounded-[.9rem] bg-white/62 px-7">
              <a href="#imkoniyatlar">
                Imkoniyatlarni ko'rish
                <ChevronRight />
              </a>
            </Button>
          </div>

          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
            {[
              [Users, "4 ta aniq rol"],
              [ShieldCheck, "Xavfsiz sessiya"],
              [CalendarClock, "Jarayon nazoratda"],
            ].map(([Icon, text]) => (
              <span key={String(text)} className="flex items-center gap-2 text-xs font-semibold text-[var(--muted)]">
                <i className="grid size-6 place-items-center rounded-full border border-emerald-100 bg-emerald-50 text-emerald-700">
                  <Icon className="size-3.5" />
                </i>
                {String(text)}
              </span>
            ))}
          </div>
        </motion.div>

        <ProductPreview />
      </div>
    </section>
  )
}

