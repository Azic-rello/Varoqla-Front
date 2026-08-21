import { apiClient } from "@/lib/api/api-client";

import type {
  Library,
  LibraryDirectoryItem,
  CreateLibraryDto,
  UpdateLibraryDto,
  LibraryAdmin,
  LibraryStaff,
  LibraryMember,
  BorrowingHistory,
  AddAdminDto,
  AddStaffDto,
} from "../types/library.types";

export const libraryService = {
  // Public
  async getDirectory(): Promise<LibraryDirectoryItem[]> {
    const response = await apiClient.get<LibraryDirectoryItem[]>(
      "/libraries/directory",
    );

    return response.data;
  },

  // Libraries
  async getAll(): Promise<Library[]> {
    const response = await apiClient.get<Library[]>("/libraries");

    return response.data;
  },

  async getById(id: string): Promise<Library> {
    const response = await apiClient.get<Library>(
      `/libraries/${id}`,
    );

    return response.data;
  },

  async create(payload: CreateLibraryDto): Promise<Library> {
    const response = await apiClient.post<Library>(
      "/libraries",
      payload,
    );

    return response.data;
  },

  async update(
    id: string,
    payload: UpdateLibraryDto,
  ): Promise<Library> {
    const response = await apiClient.put<Library>(
      `/libraries/${id}`,
      payload,
    );

    return response.data;
  },

  async remove(id: string): Promise<void> {
    await apiClient.delete(`/libraries/${id}`);
  },

  // Admins
  async getAdmins(id: string): Promise<LibraryAdmin[]> {
    const response = await apiClient.get<LibraryAdmin[]>(
      `/libraries/${id}/admins`,
    );

    return response.data;
  },

  async addAdmin(
    id: string,
    payload: AddAdminDto,
  ): Promise<LibraryAdmin> {
    const response = await apiClient.post<LibraryAdmin>(
      `/libraries/${id}/admins`,
      payload,
    );

    return response.data;
  },

  async removeAdmin(
    libraryId: string,
    userId: string,
  ): Promise<void> {
    await apiClient.delete(
      `/libraries/${libraryId}/admins/${userId}`,
    );
  },

  // Staff
  async getStaff(id: string): Promise<LibraryStaff[]> {
    const response = await apiClient.get<LibraryStaff[]>(
      `/libraries/${id}/staff`,
    );

    return response.data;
  },

  async addStaff(
    id: string,
    payload: AddStaffDto,
  ): Promise<LibraryStaff> {
    const response = await apiClient.post<LibraryStaff>(
      `/libraries/${id}/staff`,
      payload,
    );

    return response.data;
  },

  async removeStaff(
    libraryId: string,
    userId: string,
  ): Promise<void> {
    await apiClient.delete(
      `/libraries/${libraryId}/staff/${userId}`,
    );
  },

  // Members
  async getMembers(id: string): Promise<LibraryMember[]> {
    const response = await apiClient.get<LibraryMember[]>(
      `/libraries/${id}/members`,
    );

    return response.data;
  },

  async getMemberHistory(
    libraryId: string,
    memberId: string,
  ): Promise<BorrowingHistory[]> {
    const response = await apiClient.get<BorrowingHistory[]>(
      `/libraries/${libraryId}/members/${memberId}/history`,
    );

    return response.data;
  },

  async approveMember(
    libraryId: string,
    memberId: string,
  ) {
    const response = await apiClient.post(
      `/libraries/${libraryId}/members/${memberId}/approve`,
    );

    return response.data;
  },

  async rejectMember(
    libraryId: string,
    memberId: string,
  ) {
    const response = await apiClient.post(
      `/libraries/${libraryId}/members/${memberId}/reject`,
    );

    return response.data;
  },
};