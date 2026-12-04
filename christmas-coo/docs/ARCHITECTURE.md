# The Kindness Coos architecture

## Prototype architecture

The current prototype is a buildless static site intended for GitHub Pages:

```text
browser
  ├── christmas-coo/index.html       landing page
  ├── christmas-coo/coo.html         public coo route with ?id=COO001
  ├── christmas-coo/herd.html        demo herd directory
  ├── christmas-coo/about.html       project explanation
  ├── christmas-coo/faq.html         recipient questions
  ├── christmas-coo/privacy.html     prototype privacy notice
  └── christmas-coo/admin/index.html disabled admin preview

data/coos.json                       versioned coo identity and lifecycle metadata
assets/js/config.js                  public, non-secret configuration
assets/js/demo-data.js               mock dynamic balances and journeys only
assets/js/coo-data.js                metadata loader, validation, and demo-state merge
assets/js/site.js                    landing page rendering and search
assets/js/coo.js                     coo rendering and local-only form previews
assets/js/herd.js                    herd filtering
```

The browser builds user-visible content with `textContent` and DOM construction. No untrusted value is inserted as HTML, no secrets are stored in browser storage, and no state-changing request is sent.

`data/coos.json` is the source of truth for stable public identity fields such as ID, name, description, image, lifecycle status, release date, original gift, and release city. `assets/js/demo-data.js` contains only mock dynamic values for the prototype. `assets/js/coo-data.js` validates the metadata, merges it with the dynamic demo records, and exposes the same read-only `window.COO_DEMO` shape used by the page renderers. A future Google Apps Script integration should replace the dynamic demo source without moving identity metadata or financial authority into the browser.

## Planned production architecture

```text
public GitHub Pages frontend
        │ HTTPS JSON requests
        ▼
Google Apps Script web app
        │ LockService + validation + idempotency
        ▼
private Google Sheet workbook
        ├── public ledger projections
        ├── private claim / recipient records
        ├── journey moderation queue
        └── configuration / audit log
```

The public QR code identifies a coo but must not authorize financial activity. A future recipient flow needs a separate, short-lived claim authorization obtained through a secure activation / handoff process. Claim tokens should be generated with a cryptographically secure source and stored only as hashes.

## Ledger model

The `Transactions` sheet is the source of truth. Balances are derived from confirmed funding, completed / reserved distributions, and explicit release or refund rows. Corrections are new ledger rows, never silent edits to history.

Suggested balance view:

```text
available = confirmed funding
          - completed redemptions
          - completed charity allocations
          - active reservations
          + explicit refunds
          + explicit adjustments
```

Unfulfilled sponsorship pledges are separate records and do not enter the balance. Pending requests remain distinct from completed outcomes.

## Security boundaries

- Public pages may expose coo ID, name, approved journey entries, aggregate statistics, and derived public balances.
- Private claims must never be returned by public endpoints.
- Recipient contact details and payment references stay private.
- Every financial mutation is server-validated, bounded, idempotent, and protected by a lock.
- Admin operations require verified authentication and explicit authorization.
- User messages are length-limited, normalized, moderation-gated, and rendered as text.
- Exact location and GPS data are not collected.

## Integration notes

The first production payment flow should be manual fulfillment. The backend records a pending request, reserves funds, notifies the administrator, and waits for a manual payment or donation reference. Public sponsorship collection, pooled funds, automated Venmo flows, and undocumented payment automation stay disabled.

The frontend should use `fetch` with explicit JSON contracts only after actual Apps Script deployment behavior is tested. JSONP is not acceptable for sensitive operations.
