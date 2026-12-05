# Prototype testing checklist

## Local preview requirement

The metadata loader uses `fetch()` for `data/coos.json`. Do not open the HTML files directly with `file://`; start `python -m http.server 8000` from the repository root and use `http://127.0.0.1:8000/christmas-coo/` instead.

## Browser smoke test

- Open the homepage on a narrow viewport and use the menu button.
- Open About, FAQ, and Privacy on a narrow viewport and confirm each Menu button opens and closes the navigation.
- Search for `COO001`; confirm it opens the expected coo page.
- Open each of `COO001` through `COO006`.
- Confirm the six records use the three physical-coo image assets: barrel, metal tub, and gift box, with each image assigned twice.
- Edit a metadata-only field in `data/coos.json`; confirm the homepage, herd page, and coo page use the updated value without changing the dynamic demo record.
- Change allocation fields; confirm the remaining value updates and over-allocation is blocked.
- Submit each demo form; confirm no navigation, network request, or balance mutation occurs.
- Submit a valid allocation; confirm the breakdown appears and the remaining amount is calculated in integer cents.
- Add a handoff and a visit; confirm both appear in the current page's timeline with a clear demo-only message.
- Search the herd by name and ID.
- Open About, FAQ, Privacy, and Admin demo pages.
- Confirm the external SHARE link opens the official donation page in a new tab.
- Confirm card and coo-page images select the small or large responsive asset as appropriate, and below-the-fold cards use lazy loading.
- Confirm homepage statistics match the bundled journey records for visits, towns, and states.

## Security smoke test

- Try malformed IDs and values such as negative numbers, multiple decimals, and long text.
- Confirm user-entered values appear as text, not markup.
- Confirm no secrets or private claim tokens exist in the public source.
- Confirm the admin page does not claim to provide security.

## Production test plan

Before enabling real transactions, add automated backend tests for integer-cent calculations, partial / full redemption, combined allocations, duplicate submissions, concurrent claims, reservation release, funding confirmation, sponsorship isolation, invalid / expired / replayed claim tokens, transfer authorization, sanitization, and reconciliation.
