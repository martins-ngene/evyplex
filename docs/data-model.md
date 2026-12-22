# Evyplex: Data Model

Evyplex stores its data in Forge SQL. The tables are created by migrations v001 to v010 in `src/db/migrations.ts`, which run on install and upgrade.

```mermaid
erDiagram
  release_scopes ||--o{ trace_chains : contains
  trace_chains ||--o{ trace_links : "is made of"
  trace_chains ||--o{ gaps : has
  gaps ||--o{ gap_events : logs
  release_scopes ||--o{ snapshots : "frozen as"
  snapshots ||--o{ snapshot_chunks : "stored in"
  snapshots ||--o{ snapshot_publications : "published as"
```

| Table | What it holds | Main fields |
|---|---|---|
| `settings` | Setup choices | settings, updated by, updated at |
| `rule_overrides` | Admin changes to a template's rules | framework, rule, enabled, severity, parameters |
| `release_scopes` | A release or date range being evidenced | project, fix version or period, framework, last built |
| `trace_chains` | One work item's evidence chain | work item, summary, completeness, blocking gap, rule results |
| `trace_links` | One step in a chain | type, reference, status, evidence link, captured at |
| `gaps` | A failed rule on a chain | rule, severity, status, reason, owner, justification, decided by |
| `gap_events` | History of a gap | action, person, time, details |
| `snapshots` | A frozen release | version, SHA-256, frozen by, frozen at, coverage, size |
| `snapshot_chunks` | The snapshot's JSON in pieces | snapshot, order, content |
| `snapshot_publications` | Confluence pages made from a snapshot | page, space, published by |

Framework templates and controls are part of the code (`src/rules/frameworks.ts`), not the database.

## Gap status

```mermaid
stateDiagram-v2
  [*] --> open: a rule fails
  open --> resolved: the rule passes on rebuild, or resolved by hand
  open --> accepted_risk: accepted with a written reason
  resolved --> open: the rule fails again, or reopened by hand
```
