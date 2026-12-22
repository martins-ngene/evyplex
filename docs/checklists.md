# Evyplex: Checklists

A ticked item is in the code and covered by the automated tests or the review gates, or was done during the demo. An open item still needs a check by hand.

## Build quality
- [x] Rules are pure functions with tests
- [x] Chains are built in batches
- [x] No raw Cypher
- [x] Snapshots are insert-only, and verify detects a change
- [ ] Final review of the permission scopes

## Trust and wording
- [x] The app makes no "compliant" or "certified" claims
- [x] The disclaimer is shown during setup and included in snapshots
- [x] Accepting a risk needs a reason, and records who and when
- [x] No external network access declared

## QA on a fresh site
- [ ] Install, setup wizard and first chain
- [ ] A release with 30 or more items builds without timeouts
- [ ] A user without access sees "no access", not "missing"
- [ ] CSV opens correctly in Excel and Google Sheets
- [ ] Print view saves cleanly as a PDF
- [ ] Light and dark themes
- [ ] Audit Assistant answers in Rovo Chat

## Marketplace
- [x] Listing submitted with its links and images
- [ ] Approved by Atlassian

## Devpost
- [x] Demo video made
- [ ] Video uploaded to YouTube
- [ ] Project submitted
