# Finance Tracker API

Node.js + Express + TypeScript API scaffold. PostgreSQL access is modeled with Prisma.

## Setup

1. Install Node.js 20 or later.
2. Copy .env.example to .env and set a local PostgreSQL connection string.
3. Install dependencies: npm install.
4. Generate Prisma Client: npm run prisma:generate.
5. Apply the initial schema in a development database: npm run prisma:migrate.
6. Start the API: npm run dev.

Health check: GET /api/health.

This is a foundation only. Financial endpoints must not be exposed until Firebase ID-token verification, authorization, validation, and ownership checks are implemented.
