/**
 * Shared domain types. Mirrors docs/data-contract.md (v0.9).
 * Any change here must be recorded in the data contract first.
 */

export type FrameworkId = 'soc2-cc8' | 'iso27001-a8' | 'pcidss-6' | 'iec62304';

export const RULE_IDS = [
  'R-REQ',
  'R-PR',
  'R-REVIEW',
  'R-BUILD',
  'R-DEPLOY',
  'R-APPROVAL',
  'R-WINDOW',
  'R-TEST-EVIDENCE',
] as const;
export type RuleId = (typeof RULE_IDS)[number];

export const SEVERITIES = ['critical', 'high', 'medium', 'low'] as const;
export type Severity = (typeof SEVERITIES)[number];

export type LinkType =
  | 'requirement'
  | 'work_item'
  | 'pull_request'
  | 'review'
  | 'build'
  | 'deployment'
  | 'approval'
  | 'test_evidence';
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

export type ApprovalSource = 'jira_approval' | 'jsm_change' | 'deploy_gate';

export interface ReleaseScopeInput {
  projectKey: string;
  fixVersion?: string;
  periodStart?: string; // YYYY-MM-DD
  periodEnd?: string; // YYYY-MM-DD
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

export interface RuleBreakdown {
  ruleId: RuleId;
  passedCount: number;
  failedCount: number;
  enabled: boolean;
  severity: Severity;
}

export interface CoverageSummaryDTO {
  releaseId: string;
  totalChains: number;
  passingChains: number;
  coveragePercent: number; // 0..100
  gapsBySeverity: Record<Severity, number>;
  acceptedRiskCount: number;
  byRule: RuleBreakdown[];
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

export interface ChangeWindow {
  days: number[]; // 0 = Sunday .. 6 = Saturday (UTC)
  startUtc: string; // HH:mm
  endUtc: string; // HH:mm
}

export interface Settings {
  onboarded: boolean;
  defaultFrameworkId: FrameworkId;
  requirementSource: { mode: 'confluence_space' | 'jira_issue_type'; value: string };
  prodEnvironmentName: string;
  approvalSource: ApprovalSource;
  changeWindow?: ChangeWindow;
}

/** Resolver envelope. */
export type Result<T> = { ok: true; data: T } | { ok: false; error: { code: ErrorCode; message: string; field?: string } };

export class AppError extends Error {
  constructor(
    public readonly code: ErrorCode,
    message: string,
    public readonly field?: string,
  ) {
    super(message);
    this.name = 'AppError';
  }
}

/** Shown in onboarding, export footers, Rovo answers. Never claim compliance or certification. */
export const DISCLAIMER =
  'Evyplex helps teams gather change-management evidence against configured rules. ' +
  'It does not certify or attest conformity with any framework and does not replace an auditor\'s judgement.';
