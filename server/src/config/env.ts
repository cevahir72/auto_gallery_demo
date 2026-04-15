import dotenv from "dotenv";

dotenv.config();

const requiredVariables = [
  "NODE_ENV",
  "PORT",
  "DATABASE_URL",
  "CORS_ORIGIN",
  "JWT_SECRET",
  "CLOUDINARY_CLOUD_NAME",
  "CLOUDINARY_API_KEY",
  "CLOUDINARY_API_SECRET",
] as const;

type RequiredVariable = (typeof requiredVariables)[number];

const missingVariables = requiredVariables.filter((variable) => !process.env[variable]);

if (missingVariables.length > 0) {
  throw new Error(
    `Missing required environment variables: ${missingVariables.join(", ")}`,
  );
}

const getVariable = (name: RequiredVariable) => process.env[name] as string;

export const env = {
  nodeEnv: getVariable("NODE_ENV"),
  port: Number.parseInt(getVariable("PORT"), 10),
  databaseUrl: getVariable("DATABASE_URL"),
  corsOrigin: getVariable("CORS_ORIGIN"),
  jwtSecret: getVariable("JWT_SECRET"),
  cloudinaryCloudName: getVariable("CLOUDINARY_CLOUD_NAME"),
  cloudinaryApiKey: getVariable("CLOUDINARY_API_KEY"),
  cloudinaryApiSecret: getVariable("CLOUDINARY_API_SECRET"),
  defaultAdminEmail: process.env.DEFAULT_ADMIN_EMAIL ?? "admin@autogallery.local",
  defaultAdminPassword: process.env.DEFAULT_ADMIN_PASSWORD ?? "Admin12345!",
};