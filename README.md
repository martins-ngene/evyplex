# Evyplex

**Audit-ready evidence for every change, from requirement to release.**

Atlassian Forge app for [Codegeist 2026](https://codegeist2026.devpost.com/).

| | |
|---|---|
| Category | Apps for Specialized Industries |
| Bonus prize target | Best Marketplace published app (+ Best apps with Teamwork Graph integration) |
| Website | [evyplex.xyz](https://evyplex.xyz) |
| Deadline | Dec 22, 2026, 12:00 PM PT (9:00 PM WAT) |

![architecture](docs/diagrams/evyplex-1-architecture.png)

## What it does
Evyplex collects the evidence behind each change in a Jira release, shows what is missing, and freezes a record that can be checked later.

1. Open **Release Evidence** in a Jira project, choose a release and load its evidence.
2. See the coverage for the release and the list of gaps.
3. Fix a gap, for example by linking the missing Confluence requirement page, then rebuild.
4. Freeze a snapshot. Evyplex stores it with a SHA-256 fingerprint, and **Verify** checks that it hasn't changed.

It includes rule templates for SOC 2, ISO 27001, PCI DSS and IEC 62304, a Jira issue panel, a printable evidence pack, CSV and JSON exports, and an Audit Assistant agent for Rovo. Evyplex helps teams gather evidence. It doesn't certify compliance or replace an auditor.

## Start here
1. [docs/PLAN.md](docs/PLAN.md): full product and build plan
2. [docs/milestones.md](docs/milestones.md): original milestone plan, M0–M6
3. [AGENTS.md](AGENTS.md): rules for coding agents (and humans)
4. [docs/forge-facts.md](docs/forge-facts.md): platform facts and spike results

## Docs
| File | What's in it |
|---|---|
| [PLAN.md](docs/PLAN.md) | Everything: problem, features, architecture, roles, delegation, milestones, risks |
| [milestones.md](docs/milestones.md) | M0–M6 exit criteria |
| [data-model.md](docs/data-model.md) | Entities, fields, status machines |
| [data-contract.md](docs/data-contract.md) | Resolver and action schemas |
| [screens.md](docs/screens.md) | Screen list and UX principles |
| [design-spec.md](docs/design-spec.md) | Tokens, components, states (Designer) |
| [rules-spec.md](docs/rules-spec.md) | Evidence rules spec |
| [twg-queries.md](docs/twg-queries.md) | Persisted & curated Teamwork Graph queries |
| [snapshot-spec.md](docs/snapshot-spec.md) | Canonical JSON & SHA-256 snapshot spec |
| [checklists.md](docs/checklists.md) | Build, security, QA, Devpost checklists |
| [diagrams/](docs/diagrams) | PNGs + Mermaid sources |

## Status
- [x] M0 Setup: the Forge app is registered and running in Jira and Confluence
- [x] M1 Core backend: evidence chains, rules and gap tracking
- [x] M2 Core UI: dashboard, chain view, gaps, evidence packs, issue panel and admin page
- [x] M3 End-to-end flow: find a gap, fix it, rebuild, freeze a snapshot and verify it
- [x] M4 Marketplace: production app and listing submitted to the Atlassian Marketplace
- [ ] M5 Polish, QA, install link: in production with an install link, final QA checklist still open
- [ ] M6 Video, landing page, submission: website live, submission in progress

Pull request, build and deployment evidence is not connected in this version. The rules and chain builder for it are in the code, but it needs a connected Bitbucket workspace and registered Teamwork Graph queries.

## Getting started
You need Node.js 20 or later, the [Forge CLI](https://developer.atlassian.com/platform/forge/getting-started/), and an Atlassian site with Jira and Confluence.

Build and check the app:

```sh
npm ci
npm run typecheck && npm test
npm ci --prefix static/dashboard-ui
for app in dashboard-ui panel-ui admin-ui; do npm --prefix static/$app run build; done
```

To run your own copy, register it first. This puts your own app ID in `manifest.yml`. Then deploy and install it:

```sh
forge register
forge deploy
forge install
```

## Team
Per Crucem: Martins (backend and DevOps), Siri (frontend, web and app) and Josh (UI/UX design).
