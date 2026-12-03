# Security notes

The current site is a static demo and has no sensitive backend capability. Its security posture is intentionally conservative:

- No credentials, tokens, personal data, payment references, or API keys are present.
- The public QR / coo ID is treated as an identifier, not authorization.
- Demo forms never submit or persist user data.
- User-entered values are validated and rendered with safe DOM APIs.
- Pages include a restrictive same-origin CSP meta policy and avoid third-party JavaScript.
- External SHARE links use `noopener noreferrer`.
- The admin page explicitly states that it is not secure.

Before production, add HTTPS-only transport, headers at the hosting / backend layer, server-side validation, claim-token hashing and rotation, replay protection, rate limits, origin checks, lock-protected reservations, append-only ledger corrections, audit logging, privacy minimization, moderation, and a reviewed retention policy.

Do not store claim tokens in `localStorage`, put secrets in GitHub Pages assets, or rely on client-side checks for authorization or financial integrity.
