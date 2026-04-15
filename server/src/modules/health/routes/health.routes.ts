import { Router } from "express";

import { HealthController } from "../controllers/health.controller.js";
import { HealthService } from "../services/health.service.js";

const healthRouter = Router();
const healthService = new HealthService();
const healthController = new HealthController(healthService);

healthRouter.get("/health", healthController.getStatus.bind(healthController));

export { healthRouter };