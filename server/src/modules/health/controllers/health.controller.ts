import type { Request, Response } from "express";

import { HealthService } from "../services/health.service.js";

export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  getStatus(_request: Request, response: Response) {
    response.status(200).json(this.healthService.getStatus());
  }
}