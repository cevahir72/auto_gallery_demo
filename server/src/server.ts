import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { initializeDatabase } from "./infrastructure/database/sequelize.js";

const app = createApp();

const startServer = async () => {
  await initializeDatabase();

  app.listen(env.port, () => {
    console.log(`Server listening on port ${env.port}`);
  });
};

startServer().catch((error: unknown) => {
  console.error("Failed to start server", error);
  process.exitCode = 1;
});