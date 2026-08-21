import { create } from "zustand";

import { libraryService } from "../services/library.service";

import type {
  Library,
  CreateLibraryDto,
  UpdateLibraryDto,
  LibraryAdmin,
  LibraryStaff,
  LibraryMember,
  BorrowingHistory,
} from "../types/library.types";

interface LibraryState {
  libraries: Library[];
  selectedLibrary: Library | null;

  admins: LibraryAdmin[];
  staff: LibraryStaff[];
  members: LibraryMember[];
  memberHistory: BorrowingHistory[];

  isLoading: boolean;
  isSubmitting: boolean;
  error: string | null;

  fetchLibraries: () => Promise<void>;
  fetchLibrary: (id: string) => Promise<void>;

  createLibrary: (
    payload: CreateLibraryDto,
  ) => Promise<void>;

  updateLibrary: (
    id: string,
    payload: UpdateLibraryDto,
  ) => Promise<void>;

  deleteLibrary: (id: string) => Promise<void>;

  fetchAdmins: (id: string) => Promise<void>;
  addAdmin: (
    id: string,
    payload: {
      userId: string;
      role: "LIBRARY_OWNER" | "LIBRARY_MANAGER";
    },
  ) => Promise<void>;
  removeAdmin: (
    libraryId: string,
    userId: string,
  ) => Promise<void>;

  fetchStaff: (id: string) => Promise<void>;
  addStaff: (
    id: string,
    payload: {
      userId: string;
      role: "HEAD_LIBRARIAN" | "LIBRARIAN" | "ASSISTANT";
      department?: string;
    },
  ) => Promise<void>;
  removeStaff: (
    libraryId: string,
    userId: string,
  ) => Promise<void>;

  fetchMembers: (id: string) => Promise<void>;

  fetchMemberHistory: (
    libraryId: string,
    memberId: string,
  ) => Promise<void>;

  approveMember: (
    libraryId: string,
    memberId: string,
  ) => Promise<void>;

  rejectMember: (
    libraryId: string,
    memberId: string,
  ) => Promise<void>;

  clearError: () => void;
  clearSelectedLibrary: () => void;
}

export const useLibraryStore = create<LibraryState>(
  (set, get) => ({
    libraries: [],
    selectedLibrary: null,

    admins: [],
    staff: [],
    members: [],
    memberHistory: [],

    isLoading: false,
    isSubmitting: false,
    error: null,

    fetchLibraries: async () => {
      set({
        isLoading: true,
        error: null,
      });

      try {
        const libraries = await libraryService.getAll();

        set({
          libraries,
        });
      } catch (error: any) {
        set({
          error:
            error?.response?.data?.message ||
            "Kutubxonalarni olishda xatolik yuz berdi",
        });
      } finally {
        set({
          isLoading: false,
        });
      }
    },

    fetchLibrary: async (id) => {
      set({
        isLoading: true,
        error: null,
      });

      try {
        const library = await libraryService.getById(id);

        set({
          selectedLibrary: library,
        });
      } catch (error: any) {
        set({
          error:
            error?.response?.data?.message ||
            "Kutubxona ma'lumotlarini olishda xatolik",
        });
      } finally {
        set({
          isLoading: false,
        });
      }
    },

    createLibrary: async (payload) => {
      set({
        isSubmitting: true,
        error: null,
      });

      try {
        const library =
          await libraryService.create(payload);

        set((state) => ({
          libraries: [
            ...state.libraries,
            library,
          ],
        }));
      } catch (error: any) {
        set({
          error:
            error?.response?.data?.message ||
            "Kutubxona yaratishda xatolik",
        });

        throw error;
      } finally {
        set({
          isSubmitting: false,
        });
      }
    },

    updateLibrary: async (id, payload) => {
      set({
        isSubmitting: true,
        error: null,
      });

      try {
        const library =
          await libraryService.update(id, payload);

        set((state) => ({
          libraries: state.libraries.map((item) =>
            item.id === id ? library : item,
          ),
          selectedLibrary:
            state.selectedLibrary?.id === id
              ? library
              : state.selectedLibrary,
        }));
      } catch (error: any) {
        set({
          error:
            error?.response?.data?.message ||
            "Kutubxonani yangilashda xatolik",
        });

        throw error;
      } finally {
        set({
          isSubmitting: false,
        });
      }
    },

    deleteLibrary: async (id) => {
      set({
        isSubmitting: true,
        error: null,
      });

      try {
        await libraryService.remove(id);

        set((state) => ({
          libraries: state.libraries.filter(
            (item) => item.id !== id,
          ),
        }));
      } catch (error: any) {
        set({
          error:
            error?.response?.data?.message ||
            "Kutubxonani o'chirishda xatolik",
        });

        throw error;
      } finally {
        set({
          isSubmitting: false,
        });
      }
    },

    fetchAdmins: async (id) => {
      try {
        const admins =
          await libraryService.getAdmins(id);

        set({
          admins,
        });
      } catch (error: any) {
        set({
          error:
            error?.response?.data?.message ||
            "Adminlarni olishda xatolik",
        });
      }
    },

    addAdmin: async (id, payload) => {
      await libraryService.addAdmin(
        id,
        payload,
      );

      await get().fetchAdmins(id);
      await get().fetchLibrary(id);
    },

    removeAdmin: async (
      libraryId,
      userId,
    ) => {
      await libraryService.removeAdmin(
        libraryId,
        userId,
      );

      await get().fetchAdmins(libraryId);
      await get().fetchLibrary(libraryId);
    },

    fetchStaff: async (id) => {
      try {
        const staff =
          await libraryService.getStaff(id);

        set({
          staff,
        });
      } catch (error: any) {
        set({
          error:
            error?.response?.data?.message ||
            "Xodimlarni olishda xatolik",
        });
      }
    },

    addStaff: async (id, payload) => {
      await libraryService.addStaff(
        id,
        payload,
      );

      await get().fetchStaff(id);
      await get().fetchLibrary(id);
    },

    removeStaff: async (
      libraryId,
      userId,
    ) => {
      await libraryService.removeStaff(
        libraryId,
        userId,
      );

      await get().fetchStaff(libraryId);
      await get().fetchLibrary(libraryId);
    },

    fetchMembers: async (id) => {
      try {
        const members =
          await libraryService.getMembers(id);

        set({
          members,
        });
      } catch (error: any) {
        set({
          error:
            error?.response?.data?.message ||
            "A'zolarni olishda xatolik",
        });
      }
    },

    fetchMemberHistory: async (
      libraryId,
      memberId,
    ) => {
      try {
        const history =
          await libraryService.getMemberHistory(
            libraryId,
            memberId,
          );

        set({
          memberHistory: history,
        });
      } catch (error: any) {
        set({
          error:
            error?.response?.data?.message ||
            "Tarixni olishda xatolik",
        });
      }
    },

    approveMember: async (
      libraryId,
      memberId,
    ) => {
      await libraryService.approveMember(
        libraryId,
        memberId,
      );

      await get().fetchMembers(libraryId);
      await get().fetchLibrary(libraryId);
    },

    rejectMember: async (
      libraryId,
      memberId,
    ) => {
      await libraryService.rejectMember(
        libraryId,
        memberId,
      );

      await get().fetchMembers(libraryId);
      await get().fetchLibrary(libraryId);
    },

    clearError: () => {
      set({
        error: null,
      });
    },

    clearSelectedLibrary: () => {
      set({
        selectedLibrary: null,
        admins: [],
        staff: [],
        members: [],
        memberHistory: [],
      });
    },
  }),
);