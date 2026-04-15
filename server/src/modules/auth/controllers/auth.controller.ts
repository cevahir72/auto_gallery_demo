import type { Request, Response } from "express";

import { HttpError } from "../../../shared/types/http-error.js";
import type { AuthenticatedAdmin } from "../models/auth.model.js";
import { AuthService } from "../services/auth.service.js";

type AuthenticatedLocals = {
  adminUser: AuthenticatedAdmin;
};

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  async login(request: Request, response: Response) {
    const { email, password } = request.body as {
      email?: unknown;
      password?: unknown;
    };

    if (typeof email !== "string" || typeof password !== "string") {
      throw new HttpError(400, "Email and password are required.");
    }

    const loginResponse = await this.authService.login(email, password);

    response.status(200).json(loginResponse);
  }

  me(_request: Request, response: Response<AuthenticatedAdmin, AuthenticatedLocals>) {
    response.status(200).json(response.locals.adminUser);
  }
}