// src/pages/UserPage.tsx

import { useAuthStore } from "@/features/auth/store/auth.store";
import { useEffect, useState } from "react"
import { useUsersStore } from "./stores/users.store";
import { ROLES, USER_STATUSES, type Role, type UserResponse, type UserStatus } from "./types/user.types";
import { CreateAdminModal } from "./components/CreateAdminModal";


// --- STYLES FOR DARK FOREST THEME ---
const pageContainer = "mx-auto max-w-6xl space-y-6 p-6 min-h-screen"; 
const headerTitle = "font-display text-3xl font-bold text-[var(--paper)]";
const headerSub = "mt-1 text-sm text-[var(--muted)]";
const btnPrimary = "rounded-xl bg-[var(--gold)] px-5 py-2.5 font-bold text-[var(--forest)] shadow-lg transition-all hover:bg-[var(--gold-dark)] active:scale-[0.98] flex items-center justify-center gap-2";
const filterCard = "flex flex-col gap-3 rounded-2xl border border-[var(--leaf)]/30 bg-[var(--leaf)]/40 p-4 backdrop-blur-sm sm:flex-row sm:items-center";
const inputDark = "w-full rounded-xl border border-[var(--leaf)] bg-[var(--forest)]/60 px-4 py-2.5 text-[var(--paper)] placeholder-[var(--muted)] outline-none focus:border-[var(--gold)] focus:ring-1 focus:ring-[var(--gold)]";
const selectDark = "rounded-xl border border-[var(--leaf)] bg-[var(--forest)]/60 px-4 py-2.5 text-[var(--paper)] outline-none focus:border-[var(--gold)] [&>option]:bg-[var(--forest)]";
const tableContainer = "overflow-hidden rounded-2xl border border-[var(--leaf)]/30 bg-[var(--leaf)]/20 shadow-sm backdrop-blur-md";
const tableHeader = "border-b border-[var(--leaf)]/30 bg-[var(--forest)]/80 text-[var(--muted)] uppercase tracking-wider text-xs font-semibold";
const tableRow = "border-b border-[var(--leaf)]/20 transition-colors hover:bg-[var(--leaf)]/30 last:border-0 text-[var(--paper)]";

export default function UserPage() {
  const { users, pagination, loading, error, fetchUsers, deleteUser, changeRole } = useUsersStore()
  const currentUserRole = useAuthStore((s) => s.user?.role)
  const isSuperAdmin = currentUserRole === ROLES.SUPER_ADMIN

  const [modalOpen, setModalOpen] = useState(false)
  const [search, setSearch] = useState("")
  // Filtrlar holati
  const [roleFilter, setRoleFilter] = useState<Role | "ALL">("ALL")
  const [statusFilter, setStatusFilter] = useState<UserStatus | "ALL">("ALL")
  const [page, setPage] = useState(1)
  const limit = 10

  // Sahifa yuklanganda yoki filtr o'zgarganda ma'lumotlarni olish
  useEffect(() => {
    fetchUsers({ 
      page, 
      limit, 
      search: search || undefined, 
      role: roleFilter === "ALL" ? undefined : roleFilter, 
      status: statusFilter === "ALL" ? undefined : statusFilter 
    })
  }, [fetchUsers, page, search, roleFilter, statusFilter])

  const handleDelete = async (user: UserResponse) => {
    if (!confirm(`"${user.fullName}" ni o'chirishni xohlaysizmi?`)) return
    try { await deleteUser(user.id) } catch {}
  }

  const handleRoleChange = async (id: string, role: string) => {
    if (!confirm(`Rolni "${role}" ga o'zgartirishni tasdiqlaysizmi?`)) return
    try { await changeRole(id, role) } catch {}
  }

  const resetToFirstPage = () => setPage(1)

  return (
    <div className={pageContainer}>
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className={headerTitle}>Foydalanuvchilar</h1>
          <p className={headerSub}>Barcha foydalanuvchilarni ko'ring, qidiring va boshqaring</p>
        </div>
        {isSuperAdmin && (
          <button onClick={() => setModalOpen(true)} className={btnPrimary}>+ Yangi Admin qo'shish</button>
        )}
      </div>

      {/* Filters */}
      <div className={filterCard}>
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input value={search} onChange={(e) => { setSearch(e.target.value); resetToFirstPage(); }} placeholder="Ism yoki telefon bo'yicha qidirish..." className={`${inputDark} pl-10`} />
        </div>
        
        {/* Rol filtri: USER olib tashlandi */}
        <select value={roleFilter} onChange={(e) => { setRoleFilter(e.target.value as Role | "ALL"); resetToFirstPage(); }} className={selectDark}>
          <option value="ALL">Barcha rollar</option>
          <option value={ROLES.SUPER_ADMIN}>SUPER_ADMIN</option>
          <option value={ROLES.ADMIN}>ADMIN</option>
          <option value={ROLES.LIBRARIAN}>LIBRARIAN</option>
          {/* <option value={ROLES.USER}>USER</option>  <-- OLIB TASHLANDI */}
        </select>

        <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value as UserStatus | "ALL"); resetToFirstPage(); }} className={selectDark}>
          <option value="ALL">Barcha holatlar</option>
          <option value={USER_STATUSES.ACTIVE}>ACTIVE</option>
          <option value={USER_STATUSES.PENDING}>PENDING</option>
          <option value={USER_STATUSES.BLOCKED}>BLOCKED</option>
        </select>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm font-medium text-red-200">⚠️ {error}</div>
      )}

      {/* Table */}
      <div className={tableContainer}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className={tableHeader}>
              <tr>
                <th className="px-6 py-4">Ism</th>
                <th className="px-6 py-4">Telefon</th>
                <th className="px-6 py-4">Rol</th>
                <th className="px-6 py-4">Holat</th>
                <th className="px-6 py-4">Yaratilgan</th>
                <th className="px-6 py-4 text-right">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--leaf)]/20">
              {loading ? (
                <tr><td colSpan={6} className="px-6 py-12 text-center text-[var(--muted)]">Yuklanmoqda...</td></tr>
              ) : users.length === 0 ? (
                <tr><td colSpan={6} className="px-6 py-12 text-center text-[var(--muted)]">Foydalanuvchilar topilmadi</td></tr>
              ) : (
                users.map((u) => (
                  <tr key={u.id} className={tableRow}>
                    <td className="px-6 py-4 font-semibold">{u.fullName}</td>
                    <td className="px-6 py-4 text-[var(--paper-muted)]">{u.phone}</td>
                    <td className="px-6 py-4"><RoleBadge role={u.role} /></td>
                    <td className="px-6 py-4"><StatusBadge status={u.status} /></td>
                    <td className="px-6 py-4 text-[var(--paper-muted)]">{new Date(u.createdAt).toLocaleDateString("uz-UZ")}</td>
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        {isSuperAdmin && (
                          <select defaultValue="" onChange={(e) => { if (e.target.value) handleRoleChange(u.id, e.target.value); e.target.value = ""; }} className="rounded-lg border border-[var(--leaf)] bg-[var(--forest)] px-2 py-1.5 text-xs font-medium text-white outline-none focus:border-[var(--gold)] [&>option]:bg-[var(--forest)]">
                            <option value="" disabled>Rol</option>
                            {/* Faqat ADMIN va LIBRARIAN ga o'zgartirish mumkin, USER yo'q */}
                            <option value={ROLES.ADMIN}>ADMIN</option>
                            <option value={ROLES.LIBRARIAN}>LIBRARIAN</option>
                          </select>
                        )}
                        {isSuperAdmin && (
                          <button onClick={() => handleDelete(u)} className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-xs font-bold text-red-300 transition-colors hover:bg-red-500/20">O'chirish</button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between text-sm font-medium text-[var(--muted)]">
          <span>Jami: {pagination.total} ta · Sahifa {pagination.page} / {pagination.totalPages}</span>
          <div className="flex gap-2">
            <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="rounded-xl border border-[var(--leaf)] bg-[var(--forest)] px-4 py-2 text-[var(--paper)] transition-colors hover:bg-[var(--leaf)] disabled:opacity-40">← Oldingi</button>
            <button disabled={page >= pagination.totalPages} onClick={() => setPage((p) => p + 1)} className="rounded-xl border border-[var(--leaf)] bg-[var(--forest)] px-4 py-2 text-[var(--paper)] transition-colors hover:bg-[var(--leaf)] disabled:opacity-40">Keyingi →</button>
          </div>
        </div>
      )}

      {/* Modal: Yangi admin qo'shish */}
      {isSuperAdmin && <CreateAdminModal open={modalOpen} onClose={() => setModalOpen(false)} />}
    </div>
  );
}

// --- BADGES ---
function RoleBadge({ role }: { role: string }) {
  const map: Record<string, string> = {
    SUPER_ADMIN: "bg-[var(--gold)] text-[var(--forest)] font-bold border border-[var(--gold)]",
    ADMIN: "bg-blue-500/20 text-blue-200 border border-blue-500/30",
    LIBRARIAN: "bg-emerald-500/20 text-emerald-200 border border-emerald-500/30",
    USER: "bg-[var(--paper-muted)]/20 text-[var(--paper-muted)] border border-[var(--line)]/30",
  }
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide ${map[role] || map.USER}`}>
      {role.replace("_", " ")}
    </span>
  )
}

function StatusBadge({ status }: { status: string }) {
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