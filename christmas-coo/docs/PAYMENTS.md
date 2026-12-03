# Payments and fulfillment boundary

The prototype does not collect money and does not automate Venmo.

The initial production plan is manual fulfillment:

1. Recipient submits a validated request through an authenticated claim flow.
2. Server reserves the amount atomically and creates a pending transaction.
3. Administrator verifies the request and manually fulfills it.
4. Administrator records a payment or donation reference.
5. Backend marks the transaction completed, or releases the reservation through an explicit ledger row if it fails.

Never request Venmo passwords, banking credentials, authentication codes, or undocumented payment access. Sponsorship pledges remain unconfirmed and do not affect available balances until separately fulfilled and recorded.
