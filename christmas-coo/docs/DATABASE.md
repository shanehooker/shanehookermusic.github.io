# Database plan

Use a private Google Sheets workbook named `ChristmasCooDatabase` for development and a separate workbook for production. The workbook is not part of this repository.

## Sheets

- `Coos`: public identity and lifecycle state.
- `Transactions`: append-only financial ledger in integer cents.
- `PrivateClaims`: recipient and fulfillment details; never returned by public API.
- `Journey`: moderated, approximate-location journey events.
- `Sponsorships`: pledges and fulfilled amounts kept separate from available funds.
- `DonationBatches`: completed charity batch references.
- `ClaimAuthorization`: hashed, expiring claim credentials.
- `Configuration`: non-secret settings and feature flags.
- `AuditLog`: privacy-safe action history.
- `Summary`: derived aggregate views only.

Setup must be additive and idempotent: create missing sheets and headers, but never clear or overwrite existing production data.
