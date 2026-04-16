import { apiClient } from "./client";

export interface AdminUser {
  email: string;
  id: number;
  role: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

interface LoginResponse {
  token: string;
  user: AdminUser;
}

export const authService = {
  async getAuthenticatedAdmin() {
    const response = await apiClient.get<AdminUser>("/auth/me");

    return response.data;
  },
  async login(payload: LoginPayload) {
    const response = await apiClient.post<LoginResponse>("/auth/login", payload);

    return response.data;
  },
};