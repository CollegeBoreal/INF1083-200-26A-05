# BeautyBook
### A little time for you.

A beauty-appointment booking starter with a **real NativeScript 9 / TypeScript mobile client**, a **Python + SQLite backend**, and a separate responsive browser demo. Lavender, warm ivory, editorial typography, salon photography, and a matching native app icon.

> Development foundation, not a production salon service. Listings, ratings, distances, and addresses are demo content. Reservations persist in the local database, but do not book real businesses. No emails, payments, account recovery, or push notifications are configured.

## What works

- Discover four sample Toronto salons and 12 treatments.
- Search by salon, service, or neighbourhood; filter treatment categories.
- View salon details, prices in CAD, and service durations.
- Save favourite places locally on each device.
- Pick a date and an available time, enter contact details, and confirm a booking.
- View and cancel your own reservations.
- SQLite persistence, guest bearer sessions, server-side validation, and transaction-protected overlapping-booking prevention.
- Toronto-time scheduling, a 30-day booking window, 30-minute slot increments, 09:00–18:00 opening hours, and a 30-minute lead time.

## Project layout

```text
mobile/                 NativeScript app (native controls, not a WebView)
  app/main-page.xml     Native UI: discovery, favourites, booking flow, appointments
  app/main-page.ts      Shared observable view model and API client
  app/config.ts         HTTPS API base URL — configure before running on a device
  app/app.css           NativeScript styling
  app/images/           Bundled photography
  App_Resources/        iOS / Android manifests, icons, launch screen
backend/server.py       Standard-library Python API + browser demo file server
web/                    Standalone responsive browser client using the same API
tests/                 API integration and browser flow tests
```

## 1. Run the backend and browser demo

Requires **Python 3.10+** with IANA timezone data. On Windows, you may need `python -m pip install tzdata`.

```bash
cd BeautyBook
python3 backend/server.py
```

Open `http://localhost:8000`. No Python dependencies or database service are needed. The database is created automatically at `backend/beautybook.sqlite3`.

Optional configuration:

```bash
PORT=8080 BEAUTYBOOK_DB=/absolute/path/beautybook.sqlite3 python3 backend/server.py
```

The browser client uses same-origin `/api` URLs. Assets are bundled locally. Serve it through the backend rather than opening `index.html` directly. The Arena live preview is this browser client, **not an iOS or Android emulator**.

## 2. Run the NativeScript phone app

Requires Node.js compatible with NativeScript 9 (Node 22 LTS recommended), the NativeScript CLI, and the appropriate platform SDK. Android requires JDK / Android SDK; iOS requires macOS / Xcode and signing for a physical device.

```bash
npm install -g nativescript
cd mobile
npm ci
ns doctor
```

### Point the native app at your API

Edit `mobile/app/config.ts`:

```ts
export const API_BASE = 'https://your-backend.example.com';
```

Do **not** include `/api` or a trailing slash. The app adds `/api` to requests.

For development, expose port 8000 through an HTTPS tunnel or use a reachable HTTPS deployment. A physical device's `localhost` is the device itself. Both iOS ATS and Android cleartext protections remain enabled deliberately; use HTTPS rather than weakening production transport security.

The same backend serves both clients. Native HTTP requests do not require browser CORS. Guest sessions and saved places are separate per browser/app installation; they are not synced accounts.

Then:

```bash
ns run android
# On macOS with Xcode:
ns run ios
```

Release builds require your own signing and app-store setup:

```bash
ns build android --release   # supply your signing configuration
ns build ios --release      # macOS / provisioning required
```

No APK, IPA, or device-native execution is claimed here. Native TypeScript checking and XML validation were performed in this workspace; an Android/iOS SDK and simulator were not available for runtime verification. Test the native layout, bindings, accessibility, and date-picker behaviour on both platforms before release.

## API

All request and response bodies are JSON. Private endpoints require `Authorization: Bearer <guest-token>`.

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/health` | Health, timezone, currency |
| GET | `/api/salons` | Salon and service catalogue |
| POST | `/api/sessions` | Create a guest session; returns `token` |
| GET | `/api/availability?salon=1&service=1&date=2026-12-03` | Available ISO-8601 start times; use a date within the next 30 days |
| GET | `/api/bookings` | This guest's reservations |
| POST | `/api/bookings` | Reserve an available time |
| DELETE | `/api/bookings/{id}` | Cancel this guest's reservation |

Example booking body (replace the timestamp with one returned by availability):

```json
{
  "salon_id": 1,
  "service_id": 1,
  "starts_at": "2026-12-03T10:00:00-05:00",
  "name": "Taylor Example",
  "email": "taylor@example.com"
}
```

Prices are integer cents in the catalogue. Bookings reference immutable demo services; a production system should snapshot price and treatment details on booking. `BEGIN IMMEDIATE` serializes availability checks and inserts, protecting against concurrent conflicting reservations. Each salon currently has **one shared appointment resource**, not separate staff calendars.

## Verification

```bash
# Six API integration tests, using a temporary isolated SQLite database
python3 -m unittest discover -s tests -v

# Native source type checking
cd mobile && npm ci && npm run typecheck

# Browser end-to-end tests (run the backend in another terminal first)
cd ..
npm ci
npx playwright install --with-deps chromium
npm run test:browser
```

API tests cover catalogue retrieval, session ownership, cancellation and slot reopening, concurrent conflict prevention, invalid input, duration overlaps, and persistence across database reinitialization. The browser test exercises saved places, booking confirmation, cancellation, console errors, and horizontal overflow at a 390px viewport. Screenshots are generated as `desktop-preview.png` and `mobile-web-preview.png`.

## Before going live

- Replace guest bearer sessions with proper authentication, expiry/revocation, recovery, and secure Keychain/Keystore storage. Demo mobile tokens currently use NativeScript ApplicationSettings; browser tokens use localStorage. Anyone with that token can access the corresponding guest bookings.
- Put a production web/API server behind HTTPS; Python's built-in HTTP server is for development, not Internet-scale deployment. Add request limits, rate limiting, structured logging, monitoring, and database backups.
- Add salon onboarding, staff/resource calendars, opening hours, holidays, pricing snapshots, configurable taxes, cancellation rules, and a salon management interface.
- Add an email provider / push provider and real payment integration only if required. Do not imply confirmation emails were sent before those integrations exist.
- Add privacy and consent flows, data-retention/deletion policies, security review, accessibility testing, and iOS/Android runtime tests.
- Replace sample businesses and illustrative reviews; verify rights and permissions for marketing images before commercial release.

## Photography

Bundled demo photos from Unsplash image URLs, used for visual prototyping:

- `https://images.unsplash.com/photo-1562322140-8baeececf3df` — hero styling scene
- `https://images.unsplash.com/photo-1600948836101-f9ffda59d250` — salon interior
- `https://images.unsplash.com/photo-1604654894610-df63bc536371` — manicure
- `https://images.unsplash.com/photo-1540555700478-4be289fbecef` — spa still life
- `https://images.unsplash.com/photo-1570172619644-dfd03ed5d881` — skincare
