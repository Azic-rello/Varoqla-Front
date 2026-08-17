import { useEffect, useState } from "react"
import { ArrowRight, Menu, X } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { Link } from "react-router"

import { BrandLogo } from "@/components/brand/brand-logo"
import { Button } from "@/components/ui/button"
import { useAuthStore } from "@/features/auth/store/auth.store"
import { cn } from "@/lib/utils"

const navigation = [
  { label: "Imkoniyatlar", href: "#imkoniyatlar" },
  { label: "Qanday ishlaydi", href: "#jarayon" },
  { label: "Kimlar uchun", href: "#rollar" },
  { label: "Savollar", href: "#savollar" },
] as const

export function LandingHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const authenticated = useAuthStore((state) => state.status) === "authenticated"

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false)
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [menuOpen])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "pointer-events-auto mx-auto max-w-[1240px] rounded-[1.35rem] border transition-all duration-300",
          scrolled || menuOpen
            ? "border-[var(--line)]/85 bg-[var(--paper)]/92 shadow-[0_16px_50px_rgba(16,46,36,.12)] backdrop-blur-2xl"
            : "border-white/60 bg-[var(--paper)]/66 shadow-[0_8px_32px_rgba(16,46,36,.055)] backdrop-blur-xl",
        )}
      >
        <div className="flex h-[66px] items-center px-3 sm:px-4 lg:px-5">
          <BrandLogo className="[&_img]:size-10 sm:[&_img]:size-11" />

          <nav
            aria-label="Asosiy navigatsiya"
            className="ml-auto hidden items-center rounded-2xl border border-[var(--line)]/55 bg-white/45 p-1 lg:flex"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-xl px-3.5 py-2 text-[13px] font-semibold text-[var(--muted)] transition hover:bg-white hover:text-[var(--forest)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="ml-3 flex items-center gap-1.5">
            <div className="hidden items-center gap-1.5 sm:flex">
            {authenticated ? (
              <Button asChild className="h-10 rounded-xl px-4">
                <Link to="/app">
                  Ish maydoni
                  <ArrowRight />
                </Link>
              </Button>
            ) : (
              <>
                <Button asChild variant="ghost" className="h-10 px-4">
                  <Link to="/auth/login">Kirish</Link>
                </Button>
             <Button
              asChild
              className="h-10 rounded-xl px-4 !bg-[#064E3B] !text-white hover:!bg-[#053F30]"
            >
              <Link to="/auth/register" className="!text-white">
                Bepul boshlash
                <ArrowRight className="!text-white" />
              </Link>
            </Button>
              </>
            )}
            </div>
          </div>

          <Button
            variant="outline"
            size="icon"
            className="ml-auto rounded-xl bg-white/65 sm:ml-3 lg:hidden"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label={menuOpen ? "Menyuni yopish" : "Menyuni ochish"}
            aria-expanded={menuOpen}
            aria-controls="landing-mobile-menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "menu"}
                initial={{ opacity: 0, rotate: -30, scale: 0.75 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 30, scale: 0.75 }}
                transition={{ duration: 0.16 }}
              > 
                {menuOpen ? <X /> : <Menu />}
              </motion.span>
            </AnimatePresence>
          </Button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="landing-mobile-menu"
              aria-label="Mobil navigatsiya"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden lg:hidden"
            >
              <div className="grid gap-1 border-t border-[var(--line)]/70 p-3">
                {navigation.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold text-[var(--text)] transition hover:bg-white"
                  >
                    {item.label}
                    <ArrowRight className="size-3.5 text-[var(--gold-dark)]" />
                  </a>
                ))}

                <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[var(--line)] pt-3 sm:hidden">
                  {authenticated ? (
                    <Button asChild className="col-span-2">
                      <Link to="/app">Ish maydoniga o'tish</Link>
                    </Button>
                  ) : (
                    <>
                      <Button asChild variant="outline">
                        <Link to="/auth/login">Kirish</Link>
                      </Button>
                      <Button className="text-white" asChild>
                        <Link to="/auth/register">Boshlash</Link>
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  )
}
