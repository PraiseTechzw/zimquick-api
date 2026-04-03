# ZimQuick API Postman Pack

Base URL: `/api/v1`

Import these files from the `postman/` folder:

- [Collection](postman/ZimQuick.postman_collection.json)
- [Environment](postman/ZimQuick.postman_environment.json)

## Import Order

1. Import the environment first.
2. Import the collection second.
3. Select the `ZimQuick Local` environment in Postman.
4. Update `accessToken`, `refreshToken`, and the resource IDs after creating records.

## Environment Variables

- `baseUrl`: `http://localhost:4000/api/v1`
- `accessToken`: bearer token returned by login or refresh
- `refreshToken`: refresh token returned by login or refresh
- `resetToken`: token returned by forgot password flow
- `resetOtp`: OTP returned by forgot password flow
- `deviceId`: UUID or device identifier used in your requests
- `bundleId`: bundle UUID
- `contactId`: contact UUID
- `transactionId`: transaction intent UUID

## Auth Flow

1. Register a user with `POST /auth/register`.
2. Log in with `POST /auth/login`.
3. Save the returned `accessToken` and `refreshToken` into the environment.
4. Use `refreshToken` with `POST /auth/refresh` when the access token expires.
5. Use `POST /auth/logout` to revoke the refresh token.

## Endpoint Map

### Auth

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`
- `POST /auth/logout`
- `GET /auth/me`
- `POST /auth/change-password`
- `POST /auth/forgot-password`
- `POST /auth/reset-password`

### Users

- `GET /users/me`
- `PATCH /users/me`

### Devices

- `POST /devices`
- `GET /devices`
- `PATCH /devices/:id`
- `DELETE /devices/:id`

### Contacts

- `POST /contacts`
- `GET /contacts`
- `GET /contacts/recent?limit=10`
- `PATCH /contacts/:id`
- `PATCH /contacts/:id/favorite`
- `DELETE /contacts/:id`

### Bundles

- `GET /bundles/public?operator=Econet&type=daily`
- `GET /bundles/admin`
- `POST /bundles/admin`
- `PATCH /bundles/admin/:id`
- `DELETE /bundles/admin/:id`

### Transactions

- `POST /transactions`
- `GET /transactions?page=1&limit=20`
- `GET /transactions/:id`
- `PATCH /transactions/:id/status`
- `POST /transactions/:id/retry`

### Activity

- `GET /activity?page=1&limit=20`

### Settings

- `GET /settings`
- `PATCH /settings`

### Telemetry

- `POST /telemetry/ingest`
- `GET /telemetry/admin?page=1&limit=20&severity=error`

### Admin

- `GET /admin/summary`
- `GET /admin/transactions/volume`
- `GET /admin/transactions/failure-rate`
- `GET /admin/operators/top`
- `GET /admin/failures/reasons`
- `GET /admin/bundles/usage`
- `GET /admin/users/active`

## Sample Headers

- `Content-Type: application/json`
- `Authorization: Bearer {{accessToken}}`

## Notes

- The backend does not execute USSD.
- Transaction intents are control-plane records only.
- Admin endpoints require a user with the `admin` role.
- Some routes require a running PostgreSQL instance for real data persistence.
