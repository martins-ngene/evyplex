# Evyplex — Backend ↔ Frontend Integration Handshake (`HANDSHAKE.md`)

> **Status:** the screens and website described here are built. This guide explains how they connect to the backend. For what the app does today, see [docs/OVERVIEW.md](docs/OVERVIEW.md).

Everything the Frontend Engineer needs to build and wire **Lane E** (`static/dashboard-ui/`, `static/panel-ui/`, `static/admin-ui/`) and **Lane F** (`site/`) against the Evyplex Forge backend without touching backend internals.

---

## 1. Repository Folder Structure & Ownership Lanes

To prevent merge conflicts and satisfy [AGENTS.md](./AGENTS.md), each role edits only its own folders:

```text
evyplex/
├── AGENTS.md                        # Mandatory rules & review gates (read first)
├── HANDSHAKE.md                     # This BE <-> FE integration guide
├── TODO.md                          # Shared BE + FE task checklist (git-tracked)
├── manifest.yml                     # Human-owned Forge manifest (copied from scripts/manifest.template.yml)
├── package.json                     # Root backend + test + review-gate scripts
├── docs/                            # Human-owned specs (data-contract.md, design-spec.md, screens.md, OVERVIEW.md)
│
├── src/                             # [BACKEND — DO NOT EDIT FROM FE PRs; import types read-only]
│   ├── index.ts                     # Forge entrypoints (resolverHandler, lifecycle, Rovo handlers)
│   ├── shared/types.ts              # Shared TypeScript DTOs, enums, Result<T> envelope, DISCLAIMER
│   ├── chains/                      # Lane A: Persisted TWG queries (asUser), Jira/Confluence merge, 10-item batching
│   ├── rules/                       # Lane B: Pure evidence rules, 4 framework templates, gap lifecycle, coverage
│   ├── db/                          # Forge SQL migrations (v001..v010) & repositories
│   ├── snapshot/                    # Lane C: Canonical JSON, SHA-256, insert-only freeze & verify
│   ├── export/                      # Lane C: CSV, JSON, IEC 62304 CSV, Confluence v2 page writer, PrintViewModel
│   ├── notifications/               # Jira v3 ADF @mention comment notifier for Critical/assigned gaps
│   ├── resolvers/handlers.ts        # All 17 Custom UI resolvers
│   └── rovo/actions.ts              # Lane D: Rovo Audit Assistant actions
│
├── static/                          # [FRONTEND — LANE E: You own everything inside these 3 folders]
│   ├── dashboard-ui/                # jira:projectPage (key: evidence-dashboard) -> S1, S2, S3, S4 + Print View
│   │   └── build/                   # Compiled static output (gitignored; loaded by Forge resource 'dashboard-ui')
│   ├── panel-ui/                    # jira:issuePanel  (key: item-evidence)      -> S5 Issue Panel
│   │   └── build/                   # Compiled static output + icon.svg (loaded by Forge resource 'panel-ui')
│   └── admin-ui/                    # jira:adminPage   (key: evyplex-admin)      -> S6 Controls & Rules + S7 Onboarding
│       └── build/                   # Compiled static output (loaded by Forge resource 'admin-ui')
│
├── site/                            # [FRONTEND — LANE F: evyplex.xyz Cloudflare Pages site]
│   └── content/                     # Pre-written Markdown copy for /docs, /security, /privacy, /eula, /disclaimer
│
└── scripts/                         # Demo world seeder (seed-lumen-pay.mjs) & automated review gates
```

---

## 2. Critical Forge Custom UI Build Rules (Read Before Scaffolding Vite/React)

1. **Output paths must be `build/` with relative asset URLs (`base: './'`):**
   - Forge serves Custom UI bundles from subpath URLs inside an iframe. If Vite builds with `base: '/'`, CSS/JS fails to load in Jira (`404`).
   - In every `static/<app>/vite.config.ts`, set:
     ```ts
     export default defineConfig({
       base: './',
       build: { outDir: 'build', emptyOutDir: true },
     });
     ```
2. **Required Issue Panel Icon (`static/panel-ui/build/icon.svg`):**
   - `jira:issuePanel` in `manifest.yml` uses `icon: resource:panel-ui;icon.svg` so the app needs zero external image egress.
   - Put a clean SVG icon at `static/panel-ui/public/icon.svg` so Vite copies it to `static/panel-ui/build/icon.svg` on every build.
3. **Zero External CDN Assets (Strict CSP / Runs on Atlassian):**
   - **Never** load Google Fonts, unpkg scripts, external analytics, or remote image URLs in `index.html` or CSS.
   - Forge's strict Content Security Policy blocks undeclared external origins, and adding external egress disqualifies **Runs on Atlassian (RoA)**. Bundle all fonts/icons/styles locally inside each `static/<app>/` package.
4. **Opening External Evidence URLs from the Sandbox Iframe:**
   - Standard `<a href="..." target="_blank">` links are often blocked by Custom UI iframe sandboxing. Always open evidence links (`pull_request`, `build`, `deployment`, `requirement`, `evidencePageUrl`) via `@forge/bridge`:
     ```ts
     import { router } from '@forge/bridge';
     await router.open(evidenceUrl);
     ```
5. **Light & Dark Theme Support (QA 14.3):**
   - Call `view.theme.enable()` from `@forge/bridge` on app startup so Atlassian Design System tokens automatically adapt to Jira's light and dark themes.

---

## 3. Calling Backend Resolvers & Sharing TypeScript Types

You can import shared types **read-only** directly from `../../../src/shared/types` (and `PrintViewModel` from `../../../src/export/exporters`) in your frontend TypeScript code (`import type { ... }`), so zero backend runtime code is bundled into the browser.

### Standard Envelope & Typed `callResolver` Helper

Every resolver returns `Result<T>`:

```ts
import { invoke, view } from '@forge/bridge';
import type { ErrorCode, Result } from '../../../src/shared/types';

export class UiResolverError extends Error {
  constructor(
    public readonly code: ErrorCode,
    message: string,
    public readonly field?: string,
  ) {
    super(message);
  }
}

export async function callResolver<TData, TPayload = Record<string, unknown>>(
  key: string,
  payload?: TPayload,
): Promise<TData> {
  const res = await invoke<Result<TData>>(key, payload ?? {});
  if (!res || !res.ok) {
    const err = res && !res.ok ? res.error : { code: 'INTERNAL_ERROR' as const, message: 'Empty resolver response' };
    throw new UiResolverError(err.code, err.message, err.field);
  }
  return res.data;
}
```

### Reading Jira Context (`projectKey` and `workItemKey`)

```ts
const ctx = await view.getContext();

// Inside static/dashboard-ui (jira:projectPage):
const projectKey = ctx.extension?.project?.key as string; // e.g. "PAY"

// Inside static/panel-ui (jira:issuePanel):
const workItemKey = ctx.extension?.issue?.key as string; // e.g. "PAY-101"
```

### Error Codes to Handle in UI States

| `error.code` | When It Happens | Recommended UI Treatment |
|---|---|---|
| `VALIDATION_ERROR` | Bad field input (check `error.field`) | Highlight the matching input field inline |
| `JUSTIFICATION_REQUIRED` | `acceptGapRisk` justification `< 10` trimmed chars | Show inline error in the Accept Risk modal |
| `NOT_FOUND` | Unknown `projectKey`, `workItemKey`, `releaseId`, `gapId`, or `snapshotId` | Show calm empty/not-found banner |
| `PERMISSION_DENIED` | Viewer lacks Jira project/issue or Confluence space write permission | Show permission banner explaining Atlassian `asUser` access |
| `TWG_UNAVAILABLE` | Teamwork Graph returned 5xx or network error | Show retry banner ("Teamwork Graph temporarily unavailable — Retry") |
| `SNAPSHOT_IMMUTABLE` | Tampered snapshot failed integrity check before export | Show red tamper-alert banner |
| `INTERNAL_ERROR` | Unexpected exception | Show generic error toast/banner with retry |

---

## 4. Screen-by-Screen Resolver Integration Guide (All 17 Resolvers)

### A. `static/admin-ui/` — S7 Onboarding Wizard & S6 Controls & Rules

**Startup routing:** Call `getSettings({})`. If `onboarded === false`, open **S7 Onboarding Wizard** by default; if `onboarded === true`, open **S6 Controls & Rules** (with a *"Re-run Setup Wizard"* button).

1. **`getSettings`**
   - Input: `{ projectKey?: string }`
   - Output: `{ onboarded: boolean, defaultFrameworkId: FrameworkId, requirementSource: { mode: 'confluence_space' | 'jira_issue_type', value: string }, prodEnvironmentName: string, approvalSource: 'jira_approval' | 'jsm_change' | 'deploy_gate', changeWindow?: { days: number[], startUtc: string, endUtc: string } }`
2. **`listFrameworks`**
   - Input: `{}`
   - Output: `{ frameworks: Array<{ id: FrameworkId, name: string, version: string, controls: Array<{ id: string, title: string }>, rules: Array<{ ruleId: RuleId, enabled: boolean, severity: Severity, check: string, controlIds: string[] }> }> }`
   - *UI Note:* Show `controls` (`CC8.1`, `A.8.32`, etc.) clearly labeled **"Reference control IDs"** — never claim they certify compliance.
3. **`previewTestChain`** *(Step 3 of S7 Onboarding Wizard)*
   - Input: `{ workItemKey: string, frameworkId: FrameworkId }` (e.g. `{ workItemKey: 'PAY-101', frameworkId: 'soc2-cc8' }`)
   - Output: `{ chain: TraceChainDTO }` (runs live without writing to release tables!)
4. **`saveSettings`** *(Final step of S7 & settings form in S6)*
   - Input:
     ```ts
     {
       projectKey?: string, // omit for global default, or pass project key for per-project override
       defaultFrameworkId: 'soc2-cc8' | 'iso27001-a8' | 'pcidss-6' | 'iec62304',
       requirementSource: { mode: 'confluence_space' | 'jira_issue_type', value: string }, // e.g. 'PAYREQ' or 'Requirement'
       prodEnvironmentName: string, // e.g. 'production'
       approvalSource: 'jira_approval' | 'jsm_change' | 'deploy_gate',
       changeWindow?: { days: number[], startUtc: string, endUtc: string } // days: 0(Sun)..6(Sat), HH:mm 24h UTC
     }
     ```
   - Output: `{ savedAt: string }` (automatically sets `onboarded: true`)
5. **`updateRuleConfig`** *(S6 rule toggles & severity overrides)*
   - Input: `{ frameworkId: FrameworkId, rules: Array<{ ruleId: RuleId, enabled?: boolean, severity?: Severity, params?: Record<string, unknown> }> }`
     - Supported optional `params`: `R-REQ.requireApproved: boolean`, `R-REVIEW.minReviewers: number`, `R-APPROVAL.requireBeforeDeploy: boolean`.
   - Output: `{ updatedAt: string }`

---

### B. `static/dashboard-ui/` — S1 Dashboard, S2 Chain View, S3 Gaps Board, S4 Packs & Print View

#### S1 Release Evidence Dashboard & Batched Chain Building

1. **`listProjectReleases`**
   - Input: `{ projectKey: string }`
   - Output: `{ versions: Array<{ id: string, name: string, released: boolean, releaseDate?: string }> }`
2. **`getReleaseOverview`** *(Fast read of cached release/period state)*
   - Input (`ReleaseScopeInput`):
     - By release: `{ projectKey: 'PAY', fixVersion: '2.4', frameworkId: 'soc2-cc8' }`
     - By audit period (F13): `{ projectKey: 'PAY', periodStart: '2026-10-01', periodEnd: '2026-12-31', frameworkId: 'soc2-cc8' }`
   - Output: `{ releaseId: string, scope: ReleaseScopeInput, coverage: CoverageSummaryDTO, chains: TraceChainDTO[], lastBuiltAt?: string }`
3. **`buildChainsBatch`** *(Batched cursor loop — **mandatory** for 30+ item releases so Forge never times out)*
   - Each call processes at most **10 work items**. Loop until `nextCursor === null`:
     ```ts
     async function buildFullScope(
       scope: ReleaseScopeInput,
       forceRebuild: boolean,
       onProgress: (done: number, total: number, coverage: CoverageSummaryDTO) => void,
     ) {
       let cursor: string | undefined;
       do {
         const batch = await callResolver<{
           releaseId: string;
           processedChains: TraceChainDTO[];
           nextCursor: string | null;
           processedCount: number;
           totalCount: number;
           coverage: CoverageSummaryDTO;
         }>('buildChainsBatch', { scope, cursor, forceRebuild });

         onProgress(batch.processedCount, batch.totalCount, batch.coverage);
         cursor = batch.nextCursor ?? undefined;
       } while (cursor);

       return callResolver('getReleaseOverview', scope);
     }
     ```
   - *Tip:* If `getReleaseOverview` returns `chains.length === 0 && !lastBuiltAt`, automatically kick off `buildFullScope(scope, false, ...)` on first load. Wire the **"Rebuild"** button to `buildFullScope(scope, true, ...)`.

#### S2 Trace Chain View (Horizontal Left-to-Right Nodes)

Each `TraceChainDTO.links` array comes pre-ordered from the backend:
`requirement` → `work_item` → `pull_request` → `review` → `build` → `deployment` → `approval` (plus `test_evidence` when enabled or present).

- Render as an accessible `<ol>` / `<ul>` with `aria-label` per node.
- Always pair **colour + icon + text label** for `link.status`:
  - `'ok'` → Verified / Passed (green + check icon + clickable `link.evidenceUrl`)
  - `'failed'` → Failed check (red + error icon + clickable `link.evidenceUrl` if present, e.g. self-approved PR!)
  - `'missing'` → Missing link (amber/red + warning icon)
  - **`'no_access'`** → **MUST display `"No access"`** (neutral/grey lock icon + tooltip `"You don't have permission to view this repository or space"`). **Never** render `'no_access'` as `"Missing"` (QA checklist 14.3)!
- Show `link.capturedAt` (UTC ISO timestamp) in the node's tooltip.

#### S3 Gaps Board

1. **`listGaps`**
   - Input: `{ releaseId: string, severity?: Severity, status?: 'open' | 'resolved' | 'accepted_risk', ruleId?: RuleId, ownerAccountId?: string }`
   - Output: `{ gaps: GapDTO[] }` (already sorted `critical -> high -> medium -> low`, then `workItemKey`)
2. **`assignGap`**
   - Input: `{ gapId: string, ownerAccountId: string, notifyOnIssue?: boolean }`
   - Output: `{ gap: GapDTO }` (posts a Jira `@mention` comment on the work item when `notifyOnIssue: true` or `severity === 'critical'`)
3. **`acceptGapRisk`**
   - Input: `{ gapId: string, justification: string }`
   - *Validation:* `justification.trim().length` **must be at least 10 characters** (otherwise returns `JUSTIFICATION_REQUIRED`). Backend automatically records `decidedByAccountId` and `decidedAt` and clears `hasBlockingGap` on the chain if no other Critical/High gaps remain!
   - Output: `{ gap: GapDTO }`
4. **`reopenOrResolveGap`**
   - Input: `{ gapId: string, action: 'resolve' | 'reopen', note?: string }`
   - Output: `{ gap: GapDTO }`

#### S4 Evidence Packs & Print-to-PDF View

1. **`listSnapshots`**
   - Input: `{ releaseId: string }`
   - Output: `{ snapshots: SnapshotDTO[] }` (newest `version` first; includes `sha256` and `evidencePageUrl` if published to Confluence)
2. **`freezeSnapshot`**
   - Input: `{ releaseId: string, publishConfluenceSpaceKey?: string }` (if `publishConfluenceSpaceKey` is passed, freezes AND publishes the Confluence evidence page in one step!)
   - Output: `{ snapshot: SnapshotDTO }`
3. **`verifySnapshot`**
   - Input: `{ snapshotId: string }`
   - Output: `{ snapshotId: string, match: boolean, storedSha256: string, computedSha256: string, verifiedAt: string }`
   - *UI Note:* Render `storedSha256`, `computedSha256`, and `frozenAt` in monospace (`<code>`) with a one-click copy button, and show a clear **Hash Match** / **Hash Mismatch** badge.
4. **`exportEvidencePack`**
   - Input: `{ snapshotId: string, format: 'csv' | 'json' | 'iec62304_csv' | 'confluence_page' | 'print_model', confluenceSpaceKey?: string }`
   - Output: `{ format: string, filename?: string, content?: string, pageUrl?: string, printModel?: PrintViewModel }`
   - **Downloading CSV / JSON in the browser:**
     ```ts
     const exp = await callResolver<{ filename: string; content: string }>('exportEvidencePack', {
       snapshotId,
       format: 'csv', // or 'json' or 'iec62304_csv'
     });
     const mime = format === 'json' ? 'application/json;charset=utf-8' : 'text/csv;charset=utf-8';
     const url = URL.createObjectURL(new Blob([exp.content], { type: mime }));
     const a = document.createElement('a');
     a.href = url;
     a.download = exp.filename;
     a.click();
     URL.revokeObjectURL(url);
     ```
   - **Browser Print / Save as PDF (`format: 'print_model'`):**
     - Forge does not run headless Chromium on the backend (`docs/snapshot-spec.md`). Instead, call `exportEvidencePack({ snapshotId, format: 'print_model' })` to fetch `printModel` (`PrintViewModel` in [exporters.ts](./src/export/exporters.ts)), switch into a clean `@media print` report view (Cover header with monospace SHA-256, Summary & Rules breakdown table, Traceability Chains table, Open Gaps & Accepted Risks table with who/when/justification, Sign-off boxes from `printModel.signOffFields`, and `printModel.disclaimer` footer), and trigger `window.print()`.

---

### C. `static/panel-ui/` — S5 Jira Issue Panel

1. **`getWorkItemChain`**
   - Read `workItemKey` from `await view.getContext()` (`ctx.extension.issue.key`).
   - Input: `{ workItemKey: string, frameworkId?: FrameworkId, refresh?: boolean }`
     - Pass `refresh: false` on initial panel mount (reads fast cache if present, or builds once); pass `refresh: true` when the user clicks the panel's **Refresh** icon button.
   - Output: `{ chain: TraceChainDTO }`
   - Render compact link pills (`ok` / `failed` / `missing` / `no_access`) + open gap severity chips.

---

## 5. Website (`site/` — `evyplex.xyz`) Content Handshake

All backend-authored copy for the Marketplace-required routes is ready in `site/content/`:

| Website Route | Source Markdown File | Owner |
|---|---|---|
| `/` | Hero (`"Audit-ready evidence for every change, from requirement to release."`), demo video, how it works, "Runs on Atlassian" trust badges, Marketplace CTA | FE + DS |
| `/docs` | [site/content/docs.md](./site/content/docs.md) | Copy ready -> FE renders page |
| `/security` | [site/content/security.md](./site/content/security.md) | Copy ready -> FE renders page |
| `/privacy` | [site/content/privacy.md](./site/content/privacy.md) | Copy ready -> FE renders page *(must be live before Marketplace submit)* |
| `/eula` | [site/content/eula.md](./site/content/eula.md) | Copy ready -> FE renders page *(must be live before Marketplace submit)* |
| `/disclaimer` | [site/content/disclaimer.md](./site/content/disclaimer.md) | Copy ready -> FE renders page |
| `/support` | Contact (`support@evyplex.xyz`) + response expectations | FE |

---

## 6. Mandatory Compliance Wording & Review Gates

Before opening or merging any frontend PR, verify these gates:

1. **Never use the words `"compliant"` or `"certified"`** in UI copy, badges, empty states, or `site/` pages! Use `"Passing"`, `"Complete"`, `"Gaps open"`, `"Accepted risk"`, or `"Evidence coverage"`.
2. **Display `DISCLAIMER`** (exported from [src/shared/types.ts](./src/shared/types.ts)) in:
   - S7 Onboarding Wizard footer
   - S4 Evidence Packs / Print-to-PDF report footer
3. **No hardcoded demo data in production UI:** All demo data comes from real resolvers reading the seeded `PAY` Release `2.4` Jira/Confluence/Bitbucket site.
4. **Run automated checks from the repo root:**
   ```bash
   npm test          # Runs all 115 backend + E2E resolver tests
   npm run typecheck # Verifies TypeScript types
   npm run gates     # Runs no-raw-cypher, manifest validation, and wording/RoA gates
   ```
5. **Live testing with Forge Tunnel:**
   - Build the three UI apps into `static/*/build/`, then run `forge deploy` once followed by `forge tunnel` to test live against Jira & Confluence.
