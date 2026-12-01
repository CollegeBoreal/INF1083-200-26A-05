# Changelog

This file records development changes. It does not imply an app-store release or production deployment. The package version is currently `1.0.0`; no signed mobile binary has been published as part of this project.

## Unreleased

### Documentation

- Added a repository landing page with a feature matrix, screenshots, quick start, and honest verification status.
- Added setup, architecture, API, roadmap, and photography-credit guides.
- Added contribution guidelines and a security policy describing current limitations.
- Documented GitHub website upload, physical-device connectivity, and the distinction between the browser demo and native app.

### Initial development foundation

- NativeScript 9 / TypeScript project with iOS and Android resources and a branded app icon.
- Salon discovery, service selection, local favourites, booking flow, and reservation management.
- Responsive HTML/CSS/JavaScript browser client.
- Python API with SQLite guest sessions and persistent reservations.
- Duration-aware Toronto-time availability and transaction-protected conflict checks.
- Cancellation with guest ownership validation.
- Six API integration tests and a browser end-to-end save/book/cancel test.

### Verification boundaries

- API integration, browser flow, XML parsing, and NativeScript TypeScript checks were completed during development.
- Native builds, simulator/device execution, signing, and production deployment remain unverified.
