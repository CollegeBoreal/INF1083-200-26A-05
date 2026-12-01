# Security policy and development limitations

## Current support status

BeautyBook is a development prototype. No production security review, supported-release policy, or response-time guarantee has been established. Do not use the current implementation to process real salon customers without further engineering and review.

## Reporting a concern

Do **not** post credentials, personal data, exploitable details, database files, or session tokens in public issues or pull requests.

If the repository's **Security → Advisories → Report a vulnerability** option is available, use that private channel. Otherwise, contact the repository owner through a private contact method they have explicitly published. No dedicated security mailbox is configured in this project; the owner should publish one before a public launch.

Provide a concise description, affected component, reproduction steps using fictional data, and potential impact. Do not access anyone else's data or test systems without authorization.

## Known limitations

### Identity and token storage

- Guest bearer tokens grant access to the corresponding guest's booking history and cancellation actions.
- Tokens do not expire automatically and have no revocation endpoint.
- Native tokens are stored in NativeScript `ApplicationSettings`, not Keychain/Keystore.
- Browser tokens are stored in `localStorage`; an XSS flaw would expose them.
- There is no account recovery or cross-device identity verification.

### Transport and HTTP handling

- The bundled Python server is a development server, not hardened public hosting.
- Local browser development uses HTTP unless HTTPS is supplied externally.
- Native clients keep Android cleartext restrictions and iOS ATS enabled; configure a trusted HTTPS API.
- Rate limiting, comprehensive schema validation, abuse detection, and production request controls are not implemented.

### Data and API responses

- SQLite stores customer names and email addresses without application-level encryption.
- The current booking-list response includes `session_id`, which is also the guest token. Avoid response logging and remove this field through explicit serializers before production.
- Contact validation is basic; it does not verify email ownership.
- There is no retention/deletion workflow, audit log, or role-based salon administration.
- Clients hide past-booking cancellation, but the API does not enforce a future-only cancellation policy.

## Controls already present

- Parameterized SQL for client-provided values.
- Per-session ownership checks on booking listing and cancellation.
- Server-side service, contact, date, and slot validation.
- SQLite transaction locking around availability re-check and insertion.
- Locally bundled browser assets and same-origin browser API requests.

These controls reduce specific risks; they do not make the application production-ready.

## Safe development practices

1. Use fictional names and addresses in testing.
2. Keep the database, credentials, and signing materials out of version control and uploads.
3. Treat an HTTPS development tunnel as public exposure; close it when finished.
4. Use a reviewed authentication and secure-storage design before adding real users.
5. Back up the database privately and test restoration before relying on it.
6. Review dependencies, logs, hosting, privacy notices, and permissions before release.

See the [release-readiness checklist](docs/ROADMAP.md) for the wider production scope.
