import type { Request, Response } from "express";

import { CarModelService } from "../services/car-model.service.js";

export class CarModelController {
  constructor(private readonly carModelService: CarModelService) {}

  async list(_request: Request, response: Response) {
    const carModels = await this.carModelService.listCarModels();

    response.status(200).json(carModels);
  }
}