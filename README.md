# ZimQuick API

Production-grade backend for ZimQuick, a Zimbabwe-focused Android USSD utility app. This backend is the control plane for authentication, profile/device/contact management, bundle catalog sync, transaction intent logging, telemetry ingestion, activity history, and admin analytics.

## Core Principle

The backend never executes USSD commands. USSD execution remains on Android devices.

## Stack

- Node.js + Express + TypeScript
- PostgreSQL + Drizzle ORM
- Redis (cache/rate-limiting support)
- JWT access/refresh tokens (rotation)
- Zod validation
- Pino logging
- Helmet + CORS + rate limits
- node-cron scheduled maintenance

## Setup

1. Copy `.env.example` to `.env` and set strong secrets.
2. Start infra:
   - `docker compose up -d postgres redis`
3. Install dependencies:
   - `npm install`
4. Generate migrations:
   - `npm run db:generate`
5. Apply migrations:
   - `npm run db:migrate`
6. Seed bundles:
   - `npm run seed`
7. Run API:
   - `npm run dev`

## API Base

- `http://localhost:4000/api/v1`

## Security

- Environment variables validated at boot
- Strong password rules
- Refresh token rotation + server-side revocation table
- Role-based access control for admin endpoints
- Ownership checks in user-scoped resources
- Centralized error handling and consistent response envelopes

## Scripts

- `npm run dev`
- `npm run build`
- `npm run start`
- `npm run db:generate`
- `npm run db:migrate`
- `npm run db:push`
- `npm run db:studio`
- `npm run seed`

## Deliverables Included

- Modular layered architecture by domain module
- Full Drizzle schema with enums/indexes/relations
- Background jobs for refresh token cleanup, transaction timeout, telemetry summary
- Dockerized app + PostgreSQL + Redis
- Postman-ready API endpoint summary in `POSTMAN_ENDPOINTS.md`
