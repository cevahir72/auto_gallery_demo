import type { Request, Response } from "express";

import type { AuthenticatedAdmin } from "../../auth/models/auth.model.js";
import { HttpError } from "../../../shared/types/http-error.js";
import { parseInteger } from "../../../shared/utils/parse-input.js";
import { CarService } from "../services/car.service.js";

type AuthenticatedLocals = {
  adminUser: AuthenticatedAdmin;
};

export class CarController {
  constructor(private readonly carService: CarService) {}

  async create(request: Request, response: Response<unknown, AuthenticatedLocals>) {
    const adminUser = response.locals.adminUser;
    const files = Array.isArray(request.files) ? request.files : [];
    const car = await this.carService.createCar(
      adminUser.id,
      request.body as Record<string, unknown>,
      files,
    );

    response.status(201).json(car);
  }

  async list(_request: Request, response: Response) {
    const cars = await this.carService.listCars();
    response.status(200).json(cars);
  }

  async listFeatured(_request: Request, response: Response) {
    const cars = await this.carService.listFeaturedCars();
    response.status(200).json(cars);
  }

  async getById(request: Request, response: Response) {
    const carId = parseInteger(request.params.id, "id");
    const car = await this.carService.getCarById(carId);

    response.status(200).json(car);
  }

  async getDetailById(request: Request, response: Response) {
    const carId = parseInteger(request.params.id, "id");
    const car = await this.carService.getCarDetailById(carId);

    response.status(200).json(car);
  }

  async update(request: Request, response: Response) {
    const carId = parseInteger(request.params.id, "id");
    const files = Array.isArray(request.files) ? request.files : [];
    const car = await this.carService.updateCar(
      carId,
      request.body as Record<string, unknown>,
      files,
    );

    response.status(200).json(car);
  }

  async delete(request: Request, response: Response) {
    const carId = parseInteger(request.params.id, "id");

    if (!Number.isInteger(carId)) {
      throw new HttpError(400, "Invalid id.");
    }

    await this.carService.deleteCar(carId);
    response.status(204).send();
  }
}