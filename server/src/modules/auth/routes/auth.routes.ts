import { Router } from "express";

import { requireAdminAuth } from "../../../shared/middleware/auth/require-admin-auth.middleware.js";
import { AuthController } from "../controllers/auth.controller.js";
import { AuthService } from "../services/auth.service.js";

const authRouter = Router();
const authService = new AuthService();
const authController = new AuthController(authService);

authRouter.post("/auth/login", authController.login.bind(authController));
authRouter.get("/auth/me", requireAdminAuth, authController.me.bind(authController));

export { authRouter };