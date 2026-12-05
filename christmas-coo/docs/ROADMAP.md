# The Kindness Coos implementation roadmap

## Current state

This repository started as a clean personal GitHub Pages repository with only a README. Phase 1 and the safe, mock portion of Phase 2 are implemented in the `christmas-coo/` directory.

The prototype is static and intentionally local-only in behavior:

- Six dynamic demo records are bundled in `assets/js/demo-data.js`, using three physical-coo image crops repeated across the two purchased sets.
- Stable coo identity and lifecycle fields are maintained in `data/coos.json`; mock balances and journeys remain separate.
- All money is represented as integer cents in the demo data.
- Allocation, sponsorship, handoff, and journey forms validate in the browser and show a demo result only.
- No form submits to a server, changes a balance, sends email, sends Venmo, or creates a charity donation.
- The admin page is a visual placeholder, not an authentication boundary.

## Phase 1 — Website foundation (complete)

- [x] Inspect repository, remote, branch, and existing functionality.
- [x] Create the project directory and static page structure.
- [x] Add responsive landing, herd, individual coo, about, FAQ, privacy, and admin preview pages.
- [x] Add replaceable local Highland cow artwork and a Christmas-to-year-round visual system.
- [x] Add six demo coos with varied balances, journey histories, and assigned physical-coo images.
- [x] Separate stable coo metadata from dynamic demo balances and journey records.
- [x] Document assumptions, security boundaries, and local preview instructions.

## Phase 2 — Interactive recipient experience (prototype portion complete)

- [x] Public coo ID lookup.
- [x] Dynamic coo detail pages with poem, balance summary, actions, and timeline.
- [x] Allocation calculator for keep / SHARE / next person.
- [x] Input validation for non-negative, two-decimal demo amounts and balance limits.
- [x] Mock sponsorship pledge, handoff, and journey-entry previews.
- [x] Show allocation breakdowns and append mock handoff / visit events to the current page timeline.
- [x] Herd search and aggregate demo statistics.
- [ ] Replace mock-only actions with a reviewed backend contract.
- [ ] Add server-issued claim authorization and secure handoff tokens.

## Phase 3 — Backend infrastructure (next recommended phase)

1. Create a private `ChristmasCooDatabase` Google Sheet in a separate development workbook.
2. Add Apps Script setup code that creates headers only when sheets are missing; never overwrite production rows.
3. Implement public read endpoints with allow-listed fields and bounded results.
4. Implement private claim authorization with cryptographically strong one-time values, hashed at rest, rotation, expiration, and replay protection.
5. Implement a ledger-only balance calculator using integer cents and explicit reservation / release transactions.
6. Use `LockService` around every reservation and fulfillment state transition; enforce idempotency keys.
7. Add admin authentication and authorization using a verified Google deployment configuration, not a hidden URL or client-side password.
8. Add backend tests for insufficient funds, concurrent redemption, duplicate requests, release, reconciliation, and authorization failures.

## Phase 4 — Manual fulfillment administration

- Add authenticated pending redemption and charity queues.
- Add manual Venmo reference recording without collecting Venmo credentials.
- Add donation batches and SHARE confirmation references.
- Add audit log views, reconciliation, rejection, release, and coo deactivation.
- Keep demo and production workbooks / configuration separate.

## Phase 5 — Physical coos

- Add a local QR generator that outputs public URLs only.
- Add printable 2 × 3.5 inch gift tags.
- Add a concealed activation / handoff mechanism separate from the public QR code.
- Test scanning on current iOS and Android devices before printing a batch.

## Phase 6 — Future enhancements

- Review an approved payment-provider abstraction and applicable terms / regulatory constraints.
- Consider approved payouts only after the manual workflow is reliable.
- Add moderated photos and an optional map visualization without requiring a paid mapping API.
- Add year-round campaign configuration and richer analytics.

## Decisions and assumptions

- The visual design uses local SVG placeholder artwork so the prototype has no third-party script, font, analytics, or image dependency.
- The official SHARE reference is `https://www.sharenh.org/donate/`, verified from SHARE’s own website on 2026-12-03.
- Demo figures are intentionally presented as illustrative and must never be described as completed donations or available production funding.
- The project does not claim affiliation with SHARE Outreach.
- No deployment, push, DNS change, secret creation, account permission change, or real financial action was performed.

## Blockers before production

- Apps Script web-app authentication and CORS behavior must be tested in the actual deployment mode.
- Google Sheets plus Apps Script must be proven sufficient for the required atomic financial integrity; otherwise use an appropriate transactional store before enabling money movement.
- Administrator identity, claim authorization, rate limiting, data retention, notification quotas, and moderation policy require an explicit production design review.
