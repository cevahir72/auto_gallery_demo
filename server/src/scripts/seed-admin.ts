import { initializeDatabase, sequelize } from "../infrastructure/database/sequelize.js";
import { User } from "../modules/users/models/user.model.js";
import { env } from "../config/env.js";

const seedAdmin = async () => {
  await initializeDatabase();

  const email = env.defaultAdminEmail.trim().toLowerCase();
  const password = env.defaultAdminPassword;

  const existingUser = await User.findOne({ where: { email } });

  if (!existingUser) {
    await User.create({
      email,
      password,
      role: "admin",
    });

    console.log(`Default admin created: ${email}`);
    return;
  }

  existingUser.password = password;
  existingUser.role = "admin";
  await existingUser.save();

  console.log(`Default admin updated: ${email}`);
};

seedAdmin()
  .then(async () => {
    await sequelize.close();
  })
  .catch(async (error: unknown) => {
    console.error("Failed to seed default admin", error);
    await sequelize.close();
    process.exitCode = 1;
  });