import { Check, LibraryBig, LockKeyhole, ShieldCheck, X } from "lucide-react"
import { Navigate } from "react-router"

import { Badge } from "@/components/ui/badge"
import { useAuthStore } from "@/features/auth/store/auth.store"
import type { UserRole } from "@/features/auth/types/auth.types"

const roles: Array<{
  code: UserRole
  name: string
  description: string
  tone: string
  permissions: string[]
}> = [
  {
    code: "SUPER_ADMIN",
    name: "Super administrator",
    description: "Platformaning global boshqaruvi va barcha kutubxonalarga kirish.",
    tone: "border-red-200 bg-red-50 text-red-700",
    permissions: ["Kutubxonalarni boshqarish", "Foydalanuvchilar va rollar", "Platforma sozlamalari", "To‘lov va obuna nazorati"],
  },
  {
    code: "ADMIN",
    name: "Kutubxona administratori",
    description: "Biriktirilgan kutubxona, xodimlar va fond boshqaruvi.",
    tone: "border-amber-200 bg-amber-50 text-amber-700",
    permissions: ["Kutubxona profili", "Xodimlarni boshqarish", "Kitob va javonlar", "Kutubxona hisobotlari"],
  },
  {
    code: "LIBRARIAN",
    name: "Kutubxonachi",
    description: "Kunlik kitob berish/qaytarish va fond bilan ishlash.",
    tone: "border-sky-200 bg-sky-50 text-sky-700",
    permissions: ["Kitob berish va qaytarish", "Rezervlar", "Kitob nusxalari", "A’zolarni qidirish"],
  },
  {
    code: "MEMBER",
    name: "Kitobxon",
    description: "Shaxsiy mutolaa va kutubxona xizmatlaridan foydalanish.",
    tone: "border-emerald-200 bg-emerald-50 text-emerald-700",
    permissions: ["Katalogni ko‘rish", "Rezerv qilish", "Shaxsiy kutubxona", "Profil va obuna"],
  },
]

const capabilities = [
  ["Platforma kutubxonalari", true, false, false, false],
  ["Platforma foydalanuvchilari", true, false, false, false],
  ["Rollarni almashtirish", true, false, false, false],
  ["Kutubxona xodimlari", true, true, false, false],
  ["Kitoblar va javonlar", true, true, true, false],
  ["Berish, qaytarish, rezerv", true, true, true, true],
  ["Platforma sozlamalari", true, false, false, false],
] as const

const libraryRoles = [
  ["LIBRARY_OWNER", "Kutubxona egasi", "Kutubxona uchun to‘liq boshqaruv"],
  ["LIBRARY_MANAGER", "Kutubxona menejeri", "Xodimlar va kundalik boshqaruv"],
  ["HEAD_LIBRARIAN", "Bosh kutubxonachi", "Fond va jarayonlar koordinatsiyasi"],
  ["LIBRARIAN", "Kutubxonachi", "Berish/qaytarish va fond ishlari"],
  ["ASSISTANT", "Yordamchi", "Cheklangan operatsion yordam"],
] as const

export function AccessPage() {
  const user = useAuthStore((state) => state.user)
  if (user?.role !== "SUPER_ADMIN") return <Navigate to="/app" replace />

  return (
    <div className="grid min-w-0 gap-6">
      <section className="relative overflow-hidden rounded-[2rem] bg-[var(--forest-dark)] px-6 py-8 text-white shadow-[0_24px_70px_rgba(3,38,29,.18)] sm:px-8 sm:py-10">
        <div className="paper-grain pointer-events-none absolute inset-0 opacity-20" />
        <div className="relative max-w-3xl">
          <Badge className="border border-[var(--gold)]/20 bg-[var(--gold)]/10 text-[var(--gold)]"><ShieldCheck className="size-3.5" />Access control</Badge>
          <h1 className="font-display mt-4 text-3xl font-black tracking-[-.04em] sm:text-4xl">Rollar va ruxsatlar</h1>
          <p className="mt-3 text-sm leading-6 text-white/58">Platformadagi role-based access policy. Backend enumlari va guardlar bilan bir xil model asosida ishlaydi.</p>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {roles.map((role) => <article key={role.code} className="rounded-[1.5rem] border border-[var(--line)] bg-white/72 p-5 shadow-[0_10px_35px_rgba(16,46,36,.045)]"><Badge className={`border ${role.tone}`}>{role.code}</Badge><h2 className="mt-4 text-base font-extrabold text-[var(--ink)]">{role.name}</h2><p className="mt-2 min-h-10 text-xs leading-5 text-[var(--muted)]">{role.description}</p><ul className="mt-4 grid gap-2">{role.permissions.map((permission) => <li key={permission} className="flex items-center gap-2 text-xs font-medium text-[var(--forest)]"><Check className="size-3.5 text-[var(--gold-dark)]" />{permission}</li>)}</ul></article>)}
      </section>

      <section className="overflow-hidden rounded-[1.6rem] border border-[var(--line)] bg-white/72 shadow-[0_12px_40px_rgba(16,46,36,.05)]">
        <div className="border-b border-[var(--line)] px-5 py-5 sm:px-6"><h2 className="font-display text-2xl font-black text-[var(--ink)]">Ruxsatlar matritsasi</h2><p className="mt-1 text-sm text-[var(--muted)]">Asosiy modullarga role bo‘yicha kirish holati.</p></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[720px] text-left"><thead><tr className="bg-[var(--paper-muted)]/45 text-[10px] font-extrabold tracking-[.12em] text-[var(--muted)] uppercase"><th className="px-5 py-3.5">Modul</th>{roles.map((role) => <th key={role.code} className="px-4 py-3.5 text-center">{role.code}</th>)}</tr></thead><tbody>{capabilities.map(([label, ...access]) => <tr key={label} className="border-t border-[var(--line)]/65"><td className="px-5 py-4 text-sm font-semibold text-[var(--ink)]">{label}</td>{access.map((allowed, index) => <td key={roles[index].code} className="px-4 py-4 text-center">{allowed ? <Check className="mx-auto size-4 text-emerald-600" /> : <X className="mx-auto size-4 text-[var(--muted)]/35" />}</td>)}</tr>)}</tbody></table></div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[.9fr_1.1fr]">
        <div className="rounded-[1.6rem] border border-[var(--line)] bg-white/72 p-5 sm:p-6"><div className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-2xl bg-[var(--forest)] text-[var(--gold)]"><LockKeyhole className="size-5" /></span><div><h2 className="font-display text-xl font-black">Guard siyosati</h2><p className="text-xs text-[var(--muted)]">Backend darajasidagi himoya</p></div></div><p className="mt-5 text-sm leading-6 text-[var(--muted)]">Role talab qiladigan endpointlar JWT orqali autentifikatsiya qilinadi va `RolesGuard` ruxsatni tekshiradi. Super Admin boshqa rollarning global boshqaruv amallarini bajarishi mumkin.</p></div>
        <div className="rounded-[1.6rem] border border-[var(--line)] bg-white/72 p-5 sm:p-6"><div className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-2xl bg-[var(--gold)] text-[var(--forest-dark)]"><LibraryBig className="size-5" /></span><div><h2 className="font-display text-xl font-black">Kutubxona ichki rollari</h2><p className="text-xs text-[var(--muted)]">Admin va xodim biriktirilgandagi qo‘shimcha scope</p></div></div><div className="mt-5 grid gap-2 sm:grid-cols-2">{libraryRoles.map(([code, name, description]) => <div key={code} className="rounded-xl border border-[var(--line)] bg-[var(--paper)]/55 p-3"><p className="text-[10px] font-extrabold tracking-[.08em] text-[var(--gold-dark)]">{code}</p><p className="mt-1 text-xs font-bold text-[var(--ink)]">{name}</p><p className="mt-1 text-[10px] leading-4 text-[var(--muted)]">{description}</p></div>)}</div></div>
      </section>
    </div>
  )
}
