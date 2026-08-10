import { zodResolver } from "@hookform/resolvers/zod"
import { useQuery } from "@tanstack/react-query"
import { ArrowRight, Phone, UserRoundPlus } from "lucide-react"
import { motion } from "motion/react"
import { useForm } from "react-hook-form"
import { Link, useNavigate } from "react-router"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"
import { FieldMessage } from "@/features/auth/components/field-message"
import { PasswordInput } from "@/features/auth/components/password-input"
import { PasswordStrength } from "@/features/auth/components/password-strength"
import {
  registerSchema,
  type RegisterFormValues,
} from "@/features/auth/schemas/auth.schema"
import { useAuthStore } from "@/features/auth/store/auth.store"
import { getApiErrorMessage } from "@/lib/api-error"
import { apiClient } from "@/lib/api/api-client"

export function RegisterPage() {
  const navigate = useNavigate()
  const registerAccount = useAuthStore((state) => state.register)
  const libraries = useQuery({ queryKey: ["public-library-directory"], queryFn: async () => (await apiClient.get<Array<{ id: string; name: string; city?: string }>>("/libraries/directory")).data })

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      libraryId: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
  })

  const password = watch("password")

  const onSubmit = handleSubmit(async (values) => {
    const { confirmPassword: _confirmPassword, ...payload } = values

    try {
      const response = await registerAccount(payload)
      toast.success(response.message)
      navigate("/auth/login", {
        replace: true,
        state: { registeredPhone: payload.phone },
      })
    } catch (error) {
      toast.error(
        getApiErrorMessage(error, "Ro‘yxatdan o‘tib bo‘lmadi"),
      )
    }
  })

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, ease: "easeOut" }}
    >
      <Card>
        <CardHeader className="pb-5">
          <span className="mb-2 inline-flex size-11 items-center justify-center rounded-2xl bg-[var(--gold)]/18 text-[var(--gold-dark)]">
            <UserRoundPlus className="size-5" />
          </span>
          <CardTitle>Varaqla’ga qo‘shiling</CardTitle>
          <CardDescription>
            Bepul kitobxon hisobi yarating. Keyinchalik rol va kutubxona
            huquqlari administrator orqali boshqariladi.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} noValidate className="grid gap-4">
            <div>
              <Label htmlFor="fullName">Ism va familiya</Label>
              <Input
                id="fullName"
                autoComplete="name"
                placeholder="Masalan, Husan Aliyev"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={
                  errors.fullName ? "full-name-error" : undefined
                }
                className="mt-2"
                {...register("fullName")}
              />
              <FieldMessage id="full-name-error">
                {errors.fullName?.message}
              </FieldMessage>
            </div>

            <div>
              <Label htmlFor="register-phone">Telefon raqami</Label>
              <div className="relative mt-2">
                <Phone className="pointer-events-none absolute top-3.5 left-3.5 size-5 text-[var(--muted)]" />
                <Input
                  id="register-phone"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+998 90 123 45 67"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={
                    errors.phone ? "register-phone-error" : undefined
                  }
                  className="pl-11"
                  {...register("phone")}
                />
              </div>
              <FieldMessage id="register-phone-error">
                {errors.phone?.message}
              </FieldMessage>
            </div>

            <div>
              <Label htmlFor="register-library">Kutubxonani tanlang</Label>
              <select id="register-library" className="mt-2 h-12 w-full rounded-xl border border-[var(--line)] bg-white px-3.5 text-sm font-semibold dark:bg-[var(--paper-muted)]" {...register("libraryId")}>
                <option value="">Kutubxonani tanlang</option>
                {(libraries.data ?? []).map((library) => <option key={library.id} value={library.id}>{library.name}{library.city ? ` · ${library.city}` : ""}</option>)}
              </select>
              <FieldMessage id="register-library-error">{errors.libraryId?.message}</FieldMessage>
            </div>

            <div>
              <Label htmlFor="register-password">Parol</Label>
              <PasswordInput
                id="register-password"
                autoComplete="new-password"
                placeholder="Kamida 10 ta belgi"
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? "register-password-error" : undefined
                }
                wrapperClassName="mt-2"
                {...register("password")}
              />
              <PasswordStrength password={password} />
              <FieldMessage id="register-password-error">
                {errors.password?.message}
              </FieldMessage>
            </div>

            <div>
              <Label htmlFor="confirmPassword">Parolni tasdiqlang</Label>
              <PasswordInput
                id="confirmPassword"
                autoComplete="new-password"
                placeholder="Parolni qayta kiriting"
                aria-invalid={Boolean(errors.confirmPassword)}
                aria-describedby={
                  errors.confirmPassword
                    ? "confirm-password-error"
                    : undefined
                }
                wrapperClassName="mt-2"
                {...register("confirmPassword")}
              />
              <FieldMessage id="confirm-password-error">
                {errors.confirmPassword?.message}
              </FieldMessage>
            </div>

            <p className="text-xs leading-5 text-[var(--muted)]">
              Hisob yaratish orqali Varaqla xizmatidan xavfsiz va mas’uliyatli
              foydalanishga rozilik bildirasiz.
            </p>

            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="w-full"
            >
              {isSubmitting ? (
                <>
                  <Spinner />
                  Hisob yaratilmoqda
                </>
              ) : (
                <>
                  Hisob yaratish
                  <ArrowRight />
                </>
              )}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-[var(--muted)]">
            Hisobingiz bormi?{" "}
            <Link
              to="/auth/login"
              className="font-semibold text-[var(--forest)] underline-offset-4 hover:underline"
            >
              Kirish
            </Link>
          </p>
        </CardContent>
      </Card>
    </motion.div>
  )
}
