// src/components/ui/theme-styles.ts

import React from "react"

// VARAQLA Dizayn Tizimi - HEX Ranglar bilan

// Input klassi: Och fonda krem, to'q foda to'q yashil
export const inputCls =
  "w-full rounded-xl border border-[#e8d9bd] bg-[#fff9ee] px-4 py-2.5 text-[#17211d] outline-none transition-all focus:border-[#064332] focus:ring-2 focus:ring-[rgba(6,67,50,0.13)] dark:bg-[#0c1612] dark:border-[#28443a] dark:text-[#e8f3ec] dark:focus:border-[#1b775d] dark:focus:ring-[rgba(99,210,166,0.18)] placeholder:text-[#6f766f] dark:placeholder:text-[#9aafa3]"

// Asosiy tugma: To'q yashil fon, oq matn
export const btnPrimary =
  "rounded-xl bg-[#064332] px-5 py-2.5 font-medium text-white shadow-lg shadow-[#064332]/20 transition-all hover:bg-[#0b5a43] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"

// Ikkinchi darajali tugma: Och fon, chegarali
export const btnSecondary =
  "rounded-xl border border-[#e8d9bd] bg-[#fff9ee] px-5 py-2.5 font-medium text-[#17211d] transition-all hover:bg-[#f4ead7] active:scale-[0.98] dark:bg-[#0c1612] dark:border-[#28443a] dark:text-[#e8f3ec] dark:hover:bg-[#15261f]"

// Field Wrapper Component
export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="block text-sm font-semibold text-[#064332] dark:text-[#ffc13d]">
        {label}
      </span>
      {children}
    </label>
  )
}

// Role Badge Component
export function RoleBadge({ role }: { role: string }) {
  const map: Record<string, string> = {
    SUPER_ADMIN: "bg-[#f7b625] text-[#064332] font-bold border border-[#f7b625]",
    ADMIN: "bg-blue-500/20 text-blue-200 border border-blue-500/30",
    LIBRARIAN: "bg-emerald-500/20 text-emerald-200 border border-emerald-500/30",
    USER: "bg-[#f4ead7]/20 text-[#f4ead7] border border-[#e8d9bd]/30 dark:bg-[#15261f] dark:text-[#9aafa3] dark:border-[#28443a]",
  }
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide ${map[role] || map.USER}`}>
      {role.replace("_", " ")}
    </span>
  )
}

// Status Badge Component
export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    ACTIVE: "bg-green-500/20 text-green-200 border border-green-500/30",
    PENDING: "bg-amber-500/20 text-amber-200 border border-amber-500/30",
    BLOCKED: "bg-red-500/20 text-red-200 border border-red-500/30",
  }
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide ${map[status] || map.PENDING}`}>
      {status}
    </span>
  )
}