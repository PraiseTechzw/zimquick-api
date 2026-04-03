# ZimQuick API

Production backend for ZimQuick, a Zimbabwe-focused Android USSD utility app.

This backend is the control plane for authentication, user profile management, device registration, contacts, bundle catalog sync, transaction intent logging, activity history, settings, telemetry ingestion, and admin analytics.

The backend does not execute USSD. USSD execution happens on the Android device.

## What This Backend Does

- Authenticates users with email and password.
- Issues JWT access and refresh tokens with rotation.
- Stores user profile, device, contacts, settings, and history data.
- Publishes and manages a server-side bundles catalog.
- Records transaction intents before the Android app performs USSD flows.
- Ingests telemetry and error events from the client app.
- Exposes admin reporting endpoints for usage and reliability analysis.
- Runs maintenance jobs for token cleanup, timeout handling, and telemetry summaries.

## Technology Stack

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- Drizzle ORM
- Redis
- JWT authentication
- Zod validation
- Pino logging
- Helmet
- CORS
- dotenv
- bcrypt
- node-cron

## Repository Structure

- `src/app.ts`: Express app setup and middleware registration.
- `src/server.ts`: Process bootstrap and runtime startup.
- `src/config`: Environment, logging, CORS, and JWT config.
- `src/db`: Database connection, schema, and migrations.
- `src/lib`: Shared infrastructure clients.
- `src/middleware`: Auth, validation, logging, rate limiting, and error handling.
- `src/modules/auth`: Register, login, refresh, logout, password reset, and password change.
- `src/modules/users`: Profile fetch and profile update.
- `src/modules/devices`: Android device registration and management.
- `src/modules/contacts`: Frequent recipient management.
- `src/modules/bundles`: Bundle catalog for public and admin use.
- `src/modules/transactions`: Transaction intent lifecycle.
- `src/modules/activity`: Dashboard activity feed.
- `src/modules/settings`: Per-user app settings.
- `src/modules/telemetry`: Crash, error, and performance ingestion.
- `src/modules/admin`: Dashboard and reporting endpoints.
- `src/jobs`: Scheduled maintenance jobs.
- `src/scripts`: Seed scripts.
- `postman`: Collection and environment files.

## Core Architectural Rules

- The backend does not execute USSD commands.
- The backend stores transaction intents only.
- The Android client performs the actual USSD flow.
- Every module is split into route, controller, service, validation, and repository layers where appropriate.
- Responses use a consistent JSON envelope.
- User data access is protected by ownership checks.
- Admin-only endpoints use role-based access control.

## API Conventions

Base path:

- `http://localhost:4000/api/v1`

Success response shape:

```json
{
  "success": true,
  "message": "...",
  "data": {},
  "meta": {}
}
```

Error response shape:

```json
{
  "success": false,
  "message": "...",
  "data": null
}
```

Status codes used in the API:

- `200` for successful reads and updates.
- `201` for successful creation.
- `400` for bad requests.
- `401` for unauthorized access.
- `403` for forbidden access.
- `404` for missing records.
- `409` for conflicts.
- `422` for validation errors.
- `500` for unexpected server errors.

## Authentication Flow

- Register with email, full name, optional phone number, and password.
- Log in with email and password.
- Receive an access token and refresh token.
- Use the access token for protected routes.
- Use the refresh token to rotate tokens.
- Log out to revoke the current refresh token.
- Change password from an authenticated session.
- Use forgot password and reset password for recovery.

Password rules:

- Minimum 8 characters.
- Must include uppercase, lowercase, number, and symbol.

## Environment Variables

The project validates environment variables at startup.

Required variables:

- `NODE_ENV`
- `PORT`
- `DATABASE_URL`
- `REDIS_URL`
- `JWT_ACCESS_SECRET`
- `JWT_REFRESH_SECRET`
- `JWT_ACCESS_EXPIRES_IN`
- `JWT_REFRESH_EXPIRES_IN`
- `CORS_ORIGINS`
- `LOG_LEVEL`
- `BCRYPT_SALT_ROUNDS`
- `REQUEST_BODY_LIMIT`
- `DEFAULT_COUNTRY`

Current local example:

```env
NODE_ENV=development
PORT=4000
DATABASE_URL=postgresql://neondb_owner:npg_Z9cG6EwNsKfM@ep-lively-cell-amvgjq5q-pooler.c-5.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
REDIS_URL=redis://localhost:6379
JWT_ACCESS_SECRET=7d8f2c4a1b6e9f0d5c3a7e1f9b8c6d4e7a1f0c3b5d9e2a6c8f1b4d7e9a2c6f8
JWT_REFRESH_SECRET=4f7a1c9e2d6b8f0a3c5e7d9b1f4a6c8e2d7f9a1b3c5e8d0f2a4c6e8b1d3f7a9
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=30d
CORS_ORIGINS=http://localhost:3000,http://localhost:5173,http://localhost:8081
LOG_LEVEL=info
BCRYPT_SALT_ROUNDS=12
REQUEST_BODY_LIMIT=1mb
DEFAULT_COUNTRY=Zimbabwe
```

## Local Setup

Docker is optional. The project runs with a local Node.js toolchain and a reachable PostgreSQL database.

1. Install Node.js 20 or newer.
2. Install dependencies with `npm install`.
3. Copy `.env.example` to `.env` if you need a fresh template.
4. Set `DATABASE_URL` to a reachable PostgreSQL database.
5. Set `REDIS_URL` to a reachable Redis instance or keep it pointing to localhost if Redis is available.
6. Run migrations with `npm run db:migrate`.
7. Seed bundles with `npm run seed`.
8. Start the backend with `npm run dev`.

If you do not have local PostgreSQL or Redis, you can use a remote PostgreSQL URL and leave Redis unused for development. The server bootstraps without hard failing on missing Redis, but database-backed routes still require a reachable PostgreSQL database.

## Scripts

- `npm run dev`: Start the development server with watch mode.
- `npm run build`: Compile TypeScript.
- `npm run start`: Start the compiled server.
- `npm run db:generate`: Generate Drizzle migrations from the schema.
- `npm run db:migrate`: Apply migrations.
- `npm run db:push`: Push schema changes directly.
- `npm run db:studio`: Open Drizzle Studio.
- `npm run seed`: Seed sample bundles.

## Database Design

Drizzle schema tables:

- `users`
- `refresh_tokens`
- `password_reset_tokens`
- `devices`
- `contacts`
- `bundles`
- `transaction_intents`
- `activity_logs`
- `user_settings`
- `telemetry_events`
- `audit_logs`

Important design characteristics:

- Primary keys use UUIDs.
- Foreign keys enforce relational integrity.
- Unique constraints protect email, phone, and token values.
- Indexes support activity history, transaction history, bundle lookups, and telemetry filtering.
- Enums keep operation, status, bundle type, role, and severity values constrained.
- JSONB fields store flexible metadata for transaction intents and telemetry events.

## Module Overview

### Auth

Endpoints:

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`
- `POST /auth/logout`
- `GET /auth/me`
- `POST /auth/change-password`
- `POST /auth/forgot-password`
- `POST /auth/reset-password`

Behavior:

- Hashes passwords with bcrypt.
- Issues access and refresh JWTs.
- Rotates refresh tokens.
- Tracks token version for invalidation.
- Writes audit logs for sensitive events.

### Users

Endpoints:

- `GET /users/me`
- `PATCH /users/me`

Behavior:

- Returns the authenticated user's profile.
- Updates profile fields such as full name, phone number, country, preferred currency, and avatar URL.

### Devices

Endpoints:

- `POST /devices`
- `GET /devices`
- `PATCH /devices/:id`
- `DELETE /devices/:id`

Behavior:

- Registers Android devices per user.
- Stores manufacturer, model, Android version, app version, SIM count, active SIM slot, and push token.
- Supports device revocation.

### Contacts

Endpoints:

- `POST /contacts`
- `GET /contacts`
- `GET /contacts/recent?limit=10`
- `PATCH /contacts/:id`
- `PATCH /contacts/:id/favorite`
- `DELETE /contacts/:id`

Behavior:

- Stores frequent recipient contacts.
- Supports favorite marking.
- Provides a recent contact feed.

### Bundles

Endpoints:

- `GET /bundles/public?operator=Econet&type=daily`
- `GET /bundles/admin`
- `POST /bundles/admin`
- `PATCH /bundles/admin/:id`
- `DELETE /bundles/admin/:id`

Behavior:

- Serves a server-managed airtime and data bundle catalog.
- Supports operator and bundle-type filtering.
- Supports admin create, update, and disable operations.

### Transactions

Endpoints:

- `POST /transactions`
- `GET /transactions?page=1&limit=20`
- `GET /transactions/:id`
- `PATCH /transactions/:id/status`
- `POST /transactions/:id/retry`

Behavior:

- Stores transaction intents before USSD execution.
- Tracks lifecycle states such as pending, initiated, success, failed, cancelled, and timeout.
- Supports retry by creating a new intent, not mutating the old one.

### Activity

Endpoints:

- `GET /activity?page=1&limit=20`

Behavior:

- Stores human-readable dashboard actions.
- Captures events such as login, password change, transaction result, and device registration.

### Settings

Endpoints:

- `GET /settings`
- `PATCH /settings`

Behavior:

- Stores per-user app preferences.
- Supports dark mode, notifications, biometric toggle, default SIM slot, preferred operator, low data mode, language, and quick actions order.

### Telemetry

Endpoints:

- `POST /telemetry/ingest`
- `GET /telemetry/admin?page=1&limit=20&severity=error`

Behavior:

- Accepts crash events, API errors, USSD failure reasons, timeout events, screen performance telemetry, and diagnostics.
- Supports admin filtering by event type, severity, user, and device.

### Admin

Endpoints:

- `GET /admin/summary`
- `GET /admin/transactions/volume`
- `GET /admin/transactions/failure-rate`
- `GET /admin/operators/top`
- `GET /admin/failures/reasons`
- `GET /admin/bundles/usage`
- `GET /admin/users/active`

Behavior:

- Restricted to admin role.
- Returns dashboard metrics, transaction summaries, failure data, bundle usage, and active user counts.

## Validation And Security

- Zod validates request bodies, query strings, and route params.
- Helmet secures HTTP headers.
- CORS is configurable through `CORS_ORIGINS`.
- Rate limiting protects auth and general API traffic.
- JWT secrets are validated at startup.
- Ownership checks prevent cross-user data access.
- Role checks protect admin routes.
- Request body size is limited.

## Logging And Observability

- Pino logs request and application events.
- Server startup and database connection status are logged.
- Auth events are written to audit logs.
- Validation and server errors are centralized in the error middleware.
- Unhandled exceptions and promise rejections are logged.
- Transaction intent lifecycle events are recorded in activity logs.

## Background Jobs

Scheduled jobs include:

- Delete expired refresh tokens.
- Mark long-pending transaction intents as timeout.
- Summarize telemetry metrics daily.

The jobs are guarded so they do not crash the process if the schema has not yet been migrated.

## Postman Assets

Included files:

- [postman/ZimQuick.postman_collection.json](postman/ZimQuick.postman_collection.json)
- [postman/ZimQuick.postman_environment.json](postman/ZimQuick.postman_environment.json)
- [POSTMAN_ENDPOINTS.md](POSTMAN_ENDPOINTS.md)

Import order:

1. Import the environment.
2. Import the collection.
3. Select the `ZimQuick Local` environment.
4. Set `accessToken`, `refreshToken`, and record IDs after creating test data.

## Troubleshooting

- If `npm run db:migrate` fails, verify that `DATABASE_URL` points to a reachable PostgreSQL instance.
- If Redis is unavailable, the API can still boot, but Redis-backed features should be considered degraded.
- If a protected endpoint returns `401`, make sure the bearer token is present and not expired.
- If a route returns `404`, confirm the resource ID belongs to the authenticated user.
- If cron jobs log table errors, run migrations first.

## Production Notes

- Use a real PostgreSQL instance with backups and connection pooling.
- Use a strong JWT secret in production.
- Use HTTPS behind a reverse proxy.
- Store environment variables outside the repository.
- Rotate secrets periodically.
- Monitor telemetry and audit logs for suspicious behavior.

## Non-Goals

- The backend does not execute USSD.
- The backend does not charge payments.
- The backend does not hold a wallet ledger.
- The backend does not perform financial settlement.
- The backend does not include chat or AI features.
- The backend does not split into microservices.
