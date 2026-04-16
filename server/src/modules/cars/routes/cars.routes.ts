import { Router } from "express";

import { requireAdminAuth } from "../../../shared/middleware/auth/require-admin-auth.middleware.js";
import { uploadCarImages } from "../../../shared/middleware/upload/car-images-upload.middleware.js";
import { CarController } from "../controllers/car.controller.js";
import { CarService } from "../services/car.service.js";

const carsRouter = Router();
const carService = new CarService();
const carController = new CarController(carService);

carsRouter.get("/cars/featured", carController.listFeatured.bind(carController));
carsRouter.get("/cars", carController.list.bind(carController));
carsRouter.get("/cars/:id/detail", carController.getDetailById.bind(carController));
carsRouter.get("/cars/:id", carController.getById.bind(carController));
carsRouter.post(
  "/cars",
  requireAdminAuth,
  uploadCarImages,
  carController.create.bind(carController),
);
carsRouter.put(
  "/cars/:id",
  requireAdminAuth,
  uploadCarImages,
  carController.update.bind(carController),
);
carsRouter.delete("/cars/:id", requireAdminAuth, carController.delete.bind(carController));

export { carsRouter };