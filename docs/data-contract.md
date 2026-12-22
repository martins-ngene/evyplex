# Evyplex: Data Contract (v1.0)

Every call between the screens and the backend, and every Rovo action, as the app has them today. The types are in `src/shared/types.ts` and the calls in `src/resolvers/`. Record any change here before changing the code.

## Conventions
- **Names:** `camelCase` resolver keys (`@forge/bridge` `invoke(key, payload)`); `kebab-case` action keys (matching `manifest.yml`).
- **Envelope:** Every resolver response returns `{ ok: true, data: T }` or `{ ok: false, error: { code: ErrorCode, message: string, field?: string } }`.
- **Timestamps & IDs:** ISO-8601 UTC strings (`YYYY-MM-DDTHH:mm:ss.sssZ`). All IDs and ARIs are strings.
- **Compliance copy rule:** No field, enum, or message may claim `"compliant"` or `"certified"`. Use `"complete"`, `"passing"`, `"gaps_open"`, or `"accepted_risk"`.

## Shared Domain Types

```ts
export type FrameworkId = 'soc2-cc8' | 'iso27001-a8' | 'pcidss-6' | 'iec62304';
export type RuleId =
  | 'R-REQ'
  | 'R-PR'
  | 'R-REVIEW'
  | 'R-BUILD'
  | 'R-DEPLOY'
  | 'R-APPROVAL'
  | 'R-WINDOW'
  | 'R-TEST-EVIDENCE';

export type Severity = 'critical' | 'high' | 'medium' | 'low';
export type LinkType = 'requirement' | 'work_item' | 'pull_request' | 'review' | 'build' | 'deployment' | 'approval' | 'test_evidence';
export type LinkStatus = 'ok' | 'missing' | 'failed' | 'no_access';
export type GapStatus = 'open' | 'resolved' | 'accepted_risk';

export type ErrorCode =
  | 'VALIDATION_ERROR'
  | 'NOT_FOUND'
  | 'PERMISSION_DENIED'
  | 'JUSTIFICATION_REQUIRED'
  | 'SNAPSHOT_IMMUTABLE'
  | 'TWG_UNAVAILABLE'
  | 'INTERNAL_ERROR';

export interface ReleaseScopeInput {
  projectKey: string;
  fixVersion?: string;
  periodStart?: string; // YYYY-MM-DD
  periodEnd?: string;   // YYYY-MM-DD
  frameworkId: FrameworkId;
}

export interface TraceLinkDTO {
  id: string;
  chainId: string;
  type: LinkType;
  ref: string;
  status: LinkStatus;
  evidenceUrl?: string;
  attributes: Record<string, unknown>;
  capturedAt: string;
}

export interface GapDTO {
  id: string;
  chainId: string;
  workItemKey: string;
  ruleId: RuleId;
  severity: Severity;
  status: GapStatus;
  reason: string;
  ownerAccountId?: string;
  justification?: string;
  decidedByAccountId?: string;
  decidedAt?: string;
}

export interface TraceChainDTO {
  id: string;
  releaseId: string;
  workItemKey: string;
  summary: string;
  completeness: number; // 0..1
  hasBlockingGap: boolean; // open critical or high
  builtAt: string;
  links: TraceLinkDTO[];
  gaps: GapDTO[];
}

export interface CoverageSummaryDTO {
  releaseId: string;
  totalChains: number;
  passingChains: number; // zero open critical/high gaps
  coveragePercent: number; // 0..100
  gapsBySeverity: Record<Severity, number>;
  acceptedRiskCount: number;
  byRule: Array<{ ruleId: RuleId; passedCount: number; failedCount: number; enabled: boolean; severity: Severity }>;
}

export interface SnapshotDTO {
  id: string;
  releaseId: string;
  version: number;
  frozenAt: string;
  frozenByAccountId: string;
  sha256: string;
  evidencePageUrl?: string;
  coveragePercent: number;
  totalChains: number;
}
```

## Resolvers (UI ↔ Backend)

| Key | Input | Output (`data`) | Errors | Used by |
|---|---|---|---|---|
| `getSettings` | `{ projectKey?: string }` | `{ onboarded: boolean, defaultFrameworkId: FrameworkId, requirementSource: { mode: 'confluence_space' \| 'jira_issue_type', value: string }, prodEnvironmentName: string, approvalSource: 'jira_approval' \| 'jsm_change' \| 'deploy_gate', changeWindow?: { days: number[], startUtc: string, endUtc: string } }` | `PERMISSION_DENIED` | S1, S6, S7 |
| `saveSettings` | `{ projectKey?: string, defaultFrameworkId: FrameworkId, requirementSource: { mode: 'confluence_space' \| 'jira_issue_type', value: string }, prodEnvironmentName: string, approvalSource: string, changeWindow?: object }` | `{ savedAt: string }` | `VALIDATION_ERROR`, `PERMISSION_DENIED` | S6, S7 |
| `listFrameworks` | `{}` | `{ frameworks: Array<{ id: FrameworkId, name: string, version: string, controls: Array<{ id: string, title: string }>, rules: Array<{ ruleId: RuleId, enabled: boolean, severity: Severity, check: string, controlIds: string[] }> }> }` | — | S1, S6, S7 |
| `updateRuleConfig` | `{ frameworkId: FrameworkId, rules: Array<{ ruleId: RuleId, enabled: boolean, severity: Severity, params?: Record<string, unknown> }> }` | `{ updatedAt: string }` | `VALIDATION_ERROR`, `PERMISSION_DENIED` | S6 |
| `previewTestChain` | `{ workItemKey: string, frameworkId: FrameworkId }` | `{ chain: TraceChainDTO }` | `NOT_FOUND`, `TWG_UNAVAILABLE` | S7 |
| `listProjectReleases` | `{ projectKey: string }` | `{ versions: Array<{ id: string, name: string, released: boolean, releaseDate?: string }> }` | `NOT_FOUND`, `PERMISSION_DENIED` | S1 |
| `getReleaseOverview` | `ReleaseScopeInput` | `{ releaseId: string, scope: ReleaseScopeInput, coverage: CoverageSummaryDTO, chains: TraceChainDTO[], lastBuiltAt?: string }` | `VALIDATION_ERROR`, `NOT_FOUND` | S1, S2 |
| `buildChainsBatch` | `{ scope: ReleaseScopeInput, cursor?: string, forceRebuild?: boolean }` | `{ releaseId: string, processedChains: TraceChainDTO[], nextCursor: string \| null, processedCount: number, totalCount: number, coverage: CoverageSummaryDTO }` | `VALIDATION_ERROR`, `TWG_UNAVAILABLE` | S1, S2 |
| `getWorkItemChain` | `{ workItemKey: string, frameworkId?: FrameworkId, refresh?: boolean }` | `{ chain: TraceChainDTO }` | `NOT_FOUND`, `PERMISSION_DENIED`, `TWG_UNAVAILABLE` | S2, S5 |
| `listGaps` | `{ releaseId: string, severity?: Severity, status?: GapStatus, ruleId?: RuleId, ownerAccountId?: string }` | `{ gaps: GapDTO[] }` | `NOT_FOUND` | S3 |
| `assignGap` | `{ gapId: string, ownerAccountId: string, notifyOnIssue?: boolean }` | `{ gap: GapDTO }` | `NOT_FOUND`, `VALIDATION_ERROR`, `PERMISSION_DENIED` | S3 |
| `acceptGapRisk` | `{ gapId: string, justification: string }` | `{ gap: GapDTO }` | `JUSTIFICATION_REQUIRED`, `NOT_FOUND`, `PERMISSION_DENIED` | S3 |
| `reopenOrResolveGap` | `{ gapId: string, action: 'resolve' \| 'reopen', note?: string }` | `{ gap: GapDTO }` | `NOT_FOUND`, `VALIDATION_ERROR` | S3 |
| `listSnapshots` | `{ releaseId: string }` | `{ snapshots: SnapshotDTO[] }` | `NOT_FOUND` | S4 |
| `freezeSnapshot` | `{ releaseId: string, publishConfluenceSpaceKey?: string }` | `{ snapshot: SnapshotDTO }` | `NOT_FOUND`, `PERMISSION_DENIED` | S4 |
| `verifySnapshot` | `{ snapshotId: string }` | `{ snapshotId: string, match: boolean, storedSha256: string, computedSha256: string, verifiedAt: string }` | `NOT_FOUND` | S4 |
| `exportEvidencePack` | `{ snapshotId: string, format: 'csv' \| 'iec62304_csv' \| 'json' \| 'confluence_page' \| 'print_model', confluenceSpaceKey?: string }` | `{ format: string, filename?: string, content?: string, pageUrl?: string, printModel?: object }` | `NOT_FOUND`, `PERMISSION_DENIED` | S4 |

## Actions (Rovo Agent: `audit-assistant`)

| Key | Input Schema | Output | Notes |
|---|---|---|---|
| `find-gaps` | `{ projectKey: string, fixVersion?: string, periodStart?: string, periodEnd?: string, ruleId?: RuleId, severity?: Severity, status?: GapStatus }` | `{ total: number, gaps: Array<{ workItemKey: string, ruleId: RuleId, severity: Severity, status: GapStatus, reason: string, ownerAccountId?: string, issueUrl: string }> }` | Filters results to work items visible to invoking user (`asUser`). |
| `explain-chain` | `{ workItemKey: string, frameworkId?: FrameworkId }` | `{ workItemKey: string, completeness: number, links: TraceLinkDTO[], openGaps: GapDTO[], plainSummary: string }` | Rebuilds or reads cached chain `asUser` and summarizes broken/passing links with evidence URLs. |
| `coverage-summary` | `{ projectKey: string, fixVersion?: string, periodStart?: string, periodEnd?: string, frameworkId?: FrameworkId }` | `{ coverage: CoverageSummaryDTO, latestSnapshot?: SnapshotDTO, disclaimer: string }` | Always includes reminder that coverage tracks configured evidence rules, not compliance certification. |

## Changelog
| Version | Date | Change | By |
|---|---|---|---|
| v0 | Nov 25, 2026 | Skeleton created | Team |
| v0.9 | Nov 25, 2026 | Populated M0/M1 draft DTOs, S1–S7 resolvers, and Rovo actions from the product plan | Martins Ngene |
| v1.0 | Dec 22, 2026 | Matched to the finished app: added `controlIds` to `listFrameworks` and the `iec62304_csv` export format | Martins Ngene |
