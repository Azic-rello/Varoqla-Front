import { create } from "zustand"
import type { CreateAdminInput, PaginatedUsersResponse, UserResponse, UsersQuery,  } from "../types/user.types"
import { usersService } from "../services/users.service"



interface UsersState {
  users: UserResponse[]
  pagination: Omit<PaginatedUsersResponse, "data"> | null
  loading: boolean
  creating: boolean
  error: string | null

  fetchUsers: (query?: UsersQuery) => Promise<void>
  createAdmin: (payload: CreateAdminInput) => Promise<UserResponse>
  deleteUser: (id: string) => Promise<void>
  changeRole: (id: string, role: string) => Promise<void>
  reset: () => void
}

export const useUsersStore = create<UsersState>((set, get) => ({
  users: [],
  pagination: null,
  loading: false,
  creating: false,
  error: null,

  fetchUsers: async (query = {}) => {
    set({ loading: true, error: null })
    try {
      const res = await usersService.findAll(query)
      set({
        users: res.data,
        pagination: {
          page: res.page,
          limit: res.limit,
          total: res.total,
          totalPages: res.totalPages,
        },
      })
    } catch (err: any) {
      set({ error: err?.response?.data?.message ?? "Xatolik yuz berdi" })
    } finally {
      set({ loading: false })
    }
  },

  createAdmin: async (payload) => {
    set({ creating: true, error: null })
    try {
      const created = await usersService.createAdmin(payload)
      set((state) => ({
        users: [created, ...state.users],
        pagination: state.pagination
          ? { ...state.pagination, total: state.pagination.total + 1 }
          : null,
      }))
      return created
    } catch (err: any) {
      const message =
        err?.response?.data?.message ?? "Admin yaratishda xatolik"
      set({ error: Array.isArray(message) ? message.join(", ") : message })
      throw err
    } finally {
      set({ creating: false })
    }
  },

  deleteUser: async (id) => {
    try {
      await usersService.delete(id)
      set((state) => ({
        users: state.users.filter((u) => u.id !== id),
        pagination: state.pagination
          ? { ...state.pagination, total: state.pagination.total - 1 }
          : null,
      }))
    } catch (err: any) {
      set({ error: err?.response?.data?.message ?? "O'chirishda xatolik" })
      throw err
    }
  },

  changeRole: async (id, role) => {
    try {
      const updated = await usersService.updateRole(id, role)
      set((state) => ({
        users: state.users.map((u) => (u.id === id ? updated : u)),
      }))
    } catch (err: any) {
      set({ error: err?.response?.data?.message ?? "Rol o'zgarishida xatolik" })
      throw err
    }
  },

  reset: () =>
    set({
      users: [],
      pagination: null,
      loading: false,
      creating: false,
      error: null,
    }),
}))