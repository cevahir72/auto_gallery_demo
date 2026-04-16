import { Router } from "express";

import { requireAdminAuth } from "../../../shared/middleware/auth/require-admin-auth.middleware.js";
import { CarModelController } from "../controllers/car-model.controller.js";
import { CarModelService } from "../services/car-model.service.js";

const carModelRouter = Router();
const carModelService = new CarModelService();
const carModelController = new CarModelController(carModelService);

carModelRouter.get(
  "/car-models",
  requireAdminAuth,
  carModelController.list.bind(carModelController),
);

export { carModelRouter };