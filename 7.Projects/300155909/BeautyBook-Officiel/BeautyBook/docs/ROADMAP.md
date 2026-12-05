# Roadmap and release readiness

[← Back to README](../README.md)

This is a proposed development plan, not a commitment or delivery schedule. Unchecked items are not implemented or not yet verified.

## Current foundation

- [x] NativeScript application source and platform resources
- [x] Responsive browser demo
- [x] Sample salon/service discovery and local favourites
- [x] Availability calculation and reservation persistence
- [x] Guest ownership checks and cancellation
- [x] Transaction-protected overlapping-booking checks
- [x] API integration tests and browser booking-flow test
- [x] Professional setup and API documentation

## Priority 1 — Native validation and reliability

- [ ] Build and launch on an iOS simulator and Android emulator.
- [ ] Test supported physical iPhone and Android devices.
- [ ] Verify bindings, date-picker behaviour, safe areas, keyboard handling, and navigation.
- [ ] Add automated tests for native view models and critical screen transitions.
- [ ] Test timezone boundaries, daylight-saving transitions, stale availability, and network interruption.
- [ ] Improve offline and retry behaviour; add booking idempotency.
- [ ] Test accessibility labels, focus order, Dynamic Type/font scaling, touch targets, and contrast.

## Priority 2 — Real users and businesses

- [ ] Replace sample listings, distances, and illustrative reviews with verified content.
- [ ] Add authentication, recovery, session expiry, and revocation.
- [ ] Store native credentials in Keychain/Keystore and review browser session security.
- [ ] Add salon/staff administration and resource-specific calendars.
- [ ] Support configurable opening hours, holidays, buffers, and cancellation policies.
- [ ] Snapshot treatment name, duration, currency, and price on each reservation.
- [ ] Introduce database migrations and explicit API request/response schemas.
- [ ] Provide account/data deletion and retention controls.

## Priority 3 — Integrations

- [ ] Transactional email/SMS with delivery tracking.
- [ ] Push notifications and reminder scheduling.
- [ ] Payment/deposit integration if required by the business model.
- [ ] Refund, rescheduling, and no-show rules.
- [ ] Map/location integration with consent and verified distance calculations.

## Release gate — Before real customer data

### Security and operations

- [ ] Production-grade API hosting and HTTPS termination.
- [ ] Rate limits, request-size and timeout controls, reviewed authorization, and security headers.
- [ ] Private backups with a tested recovery procedure.
- [ ] Monitoring, sanitized logs, health/readiness probes, and incident procedures.
- [ ] Dependency/security review and transport/storage review.
- [ ] Remove unnecessary sensitive fields from API responses.
- [ ] Deploy without development data, credentials, or public database files.

### Product and distribution

- [ ] Publish reviewed privacy, consent, and service terms appropriate to the launch markets.
- [ ] Choose a project license and verify photography/content usage rights.
- [ ] Complete release build configuration, signing, bundle-ID ownership, and provisioning.
- [ ] Prepare store descriptions, genuine device screenshots, app icons, and support details.
- [ ] Complete App Store / Google Play privacy and data-safety declarations based on actual behaviour.
- [ ] Run end-to-end acceptance tests in a staging environment.

## Decisions still to make

1. Customer accounts, salon-only access, or both?
2. Pay at salon, deposits, or full payment at booking?
3. One-location launch or multi-location/multi-timezone support?
4. Which countries and privacy requirements apply?
5. Which hosting, identity, notification, and payment providers will be used?

Resolve these product decisions before expanding the schema and integration surface.
