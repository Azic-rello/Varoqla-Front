export const USER_ROLES = [
  "SUPER_ADMIN",
  "ADMIN",
  "LIBRARIAN",
  "MEMBER",
] as const

export type UserRole = (typeof USER_ROLES)[number]
export type UserStatus = "PENDING" | "ACTIVE" | "BLOCKED"

export interface MemberProfile {
  memberNumber: string
}

export interface AuthUser {
  id: string
  phone: string
  fullName: string
  role: UserRole
  status: UserStatus
  phoneVerifiedAt?: string | null
  createdAt?: string
  memberProfile?: MemberProfile | null
}

export interface AuthSessionResponse {
  accessToken: string
  accessTokenExpiresIn: number
  user: AuthUser
}

export interface RegisterResponse {
  message: string
  user: AuthUser
}

export interface LoginInput {
  phone: string
  password: string
}

export interface RegisterInput extends LoginInput {
  fullName: string
  libraryId: string
}

export const ROLE_LABELS: Record<UserRole, string> = {
  SUPER_ADMIN: "Super administrator",
  ADMIN: "Kutubxona administratori",
  LIBRARIAN: "Kutubxonachi",
  MEMBER: "Kitobxon",
}
