import { useEffect, useState } from "react";
import {
  BookOpen,
  Building2,
  Edit,
  Library as LibraryIcon,
  MapPin,
  Plus,
  Trash2,
  Users,
  X,
} from "lucide-react";

import { CreateLibraryForm } from "./components/CreateLibraryForm";
import { useLibraryStore } from "./stores/library.store";
import type {
  CreateLibraryDto,
  Library,
} from "./types/library.types";

export default function LibraryPage() {
  const {
    libraries,
    isLoading,
    isSubmitting,
    error,
    fetchLibraries,
    createLibrary,
    updateLibrary,
    deleteLibrary,
    clearError,
  } = useLibraryStore();

  const [showForm, setShowForm] = useState(false);
  const [editingLibrary, setEditingLibrary] =
    useState<Library | null>(null);

  useEffect(() => {
    fetchLibraries();
  }, [fetchLibraries]);

  const handleCreate = async (data: CreateLibraryDto) => {
    await createLibrary(data);
    setShowForm(false);
  };

  const handleUpdate = async (data: CreateLibraryDto) => {
    if (!editingLibrary) return;

    await updateLibrary(editingLibrary.id, data);

    setEditingLibrary(null);
    setShowForm(false);
  };

  const handleDelete = async (library: Library) => {
    const confirmed = window.confirm(
      `"${library.name}" kutubxonasini o'chirishni xohlaysizmi?`,
    );

    if (!confirmed) return;

    await deleteLibrary(library.id);
  };

  const openCreate = () => {
    setEditingLibrary(null);
    setShowForm(true);
  };

  const openEdit = (library: Library) => {
    setEditingLibrary(library);
    setShowForm(true);
  };

  const totalBooks = libraries.reduce(
    (sum, item) => sum + item.booksCount,
    0,
  );

  const totalMembers = libraries.reduce(
    (sum, item) => sum + item.membersCount,
    0,
  );

  const totalStaff = libraries.reduce(
    (sum, item) => sum + item.staffCount,
    0,
  );

  return (
    <div className="min-h-screen bg-[var(--paper)] p-4 md:p-6">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-[var(--forest)] p-3.5 text-white shadow-lg shadow-[rgba(6,67,50,0.16)]">
                <LibraryIcon size={25} />
              </div>

              <div>
                <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--ink)]">
                  Kutubxonalar
                </h1>

                <p className="mt-1 text-sm text-[var(--muted)]">
                  Kutubxonalarni boshqarish va nazorat qilish
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={openCreate}
            className="group flex items-center justify-center gap-2 rounded-xl bg-[var(--forest)] px-5 py-3 font-semibold text-white shadow-md shadow-[rgba(6,67,50,0.15)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--leaf)] hover:shadow-lg"
          >
            <Plus
              size={18}
              className="transition-transform group-hover:rotate-90"
            />
            Kutubxona qo'shish
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-[rgba(180,35,24,0.2)] bg-[rgba(180,35,24,0.07)] px-4 py-3 text-sm text-[var(--danger)]">
            <span>{error}</span>

            <button
              onClick={clearError}
              className="rounded-lg p-1 transition hover:bg-[rgba(180,35,24,0.08)]"
            >
              <X size={18} />
            </button>
          </div>
        )}

        {/* Statistics */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Kutubxonalar"
            value={libraries.length}
            icon={<Building2 size={20} />}
            accent="forest"
          />

          <StatCard
            title="Kitoblar"
            value={totalBooks}
            icon={<BookOpen size={20} />}
            accent="gold"
          />

          <StatCard
            title="A'zolar"
            value={totalMembers}
            icon={<Users size={20} />}
            accent="leaf"
          />

          <StatCard
            title="Xodimlar"
            value={totalStaff}
            icon={<Users size={20} />}
            accent="forest"
          />
        </div>

        {/* Form */}
        {showForm && (
          <div className="mb-8">
            <CreateLibraryForm
              library={editingLibrary}
              loading={isSubmitting}
              onSubmit={
                editingLibrary
                  ? handleUpdate
                  : handleCreate
              }
              onCancel={() => {
                setShowForm(false);
                setEditingLibrary(null);
              }}
            />
          </div>
        )}

        {/* Content */}
        {isLoading ? (
          <div className="flex min-h-64 items-center justify-center rounded-2xl border border-[var(--line)] bg-white/70">
            <div className="flex flex-col items-center gap-3">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-[var(--paper-muted)] border-t-[var(--forest)]" />

              <span className="text-sm text-[var(--muted)]">
                Kutubxonalar yuklanmoqda...
              </span>
            </div>
          </div>
        ) : libraries.length === 0 ? (
          <EmptyState onCreate={openCreate} />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {libraries.map((library) => (
              <LibraryCard
                key={library.id}
                library={library}
                onEdit={() => openEdit(library)}
                onDelete={() => handleDelete(library)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Stat Card */
/* -------------------------------------------------------------------------- */

interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  accent: "forest" | "leaf" | "gold";
}

function StatCard({
  title,
  value,
  icon,
  accent,
}: StatCardProps) {
  const styles = {
    forest: {
      icon: "bg-[rgba(6,67,50,0.08)] text-[var(--forest)]",
      border: "hover:border-[rgba(6,67,50,0.25)]",
    },
    leaf: {
      icon: "bg-[rgba(11,90,67,0.09)] text-[var(--leaf)]",
      border: "hover:border-[rgba(11,90,67,0.25)]",
    },
    gold: {
      icon: "bg-[rgba(247,182,37,0.13)] text-[var(--gold-dark)]",
      border: "hover:border-[rgba(216,145,16,0.28)]",
    },
  };

  return (
    <div
      className={`rounded-2xl border border-[var(--line)] bg-white/80 p-5 shadow-[0_12px_35px_rgba(16,46,36,0.05)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(16,46,36,0.08)] ${styles[accent].border}`}
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-medium text-[var(--muted)]">
          {title}
        </span>

        <div
          className={`rounded-xl p-2.5 ${styles[accent].icon}`}
        >
          {icon}
        </div>
      </div>

      <div className="text-3xl font-bold tracking-tight text-[var(--ink)]">
        {value}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Library Card */
/* -------------------------------------------------------------------------- */

interface LibraryCardProps {
  library: Library;
  onEdit: () => void;
  onDelete: () => void;
}

function LibraryCard({
  library,
  onEdit,
  onDelete,
}: LibraryCardProps) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-[var(--line)] bg-white/85 shadow-[0_12px_35px_rgba(16,46,36,0.055)] transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(6,67,50,0.2)] hover:shadow-[0_22px_50px_rgba(16,46,36,0.1)]">

      {/* Card Header */}
      <div className="border-b border-[var(--line)] p-5">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="rounded-xl bg-[rgba(6,67,50,0.08)] p-3 text-[var(--forest)]">
              <LibraryIcon size={21} />
            </div>

            <div className="min-w-0">
              <h3 className="truncate font-semibold text-[var(--ink)]">
                {library.name}
              </h3>

              <div className="mt-1 flex items-center gap-1.5">
                <span
                  className={`h-2 w-2 rounded-full ${
                    library.status === "ACTIVE"
                      ? "bg-[var(--leaf)]"
                      : "bg-[var(--muted)]"
                  }`}
                />

                <span
                  className={`text-xs font-medium ${
                    library.status === "ACTIVE"
                      ? "text-[var(--leaf)]"
                      : "text-[var(--muted)]"
                  }`}
                >
                  {library.status}
                </span>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 gap-1">
            <button
              onClick={onEdit}
              className="rounded-xl p-2 text-[var(--muted)] transition hover:bg-[rgba(6,67,50,0.07)] hover:text-[var(--forest)]"
              title="Tahrirlash"
            >
              <Edit size={17} />
            </button>

            <button
              onClick={onDelete}
              className="rounded-xl p-2 text-[var(--muted)] transition hover:bg-[rgba(180,35,24,0.07)] hover:text-[var(--danger)]"
              title="O'chirish"
            >
              <Trash2 size={17} />
            </button>
          </div>
        </div>

        {library.description && (
          <p className="line-clamp-2 text-sm leading-6 text-[var(--muted)]">
            {library.description}
          </p>
        )}

        {library.city && (
          <div className="mt-4 flex items-start gap-2 text-sm text-[var(--muted)]">
            <MapPin
              size={16}
              className="mt-0.5 shrink-0 text-[var(--forest)]"
            />

            <span>
              {library.city}
              {library.address && `, ${library.address}`}
            </span>
          </div>
        )}
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-3 divide-x divide-[var(--line)] border-b border-[var(--line)]">
        <MiniStat
          value={library.booksCount}
          label="Kitob"
        />

        <MiniStat
          value={library.membersCount}
          label="A'zo"
        />

        <MiniStat
          value={library.staffCount}
          label="Xodim"
        />
      </div>

      {/* Extra Stats */}
      <div className="grid grid-cols-2 gap-x-5 gap-y-3 p-5 text-xs text-[var(--muted)]">
        <div>
          Adminlar:{" "}
          <strong className="text-[var(--ink)]">
            {library.adminsCount}
          </strong>
        </div>

        <div>
          Javonlar:{" "}
          <strong className="text-[var(--ink)]">
            {library.shelvesCount}
          </strong>
        </div>

        <div>
          Berilgan:{" "}
          <strong className="text-[var(--ink)]">
            {library.borrowingsCount}
          </strong>
        </div>

        {library.phone && (
          <div className="truncate">
            {library.phone}
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Mini Stat */
/* -------------------------------------------------------------------------- */

function MiniStat({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  return (
    <div className="p-4 text-center transition hover:bg-[rgba(6,67,50,0.025)]">
      <div className="text-lg font-bold text-[var(--forest)]">
        {value}
      </div>

      <div className="mt-0.5 text-xs font-medium text-[var(--muted)]">
        {label}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Empty State */
/* -------------------------------------------------------------------------- */

function EmptyState({
  onCreate,
}: {
  onCreate: () => void;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-dashed border-[var(--line)] bg-white/70 px-6 py-20 text-center">
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[rgba(247,182,37,0.08)]" />

      <div className="relative">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[rgba(6,67,50,0.08)] text-[var(--forest)]">
          <LibraryIcon size={30} />
        </div>

        <h3 className="text-xl font-bold text-[var(--ink)]">
          Hozircha kutubxonalar yo'q
        </h3>

        <p className="mx-auto mb-6 mt-2 max-w-md text-sm text-[var(--muted)]">
          Tizimga birinchi kutubxonani qo'shing va
          uning kitoblari, a'zolari hamda xodimlarini
          boshqarishni boshlang.
        </p>

        <button
          onClick={onCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--forest)] px-5 py-3 font-semibold text-white shadow-md transition hover:bg-[var(--leaf)]"
        >
          <Plus size={18} />
          Kutubxona qo'shish
        </button>
      </div>
    </div>
  );
}