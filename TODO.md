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
- [x] Copy `scripts/manifest.template.yml` to `./manifest.yml`, run `forge register` (`ari:cloud:ecosystem::app/b2f45efb-3e0f-4314-acf8-aa14aa9e3928`), verify `npm run gates && forge lint`, and deploy/install on `martinsngene.atlassian.net` (Jira + Confluence)
- [x] Provision Jira project `PAY` (`Lumen Pay`) and Confluence space `PAYREQ` (`PAY Requirements`) + seed 38 Release `2.4` work items (`node scripts/seed-lumen-pay.mjs --apply`)
- [ ] Connect Bitbucket workspace/repo (`scripts/lumen-pay-bitbucket-pipelines.yml`) to `martinsngene.atlassian.net` and create demo PRs/builds/deployments (including 2 self-approved PRs and 1 orphan PR)
- [ ] Register persisted Teamwork Graph queries (`evyplex.workItemDevLinks`, `evyplex.prBuildsAndDeploys`, `evyplex.workItemRequirementPages`) and record M0 spike results in `docs/forge-facts.md` & `docs/twg-queries.md`
- [ ] Enable Rovo / Atlassian Intelligence on `martinsngene.atlassian.net` (`admin.atlassian.com`) and verify `Evyplex Audit Assistant` in Rovo Chat
- [ ] Co-sign `docs/data-contract.md` v1 freeze with FE
- [ ] Purchase/configure `evyplex.xyz` DNS on Cloudflare + `support@evyplex.xyz` email routing
- [ ] Review legal/Marketplace drafts in `site/content/*.md`, create Marketplace Partner profile, deploy Forge app to production (`forge deploy -e production` with distribution enabled), and submit Marketplace listing (M4)
- [ ] Test fresh-site install link (M5) and submit Devpost entry + video technical walkthrough (M6)

---

## 2. Frontend Custom UI & Website (FE — Lane E & Lane F)

### App Setup & Shared Plumbing
- [x] Scaffold Vite/React Custom UI builds in `static/dashboard-ui/`, `static/panel-ui/`, and `static/admin-ui/`
- [x] Configure each app to output static assets to `static/<app>/build/` with relative base (`base: './'`)
- [x] Place panel icon at `static/panel-ui/public/icon.svg` (copied to `static/panel-ui/build/icon.svg`, required by `resource:panel-ui;icon.svg` in manifest)
- [x] Enable Forge light/dark theme switching via `view.theme.enable()` (`@forge/bridge`) and use `router.open(url)` for external evidence links
- [x] Add typed `invoke` wrapper over `src/shared/types.ts` (`static/dashboard-ui/live/api.ts`)

### `static/admin-ui/` (`jira:adminPage` — `evyplex-admin`)
- [x] **S7 Onboarding Wizard (Must):** 4-step setup (`getSettings`, `listFrameworks`, `previewTestChain`, `saveSettings`) + visible non-certification `DISCLAIMER` (verified live on Jira!)
- [x] **S6 Controls & Rules (Should):** Framework template picker, rule enable/disable toggles, severity selectors, reference-only control badges (`updateRuleConfig`)

### `static/dashboard-ui/` (`jira:projectPage` — `evidence-dashboard`)
- [x] **S1 Release Evidence Dashboard (Must):** Release (`listProjectReleases`) & audit period date-range picker, batched build progress bar looping `buildChainsBatch` until `nextCursor === null`, coverage gauge, severity counters, per-rule breakdown, and chains table (`getReleaseOverview`)
- [x] **S2 Trace Chain View (Must):** Horizontal accessible list (`Requirement -> Work item -> PR -> Review -> Build -> Deploy -> Approval`), status icon + colour + label (`ok`, `failed`, `missing`, and **`no_access` shown as "No access", never "Missing"**), `capturedAt` tooltip, and clickable `evidenceUrl`
- [x] **S3 Gaps Board (Must):** Grouped by severity (`listGaps`), owner assignment (`assignGap` with optional `notifyOnIssue`), manual resolve/reopen (`reopenOrResolveGap`), and **Accept Risk modal** enforcing `>= 10` characters justification (`acceptGapRisk`)
- [x] **S4 Evidence Packs & Print View (Must):** Snapshot table (`listSnapshots`) with monospace `sha256` + copy button, Freeze button (`freezeSnapshot` with optional Confluence space key), Verify badge (`verifySnapshot` Match/Mismatch), CSV/JSON downloads (`exportEvidencePack`), and professional browser **Print / Save as PDF** view hydrated from `exportEvidencePack({ format: 'print_model' })` + `DISCLAIMER` footer

### `static/panel-ui/` (`jira:issuePanel` — `item-evidence`)
- [x] **S5 Jira Issue Panel (Must):** Read `extension.issue.key` from `view.getContext()`, render compact chain nodes + open gap chips + refresh button (`getWorkItemChain`)

### `site/` (`evyplex.xyz` — Lane F)
- [x] Scaffold Next.js site (`site/`) with landing page + 24 interactive design preview routes (`/[screen]`)
- [ ] Verify/render final `/docs`, `/security`, `/privacy`, `/eula`, `/support`, and `/disclaimer` public routes from `site/content/*.md` before deploying `evyplex.xyz` to Cloudflare Pages

### Review Gates & Final Visual Polish
- [x] Run `npm run gates` (verifies zero raw Cypher and zero `"compliant"` / `"certified"` claims in `src/` and `static/`)
- [ ] Final live QA & visual polish pass across all screens + print-to-PDF layout sign-off (M5)
