export type LibraryStatus = "ACTIVE" | "INACTIVE";

export interface Library {
  id: string;
  name: string;
  description?: string;
  address?: string;
  city?: string;
  phone?: string;
  email?: string;
  website?: string;
  status: string;

  adminsCount: number;
  staffCount: number;
  booksCount: number;
  shelvesCount: number;
  borrowingsCount: number;
  membersCount: number;

  createdAt: string;
}

export interface CreateLibraryDto {
  name: string;
  description?: string;
  address?: string;
  city?: string;
  phone?: string;
  email?: string;
  website?: string;
}

export interface UpdateLibraryDto {
  name?: string;
  description?: string;
  address?: string;
  city?: string;
  phone?: string;
  email?: string;
  website?: string;
}

export interface LibraryDirectoryItem {
  id: string;
  name: string;
  city?: string;
}

export interface LibraryAdmin {
  id: string;
  userId: string;
  libraryId: string;
  role: "LIBRARY_OWNER" | "LIBRARY_MANAGER";
  createdAt: string;
  user?: {
    id: string;
    fullName: string;
    username?: string;
    email?: string;
  };
}

export interface LibraryStaff {
  id: string;
  userId: string;
  libraryId: string;
  role: "HEAD_LIBRARIAN" | "LIBRARIAN" | "ASSISTANT";
  department?: string;
  hireDate?: string;
  user?: {
    id: string;
    fullName: string;
    username?: string;
    email?: string;
  };
}

export interface LibraryMember {
  id: string;
  fullName: string;
  phone?: string;
  status: string;
  createdAt: string;
}

export interface BorrowingHistory {
  id: string;
  borrowedAt: string;
  dueDate: string;
  returnedAt?: string | null;
  book: {
    title: string;
  };
}

export interface AddAdminDto {
  userId: string;
  role: "LIBRARY_OWNER" | "LIBRARY_MANAGER";
}

export interface AddStaffDto {
  userId: string;
  role: "HEAD_LIBRARIAN" | "LIBRARIAN" | "ASSISTANT";
  department?: string;
}