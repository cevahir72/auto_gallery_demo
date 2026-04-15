import type { Request, Response, NextFunction } from "express";

import { HttpError } from "../types/http-error.js";

export const notFoundMiddleware = (
  request: Request,
  _response: Response,
  next: NextFunction,
) => {
  next(new HttpError(404, `Route not found: ${request.method} ${request.originalUrl}`));
};