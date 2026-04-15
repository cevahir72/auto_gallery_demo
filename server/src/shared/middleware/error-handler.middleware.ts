import type { ErrorRequestHandler } from "express";

import { env } from "../../config/env.js";
import { HttpError } from "../types/http-error.js";

export const errorHandlerMiddleware: ErrorRequestHandler = (
  error,
  _request,
  response,
  _next,
) => {
  const httpError = error instanceof HttpError ? error : new HttpError(500, "Internal server error");

  response.status(httpError.statusCode).json({
    message: httpError.message,
    details: httpError.details,
    stack: env.nodeEnv === "development" ? httpError.stack : undefined,
  });
};