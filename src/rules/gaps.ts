import { AppError, type GapDTO, type GapStatus, type RuleId, type Severity } from '../shared/types';
import type { RuleResult } from './rules';

/**
 * Gap lifecycle (docs/data-model.md):
 *   open --fix + rebuild--> resolved
 *   open --accept risk (justification required)--> accepted_risk
 *   open/accepted_risk --rebuild finds the link--> resolved (automatically)
 *   resolved --rebuild fails the rule again--> open
 * One gap per (chain, rule): ids are deterministic so rebuilds are idempotent.
 */

export interface GapRecord extends GapDTO {
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  resolution?: 'auto' | 'manual';
  /** no_access results raise a gap that says so; it is never labelled "missing". */
  noAccess: boolean;
}

export const MIN_JUSTIFICATION_LENGTH = 10;

export const gapId = (chainId: string, ruleId: RuleId): string => `${chainId}|${ruleId}`;

export interface ReconcileInput {
  chainId: string;
  workItemKey: string;
  results: RuleResult[]; // enabled rules only
  existing: GapRecord[]; // all gaps for this chain
  now: string;
}

export interface ReconcileOutput {
  /** Full desired state of every touched gap (insert or update). */
  upserts: GapRecord[];
  created: GapRecord[];
  autoResolved: GapRecord[];
  reopened: GapRecord[];
}

export function reconcileGaps({ chainId, workItemKey, results, existing, now }: ReconcileInput): ReconcileOutput {
  const byRule = new Map(existing.map((g) => [g.ruleId, g]));
  const out: ReconcileOutput = { upserts: [], created: [], autoResolved: [], reopened: [] };

  for (const r of results) {
    const prev = byRule.get(r.ruleId);
    const failing = !r.passed;

    if (!prev) {
      if (!failing) continue;
      const g: GapRecord = {
        id: gapId(chainId, r.ruleId),
        chainId,
        workItemKey,
        ruleId: r.ruleId,
        severity: r.severity,
        status: 'open',
        reason: r.reason,
        noAccess: r.outcome === 'no_access',
        createdAt: now,
        updatedAt: now,
      };
      out.created.push(g);
      out.upserts.push(g);
      continue;
    }

    if (!failing) {
      if (prev.status === 'resolved') continue;
      const g: GapRecord = { ...prev, status: 'resolved', resolution: 'auto', resolvedAt: now, updatedAt: now, reason: r.reason, noAccess: false };
      out.autoResolved.push(g);
      out.upserts.push(g);
      continue;
    }

    // Still (or again) failing.
    if (prev.status === 'resolved') {
      const g: GapRecord = {
        ...prev,
        status: 'open',
        severity: r.severity,
        reason: r.reason,
        noAccess: r.outcome === 'no_access',
        resolution: undefined,
        resolvedAt: undefined,
        justification: undefined,
        decidedByAccountId: undefined,
        decidedAt: undefined,
        updatedAt: now,
      };
      out.reopened.push(g);
      out.upserts.push(g);
      continue;
    }

    const noAccess = r.outcome === 'no_access';
    if (prev.severity !== r.severity || prev.reason !== r.reason || prev.noAccess !== noAccess) {
      out.upserts.push({ ...prev, severity: r.severity, reason: r.reason, noAccess, updatedAt: now });
    }
  }
  return out;
}

const requireStatus = (gap: GapRecord, allowed: GapStatus[], action: string) => {
  if (!allowed.includes(gap.status)) {
    throw new AppError('VALIDATION_ERROR', `Cannot ${action} a gap that is ${gap.status}.`);
  }
};

export function acceptRisk(gap: GapRecord, justification: unknown, accountId: string, now: string): GapRecord {
  const text = typeof justification === 'string' ? justification.trim() : '';
  if (text.length < MIN_JUSTIFICATION_LENGTH) {
    throw new AppError('JUSTIFICATION_REQUIRED', `A written justification of at least ${MIN_JUSTIFICATION_LENGTH} characters is required.`, 'justification');
  }
  if (!accountId) throw new AppError('PERMISSION_DENIED', 'Accepting a risk requires a signed-in user.');
  requireStatus(gap, ['open'], 'accept risk on');
  return { ...gap, status: 'accepted_risk', justification: text, decidedByAccountId: accountId, decidedAt: now, updatedAt: now };
}

export function assignOwner(gap: GapRecord, ownerAccountId: unknown, now: string): GapRecord {
  if (typeof ownerAccountId !== 'string' || ownerAccountId.trim() === '') {
    throw new AppError('VALIDATION_ERROR', 'ownerAccountId is required', 'ownerAccountId');
  }
  return { ...gap, ownerAccountId: ownerAccountId.trim(), updatedAt: now };
}

export function resolveManually(gap: GapRecord, accountId: string, now: string, note?: string): GapRecord {
  requireStatus(gap, ['open', 'accepted_risk'], 'resolve');
  return {
    ...gap,
    status: 'resolved',
    resolution: 'manual',
    resolvedAt: now,
    decidedByAccountId: accountId,
    decidedAt: now,
    justification: note?.trim() || gap.justification,
    updatedAt: now,
  };
}

export function reopen(gap: GapRecord, now: string): GapRecord {
  requireStatus(gap, ['resolved', 'accepted_risk'], 'reopen');
  return {
    ...gap,
    status: 'open',
    resolution: undefined,
    resolvedAt: undefined,
    justification: undefined,
    decidedByAccountId: undefined,
    decidedAt: undefined,
    updatedAt: now,
  };
}

export const BLOCKING: Severity[] = ['critical', 'high'];
export const isBlocking = (g: Pick<GapDTO, 'status' | 'severity'>): boolean => g.status === 'open' && BLOCKING.includes(g.severity);

export function toGapDTO(g: GapRecord): GapDTO {
  const { createdAt: _c, updatedAt: _u, resolvedAt: _r, resolution: _res, noAccess: _n, ...dto } = g;
  return dto;
}
