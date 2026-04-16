import { CarModel } from "../models/car-model.model.js";

export class CarModelService {
  async listCarModels() {
    return CarModel.findAll({
      attributes: ["id", "name"],
      order: [["name", "ASC"]],
    });
  }
}