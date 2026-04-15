import type { NextFunction, Request, Response } from "express";

import { HttpError } from "../../types/http-error.js";
import type { AuthenticatedAdmin } from "../../../modules/auth/models/auth.model.js";
import { AuthService } from "../../../modules/auth/services/auth.service.js";

type AuthenticatedLocals = {
  adminUser: AuthenticatedAdmin;
};

const authService = new AuthService();

const extractBearerToken = (authorizationHeader?: string) => {
  if (!authorizationHeader) {
    throw new HttpError(401, "Authentication required.");
  }

  const [scheme, token] = authorizationHeader.split(" ");

  if (scheme !== "Bearer" || !token) {
    throw new HttpError(401, "Invalid authorization header.");
  }

  return token;
};

export const requireAdminAuth = async (
  request: Request,
  response: Response<unknown, AuthenticatedLocals>,
  next: NextFunction,
) => {
  try {
    const token = extractBearerToken(request.headers.authorization);
    const payload = authService.verifyToken(token);
    const adminUser = await authService.getAuthenticatedAdmin(payload);

    response.locals.adminUser = adminUser;
    next();
  } catch (error) {
    next(error);
  }
};