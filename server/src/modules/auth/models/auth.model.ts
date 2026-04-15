import type { UserRole } from "../../users/models/user.model.js";

export interface AuthTokenPayload {
  userId: number;
  email: string;
  role: UserRole;
}

export interface AuthenticatedAdmin {
  id: number;
  email: string;
  role: UserRole;
}

export interface LoginResponse {
  token: string;
  user: AuthenticatedAdmin;
}