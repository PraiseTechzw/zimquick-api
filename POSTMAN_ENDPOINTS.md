# ZimQuick API Endpoint Summary

Base URL: `/api/v1`

## Auth
- POST `/auth/register`
- POST `/auth/login`
- POST `/auth/refresh`
- POST `/auth/logout`
- GET `/auth/me`
- POST `/auth/change-password`
- POST `/auth/forgot-password`
- POST `/auth/reset-password`

## Users
- GET `/users/me`
- PATCH `/users/me`

## Devices
- POST `/devices`
- GET `/devices`
- PATCH `/devices/:id`
- DELETE `/devices/:id`

## Contacts
- POST `/contacts`
- GET `/contacts`
- GET `/contacts/recent?limit=10`
- PATCH `/contacts/:id`
- PATCH `/contacts/:id/favorite`
- DELETE `/contacts/:id`

## Bundles
- GET `/bundles/public?operator=Econet&type=daily`
- GET `/bundles/admin`
- POST `/bundles/admin`
- PATCH `/bundles/admin/:id`
- DELETE `/bundles/admin/:id`

## Transactions
- POST `/transactions`
- GET `/transactions?page=1&limit=20`
- GET `/transactions/:id`
- PATCH `/transactions/:id/status`
- POST `/transactions/:id/retry`

## Activity
- GET `/activity?page=1&limit=20`

## Settings
- GET `/settings`
- PATCH `/settings`

## Telemetry
- POST `/telemetry/ingest`
- GET `/telemetry/admin?page=1&limit=20&severity=error`

## Admin
- GET `/admin/summary`
- GET `/admin/transactions/volume`
- GET `/admin/transactions/failure-rate`
- GET `/admin/operators/top`
- GET `/admin/failures/reasons`
- GET `/admin/bundles/usage`
- GET `/admin/users/active`
