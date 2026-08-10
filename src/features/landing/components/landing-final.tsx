import { useState } from "react"
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Building2,
  Check,
  ChevronRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { Link } from "react-router"

import { BrandLogo } from "@/components/brand/brand-logo"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useAuthStore } from "@/features/auth/store/auth.store"
import { cn } from "@/lib/utils"

const roles = [
  {
    name: "Kitobxon",
    eyebrow: "Shaxsiy mutolaa olami",
    title: "Keyingi sevimli kitobingizni oson toping",
    description: "Katalogni kashf eting, rezerv qiling va butun mutolaa yo'lingizni bir joyda saqlang.",
    icon: BookOpen,
    features: ["Aqlli katalog va qidiruv", "Rezerv va sevimlilar", "Mutolaa tarixi va baholar"],
    accent: "from-amber-400/22 to-transparent",
  },
  {
    name: "Kutubxonachi",
    eyebrow: "Tezkor ish maydoni",
    title: "Kundalik operatsiyalar bir necha qadamda",
    description: "A'zoni toping, nusxani skanerlang va kitob aylanishini ortiqcha qo'l mehnatisiz boshqaring.",
    icon: BadgeCheck,
    features: ["Checkout va return", "Rezerv navbati", "Kechikkan kitoblar nazorati"],
    accent: "from-emerald-400/20 to-transparent",
  },
  {
    name: "Administrator",
    eyebrow: "Kutubxona boshqaruvi",
    title: "Fond, jamoa va natijalar doim nazoratda",
    description: "Xodimlar, a'zolar, katalog va analitikani yagona professional boshqaruv markazida kuzating.",
    icon: Building2,
    features: ["Fond va xodimlar", "A'zolar boshqaruvi", "Analitika va audit"],
    accent: "from-sky-400/20 to-transparent",
  },
  {
    name: "Super admin",
    eyebrow: "Platforma nazorati",
    title: "Butun Varaqla ekotizimini boshqaring",
    description: "Kutubxonalar, foydalanuvchilar, obunalar va tizim xavfsizligini yuqori darajada boshqaring.",
    icon: ShieldCheck,
    features: ["Multi-library nazorati", "Rollar va ruxsatlar", "Obuna va audit"],
    accent: "from-violet-400/20 to-transparent",
  },
] as const

const faqs = [
  {
    question: "Varaqla kimlar uchun yaratilgan?",
    answer: "Platforma kitobxonlar, kutubxonachilar, kutubxona administratorlari va butun ekotizimni boshqaruvchi super administratorlar uchun alohida ish maydonlarini taqdim etadi.",
  },
  {
    question: "Kitobxon hisobi bepulmi?",
    answer: "Ha. Oddiy kitobxon hisobini bepul yaratish mumkin. Qo'shimcha imkoniyatlar keyinchalik tanlangan obuna rejasiga bog'liq bo'lishi mumkin.",
  },
  {
    question: "Kitob mavjudligini qanday bilaman?",
    answer: "Katalogdagi har bir kitob kartasida mavjud nusxalar holati ko'rsatiladi. Kitob band bo'lsa, rezerv navbatiga qo'shilishingiz mumkin.",
  },
  {
    question: "Telefon orqali ham ishlaydimi?",
    answer: "Ha. Landing, auth va boshqaruv interfeyslari telefon, planshet va desktop ekranlariga mos responsive dizaynda qurilgan.",
  },
  {
    question: "Ma'lumotlarim qanday himoyalanadi?",
    answer: "Access token brauzer xotirasida saqlanmaydi, refresh sessiyasi HttpOnly cookie orqali boshqariladi va har bir rol faqat o'z ish maydonini ko'radi.",
  },
] as const

export function RolesSection() {
  const [activeRole, setActiveRole] = useState(0)
  const role = roles[activeRole]

  return (
    <section id="rollar" className="scroll-mt-28 py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-[.72fr_1.28fr]">
          <div className="rounded-[2rem] border border-[var(--line)] bg-white/68 p-6 sm:p-8">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[.16em] text-[var(--gold-dark)] uppercase">
              <span className="h-px w-8 bg-[var(--gold)]" />
              Kimlar uchun
            </span>
            <h2 className="font-display mt-5 text-4xl leading-[1.02] font-black tracking-[-.045em] text-[var(--ink)] sm:text-5xl">
              Har bir rol uchun o'z tajribasi
            </h2>
            <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
              Bir platforma, to'rtta aniq ish maydoni. Keraksiz menyular yo'q - faqat sizga kerakli vositalar.
            </p>

            <div className="mt-8 grid gap-2" role="tablist" aria-label="Foydalanuvchi rollari">
              {roles.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  role="tab"
                  aria-selected={index === activeRole}
                  onClick={() => setActiveRole(index)}
                  className={cn(
                    "group flex items-center gap-3 rounded-2xl border px-3 py-3 text-left transition",
                    index === activeRole
                      ? "border-[var(--forest)]/15 bg-[var(--forest)] text-white shadow-[0_10px_30px_rgba(6,67,50,.14)]"
                      : "border-transparent text-[var(--muted)] hover:border-[var(--line)] hover:bg-white hover:text-[var(--ink)]",
                  )}
                >
                  <span className={cn(
                    "grid size-10 place-items-center rounded-xl transition",
                    index === activeRole ? "bg-[var(--gold)] text-[var(--forest-dark)]" : "bg-[var(--paper-muted)] text-[var(--forest)]",
                  )}>
                    <item.icon className="size-4.5" />
                  </span>
                  <span className="text-sm font-bold">{item.name}</span>
                  <ChevronRight className={cn("ml-auto size-4 transition", index === activeRole && "translate-x-0.5 text-[var(--gold)]")} />
                </button>
              ))}
            </div>
          </div>

          <div className="landing-grid relative min-h-[610px] overflow-hidden rounded-[2rem] bg-[var(--forest-dark)] p-6 text-white shadow-[0_30px_90px_rgba(3,38,29,.2)] sm:p-9 lg:p-11">
            <div className={"pointer-events-none absolute inset-0 bg-gradient-to-br " + role.accent} />
            <div className="pointer-events-none absolute -right-28 -bottom-28 size-96 rounded-full border-[65px] border-white/[.035]" />

            <AnimatePresence mode="wait">
              <motion.div
                key={role.name}
                initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(3px)" }}
                transition={{ duration: 0.28 }}
                className="relative flex h-full min-h-[520px] flex-col"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-14 place-items-center rounded-2xl border border-white/10 bg-white/[.07] text-[var(--gold)]">
                    <role.icon className="size-6" />
                  </span>
                  <Badge className="border border-white/10 bg-white/[.07] text-white">{role.name}</Badge>
                </div>

                <div className="mt-auto pt-16">
                  <p className="text-xs font-extrabold tracking-[.15em] text-[var(--gold)] uppercase">{role.eyebrow}</p>
                  <h3 className="font-display mt-4 max-w-2xl text-4xl leading-[1.02] font-black tracking-[-.04em] sm:text-5xl">{role.title}</h3>
                  <p className="mt-5 max-w-xl text-sm leading-7 text-white/58">{role.description}</p>

                  <div className="mt-8 grid gap-2.5 sm:grid-cols-3">
                    {role.features.map((feature, index) => (
                      <motion.div
                        key={feature}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: .08 + index * .05 }}
                        className="rounded-2xl border border-white/9 bg-white/[.055] p-3.5"
                      >
                        <Check className="size-4 text-[var(--gold)]" />
                        <p className="mt-3 text-xs font-semibold text-white/76">{feature}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

export function FaqSection() {
  return (
    <section id="savollar" className="scroll-mt-28 py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1100px] gap-10 px-4 sm:px-6 lg:grid-cols-[.7fr_1.3fr] lg:px-8">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[.16em] text-[var(--gold-dark)] uppercase">
            <span className="h-px w-8 bg-[var(--gold)]" />
            Ko'p so'raladigan savollar
          </span>
          <h2 className="font-display mt-5 text-4xl font-black tracking-[-.045em] text-[var(--ink)] sm:text-5xl">
            Savolingiz bormi?
          </h2>
          <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
            Varaqla bilan boshlashdan oldin eng muhim javoblarni shu yerda topasiz.
          </p>
        </div>

        <div className="grid gap-3">
          {faqs.map((faq, index) => (
            <motion.details
              key={faq.question}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * .04 }}
              className="landing-faq group rounded-2xl border border-[var(--line)] bg-white/70 px-5 open:bg-white open:shadow-[0_14px_45px_rgba(16,46,36,.07)] sm:px-6"
            >
              <summary className="flex cursor-pointer list-none items-center gap-4 py-5 text-sm font-extrabold text-[var(--ink)] sm:text-base">
                {faq.question}
                <span className="ml-auto grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--paper-muted)] text-[var(--forest)] transition group-open:rotate-90 group-open:bg-[var(--forest)] group-open:text-[var(--gold)]">
                  <ChevronRight className="size-4" />
                </span>
              </summary>
              <p className="max-w-2xl pb-5 text-sm leading-7 text-[var(--muted)]">{faq.answer}</p>
            </motion.details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FinalCta() {
  const authenticated = useAuthStore((state) => state.status) === "authenticated"

  return (
    <section className="px-4 pb-20 sm:px-6 sm:pb-28 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="landing-cta relative mx-auto max-w-[1240px] overflow-hidden rounded-[2.75rem] border border-[var(--gold)]/30 bg-[var(--gold)] px-7 py-14 text-[var(--forest-dark)] shadow-[0_28px_80px_rgba(216,145,16,.18)] sm:px-12 sm:py-16 lg:px-16"
      >
        <div className="pointer-events-none absolute -top-40 -right-24 size-[30rem] rounded-full border-[75px] border-white/18" />
        <div className="pointer-events-none absolute -bottom-40 left-[25%] size-80 rounded-full bg-white/22 blur-[60px]" />

        <div className="relative flex flex-col items-start justify-between gap-9 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
            <p className="flex items-center gap-2 text-xs font-black tracking-[.16em] uppercase opacity-60">
              <Sparkles className="size-4" />
              Yangi sahifani boshlang
            </p>
            <h2 className="font-display mt-4 text-4xl leading-[1.02] font-black tracking-[-.05em] sm:text-5xl lg:text-6xl">
              Keyingi sevimli kitobingiz bir qadam narida.
            </h2>
          </div>
          <Button
            asChild
            size="lg"
            className="h-13 rounded-2xl bg-[var(--forest-dark)] px-7 text-white shadow-[0_16px_40px_rgba(3,38,29,.24)] hover:bg-[var(--forest)]"
          >
            <Link to={authenticated ? "/app" : "/auth/register"}>
              {authenticated ? "Davom etish" : "Hisob yaratish"}
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </motion.div>
    </section>
  )
}

export function LandingFooter() {
  return (
    <footer className="border-t border-white/8 bg-[var(--forest-dark)] text-white">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1fr_auto] md:items-end lg:px-8">
        <div>
          <BrandLogo inverse />
          <p className="mt-5 max-w-md text-sm leading-6 text-white/44">
            Kutubxonalarni raqamlashtirish va kitobxonlik madaniyatini yangi bosqichga olib chiqish uchun yaratilgan platforma.
          </p>
        </div>
        <div className="grid gap-5 md:justify-items-end">
          <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-white/55" aria-label="Footer navigatsiya">
            <a href="#imkoniyatlar" className="transition hover:text-[var(--gold)]">Imkoniyatlar</a>
            <a href="#jarayon" className="transition hover:text-[var(--gold)]">Jarayon</a>
            <a href="#rollar" className="transition hover:text-[var(--gold)]">Rollar</a>
            <a href="#savollar" className="transition hover:text-[var(--gold)]">Savollar</a>
          </nav>
          <p className="text-xs text-white/30">&copy; {new Date().getFullYear()} Varaqla. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </footer>
  )
}

