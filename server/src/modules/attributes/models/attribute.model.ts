import {
  CreationOptional,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
  type Sequelize,
} from "sequelize";

export class CarAttribute extends Model<
  InferAttributes<CarAttribute>,
  InferCreationAttributes<CarAttribute>
> {
  declare id: CreationOptional<number>;
  declare name: string;
  declare modelYear: number;
  declare isAutomatic: boolean;
  declare fuelType: string;
  declare tramerLink: string | null;
  declare horsepower: number | null;
  declare doorCount: number | null;
  declare fuelConsumption: string | null;
  declare sahibindenLink: string | null;
  declare description: string | null;
  declare carId: number;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

export const initCarAttributeModel = (sequelize: Sequelize) => {
  CarAttribute.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: true,
        },
      },
      modelYear: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "model_year",
      },
      isAutomatic: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
        field: "is_automatic",
      },
      fuelType: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "fuel_type",
      },
      tramerLink: {
        type: DataTypes.STRING,
        allowNull: true,
        field: "tramer_link",
      },
      horsepower: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      doorCount: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: "door_count",
      },
      fuelConsumption: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: true,
        field: "fuel_consumption",
      },
      sahibindenLink: {
        type: DataTypes.STRING,
        allowNull: true,
        field: "sahibinden_link",
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      carId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "car_id",
      },
      createdAt: DataTypes.DATE,
      updatedAt: DataTypes.DATE,
    },
    {
      sequelize,
      modelName: "CarAttribute",
      tableName: "attributes",
    },
  );

  return CarAttribute;
};