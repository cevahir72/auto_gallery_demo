import { Umzug, SequelizeStorage } from "umzug";

import { sequelize } from "./sequelize.js";

export const migrator = new Umzug({
  migrations: {
    glob: ["src/infrastructure/database/migrations/*.ts", { cwd: process.cwd() }],
  },
  context: sequelize.getQueryInterface(),
  storage: new SequelizeStorage({ sequelize }),
  logger: console,
});