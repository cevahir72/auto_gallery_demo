import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import { env } from "../../../config/env.js";
import { HttpError } from "../../../shared/types/http-error.js";
import { User } from "../../users/models/user.model.js";
import type {
  AuthenticatedAdmin,
  AuthTokenPayload,
  LoginResponse,
} from "../models/auth.model.js";

const AUTH_TOKEN_EXPIRATION = "7d";

const sanitizeUser = (user: User): AuthenticatedAdmin => ({
  id: user.id,
  email: user.email,
  role: user.role,
});

export class AuthService {
  async login(email: string, password: string): Promise<LoginResponse> {
    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ where: { email: normalizedEmail } });

    if (!user) {
      throw new HttpError(401, "Invalid email or password.");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid || user.role !== "admin") {
      throw new HttpError(401, "Invalid email or password.");
    }

    return {
      token: this.signToken(user),
      user: sanitizeUser(user),
    };
  }

  async getAuthenticatedAdmin(payload: AuthTokenPayload): Promise<AuthenticatedAdmin> {
    const user = await User.findByPk(payload.userId);

    if (!user) {
      throw new HttpError(401, "Authentication required.");
    }

    if (user.role !== "admin") {
      throw new HttpError(403, "Admin access required.");
    }

    return sanitizeUser(user);
  }

  verifyToken(token: string): AuthTokenPayload {
    const decoded = jwt.verify(token, env.jwtSecret);

    if (typeof decoded !== "object" || decoded === null) {
      throw new HttpError(401, "Invalid authentication token.");
    }

    const { userId, email, role } = decoded as Partial<AuthTokenPayload>;

    if (
      typeof userId !== "number"
      || typeof email !== "string"
      || typeof role !== "string"
    ) {
      throw new HttpError(401, "Invalid authentication token.");
    }

    return { userId, email, role: role as AuthTokenPayload["role"] };
  }

  private signToken(user: User): string {
    const payload: AuthTokenPayload = {
      userId: user.id,
      email: user.email,
      role: user.role,
    };

    return jwt.sign(payload, env.jwtSecret, {
      expiresIn: AUTH_TOKEN_EXPIRATION,
    });
  }
}