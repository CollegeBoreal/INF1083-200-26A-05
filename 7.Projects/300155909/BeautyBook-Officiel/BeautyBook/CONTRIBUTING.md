# Contributing to BeautyBook

Thank you for helping improve BeautyBook. This repository is a development prototype; prioritize correctness, clarity, accessibility, and honest documentation of what has actually been tested.

> No project license has been selected. The repository owner should define licensing and contribution terms before accepting external contributions.

## Before making changes

1. Read the [README](README.md), [architecture](docs/ARCHITECTURE.md), and [security notes](SECURITY.md).
2. For a substantial feature, open an issue describing the problem, proposed behaviour, and data/API impact.
3. Do not use a public issue for sensitive security details or customer data.
4. Keep unrelated changes in separate branches and pull requests.

## Local workflow

```bash
# From your local repository
git checkout -b feature/short-description
python3 backend/server.py
```

Install browser test dependencies at the root with `npm ci`. Install native dependencies separately with `npm ci` inside `mobile/`. See [Getting started](docs/GETTING_STARTED.md) for full platform setup.

## Verification checklist

Before proposing a change:

```bash
python3 -m unittest discover -s tests -v
npm --prefix mobile run typecheck
```

With the backend running and Playwright installed:

```bash
npm run test:browser
```

Also:

- Test the affected native platform if you change XML, native styling, navigation, resources, or platform-specific behaviour.
- State clearly if device testing was not possible.
- Add a regression test for bug fixes where feasible.
- Update the API reference if routes, payloads, or response semantics change.
- Update the architecture/setup documentation when dependencies or data flows change.
- Add an entry under `Unreleased` in `CHANGELOG.md`.

## Code guidelines

- Keep money as integer cents and declare currency explicitly.
- Preserve timezone-aware scheduling; do not replace it with naive local dates.
- Re-check scheduling rules on the server, not only in client UI.
- Enforce guest/account ownership for every private resource operation.
- Use bound SQL parameters for client-provided values.
- Keep platform-specific implementation details out of shared product logic where possible.
- Prefer clear functions and explicit validation over adding unnecessary dependencies.
- Do not claim emails, payments, or real salon bookings succeed when only a local/demo action occurred.

## Pull-request description

Include:

1. **Summary:** what changed and why.
2. **Scope:** affected clients, API routes, schema, or platform resources.
3. **Verification:** exact commands and device/platform checks performed.
4. **Screenshots:** for UI changes; identify browser versus native captures.
5. **Risks:** security, data compatibility, migrations, or known limitations.

## Never commit

- `.env` files, access tokens, passwords, signing keys, or provisioning secrets.
- Real customer names, email addresses, or reservation exports.
- SQLite database files or their WAL/SHM companions.
- `node_modules/`, native `platforms/`, caches, or generated build output.

The included `.gitignore` helps command-line Git workflows. GitHub website uploads must be checked manually because upload does not apply ignore rules automatically.
