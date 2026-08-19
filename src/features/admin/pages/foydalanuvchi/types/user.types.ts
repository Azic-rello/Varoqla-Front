// ===== Union types (enum o'rniga) =====

export type Role = "SUPER_ADMIN" |
  "ADMIN" |
  "LIBRARIAN" |
  "MEMBER"

export type UserStatus = "PENDING" | "ACTIVE" | "BLOCKED"

export type LibraryAdminRole = "LIBRARY_MANAGER" | "LIBRARY_ADMIN"

// ===== Runtime konstantalar (autocomplete + xavfsizlik uchun, ixtiyoriy) =====

export const ROLES = {
  SUPER_ADMIN: "SUPER_ADMIN",
  ADMIN: "ADMIN",
  LIBRARIAN: "LIBRARIAN",
  USER: "USER",
} as const

export const USER_STATUSES = {
  PENDING: "PENDING",
  ACTIVE: "ACTIVE",
  BLOCKED: "BLOCKED",
} as const

export const LIBRARY_ADMIN_ROLES = {
    LIBRARY_MANAGER: "LIBRARY_MANAGER",
  LIBRARY_ADMIN: "LIBRARY_ADMIN",
} as const

// ===== DTO / Response interfeyslari =====

// GET /users/:id javobi (UserResponseDto)
export interface UserResponse {
  id: string
  phone: string
  fullName: string
  role: Role
  status: UserStatus
  createdAt: string
  updatedAt: string
}

// POST /users/admin body (CreateAdminDto)
export interface CreateAdminInput {
  phone: string
  password: string
  fullName: string
  libraryId: string
  libraryRole: LibraryAdminRole
}

// Pagination (PaginatedResponse<UserResponseDto>)
export interface PaginatedUsersResponse {
  data: UserResponse[]
  page: number
  limit: number
  total: number
  totalPages: number
}

// GET /users query
export interface UsersQuery {
  page?: number
  limit?: number
  search?: string
  role?: Role
  status?: UserStatus
}

// Kutubxona (GET /libraries javobi)
export interface LibraryOption {
  id: string
  name: string
  address?: string
}