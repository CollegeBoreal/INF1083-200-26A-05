# Architecture

[← Back to README](../README.md)

## System overview

```mermaid
flowchart LR
    Mobile[NativeScript iOS / Android] -->|HTTPS JSON requests| API[Python API]
    Browser[Responsive browser demo] -->|Same-origin /api requests| API
    API --> Database[(SQLite)]
    API --> Catalogue[In-code demo catalogue]
    API --> Assets[Browser files and assets]
```

Both clients share the same API contract. The browser demo is a separate implementation, not the native application's rendering layer.

## Components

### Native mobile client

- Entry point: `mobile/app/app.ts`.
- View: `mobile/app/main-page.xml`.
- State and event handlers: `mobile/app/main-page.ts`.
- Presentation: `mobile/app/app.css`.
- API origin: `mobile/app/config.ts`.

The starter uses one page with observable state and visibility-driven sections for discovery, saved places, appointments, salon details, time selection, customer details, and confirmation. NativeScript `Http` performs API requests. Images are bundled for local display.

This compact structure is appropriate for a prototype. A larger application should separate screen view models, API services, domain types, navigation, and persistence adapters.

### Browser client

`web/index.html`, `web/style.css`, and `web/app.js` implement the responsive experience. API requests use relative `/api` routes so the development server and proxied preview share one origin.

Saved places and the guest token are stored in `localStorage`. Neither is a synchronized user profile.

### API and file server

`backend/server.py` contains:

- Sample salon and treatment data.
- SQLite schema initialization.
- Guest-session creation and ownership checks.
- Availability calculation.
- Booking insertion, listing, and cancellation.
- Static serving of the `web/` directory.

The development server uses `ThreadingHTTPServer`. Each request opens its own SQLite connection with a ten-second busy timeout and foreign-key enforcement.

### SQLite persistence

Database initialization enables WAL mode and creates two tables:

| Table | Key fields | Purpose |
| --- | --- | --- |
| `sessions` | `id`, `created_at` | Guest bearer identities |
| `bookings` | `id`, `session_id`, `salon_id`, `service_id`, `starts_at`, `ends_at`, `name`, `email`, `status`, `created_at` | Reservations and ownership |

`bookings.session_id` references `sessions.id`. A scheduling index covers salon, start, end, and status. Salon and treatment IDs reference the in-code catalogue; they are not database foreign keys.

No migration framework, account table, staff table, payment table, or notification queue is included. Service prices are read from the catalogue rather than snapshotted on each booking.

## Identity and local state

| Data | Browser | Native app | Backend |
| --- | --- | --- | --- |
| Guest bearer token | `localStorage` | `ApplicationSettings` | `sessions` table |
| Saved salon IDs | `localStorage` | `ApplicationSettings` | Not stored |
| Reservations | Fetched through API | Fetched through API | `bookings` table |

Guest tokens do not expire automatically in this implementation. The API's unauthorized message mentions expiry, but there is no time-based expiry policy. Deleting the database invalidates existing guest tokens; deleting client storage loses access to the corresponding guest history. There is no recovery or cross-device sign-in.

## Reservation lifecycle

1. The client loads `/api/salons` and obtains or reuses a guest session.
2. The user chooses a salon and treatment.
3. The client requests `/api/availability` for the selected date.
4. The API generates eligible slots and removes those overlapping confirmed reservations.
5. The client submits contact details and the exact returned timestamp.
6. The API opens a `BEGIN IMMEDIATE` transaction, checks availability again, and inserts a confirmed reservation.
7. The client reloads the guest's reservations.
8. Cancellation updates status to `cancelled`, releasing capacity for future availability queries.

### Conflict protection

Availability displayed on screen is advisory until reservation creation succeeds. Booking creation re-checks under a SQLite write lock so simultaneous conflicting requests cannot both reserve the same resource through this endpoint.

Intervals overlap when:

```text
requested_start < existing_end
AND
requested_end > existing_start
```

Back-to-back treatments are allowed. All confirmed bookings for a salon share one resource, regardless of service. This is conservative and does not model multi-staff salon capacity.

## Scheduling rules

| Rule | Current implementation |
| --- | --- |
| Timezone | `America/Toronto`, including timezone offset changes |
| Booking window | Today through 30 days ahead, inclusive |
| Hours | 09:00–18:00 every day |
| Slot increments | 30 minutes |
| Lead time | Start must be more than 30 minutes after the current time |
| Duration | Selected service's catalogue duration |
| Capacity | One simultaneous reservation per salon |
| Currency | CAD, stored as integer cents in the catalogue |

No holidays, per-day opening hours, staff breaks, buffers, or configurable cancellation policy are implemented.

## Validation and trust boundaries

The server validates service membership, customer name length, basic email syntax, date range, and slot availability. Booking ownership is enforced using the bearer token. SQL statements use bound parameters for client-provided values.

These controls are a foundation, not a complete security model. The project lacks rate limiting, robust identity management, hardened production HTTP handling, audit trails, and comprehensive request-schema validation. See [Security](../SECURITY.md).

## Deployment boundary

The current executable combines API and static-file serving for local convenience. A production deployment should introduce a production-grade application server, HTTPS termination, controlled configuration, managed backups, monitoring, and a reviewed database migration strategy.

For multiple application instances or more complex resource allocation, reassess persistence and concurrency requirements rather than copying the local SQLite deployment unchanged.
