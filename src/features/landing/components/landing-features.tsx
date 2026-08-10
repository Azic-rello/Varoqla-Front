import type { ReactNode } from "react"
import {
  BarChart3,
  BookCheck,
  BookHeart,
  CalendarClock,
  Check,
  ChevronRight,
  Clock3,
  Library,
  ScanLine,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react"
import { motion } from "motion/react"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

function SectionIntro({
  eyebrow,
  title,
  description,
  align = "center",
  inverse = false,
}: {
  eyebrow: string
  title: string
  description: string
  align?: "center" | "left"
  inverse?: boolean
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-xl"}>
      <span className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[.16em] text-[var(--gold-dark)] uppercase">
        <span className="h-px w-8 bg-[var(--gold)]" />
        {eyebrow}
      </span>
      <h2 className={cn("font-display mt-5 text-4xl leading-[1.02] font-black tracking-[-.045em] sm:text-5xl", inverse ? "text-white" : "text-[var(--ink)]")}>
        {title}
      </h2>
      <p className={cn("mt-5 text-base leading-7", inverse ? "text-white/58" : "text-[var(--muted)]")}>{description}</p>
    </div>
  )
}

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.52, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function TrustStrip() {
  const items = [
    { icon: Users, value: "4", label: "aniq foydalanuvchi roli" },
    { icon: Library, value: "1", label: "yagona boshqaruv markazi" },
    { icon: Clock3, value: "24/7", label: "katalogga qulay kirish" },
    { icon: ShieldCheck, value: "100%", label: "rolga mos ish maydoni" },
  ]

  return (
    <section aria-label="Varaqla afzalliklari" className="relative z-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1160px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-[var(--forest-dark)] shadow-[0_24px_70px_rgba(3,38,29,.22)] sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => (
          <div
            key={item.label}
            className="group flex items-center gap-4 border-b border-white/8 px-5 py-6 last:border-0 sm:border-r sm:[&:nth-child(2)]:border-r-0 lg:border-b-0 lg:[&:nth-child(2)]:border-r lg:last:border-r-0"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/8 bg-white/[.055] text-[var(--gold)] transition group-hover:bg-[var(--gold)] group-hover:text-[var(--forest-dark)]">
              <item.icon className="size-4.5" />
            </span>
            <div>
              <p className="font-display text-2xl font-black text-[var(--gold)]">{item.value}</p>
              <p className="mt-0.5 text-[10px] leading-4 text-white/48">{item.label}</p>
            </div>
            {index < items.length - 1 && <span className="sr-only">, </span>}
          </div>
        ))}
      </div>
    </section>
  )
}

function SearchExperience() {
  return (
    <div className="mt-7 rounded-[1.4rem] border border-[var(--line)] bg-[var(--paper)]/90 p-3">
      <div className="flex items-center gap-2 rounded-xl border border-[var(--line)] bg-white px-3 py-2.5 shadow-sm">
        <Search className="size-4 text-[var(--muted)]" />
        <span className="text-[10px] text-[var(--muted)]">Kitob, muallif yoki ISBN...</span>
        <span className="ml-auto rounded-md bg-[var(--paper-muted)] px-2 py-1 text-[8px] font-bold text-[var(--muted)]">CTRL K</span>
      </div>
      <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
        {[
          ["O'tkan kunlar", "A. Qodiriy", "Mavjud"],
          ["Ikki eshik orasi", "O'. Hoshimov", "Rezerv"],
        ].map(([title, author, status], index) => (
          <div key={title} className="flex items-center gap-3 rounded-xl bg-white p-2.5">
            <span className={index === 0 ? "h-12 w-9 rounded-lg bg-[#d9a84f]" : "h-12 w-9 rounded-lg bg-[#386c5a]"} />
            <div className="min-w-0">
              <p className="truncate text-[10px] font-bold text-[var(--ink)]">{title}</p>
              <p className="mt-1 text-[8px] text-[var(--muted)]">{author}</p>
            </div>
            <Badge variant={index === 0 ? "success" : "gold"} className="ml-auto px-1.5 py-0.5 text-[7px]">{status}</Badge>
          </div>
        ))}
      </div>
    </div>
  )
}

function CirculationExperience() {
  return (
    <div className="mt-7 grid grid-cols-[auto_1fr] gap-3">
      <span className="grid size-14 place-items-center rounded-2xl bg-[var(--forest)] text-[var(--gold)] shadow-lg">
        <ScanLine className="size-6" />
      </span>
      <div className="rounded-2xl border border-[var(--line)] bg-white p-3">
        <div className="flex items-center justify-between">
          <span className="text-[9px] font-bold text-[var(--ink)]">Nusxa skanerlandi</span>
          <Check className="size-3.5 text-emerald-700" />
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--paper-muted)]">
          <motion.span
            initial={{ width: "15%" }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.25 }}
            className="block h-full rounded-full bg-[var(--gold)]"
          />
        </div>
      </div>
    </div>
  )
}

export function FeatureBento() {
  return (
    <section id="imkoniyatlar" className="scroll-mt-28 py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="Imkoniyatlar"
          title="Murakkab jarayonlar. Oddiy tajriba."
          description="Kitob qidirishdan tortib fond nazoratigacha - Varaqla har bir vazifani tez, tushunarli va yoqimli qiladi."
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <article className="landing-bento-card group relative min-h-[370px] overflow-hidden rounded-[2rem] border border-[var(--line)] bg-white/75 p-6 sm:p-8">
              <div className="absolute top-0 right-0 size-52 rounded-full bg-[var(--gold)]/10 blur-3xl" />
              <span className="grid size-12 place-items-center rounded-2xl bg-amber-50 text-amber-700">
                <Search className="size-5" />
              </span>
              <div className="relative mt-6 max-w-md">
                <Badge variant="gold">Kitobxon uchun</Badge>
                <h3 className="font-display mt-3 text-3xl font-black tracking-[-.035em] text-[var(--ink)]">Kerakli kitobni bir necha soniyada toping</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">Nom, muallif yoki kategoriya bo'yicha izlang va mavjud nusxani darhol ko'ring.</p>
              </div>
              <SearchExperience />
            </article>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-5">
            <article className="landing-bento-card min-h-[370px] rounded-[2rem] border border-[var(--line)] bg-[var(--forest)] p-6 text-white sm:p-8">
              <span className="grid size-12 place-items-center rounded-2xl bg-[var(--gold)] text-[var(--forest-dark)]">
                <BookCheck className="size-5" />
              </span>
              <Badge className="mt-6 bg-white/10 text-white">Kutubxonachi uchun</Badge>
              <h3 className="font-display mt-3 text-3xl font-black tracking-[-.035em]">Berish va qaytarish endi tezroq</h3>
              <p className="mt-3 text-sm leading-6 text-white/58">Shtrix-kod, avtomatik muddat va aniq statuslar kundalik ishni yengillashtiradi.</p>
              <CirculationExperience />
            </article>
          </Reveal>

          {[
            { icon: CalendarClock, title: "Aqlli rezerv", text: "Navbatni avtomatik tartiblang va bo'shagan nusxani kutayotgan kitobxonga yetkazing.", color: "bg-sky-50 text-sky-700" },
            { icon: BookHeart, title: "Shaxsiy mutolaa", text: "O'qilgan kitoblar, baholar, eslatmalar va kelajak rejalari bir joyda.", color: "bg-rose-50 text-rose-700" },
            { icon: BarChart3, title: "Jonli ko'rsatkichlar", text: "Fond aylanishi, faol a'zolar va kechikkan kitoblarni tushunarli ko'ring.", color: "bg-violet-50 text-violet-700" },
          ].map((feature, index) => (
            <Reveal key={feature.title} delay={0.04 * index} className="lg:col-span-4">
              <article className="landing-bento-card h-full min-h-[250px] rounded-[2rem] border border-[var(--line)] bg-white/70 p-6 sm:p-7">
                <span className={"grid size-11 place-items-center rounded-2xl " + feature.color}>
                  <feature.icon className="size-5" />
                </span>
                <h3 className="font-display mt-7 text-2xl font-black text-[var(--ink)]">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{feature.text}</p>
                <span className="mt-6 inline-flex items-center gap-1 text-xs font-bold text-[var(--forest)]">
                  Batafsil
                  <ChevronRight className="size-3.5" />
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ProcessSection() {
  return (
    <section id="jarayon" className="scroll-mt-28 px-4 py-6 sm:px-6 lg:px-8">
      <div className="landing-grid relative mx-auto max-w-[1240px] overflow-hidden rounded-[2.75rem] bg-[var(--forest-dark)] px-6 py-16 text-white shadow-[0_35px_100px_rgba(3,38,29,.24)] sm:px-10 sm:py-20 lg:px-16">
        <div className="pointer-events-none absolute -top-40 -right-32 size-[34rem] rounded-full border-[85px] border-white/[.035]" />
        <div className="relative">
          <div className="grid gap-6 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
            <SectionIntro
              align="left"
              inverse
              eyebrow="Qanday ishlaydi"
              title="Uch qadamda yangi mutolaa"
              description="Ortiqcha murakkablik yo'q. Varaqla sizni hisobdan kitobgacha ravon olib boradi."
            />
            <div className="hidden justify-end lg:flex">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.055] px-4 py-2 text-xs text-white/55">
                <Sparkles className="size-3.5 text-[var(--gold)]" />
                Oddiy. Tez. Tushunarli.
              </span>
            </div>
          </div>

          <div className="mt-12 grid gap-3 lg:grid-cols-3">
            {[
              ["01", "Hisob yarating", "Telefon raqamingiz orqali xavfsiz Varaqla hisobini oching."],
              ["02", "Kitobni toping", "Katalogdan kerakli asarni va mavjud kutubxonani tanlang."],
              ["03", "Oling va varaqlang", "Jarayonni kuzating, baholang va mutolaa tarixini yarating."],
            ].map(([number, title, text], index) => (
              <motion.article
                key={number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.09 }}
                className="group relative rounded-[1.75rem] border border-white/10 bg-white/[.055] p-6 backdrop-blur-sm transition hover:-translate-y-1 hover:bg-white/[.075]"
              >
                <span className="font-display text-5xl font-black text-[var(--gold)]/35 transition group-hover:text-[var(--gold)]/60">{number}</span>
                <h3 className="font-display mt-9 text-xl font-black">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/52">{text}</p>
                {index < 2 && (
                  <span className="absolute top-1/2 -right-4 z-10 hidden size-8 place-items-center rounded-full border border-white/10 bg-[var(--forest-dark)] text-[var(--gold)] lg:grid">
                    <ChevronRight className="size-4" />
                  </span>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
