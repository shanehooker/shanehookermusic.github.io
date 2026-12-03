# API plan

The API is not connected in the current prototype. These are proposed operations for a future Apps Script web app.

## Public reads

- `getCoo` — allow-listed public coo fields and derived balance.
- `listCoos` — bounded public directory with pagination.
- `getHerdStatistics` — aggregate values only.
- `getJourney` — approved events only.
- `getPublicConfiguration` — branding and feature flags that are safe to publish.

## Authorized recipient writes

- `validateClaim`
- `submitGiftAllocation`
- `requestRedemption`
- `requestCharityAllocation`
- `submitSponsorshipPledge`
- `recordJourneyEvent`
- `transferClaimAuthorization`

Every mutation should be POST-only, schema-validated, size-limited, rate-limited, idempotent, and protected by server-side claim authorization. The server owns all amount and balance calculations.

## Administrator writes

`createCoo`, `addFunding`, `listPendingTransactions`, `approveTransaction`, `completeTransaction`, `rejectTransaction`, `releaseReservation`, `createDonationBatch`, `completeDonationBatch`, `moderateJourneyEvent`, `deactivateCoo`, `rotateClaimAuthorization`, and `reconcileBalances` require verified administrator authentication and authorization.

Responses should use a stable envelope such as `{ ok: true, data: ... }` or `{ ok: false, error: { code, message } }` without implementation details or private record contents.
