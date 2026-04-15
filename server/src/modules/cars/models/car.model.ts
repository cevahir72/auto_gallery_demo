import {
  CreationOptional,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
  type NonAttribute,
  type Sequelize,
} from "sequelize";

import type { CarAttribute } from "../../attributes/models/attribute.model.js";
import type { CarModel } from "../../car-models/models/car-model.model.js";
import type { Picture } from "../../pictures/models/picture.model.js";

export class Car extends Model<InferAttributes<Car>, InferCreationAttributes<Car>> {
  declare id: CreationOptional<number>;
  declare title: string;
  declare price: string;
  declare isFeatured: CreationOptional<boolean>;
  declare userId: number;
  declare carModelId: number;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
  declare attributes?: NonAttribute<CarAttribute[]>;
  declare pictures?: NonAttribute<Picture[]>;
  declare carModel?: NonAttribute<CarModel>;
}

export const initCarModel = (sequelize: Sequelize) => {
  Car.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: true,
        },
      },
      price: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false,
      },
      isFeatured: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
        field: "is_featured",
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "user_id",
      },
      carModelId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "car_model_id",
      },
      createdAt: DataTypes.DATE,
      updatedAt: DataTypes.DATE,
    },
    {
      sequelize,
      modelName: "Car",
      tableName: "cars",
    },
  );

  return Car;
};