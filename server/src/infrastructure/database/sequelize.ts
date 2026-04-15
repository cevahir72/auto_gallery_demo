import { Sequelize } from "sequelize";

import { env } from "../../config/env.js";
import { initializeModels } from "./models/index.js";

export const sequelize = new Sequelize(env.databaseUrl, {
  dialect: "postgres",
  logging: false,
  define: {
    underscored: true,
    timestamps: true,
  },
});

export const getDatabase = () => sequelize;

let isDatabaseInitialized = false;

export const initializeDatabase = async () => {
  if (isDatabaseInitialized) {
    return sequelize;
  }

  initializeModels(sequelize);
  await sequelize.authenticate();
  isDatabaseInitialized = true;

  return sequelize;
};