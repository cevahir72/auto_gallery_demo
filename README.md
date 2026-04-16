# Auto Gallery Demo Monorepo

This repository is prepared as a scalable full-stack monorepo.

## Structure

```text
.
|- client/   # Next.js 16, App Router, TypeScript, Tailwind CSS
|- server/   # Express.js, Sequelize, PostgreSQL, TypeScript, ES Modules
```

## Workspace Scripts

```bash
npm run dev
npm run dev:client
npm run dev:server
npm run build
npm run lint
npm run migrate --workspace server
npm run migrate:down --workspace server
npm run seed --workspace server
npm run seed:admin --workspace server
```

## Environment Files

Client environment variables live in `client/.env.local`.

Server environment variables live in `server/.env`.

Example files are included in both workspaces as `.env.example`.

Admin authentication uses `JWT_SECRET`, and the default admin seed uses `DEFAULT_ADMIN_EMAIL` and `DEFAULT_ADMIN_PASSWORD`.

The full inventory seed is available through `npm run seed --workspace server` and creates the default admin plus initial car models, cars, attributes, and pictures.

Car image uploads use Cloudinary via `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`.

The contact form API is available at `POST /api/v1/contact` and stores submissions in the `customers` table. A placeholder notification service is included for future Nodemailer integration.

## Backend Architecture

The backend uses a clean, layered structure:

```text
server/src/
|- config/
|- infrastructure/
|  |- database/
|     |- migrations/
|     |- models/
|- modules/
|  |- attributes/
|  |- car-models/
|  |- cars/
|  |- customers/
|  |- health/
|  |- pictures/
|  |- users/
|     |- controllers/
|     |- models/
|     |- routes/
|     |- services/
|- shared/
```

The Sequelize setup includes model definitions, associations, timestamped tables, password hashing for users, and an initial PostgreSQL migration. Business endpoints beyond the health check are still intentionally absent.
