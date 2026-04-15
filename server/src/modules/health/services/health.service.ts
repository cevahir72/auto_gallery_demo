import type { HealthStatusModel } from "../models/health-status.model.js";

export class HealthService {
  getStatus(): HealthStatusModel {
    return {
      status: "ok",
      service: "server",
      timestamp: new Date().toISOString(),
    };
  }
}