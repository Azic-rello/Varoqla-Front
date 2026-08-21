// src/pages/SuperAdmin.tsx

import { useEffect, useState } from "react"
import { ROLES, type UserResponse } from "./foydalanuvchi/types/user.types"
import { useUsersStore } from "./foydalanuvchi/stores/users.store"
import { btnPrimary, inputCls, RoleBadge, StatusBadge } from "./foydalanuvchi/components/theme-style"
import { CreateAdminModal } from "./foydalanuvchi/components/CreateAdminModal"


export default function SuperAdmin() {
  const { users, pagination, loading, error, fetchUsers, deleteUser, changeRole } = useUsersStore()
  const [modalOpen, setModalOpen] = useState(false)
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)
  const limit = 10

  useEffect(() => {
    fetchUsers({ page, limit, search: search || undefined, role: ROLES.ADMIN })
  }, [fetchUsers, page, search])

  const handleDelete = async (user: UserResponse) => {
    if (!confirm(`"${user.fullName}" ni o'chirishni xohlaysizmi?`)) return
    try { await deleteUser(user.id) } catch {}
  }

  const handleRoleChange = async (id: string, role: string) => {
    if (!confirm(`Rolni "${role}" ga o'zgartirishni tasdiqlaysizmi?`)) return
    try { await changeRole(id, role) } catch {}
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-[var(--forest)] dark:text-[var(--leaf)]">Adminlarni boshqarish</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">SUPER_ADMIN sifatida yangi adminlar qo'shing va boshqaring</p>
        </div>
        <button onClick={() => setModalOpen(true)} className={btnPrimary}>+ Yangi Admin qo'shish</button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Ism yoki telefon bo'yicha qidirish..." className={`${inputCls} pl-10`} />
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-[var(--danger)]/20 bg-[var(--danger)]/5 p-4 text-sm font-medium text-[var(--danger)] dark:bg-[var(--danger)]/10">⚠️ {error}</div>
      )}

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--paper)] shadow-sm dark:bg-[var(--paper-muted)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[var(--line)] bg-[var(--paper-muted)]/60 text-[var(--muted)] dark:bg-[var(--forest-dark)]/30">
              <tr>
                <th className="px-6 py-4 font-semibold">Ism</th>
                <th className="px-6 py-4 font-semibold">Telefon</th>
                <th className="px-6 py-4 font-semibold">Rol</th>
                <th className="px-6 py-4 font-semibold">Holat</th>
                <th className="px-6 py-4 font-semibold">Yaratilgan</th>
                <th className="px-6 py-4 text-right font-semibold">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {loading ? (
                <tr><td colSpan={6} className="px-6 py-12 text-center text-[var(--muted)]">Yuklanmoqda...</td></tr>
              ) : users.length === 0 ? (
                <tr><td colSpan={6} className="px-6 py-12 text-center text-[var(--muted)]">Adminlar topilmadi</td></tr>
              ) : (
                users.map((u) => (
                  <tr key={u.id} className="transition-colors hover:bg-[var(--paper-muted)]/40 dark:hover:bg-[var(--forest-dark)]/20">
                    <td className="px-6 py-4 font-semibold text-[var(--text)]">{u.fullName}</td>
                    <td className="px-6 py-4 text-[var(--muted)]">{u.phone}</td>
                    <td className="px-6 py-4"><RoleBadge role={u.role} /></td>
                    <td className="px-6 py-4"><StatusBadge status={u.status} /></td>
                    <td className="px-6 py-4 text-[var(--muted)]">{new Date(u.createdAt).toLocaleDateString("uz-UZ")}</td>
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <select defaultValue="" onChange={(e) => { if (e.target.value) handleRoleChange(u.id, e.target.value); e.target.value = ""; }} className="rounded-lg border border-[var(--line)] bg-[var(--paper)] px-2 py-1.5 text-xs font-medium text-[var(--text)] outline-none focus:border-[var(--forest)] dark:bg-[var(--paper-muted)]">
                          <option value="" disabled>Rol</option>
                          <option value={ROLES.ADMIN}>ADMIN</option>
                          <option value={ROLES.LIBRARIAN}>LIBRARIAN</option>
                          <option value={ROLES.USER}>USER</option>
                        </select>
                        <button onClick={() => handleDelete(u)} className="rounded-lg border border-[var(--danger)]/30 bg-[var(--danger)]/5 px-3 py-1.5 text-xs font-bold text-[var(--danger)] transition-colors hover:bg-[var(--danger)]/10 dark:bg-[var(--danger)]/10">O'chirish</button>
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
            <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="rounded-xl border border-[var(--line)] bg-[var(--paper)] px-4 py-2 transition-colors hover:bg-[var(--paper-muted)] disabled:opacity-40 dark:bg-[var(--paper-muted)]">← Oldingi</button>
            <button disabled={page >= pagination.totalPages} onClick={() => setPage((p) => p + 1)} className="rounded-xl border border-[var(--line)] bg-[var(--paper)] px-4 py-2 transition-colors hover:bg-[var(--paper-muted)] disabled:opacity-40 dark:bg-[var(--paper-muted)]">Keyingi →</button>
          </div>
        </div>
      )}

      <CreateAdminModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}