# Evyplex

**Audit-ready evidence for every change, from requirement to release.**

Atlassian Forge app for [Codegeist 2026](https://codegeist2026.devpost.com/).

| | |
|---|---|
| Category | Apps for Specialized Industries |
| Bonus prize target | Best Marketplace published app (+ Best apps with Teamwork Graph integration) |
| Website | [evyplex.xyz](https://evyplex.xyz) |
| Deadline | Dec 22, 2026, 12:00 PM PT (9:00 PM WAT) |

## What it does
Evyplex collects the evidence behind each change in a Jira release, shows what is missing, and freezes a record that can be checked later.

1. Open **Release Evidence** in a Jira project, choose a release and load its evidence.
2. See the coverage for the release and the list of gaps.
3. Fix a gap, for example by linking the missing Confluence requirement page, then rebuild.
4. Freeze a snapshot. Evyplex stores it with a SHA-256 fingerprint, and **Verify** checks that it hasn't changed.

It includes rule templates for SOC 2, ISO 27001, PCI DSS and IEC 62304, a Jira issue panel, a printable evidence pack, CSV and JSON exports, and an Audit Assistant agent for Rovo. Evyplex helps teams gather evidence. It doesn't certify compliance or replace an auditor.

## Docs
| File | What's in it |
|---|---|
| [OVERVIEW.md](docs/OVERVIEW.md) | Start here: what the app does, how it works, and its limits |
| [screens.md](docs/screens.md) | Every screen and where to find it |
| [rules-spec.md](docs/rules-spec.md) | Evidence rules, framework templates, gaps and coverage |
| [snapshot-spec.md](docs/snapshot-spec.md) | How snapshots are frozen, verified and exported |
| [data-model.md](docs/data-model.md) | What is stored |
| [data-contract.md](docs/data-contract.md) | Backend calls and Rovo actions |
| [twg-queries.md](docs/twg-queries.md) | Teamwork Graph queries and their status |
| [design-spec.md](docs/design-spec.md) | Design rules and styles |
| [forge-facts.md](docs/forge-facts.md) | Platform rules and current setup |
| [milestones.md](docs/milestones.md) | What is done and what is open |
| [checklists.md](docs/checklists.md) | Build, trust, QA and submission checks |
| [AGENTS.md](AGENTS.md) | Rules for coding agents and people working on the code |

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
