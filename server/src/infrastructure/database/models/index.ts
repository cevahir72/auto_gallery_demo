import type { Sequelize } from "sequelize";

import { initCarAttributeModel, CarAttribute } from "../../../modules/attributes/models/attribute.model.js";
import { initCarModelModel, CarModel } from "../../../modules/car-models/models/car-model.model.js";
import { initCarModel, Car } from "../../../modules/cars/models/car.model.js";
import { initCustomerModel, Customer } from "../../../modules/customers/models/customer.model.js";
import { initPictureModel, Picture } from "../../../modules/pictures/models/picture.model.js";
import { initUserModel, User } from "../../../modules/users/models/user.model.js";

let initialized = false;

const applyAssociations = () => {
  User.hasMany(Car, {
    as: "cars",
    foreignKey: "userId",
    sourceKey: "id",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE",
  });

  Car.belongsTo(User, {
    as: "user",
    foreignKey: "userId",
    targetKey: "id",
  });

  CarModel.hasMany(Car, {
    as: "cars",
    foreignKey: "carModelId",
    sourceKey: "id",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE",
  });

  Car.belongsTo(CarModel, {
    as: "carModel",
    foreignKey: "carModelId",
    targetKey: "id",
  });

  Car.hasMany(CarAttribute, {
    as: "attributes",
    foreignKey: "carId",
    sourceKey: "id",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  CarAttribute.belongsTo(Car, {
    as: "car",
    foreignKey: "carId",
    targetKey: "id",
  });

  Car.hasMany(Picture, {
    as: "pictures",
    foreignKey: "carId",
    sourceKey: "id",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  Picture.belongsTo(Car, {
    as: "car",
    foreignKey: "carId",
    targetKey: "id",
  });
};

export const initializeModels = (sequelize: Sequelize) => {
  if (initialized) {
    return { User, CarModel, Car, CarAttribute, Picture, Customer };
  }

  initUserModel(sequelize);
  initCarModelModel(sequelize);
  initCarModel(sequelize);
  initCarAttributeModel(sequelize);
  initPictureModel(sequelize);
  initCustomerModel(sequelize);

  applyAssociations();
  initialized = true;

  return { User, CarModel, Car, CarAttribute, Picture, Customer };
};