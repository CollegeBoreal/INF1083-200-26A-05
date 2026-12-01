#300155909
<div align="center">

# BeautyBook

### A little time for you.

Discover beauty spaces. Find your treatment. Make time for yourself.

**NativeScript 9 · TypeScript · Python · SQLite**

[Getting started](docs/GETTING_STARTED.md) · [Architecture](docs/ARCHITECTURE.md) · [API reference](docs/API.md) · [Roadmap](docs/ROADMAP.md)

</div>

---

## Overview

BeautyBook is a beauty-appointment booking starter built around a simple experience: discover a salon, choose a treatment, and reserve a time.

The project includes a **native iOS/Android client built with NativeScript**, a **Python API with SQLite persistence**, and a **responsive browser demo** that uses the same backend. Its visual identity combines soft lavender, warm neutrals, salon photography, and editorial typography.

> **Project status:** development prototype with a working backend. Businesses, ratings, addresses, and distances are sample content. Demo reservations do not book real salons. Payments and email notifications are not enabled.

## Preview

![BeautyBook browser demo showing salon discovery and treatment categories](docs/images/desktop-web.png)

<details>
<summary>View the responsive phone-sized browser demo</summary>

![BeautyBook browser demo at a phone-sized viewport](docs/images/mobile-web.png)

</details>

*These screenshots show the browser client, not a running native iOS/Android build.*

## Features

| Capability | Included |
| --- | --- |
| Salon discovery | Four sample Toronto salons and 12 treatments |
| Search | Salon names, treatments, and neighbourhoods |
| Treatment filters | Hair, nails, skincare, and massage; the browser also includes a brows & lashes filter |
| Salon details | Descriptions, illustrative ratings, service durations, and CAD prices |
| Saved places | Device-local favourites |
| Availability | Duration-aware slots with Toronto-time scheduling |
| Reservations | Contact details, confirmation, and database persistence |
| Appointment management | View and cancel your guest session's bookings |
| Conflict prevention | Transaction-protected availability checks and inserts |

## Technology

| Layer | Implementation |
| --- | --- |
| Native mobile | NativeScript Core 9, TypeScript, XML views, NativeScript CSS |
| Browser demo | HTML, CSS, vanilla JavaScript |
| API | Python standard-library HTTP server |
| Database | SQLite with foreign keys, an appointment index, and WAL mode |
| Guest access | Per-installation/browser bearer token |
| Testing | Python `unittest`, Playwright, TypeScript checking |

The mobile app uses native controls. It is **not** a WebView wrapper around the browser demo.

## Quick start

### Browser demo and backend

Requires Python 3.10+ with IANA timezone data.

```bash
# Run from the extracted or cloned BeautyBook project folder
python3 backend/server.py
```

Open **http://localhost:8000**. The database is created automatically; no Python packages or separate database server are required on a typical macOS installation.

### Native app

Requires Node.js compatible with NativeScript 9 (Node 22 LTS recommended), the NativeScript CLI, and the relevant platform SDK. iOS development requires macOS and Xcode.

```bash
npm install -g nativescript
cd mobile
npm ci
ns doctor
```

Set `API_BASE` in [`mobile/app/config.ts`](mobile/app/config.ts) to your reachable **HTTPS backend origin**, without `/api` or a trailing slash. Then run:

```bash
ns run ios
# or
ns run android
```

See the [setup guide](docs/GETTING_STARTED.md) for physical-device requirements and troubleshooting. A native binary is not included.

## Repository layout

```text
BeautyBook/
├── mobile/                 NativeScript iOS / Android project
│   ├── app/                Native views, view model, styles, API configuration
│   └── App_Resources/      Platform manifests, icons, and launch resources
├── backend/
│   └── server.py           API, database initialization, browser file server
├── web/                    Responsive browser demo and bundled images
├── tests/                  API integration tests and browser flow test
├── docs/                   Setup, architecture, API, roadmap, and image credits
├── CONTRIBUTING.md         Development and pull-request guidance
├── SECURITY.md             Security limitations and reporting guidance
└── CHANGELOG.md            Development change history
```

## Verification

```bash
# API integration suite
python3 -m unittest discover -s tests -v

# Native source type checking (after installing mobile dependencies)
npm --prefix mobile run typecheck

# Browser tests: keep the backend running in another terminal
npm ci
npx playwright install --with-deps chromium
npm run test:browser
```

**Verified in the development workspace:** six API integration tests, the browser save/book/cancel flow, phone-width horizontal-overflow checks, JavaScript syntax, NativeScript XML parsing, and TypeScript checking.

**Not yet verified:** a native iOS/Android build, device execution, app-store signing, or production deployment. Type checking is not a substitute for native runtime testing.

## Current boundaries

- Guest access is not a full account system. There is no recovery, session expiry, or cross-device synchronization.
- Favourites live locally; bookings live in SQLite and are scoped to a guest token.
- Each salon has one shared scheduling resource, not separate staff calendars.
- Opening hours are fixed at 09:00–18:00 every day, with a 30-day booking window and 30-minute time increments.
- No payments, email/SMS delivery, push notifications, salon dashboard, or real-world booking integration is configured.
- The built-in Python server is a development server, not production hosting.

See [security notes](SECURITY.md) and the [production roadmap](docs/ROADMAP.md) before collecting real customer data.

## Documentation

- [Getting started](docs/GETTING_STARTED.md) — Mac setup, browser launch, native run, and troubleshooting
- [Architecture](docs/ARCHITECTURE.md) — clients, data model, session scope, and reservation lifecycle
- [API reference](docs/API.md) — endpoints, payloads, validation, and response codes
- [Roadmap](docs/ROADMAP.md) — development priorities and release-readiness checklist
- [Contributing](CONTRIBUTING.md) — development workflow and pull-request expectations
- [Security](SECURITY.md) — known limitations and sensitive-data handling
- [Changelog](CHANGELOG.md) — development history
- [Image credits](docs/CREDITS.md) — bundled demo photography

## License

No project license has been selected or included. Do not assume this code is open source solely because the repository is public. The repository owner should choose an appropriate license before inviting reuse or redistribution. Third-party dependencies and photography retain their own applicable terms.

---

<div align="center">

**BeautyBook — make room for yourself.**

</div>
