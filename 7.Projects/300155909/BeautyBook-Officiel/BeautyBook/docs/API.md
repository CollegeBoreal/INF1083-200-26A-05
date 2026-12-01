# API reference

[← Back to README](../README.md)

## Conventions

- Local development base URL: `http://localhost:8000/api`.
- Native devices should use a reachable HTTPS deployment or development tunnel.
- Bodies and responses use JSON; send `Content-Type: application/json` with JSON request bodies.
- Booking timestamps are ISO 8601 strings with a timezone offset.
- Catalogue prices are integer CAD cents: `8500` means CAD 85.00.
- Sample IDs and dates below are illustrative. Use actual response IDs and an eligible current date.

### Guest authorization

Create a guest session, then send its token on private endpoints:

```http
Authorization: Bearer <token returned by POST /sessions>
```

Treat the token as a credential. There is currently no refresh, expiry, logout/revocation endpoint, or account recovery.

## Endpoint summary

| Method | Path | Guest token | Success |
| --- | --- | --- | --- |
| GET | `/health` | No | `200` |
| GET | `/salons` | No | `200` |
| POST | `/sessions` | No | `201` |
| GET | `/availability` | No | `200` |
| GET | `/bookings` | Yes | `200` |
| POST | `/bookings` | Yes | `201` |
| DELETE | `/bookings/{id}` | Yes | `200` |

## GET /health

Returns the API's status and scheduling defaults.

```json
{
  "ok": true,
  "timezone": "America/Toronto",
  "currency": "CAD"
}
```

This is a basic application response, not a comprehensive database-readiness probe.

## GET /salons

Returns all sample salons and embedded services. Search and category filtering are performed by the clients; server-side pagination and filters are not implemented.

Response excerpt; additional salon fields and catalogue entries are omitted here:

```json
{
  "salons": [
    {
      "id": 1,
      "name": "The Good Hair Studio",
      "category": "Hair",
      "rating": 4.9,
      "reviews": 128,
      "address": "124 Ossington Avenue, Toronto",
      "area": "Ossington",
      "distance": "1.2 km",
      "image": "salon1",
      "tag": "Community favourite",
      "description": "Good hair. Good energy. A light-filled neighbourhood studio for effortlessly beautiful cuts and colour.",
      "services": [
        {
          "id": 1,
          "name": "Signature cut & style",
          "duration": 60,
          "price": 8500
        }
      ]
    }
  ]
}
```

`duration` is in minutes. `image` is an asset key, not a remote image URL. Distances and review counts are illustrative, not live location or review data.

## POST /sessions

Creates a guest identity. No profile or password is required.

Request body:

```json
{}
```

Response, `201 Created`:

```json
{
  "token": "<server-generated UUID>"
}
```

The token remains valid while its row exists in the database.

## GET /availability

Required query parameters:

| Parameter | Type | Meaning |
| --- | --- | --- |
| `salon` | Integer | Catalogue salon ID |
| `service` | Integer | Service ID belonging to that salon |
| `date` | `YYYY-MM-DD` | Toronto calendar date within the booking window |

Example route:

```http
GET /api/availability?salon=1&service=1&date=2026-12-03
```

Illustrative response:

```json
{
  "slots": [
    "2026-12-03T09:00:00-05:00",
    "2026-12-03T09:30:00-05:00"
  ]
}
```

An empty array is a valid result. Dates outside the supported window or invalid service selections return `400`.

Availability respects service duration, opening hours, the lead-time window, and overlapping confirmed reservations. These are candidate starts, not temporary holds. The server re-checks availability when a booking is submitted.

## POST /bookings

Requires a guest token.

```json
{
  "salon_id": 1,
  "service_id": 1,
  "starts_at": "2026-12-03T09:00:00-05:00",
  "name": "Taylor Example",
  "email": "taylor@example.com"
}
```

| Field | Requirement |
| --- | --- |
| `salon_id` | Valid catalogue salon ID |
| `service_id` | Valid service ID belonging to the salon |
| `starts_at` | Exact timestamp returned by `/availability`; do not reformat it |
| `name` | 2–100 characters after trimming |
| `email` | Basic email syntax; no more than 254 characters |

Response, `201 Created`:

```json
{
  "id": "<server-generated booking UUID>",
  "status": "confirmed"
}
```

If another request reserves the same resource first, the server returns `409`. Refresh availability and let the user choose another time. There is no idempotency-key mechanism; after a network interruption, check the guest's bookings before retrying blindly.

The endpoint does not take a payment, contact a real salon, or send a confirmation email.

## GET /bookings

Requires a guest token. Returns that guest's reservations ordered by start time, including cancelled reservations.

```json
{
  "bookings": [
    {
      "id": "<booking UUID>",
      "session_id": "<guest token>",
      "salon_id": 1,
      "service_id": 1,
      "starts_at": "2026-12-03T09:00:00-05:00",
      "ends_at": "2026-12-03T10:00:00-05:00",
      "name": "Taylor Example",
      "email": "taylor@example.com",
      "status": "confirmed",
      "created_at": "2026-12-01T15:00:00-05:00"
    }
  ]
}
```

An empty guest history returns `{"bookings": []}`. The current response includes contact information and `session_id`; avoid logging or sharing it. A production API should use explicit response serializers and omit unnecessary credential-bearing fields.

## DELETE /bookings/{id}

Requires the guest token that owns the booking. Soft-cancels a confirmed reservation.

```http
DELETE /api/bookings/<actual booking ID>
```

Response:

```json
{"ok": true}
```

Unknown IDs, another guest's reservation, and already-cancelled reservations return `404`. Repeating cancellation is therefore not currently an idempotent `200` operation.

Clients hide cancellation for past bookings, but the server does not enforce a future-only cancellation cutoff. Add an explicit backend policy before production.

## Errors

Typical error shape:

```json
{
  "error": "That time is no longer available. Please choose another."
}
```

| Status | Typical meaning | Client action |
| --- | --- | --- |
| `400` | Invalid date, service, contact field, or JSON body | Correct the input |
| `401` | Missing or unknown guest token | Re-establish guest access; do not imply old history is recoverable |
| `404` | Unknown route or reservation unavailable to this guest | Refresh the relevant state |
| `409` | Requested time no longer available | Reload slots |
| `503` | Database operation failed | Show a retryable failure; avoid blind duplicate submissions |

The development implementation is not a complete schema-validation framework. Unexpected malformed HTTP traffic is not guaranteed to return this JSON shape. Harden request parsing and operational error handling before exposing the API publicly.

## Manual smoke test

Run these in a local development shell with the backend active:

```bash
curl http://localhost:8000/api/health
curl http://localhost:8000/api/salons
curl -X POST http://localhost:8000/api/sessions \
  -H 'Content-Type: application/json' \
  -d '{}'
```

Use only fictional contact details in test requests. Never commit session tokens or real reservation responses to GitHub.
