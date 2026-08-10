import { AnimatePresence, motion } from "motion/react"
import {
  CheckCircle2,
  LogIn,
  ShieldCheck,
  UserRoundPlus,
} from "lucide-react"
import { Outlet, useLocation } from "react-router"

import logoMark from "@/assets/brand/varaqla-mark-512-v2.png"
import { BrandLogo } from "@/components/brand/brand-logo"
import { brand } from "@/config/brand"
import { useMediaQuery } from "@/hooks/use-media-query"
import { cn } from "@/lib/utils"

const AUTH_BANNERS = {
  login: {
    badge: "Xush kelibsiz",
    title: "Mutolaa olamingizga",
    accent: "qaytish vaqti.",
    description:
      "Hisobingizga xavfsiz kiring va kitoblar, rezervlar hamda ish jarayoningizni qolgan joydan davom ettiring.",
    benefits: [
      "Sessiyangiz xavfsiz tarzda tiklanadi",
      "Rolingizga mos boshqaruv paneli ochiladi",
      "Barcha jarayonlarni qolgan joydan davom ettirasiz",
    ],
    footer: "Xavfsiz kirish · HttpOnly cookie · Token rotation",
    icon: LogIn,
  },
  register: {
    badge: "Varaqla hamjamiyatiga qo‘shiling",
    title: "Yangi sahifani",
    accent: "bugun boshlang.",
    description:
      "Bir necha qadamda bepul kitobxon hisobini yarating va shaxsiy mutolaa olamingizni shakllantiring.",
    benefits: [
      "Bepul kitobxon hisobi va shaxsiy profil",
      "Sevimlilar, rezervlar va mutolaa tarixi",
      "Shaxsiy kutubxonangiz doim bir joyda",
    ],
    footer: "Yangi hisob · MEMBER roli · Shaxsiy profil",
    icon: UserRoundPlus,
  },
} as const

const swapTransition = {
  duration: 0.58,
  ease: [0.22, 1, 0.36, 1],
} as const

export function AuthLayout() {
  const location = useLocation()
  const isDesktop = useMediaQuery("(min-width: 1024px)")
  const isRegister = location.pathname.endsWith("/register")
  const banner = isRegister ? AUTH_BANNERS.register : AUTH_BANNERS.login
  const BannerIcon = banner.icon

  const visualX = isDesktop && isRegister ? "100%" : "0%"
  const formX = isDesktop && !isRegister ? "100%" : "0%"

  return (
    <main className="relative min-h-dvh overflow-hidden bg-[var(--paper)]">
      <motion.section
        initial={false}
        animate={{
          x: visualX,
          borderTopLeftRadius: isRegister ? 48 : 0,
          borderBottomLeftRadius: isRegister ? 48 : 0,
          borderTopRightRadius: isRegister ? 0 : 48,
          borderBottomRightRadius: isRegister ? 0 : 48,
        }}
        transition={swapTransition}
        className="absolute inset-y-0 left-0 z-20 hidden h-dvh w-1/2 min-w-0 overflow-hidden bg-[var(--forest-dark)] text-white shadow-[0_0_70px_rgba(3,38,29,.18)] lg:flex lg:flex-col"
        style={{ willChange: "transform, border-radius" }}
      >
        <div className="paper-grain pointer-events-none absolute inset-0 opacity-25" />
        <motion.div
          animate={{
            x: isRegister ? 90 : -50,
            y: isRegister ? 30 : -20,
          }}
          transition={swapTransition}
          className="pointer-events-none absolute -top-28 -left-24 size-80 rounded-full bg-[var(--gold)]/12 blur-3xl"
        />
        <motion.div
          animate={{
            x: isRegister ? -45 : 35,
            rotate: isRegister ? -8 : 8,
          }}
          transition={swapTransition}
          className="pointer-events-none absolute right-[-18%] bottom-[-16%] size-[34rem] rounded-full border border-white/8 bg-[var(--leaf)]/35"
        />

        <div className="relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto p-9 xl:p-14">
          <BrandLogo inverse className="shrink-0" />

          <div className="my-auto grid items-center gap-9 py-10 xl:grid-cols-[minmax(0,1fr)_170px]">
            <div className="min-w-0">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={isRegister ? "register-copy" : "login-copy"}
                  initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -8, filter: "blur(3px)" }}
                  transition={{ duration: 0.26, ease: "easeOut" }}
                >
                  <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/25 bg-[var(--gold)]/10 px-3 py-1.5 text-xs font-semibold text-[var(--gold)]">
                    <BannerIcon className="size-3.5" />
                    {banner.badge}
                  </span>

                  <h1 className="font-display max-w-xl text-[clamp(2.5rem,4vw,4rem)] leading-[1.03] font-black tracking-[-0.04em]">
                    {banner.title}
                    <span className="block text-[var(--gold)]">
                      {banner.accent}
                    </span>
                  </h1>

                  <p className="mt-5 max-w-md text-sm leading-6 text-white/65 xl:text-base xl:leading-7">
                    {banner.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <AnimatePresence mode="wait" initial={false}>
                <motion.ul
                  key={isRegister ? "register-benefits" : "login-benefits"}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24 }}
                  className="mt-8 grid gap-2.5"
                >
                  {banner.benefits.map((benefit, index) => (
                    <motion.li
                      key={benefit}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * index }}
                      className="flex items-center gap-3 text-sm text-white/76"
                    >
                      <CheckCircle2 className="size-4 shrink-0 text-[var(--gold)]" />
                      {benefit}
                    </motion.li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </div>

            <motion.div
              animate={{
                y: [0, -7, 0],
                rotate: isRegister ? -4 : 4,
              }}
              transition={{
                y: {
                  duration: 4.8,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                },
                rotate: swapTransition,
              }}
              className="relative hidden xl:block"
            >
              <div className="absolute inset-3 translate-x-4 translate-y-4 rounded-[1.75rem] border border-[var(--gold)]/18 bg-[var(--gold)]/8" />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/12 bg-white/8 p-2.5 shadow-[0_28px_70px_rgba(0,0,0,.25)] backdrop-blur-sm">
                <img
                  src={logoMark}
                  alt="Varaqla kitob belgisi"
                  className="aspect-square w-full object-contain"
                />
              </div>
            </motion.div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={isRegister ? "register-footer" : "login-footer"}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              transition={{ duration: 0.22 }}
              className="flex shrink-0 items-center gap-2 text-xs text-white/45"
            >
              <ShieldCheck className="size-4 shrink-0 text-[var(--gold)]" />
              {banner.footer}
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.img
          src={logoMark}
          alt=""
          aria-hidden="true"
          animate={{ rotate: isRegister ? -5 : 5 }}
          transition={swapTransition}
          className="pointer-events-none absolute top-24 right-7 size-28 opacity-18 xl:hidden"
        />

        <motion.div
          aria-hidden="true"
          animate={{ opacity: isRegister ? 1 : 0 }}
          transition={{ duration: 0.24 }}
          className="pointer-events-none absolute inset-y-16 left-0 w-px bg-gradient-to-b from-transparent via-[var(--gold)]/45 to-transparent"
        />
        <motion.div
          aria-hidden="true"
          animate={{ opacity: isRegister ? 0 : 1 }}
          transition={{ duration: 0.24 }}
          className="pointer-events-none absolute inset-y-16 right-0 w-px bg-gradient-to-b from-transparent via-[var(--gold)]/45 to-transparent"
        />
      </motion.section>

      <motion.section
        initial={false}
        animate={{ x: formX }}
        transition={swapTransition}
        className={cn(
          "relative z-10 flex min-h-dvh w-full min-w-0 items-start justify-center overflow-x-hidden overflow-y-auto px-4 py-7 sm:px-8 sm:py-9",
          "lg:absolute lg:inset-y-0 lg:left-0 lg:h-dvh lg:w-1/2 lg:items-center",
        )}
        style={{ willChange: isDesktop ? "transform" : "auto" }}
      >
        <motion.div
          animate={{ x: isRegister ? -35 : 35 }}
          transition={swapTransition}
          className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[var(--paper-muted)]/70 to-transparent"
        />
        <motion.div
          animate={{
            x: isRegister ? -100 : 0,
            rotate: isRegister ? -12 : 0,
          }}
          transition={swapTransition}
          className="pointer-events-none absolute top-20 -right-24 size-72 rounded-full border border-[var(--line)]/60"
        />

        <div className="relative z-10 my-auto w-full max-w-[470px]">
          <BrandLogo className="mb-7 lg:hidden" />

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={location.pathname}
              initial={{
                opacity: 0,
                x: isRegister ? -22 : 22,
                filter: "blur(4px)",
              }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{
                opacity: 0,
                x: isRegister ? 18 : -18,
                filter: "blur(3px)",
              }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>

          <p className="mt-6 text-center text-xs text-[var(--muted)]">
            © {new Date().getFullYear()} {brand.name}. Barcha huquqlar
            himoyalangan.
          </p>
        </div>
      </motion.section>
    </main>
  )
}
