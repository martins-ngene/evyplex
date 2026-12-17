# Security & Data Handling (`evyplex.xyz/security`)

## Runs on Atlassian (Zero External Egress)

Evyplex is built exclusively on **Atlassian Forge** using Atlassian-hosted compute and **Forge SQL** storage.

- **No external servers:** Evyplex declares zero external egress domains (`permissions.external` is empty). Customer data never leaves Atlassian's cloud infrastructure.
- **User-scoped access (`asUser`):** All Teamwork Graph queries, Jira searches, Confluence page publications, and evidence exports execute in the permission context of the currently signed-in Atlassian user. Evyplex never elevates permissions to expose repositories, pages, or issues a user cannot view directly.

## What Data Is Stored

Evyplex stores only structured metadata and references required to index and verify evidence chains in Forge SQL:

- **Configuration:** Selected framework template ID, rule severity/enablement overrides, configured Confluence space key or Jira issue type name, and production environment name.
- **Trace chains & links:** Jira work item keys, summaries, link statuses (`ok`, `missing`, `failed`, `no_access`), object identifiers/URLs, and capture timestamps.
- **Gaps & risk acceptances:** Rule ID, severity, status (`open`, `resolved`, `accepted_risk`), written risk-acceptance justifications, and Atlassian `accountId` references for assigned owners and decision authors.
- **Frozen snapshots:** Canonical JSON chunks of the above metadata together with the SHA-256 hash, version number, and `frozen_at` UTC timestamp.

Evyplex **does not** store source code diffs, build log payloads, secrets, user email addresses, or passwords.

## Tamper-Evident Hashing

Frozen snapshots are serialised to deterministic canonical JSON and hashed with SHA-256. Snapshot tables are insert-only at the application layer; subsequent freezes create new versioned records, and any storage alteration is surfaced as a hash mismatch during verification.

## Data Retention & Deletion

All Forge SQL data resides within your Atlassian Cloud app installation boundary. Uninstalling Evyplex removes app access immediately, and hosted Forge storage follows Atlassian's platform data retention and deletion lifecycle.
