export type UserRole = "ADMIN" | "USER";

export type UserStatus = "ACTIVE" | "INACTIVE";

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
  updatedAt: string;
}

export interface UserRequest {
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  status: UserStatus;
}

export interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}

export interface UserQueryParams {
  search?: string;
  page?: number;
  size?: number;
  sortDir?: "asc" | "desc";
}

export interface ApiError {
  message: string;
  errors?: Record<string, string>;
}