import api from "@/lib/axios";

import {
  User,
  UserRequest,
  PaginatedResponse,
  UserQueryParams,
} from "@/types/user";

export const userService = {
  getAllUsers: async (
    params: UserQueryParams = {}
  ): Promise<PaginatedResponse<User>> => {
    const response = await api.get("/users", { params });
    return response.data;
  },

  getUserById: async (id: number): Promise<User> => {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },

  createUser: async (data: UserRequest): Promise<User> => {
    const response = await api.post("/users", data);
    return response.data;
  },

  updateUser: async (
    id: number,
    data: UserRequest
  ): Promise<User> => {
    const response = await api.put(`/users/${id}`, data);
    return response.data;
  },

  deleteUser: async (id: number): Promise<void> => {
    await api.delete(`/users/${id}`);
  },
};