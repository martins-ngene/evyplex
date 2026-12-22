# Evyplex: Snapshots

A snapshot is a frozen copy of a release's evidence. The code is in `src/snapshot/`, and the exports are in `src/export/`.

## Freeze

1. Evyplex puts the rules, coverage, chains, gaps and disclaimer into one JSON document with sorted keys (schema version 1).
2. It computes the SHA-256 fingerprint of that document.
3. It stores the document in Forge SQL in pieces of up to 200,000 bytes, with the fingerprint, total size, time, and the person who froze it.

Snapshot IDs look like `snap_<release>_v<n>`. Freezing the same release again creates the next version. Earlier versions stay as they were.

## Verify

**Verify** reads the stored pieces again, checks their number and total size, recomputes the fingerprint and compares it with the stored one. The screen shows whether they match. If the stored content was changed, Evyplex refuses to load the snapshot and returns `SNAPSHOT_IMMUTABLE`.

A matching fingerprint shows that the stored record hasn't changed since it was frozen. It doesn't show that the evidence itself was correct.

## Exports

| Format | What you get |
|---|---|
| Print view | A pack with coverage, chains, open gaps, accepted risks and a sign-off section |
| CSV | One table of the evidence, safe to open in a spreadsheet |
| IEC 62304 CSV | A traceability matrix |
| JSON | The snapshot data |
| Confluence page | An evidence page with the summary and fingerprint, created as the signed-in user |

Every export leaves out items that the person exporting isn't allowed to see. There is no server-made PDF: use the browser's **Print to PDF** on the print view.
