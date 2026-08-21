import { useEffect, useState } from "react";
import {
  AtSign,
  Building2,
  Globe,
  MapPin,
  Phone,
  Save,
  X,
} from "lucide-react";

import type {
  CreateLibraryDto,
  Library,
} from "../types/library.types";

interface Props {
  library?: Library | null;
  loading?: boolean;
  onSubmit: (
    data: CreateLibraryDto,
  ) => Promise<void>;
  onCancel?: () => void;
}

export function CreateLibraryForm({
  library,
  loading = false,
  onSubmit,
  onCancel,
}: Props) {
  const [form, setForm] =
    useState<CreateLibraryDto>({
      name: "",
      description: "",
      address: "",
      city: "",
      phone: "",
      email: "",
      website: "",
    });

  useEffect(() => {
    if (library) {
      setForm({
        name: library.name,
        description: library.description || "",
        address: library.address || "",
        city: library.city || "",
        phone: library.phone || "",
        email: library.email || "",
        website: library.website || "",
      });
    } else {
      setForm({
        name: "",
        description: "",
        address: "",
        city: "",
        phone: "",
        email: "",
        website: "",
      });
    }
  }, [library]);

  const handleChange = (
    field: keyof CreateLibraryDto,
    value: string,
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (
    e: React.FormEvent,
  ) => {
    e.preventDefault();

    await onSubmit(form);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="overflow-hidden rounded-2xl border border-[var(--line)] bg-white/90 shadow-[0_18px_55px_rgba(16,46,36,0.07)]"
    >
      {/* Form Header */}
      <div className="border-b border-[var(--line)] bg-[rgba(6,67,50,0.025)] px-6 py-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[var(--forest)] p-2.5 text-white">
              <Building2 size={20} />
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[var(--ink)]">
                {library
                  ? "Kutubxonani tahrirlash"
                  : "Yangi kutubxona"}
              </h2>

              <p className="mt-1 text-sm text-[var(--muted)]">
                Kutubxona ma'lumotlarini kiriting
              </p>
            </div>
          </div>

          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="rounded-xl border border-[var(--line)] p-2 text-[var(--muted)] transition hover:border-[var(--forest)] hover:text-[var(--forest)]"
              title="Yopish"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Form Body */}
      <div className="p-6">
        <div className="grid gap-5 md:grid-cols-2">

          {/* Name */}
          <div className="md:col-span-2">
            <FormLabel>
              Nomi <Required />
            </FormLabel>

            <input
              value={form.name}
              onChange={(e) =>
                handleChange(
                  "name",
                  e.target.value,
                )
              }
              required
              maxLength={255}
              className={inputClass}
              placeholder="Markaziy kutubxona"
            />
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <FormLabel>Tavsif</FormLabel>

            <textarea
              value={form.description}
              onChange={(e) =>
                handleChange(
                  "description",
                  e.target.value,
                )
              }
              maxLength={1000}
              rows={4}
              className={`${inputClass} resize-none`}
              placeholder="Kutubxona haqida qisqacha ma'lumot..."
            />
          </div>

          {/* Address */}
          <div>
            <FormLabel
              icon={<MapPin size={14} />}
            >
              Manzil
            </FormLabel>

            <input
              value={form.address}
              onChange={(e) =>
                handleChange(
                  "address",
                  e.target.value,
                )
              }
              maxLength={500}
              className={inputClass}
              placeholder="Amir Temur ko'chasi 10"
            />
          </div>

          {/* City */}
          <div>
            <FormLabel
              icon={<Building2 size={14} />}
            >
              Shahar
            </FormLabel>

            <input
              value={form.city}
              onChange={(e) =>
                handleChange(
                  "city",
                  e.target.value,
                )
              }
              maxLength={100}
              className={inputClass}
              placeholder="Toshkent"
            />
          </div>

          {/* Phone */}
          <div>
            <FormLabel
              icon={<Phone size={14} />}
            >
              Telefon
            </FormLabel>

            <input
              value={form.phone}
              onChange={(e) =>
                handleChange(
                  "phone",
                  e.target.value,
                )
              }
              maxLength={20}
              className={inputClass}
              placeholder="+998 90 123 45 67"
            />
          </div>

          {/* Email */}
          <div>
            <FormLabel
              icon={<AtSign size={14} />}
            >
              Email
            </FormLabel>

            <input
              type="email"
              value={form.email}
              onChange={(e) =>
                handleChange(
                  "email",
                  e.target.value,
                )
              }
              className={inputClass}
              placeholder="library@gmail.com"
            />
          </div>

          {/* Website */}
          <div className="md:col-span-2">
            <FormLabel
              icon={<Globe size={14} />}
            >
              Website
            </FormLabel>

            <input
              value={form.website}
              onChange={(e) =>
                handleChange(
                  "website",
                  e.target.value,
                )
              }
              maxLength={255}
              className={inputClass}
              placeholder="https://example.com"
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-col-reverse gap-3 border-t border-[var(--line)] bg-[rgba(244,234,215,0.28)] px-6 py-4 sm:flex-row sm:justify-end">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="rounded-xl border border-[var(--line)] bg-white px-5 py-2.5 font-medium text-[var(--muted)] transition hover:border-[var(--forest)] hover:text-[var(--forest)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Bekor qilish
          </button>
        )}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--forest)] px-5 py-2.5 font-semibold text-white shadow-md shadow-[rgba(6,67,50,0.14)] transition hover:bg-[var(--leaf)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Saqlanmoqda...
            </>
          ) : (
            <>
              <Save size={17} />
              {library ? "Saqlash" : "Qo'shish"}
            </>
          )}
        </button>
      </div>
    </form>
  );
}

/* -------------------------------------------------------------------------- */
/* Form helpers */
/* -------------------------------------------------------------------------- */

const inputClass =
  "mt-1.5 w-full rounded-xl border border-[var(--line)] bg-[var(--paper)] px-3.5 py-3 text-sm text-[var(--text)] outline-none transition placeholder:text-[var(--muted)]/70 focus:border-[var(--forest)] focus:bg-white focus:ring-4 focus:ring-[var(--ring)]";

function FormLabel({
  children,
  icon,
}: {
  children: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <label className="flex items-center gap-1.5 text-sm font-semibold text-[var(--ink)]">
      {icon && (
        <span className="text-[var(--forest)]">
          {icon}
        </span>
      )}

      {children}
    </label>
  );
}

function Required() {
  return (
    <span className="text-[var(--danger)]">
      *
    </span>
  );
}