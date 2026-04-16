import cors from "cors";
import express from "express";

import { API_PREFIX } from "./config/constants.js";
import { env } from "./config/env.js";
import { authRouter } from "./modules/auth/routes/auth.routes.js";
import { carModelRouter } from "./modules/car-models/routes/car-model.routes.js";
import { carsRouter } from "./modules/cars/routes/cars.routes.js";
import { contactRouter } from "./modules/contact/routes/contact.routes.js";
import { healthRouter } from "./modules/health/routes/health.routes.js";
import { errorHandlerMiddleware } from "./shared/middleware/error-handler.middleware.js";
import { notFoundMiddleware } from "./shared/middleware/not-found.middleware.js";

const createCorsOrigin = () => {
  if (env.corsOrigin === "*") {
    return true;
  }

  return env.corsOrigin.split(",").map((origin) => origin.trim());
};

export const createApp = () => {
  const app = express();

  app.use(
    cors({
      origin: createCorsOrigin(),
      credentials: true,
    }),
  );
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.use(API_PREFIX, healthRouter);
  app.use(API_PREFIX, authRouter);
  app.use(API_PREFIX, carModelRouter);
  app.use(API_PREFIX, carsRouter);
  app.use(API_PREFIX, contactRouter);

  app.use(notFoundMiddleware);
  app.use(errorHandlerMiddleware);

  return app;
};