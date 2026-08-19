import { apiClient } from "@/lib/api/api-client"
import type { CreateAdminInput, LibraryOption, PaginatedUsersResponse, UserResponse, UsersQuery } from "../types/user.types"


export const usersService = {
  // ===== SUPER_ADMIN: yangi ADMIN yaratish -> POST /users/admin =====
  async createAdmin(payload: CreateAdminInput): Promise<UserResponse> {
    const { data } = await apiClient.post<UserResponse>(
      "/users/admin",
      payload,
    )
    return data
  },

  // ===== Barcha userlar (pagination + search + role + status) -> GET /users =====
  async findAll(query: UsersQuery = {}): Promise<PaginatedUsersResponse> {
    const { data } = await apiClient.get<PaginatedUsersResponse>("/users", {
      params: query,
    })
    return data
  },

  // ===== Bitta user -> GET /users/:id =====
  async findById(id: string): Promise<UserResponse> {
    const { data } = await apiClient.get<UserResponse>(`/users/${id}`)
    return data
  },

  // ===== Userni tahrirlash -> PUT /users/:id =====
  async update(
    id: string,
    payload: { fullName?: string; phone?: string },
  ): Promise<UserResponse> {
    const { data } = await apiClient.put<UserResponse>(`/users/${id}`, payload)
    return data
  },

  // ===== Userni o'chirish -> DELETE /users/:id (SUPER_ADMIN) =====
  async delete(id: string): Promise<void> {
    await apiClient.delete(`/users/${id}`)
  },

  // ===== Rolni o'zgartirish -> PUT /users/:id/role/:role (SUPER_ADMIN) =====
  async updateRole(id: string, role: string): Promise<UserResponse> {
    const { data } = await apiClient.put<UserResponse>(
      `/users/${id}/role/${role}`,
    )
    return data
  },

  // ===== Kutubxonalar ro'yxati -> GET /libraries (select uchun) =====
  // SUPER_ADMIN barchasini, qolganlar o'zinikini ko'radi (backend hal qiladi).
  async getLibraries(): Promise<LibraryOption[]> {
    const { data } = await apiClient.get<any>("/libraries")
    // findAll to'g'ridan-to'g'ri massiv yoki { data: [...] } qaytarishi mumkin —
    // ikkala holatni ham ushlaymiz.
    return Array.isArray(data) ? data : (data?.data ?? [])
  },
}