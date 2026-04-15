import { migrator } from "./migrator.js";
import { sequelize } from "./sequelize.js";

const run = async () => {
  const command = process.argv[2] ?? "up";

  if (command === "down") {
    await migrator.down({ to: 0 });
  } else {
    await migrator.up();
  }
};

run()
  .then(async () => {
    await sequelize.close();
  })
  .catch(async (error: unknown) => {
    console.error("Migration command failed", error);
    await sequelize.close();
    process.exitCode = 1;
  });