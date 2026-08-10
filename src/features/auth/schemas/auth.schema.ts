import { z } from "zod"

const phoneSchema = z
  .string()
  .trim()
  .min(7, "Telefon raqamini to‘liq kiriting")
  .max(32, "Telefon raqami juda uzun")
  .regex(
    /^\+?[\d\s()-]+$/,
    "Telefon raqami formatini tekshiring",
  )

export const loginSchema = z.object({
  phone: phoneSchema,
  password: z
    .string()
    .min(1, "Parolni kiriting")
    .max(128, "Parol 128 belgidan oshmasligi kerak"),
})

export const registerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Ism kamida 2 ta belgidan iborat bo‘lsin")
      .max(100, "Ism 100 belgidan oshmasligi kerak")
      .transform((value) => value.replace(/\s+/g, " ")),
    libraryId: z.string().min(1, "Kutubxonani tanlang"),
    phone: phoneSchema,
    password: z
      .string()
      .min(10, "Parol kamida 10 ta belgidan iborat bo‘lsin")
      .max(128, "Parol 128 belgidan oshmasligi kerak"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Parollar bir xil emas",
    path: ["confirmPassword"],
  })

export type LoginFormValues = z.infer<typeof loginSchema>
export type RegisterFormValues = z.input<typeof registerSchema>
