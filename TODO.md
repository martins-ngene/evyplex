# Evyplex — Shared Build Checklist (`TODO.md`)

Shared progress tracker for **Backend Lead (BE)** and **Frontend Engineer (FE)** (plus **Designer (DS)** touchpoints).  
**Hard deadline:** Dec 22, 2026, 12:00 PM PT (aim to submit on Devpost by Dec 21).  
**Frontend integration reference:** See [HANDSHAKE.md](./HANDSHAKE.md).

---

## 1. Backend & Platform (BE — Martins)

### Completed in Repo (`src/`, `scripts/`, `site/content/`)
- [x] TypeScript, Vitest (`115/115` passing), shared types (`src/shared/types.ts`), and automated review gates (`npm run gates`)
- [x] Canonical JSON, SHA-256, and UTF-8 multi-byte chunking (`src/snapshot/canonical.ts`)
- [x] Pure evidence rules engine (`R-REQ`, `R-PR`, `R-REVIEW`, `R-BUILD`, `R-DEPLOY`, `R-APPROVAL`, `R-WINDOW`, `R-TEST-EVIDENCE`) + 49 table-driven tests (`src/rules/`)
- [x] All 4 framework templates (`soc2-cc8`, `iso27001-a8`, `pcidss-6`, `iec62304`) + admin override validation (`src/rules/frameworks.ts`)
- [x] Gap lifecycle (`open -> resolved`, `open -> accepted_risk` with required justification + who/when, idempotent rebuilds) & coverage maths (`src/rules/gaps.ts`, `src/rules/coverage.ts`)
- [x] Forge SQL schema migrations (`v001`..`v010`) & parameterised repositories with insert-only snapshot enforcement (`src/db/`)
- [x] Batched trace chain builder (`MAX_BATCH_SIZE = 10` cursor batches, persisted TWG query keys via `asUser()`, 25-row page loop, `no_access` vs `missing`, release & period scopes) (`src/chains/`)
- [x] Insert-only snapshot freeze, listing, and SHA-256 chunk verification (`src/snapshot/service.ts`)
- [x] Evidence pack exporters: UTF-8 BOM + formula-safe CSV, JSON, IEC 62304 trace matrix CSV, Confluence v2 XHTML evidence page publisher (`asUser`), print-view data model, and viewer visibility redaction (`src/export/`)
- [x] Rovo Audit Assistant actions (`find-gaps`, `explain-chain`, `coverage-summary`) (`src/rovo/`)
- [x] Jira v3 ADF `@mention` notifications on Critical/assigned gaps (`src/notifications/`)
- [x] All 17 backend resolvers & Forge entrypoints + 38-item M3 E2E test (`src/resolvers/`, `src/index.ts`)
- [x] Forge-validated manifest template (`scripts/manifest.template.yml`) & Lumen Pay 38-item seeder (`scripts/seed-lumen-pay.mjs`)
- [x] Backend-owned Markdown copy drafts for `/docs`, `/security`, `/privacy`, `/eula`, `/disclaimer`, and Marketplace listing (`site/content/`)

### Remaining Live-Platform & Submission Tasks (BE)
- [ ] Copy `scripts/manifest.template.yml` to `./manifest.yml`, run `forge register`, and verify `npm run gates && forge lint`
- [ ] Connect Jira `PAY`, Confluence `PAYREQ`, and Bitbucket workspace on dev site; push `scripts/lumen-pay-bitbucket-pipelines.yml` to demo repo
- [ ] Register persisted Teamwork Graph queries (`evyplex.workItemDevLinks`, `evyplex.prBuildsAndDeploys`, `evyplex.workItemRequirementPages`) and record M0 spike results in `docs/forge-facts.md` & `docs/twg-queries.md`
- [ ] Run `node scripts/seed-lumen-pay.mjs --apply` and create the demo PRs/builds/deployments (including 2 self-approved PRs and 1 orphan PR)
- [ ] Co-sign `docs/data-contract.md` v1 freeze with FE
- [ ] Purchase/configure `evyplex.xyz` DNS on Cloudflare + `support@evyplex.xyz` email routing
- [ ] Review legal/Marketplace drafts in `site/content/*.md`, create Marketplace Partner profile, deploy Forge app to production (`distribution` enabled), and submit Marketplace listing (M4)
- [ ] Test fresh-site install link (M5) and submit Devpost entry + video technical walkthrough (M6)

---

## 2. Frontend Custom UI & Website (FE — Lane E & Lane F)

### App Setup & Shared Plumbing
- [ ] Scaffold Vite/React (or Atlaskit) Custom UI builds in `static/dashboard-ui/`, `static/panel-ui/`, and `static/admin-ui/`
- [ ] Configure each app to output static assets to `static/<app>/build/` with relative base (`base: './'`)
- [ ] Place panel icon at `static/panel-ui/public/icon.svg` (copied to `static/panel-ui/build/icon.svg`, required by `resource:panel-ui;icon.svg` in manifest)
- [ ] Enable Forge light/dark theme switching via `view.theme.enable()` (`@forge/bridge`) and use `router.open(url)` for external evidence links
- [ ] Add typed `invoke` wrapper over `src/shared/types.ts` (see [HANDSHAKE.md](./HANDSHAKE.md))

### `static/admin-ui/` (`jira:adminPage` — `evyplex-admin`)
- [ ] **S7 Onboarding Wizard (Must):** 4-step setup (`getSettings`, `listFrameworks`, `previewTestChain`, `saveSettings`) + visible non-certification `DISCLAIMER`
- [ ] **S6 Controls & Rules (Should):** Framework template picker, rule enable/disable toggles, severity selectors, reference-only control badges (`updateRuleConfig`)

### `static/dashboard-ui/` (`jira:projectPage` — `evidence-dashboard`)
- [ ] **S1 Release Evidence Dashboard (Must):** Release (`listProjectReleases`) & audit period date-range picker, batched build progress bar looping `buildChainsBatch` until `nextCursor === null`, coverage gauge, severity counters, per-rule breakdown, and chains table (`getReleaseOverview`)
- [ ] **S2 Trace Chain View (Must):** Horizontal accessible list (`Requirement -> Work item -> PR -> Review -> Build -> Deploy -> Approval`), status icon + colour + label (`ok`, `failed`, `missing`, and **`no_access` shown as "No access", never "Missing"**), `capturedAt` tooltip, and clickable `evidenceUrl`
- [ ] **S3 Gaps Board (Must):** Grouped by severity (`listGaps`), owner assignment (`assignGap` with optional `notifyOnIssue`), manual resolve/reopen (`reopenOrResolveGap`), and **Accept Risk modal** enforcing `>= 10` characters justification (`acceptGapRisk`)
- [ ] **S4 Evidence Packs & Print View (Must):** Snapshot table (`listSnapshots`) with monospace `sha256` + copy button, Freeze button (`freezeSnapshot` with optional Confluence space key), Verify badge (`verifySnapshot` Match/Mismatch), CSV/JSON downloads (`exportEvidencePack`), and professional browser **Print / Save as PDF** view hydrated from `exportEvidencePack({ format: 'print_model' })` + `DISCLAIMER` footer

### `static/panel-ui/` (`jira:issuePanel` — `item-evidence`)
- [ ] **S5 Jira Issue Panel (Must):** Read `extension.issue.key` from `view.getContext()`, render compact chain nodes + open gap chips + refresh button (`getWorkItemChain`)

### `site/` (`evyplex.xyz` — Lane F)
- [ ] Build static site for Cloudflare Pages rendering `/` (landing hero, video embed, "Runs on Atlassian" trust points, Marketplace button), `/support`, and the Markdown pages in `site/content/` (`/docs`, `/security`, `/privacy`, `/eula`, `/disclaimer`)

### Review Gates Before Merging FE PRs
- [ ] Run `npm run gates` (verifies zero raw Cypher and zero `"compliant"` / `"certified"` claims in `src/` and `static/`)
- [ ] Verify empty, loading, error (`TWG_UNAVAILABLE`, `PERMISSION_DENIED`), dark-mode, and `no_access` states without hardcoded demo data in production UI
