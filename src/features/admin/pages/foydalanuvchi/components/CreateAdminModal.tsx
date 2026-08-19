// src/features/users/components/CreateAdminModal.tsx

import { useEffect, useState } from "react"
import { useUsersStore } from "../stores/users.store"
import { LIBRARY_ADMIN_ROLES, type LibraryAdminRole, type LibraryOption } from "../types/user.types"
import { usersService } from "../services/users.service"
import { btnPrimary, btnSecondary, Field, inputCls } from "./theme-style"

interface CreateAdminModalProps {
  open: boolean
  onClose: () => void
}

export function CreateAdminModal({ open, onClose }: CreateAdminModalProps) {
  const { createAdmin, creating, error } = useUsersStore()

  const [fullName, setFullName] = useState("")
  const [phone, setPhone] = useState("+998")
  const [password, setPassword] = useState("")
  const [libraryId, setLibraryId] = useState("")
  const [libraryRole, setLibraryRole] = useState<LibraryAdminRole>("LIBRARY_MANAGER")
  const [libraries, setLibraries] = useState<LibraryOption[]>([])
  const [loadingLibraries, setLoadingLibraries] = useState(false)
  const [localError, setLocalError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    if (!open) {
      setFullName(""); setPhone("+998"); setPassword(""); setLibraryId("");
      setLibraryRole("LIBRARY_MANAGER"); setLocalError(null); setSuccess(false);
      return;
    }
    let active = true;
    setLoadingLibraries(true);
    usersService.getLibraries()
      .then((list) => { if (active) setLibraries(list); })
      .catch(() => { if (active) setLocalError("Kutubxonalar ro'yxatini yuklab bo'lmadi"); })
      .finally(() => { if (active) setLoadingLibraries(false); });
    return () => { active = false; };
  }, [open]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    if (password.length < 10) { setLocalError("Parol kamida 10 ta belgidan iborat bo'lishi kerak"); return; }
    if (!libraryId) { setLocalError("Kutubxonani tanlang"); return; }
    try {
      await createAdmin({ fullName: fullName.trim(), phone: phone.trim(), password, libraryId, libraryRole });
      setSuccess(true);
      setTimeout(onClose, 1200);
    } catch {}
  };

  const displayError = localError ?? error;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--forest-dark)]/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--paper)] shadow-2xl dark:bg-[var(--paper-muted)]">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[var(--line)] bg-[var(--paper-muted)]/50 px-6 py-4 dark:bg-[var(--forest-dark)]/30">
          <h2 className="font-display text-xl font-bold text-[var(--forest)] dark:text-[var(--leaf)]">
            Yangi Admin qo'shish
          </h2>
          <button onClick={onClose} className="rounded-lg p-1.5 text-[var(--muted)] transition-colors hover:bg-[var(--line)] hover:text-[var(--text)]" aria-label="Yopish">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>

        <div className="p-6">
          {success ? (
            <div className="flex flex-col items-center gap-3 rounded-xl border border-[var(--leaf)]/20 bg-[var(--leaf)]/5 p-6 text-center text-[var(--leaf)] dark:bg-[var(--leaf)]/10">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--leaf)]/10 text-2xl">✅</div>
              <p className="text-lg font-semibold">Admin muvaffaqiyatli yaratildi!</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <Field label="To'liq ism">
                <input required minLength={2} maxLength={100} value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Admin Full Name" className={inputCls} />
              </Field>
              <Field label="Telefon raqam">
                <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+998901234567" className={inputCls} />
              </Field>
              <Field label="Parol (min 10 belgi)">
                <input required type="password" minLength={10} maxLength={128} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Admin@12345" className={inputCls} />
              </Field>

              <Field label="Kutubxona">
                <select required value={libraryId} onChange={(e) => setLibraryId(e.target.value)} disabled={loadingLibraries} className={`${inputCls} disabled:opacity-60`}>
                  <option value="">{loadingLibraries ? "Yuklanmoqda..." : "-- Kutubxonani tanlang --"}</option>
                  {libraries.map((lib) => (<option key={lib.id} value={lib.id}>{lib.name}{lib.address ? ` — ${lib.address}` : ""}</option>))}
                </select>
                {!loadingLibraries && libraries.length === 0 && (
                  <span className="mt-1 block text-xs font-medium text-[var(--gold-dark)]">Kutubxonalar topilmadi. Avval kutubxona qo'shing.</span>
                )}
              </Field>

              <Field label="Kutubxonadagi roli">
                <select value={libraryRole} onChange={(e) => setLibraryRole(e.target.value as LibraryAdminRole)} className={inputCls}>
                  <option value={LIBRARY_ADMIN_ROLES.LIBRARY_MANAGER}>Admin</option>
                </select>
              </Field>

              {displayError && (
                <div className="rounded-xl border border-[var(--danger)]/20 bg-[var(--danger)]/5 p-3 text-sm font-medium text-[var(--danger)] dark:bg-[var(--danger)]/10">
                  ⚠️ {displayError}
                </div>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={onClose} className={btnSecondary}>Bekor qilish</button>
                <button type="submit" disabled={creating || loadingLibraries} className={btnPrimary}>
                  {creating ? (
                    <>
                      <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg>
                      Yaratilmoqda...
                    </>
                  ) : "Admin yaratish"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}