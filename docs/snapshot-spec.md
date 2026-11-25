# Evyplex: Snapshot Spec


- **Freeze:** serialise every chain, link and gap in the release to canonical JSON (sorted keys, ISO timestamps).
- Compute SHA-256 of the JSON and store the hash, timestamp and the user who froze it.
- Write a Confluence evidence page containing a summary table, the hash, and a link back to the snapshot.
- **Verify:** "Verify snapshot" recomputes the hash from stored JSON and shows Match / Mismatch.
- Snapshots are **never edited**. Fixes after freezing create a new snapshot version.

---

