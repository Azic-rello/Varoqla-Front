import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowRight, LockKeyhole, Phone } from "lucide-react"
import { motion } from "motion/react"
import { useForm } from "react-hook-form"
import { Link, useLocation, useNavigate } from "react-router"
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
import {
  loginSchema,
  type LoginFormValues,
} from "@/features/auth/schemas/auth.schema"
import { useAuthStore } from "@/features/auth/store/auth.store"
import { getApiErrorMessage } from "@/lib/api-error"

interface LoginLocationState {
  from?: string
  registeredPhone?: string
}

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const login = useAuthStore((state) => state.login)
  const state = (location.state as LoginLocationState | null) ?? {}

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      phone: state.registeredPhone ?? "",
      password: "",
    },
  })

  const onSubmit = handleSubmit(async (values) => {
    try {
      const user = await login(values)
      toast.success(`Xush kelibsiz, ${user.fullName.split(" ")[0]}!`)
      navigate(state.from ?? "/app", { replace: true })
    } catch (error) {
      toast.error(
        getApiErrorMessage(
          error,
          "Telefon raqami yoki parol noto‘g‘ri",
        ),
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
        <CardHeader>
          <span className="mb-2 inline-flex size-11 items-center justify-center rounded-2xl bg-[var(--paper-muted)] text-[var(--forest)]">
            <LockKeyhole className="size-5" />
          </span>
          <CardTitle>Hisobingizga kiring</CardTitle>
          <CardDescription>
            Varaqla ish maydonini davom ettirish uchun ma’lumotlaringizni
            kiriting.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} noValidate className="grid gap-5">
            <div>
              <Label htmlFor="phone">Telefon raqami</Label>
              <div className="relative mt-2">
                <Phone className="pointer-events-none absolute top-3.5 left-3.5 size-5 text-[var(--muted)]" />
                <Input
                  id="phone"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+998 90 123 45 67"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  className="pl-11"
                  {...register("phone")}
                />
              </div>
              <FieldMessage id="phone-error">
                {errors.phone?.message}
              </FieldMessage>
            </div>

            <div>
              <div className="flex items-center justify-between gap-4">
                <Label htmlFor="password">Parol</Label>
                <span className="text-xs text-[var(--muted)]">
                  128 belgigacha
                </span>
              </div>
              <PasswordInput
                id="password"
                autoComplete="current-password"
                placeholder="Parolingiz"
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? "password-error" : undefined
                }
                wrapperClassName="mt-2"
                {...register("password")}
              />
              <FieldMessage id="password-error">
                {errors.password?.message}
              </FieldMessage>
            </div>

            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="mt-1 w-full"
            >
              {isSubmitting ? (
                <>
                  <Spinner />
                  Kirilmoqda
                </>
              ) : (
                <>
                  Kirish
                  <ArrowRight />
                </>
              )}
            </Button>
          </form>

          <div className="mt-7 flex items-center gap-3">
            <span className="h-px flex-1 bg-[var(--line)]" />
            <span className="text-xs text-[var(--muted)]">
              Yangi foydalanuvchimisiz?
            </span>
            <span className="h-px flex-1 bg-[var(--line)]" />
          </div>

          <Button asChild variant="outline" className="mt-5 w-full">
            <Link to="/auth/register">Yangi hisob yaratish</Link>
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}
