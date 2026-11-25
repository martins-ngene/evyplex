# AGENTS.md: Evyplex

Read this file first in every agent session. Then read the docs it points to before writing code.

## Product in one paragraph
**Evyplex**: Audit-ready evidence for every change, from requirement to release. Built on Atlassian Forge for Codegeist 2026 (Apps for Specialized Industries; bonus: Best Marketplace published app (+ Best apps with Teamwork Graph integration)). Full plan: [docs/PLAN.md](docs/PLAN.md).

## Read before coding
- [docs/forge-facts.md](docs/forge-facts.md): platform facts and spike results (**mandatory**)
- [docs/data-contract.md](docs/data-contract.md): resolver and action schemas
- [docs/data-model.md](docs/data-model.md): entities and status machines
- [docs/rules-spec.md](docs/rules-spec.md)
- [docs/twg-queries.md](docs/twg-queries.md)
- [docs/snapshot-spec.md](docs/snapshot-spec.md)
- [docs/design-spec.md](docs/design-spec.md) and [docs/screens.md](docs/screens.md): for UI work

## Tooling
- Connect to the **Forge MCP Server**: `https://mcp.atlassian.com/v1/forge/mcp`. Use it for any question about modules, manifest syntax, scopes or APIs. Never guess module names.
- Commands: `forge lint`, `forge deploy`, `forge install --upgrade`, `forge tunnel` (fill in the test command once the project is created).

## Folder ownership (lanes)
Agents change files only in their lane's folder (plus tests). `manifest.yml` and `docs/*` are edited by humans only.

| Folder | Purpose |
|---|---|
| `src/chains/` | Lane A: trace chain builder (persisted TWG queries, asUser, batched) |
| `src/rules/` | Lane B: evidence rules (pure) + gap lifecycle |
| `src/snapshot/` | Lane C: canonical JSON, SHA-256, freeze/verify (insert-only) |
| `src/export/` | Lane C: Confluence evidence page, CSV, JSON |
| `src/rovo/` | Lane D: Audit Assistant actions |
| `static/dashboard-ui/` | Lane E: Dashboard, Chain view, Gaps, Packs, print view |
| `static/panel-ui/` | Lane E: Jira issue panel |
| `static/admin-ui/` | Lane E: Controls & Rules, Onboarding |
| `site/` | Lane F: evyplex.xyz landing, docs, privacy, EULA |
| `scripts/` | Seed scripts (Lumen Pay demo world) |


**Rule:** agents write the code, humans own the decisions and the review.

## What agents do and what humans keep

| Delegate to agents | Keep with humans |
|---|---|
| Scaffolding + manifest entries | Scopes (especially TWG object scopes) |
| SQL schema + repositories | Persisted query design + registration |
| Rules as pure functions + table-driven tests | Rule semantics and framework mapping text |
| Canonical JSON + SHA-256 utilities + tests | Snapshot immutability review |
| UI components from DS specs | Final visual polish, print view sign-off |
| CSV/JSON exporters | Compliance wording, disclaimers |
| Seed scripts (PRs, pipelines, approvals) | Marketplace listing, privacy policy, EULA final text |
| Landing + docs site | Devpost narrative |


## Review gates

- [ ] No raw Cypher (`grep -r "cypherQuery"` returns nothing)
- [ ] TWG called only asUser and only from user-triggered paths
- [ ] Rules are pure and fully tested; R-REVIEW author check verified
- [ ] Snapshot code has no update/delete paths; verify works
- [ ] Exports contain no data the viewing user can't access
- [ ] Wording never claims "compliant" or "certified"
- [ ] UI states complete; no demo data in production

## Known agent pitfalls

- Assuming the Jira "development panel" data has a public REST API. Use the Teamwork Graph objects instead and confirm in M0.
- Raw Cypher; `asApp` TWG calls; TWG in async consumers.
- Building whole releases in one invocation (time limits). Batch with cursors.
- Server-side PDF libraries that don't run on Forge. Use a print view.
- Overclaiming compliance in UI copy.

---

