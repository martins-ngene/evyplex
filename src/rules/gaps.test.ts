import { describe, expect, it } from 'vitest';
import type { RuleId, Severity } from '../shared/types';
import { completeness, computeCoverage } from './coverage';
import { resolveRuleConfigs } from './frameworks';
import { acceptRisk, assignOwner, gapId, isBlocking, reconcileGaps, reopen, resolveManually, toGapDTO, type GapRecord } from './gaps';
import type { RuleResult } from './rules';

const T0 = '2026-12-10T10:00:00.000Z';
const T1 = '2026-12-11T10:00:00.000Z';
const res = (ruleId: RuleId, passed: boolean, severity: Severity = 'critical', outcome?: RuleResult['outcome']): RuleResult => ({
  ruleId,
  passed,
  outcome: outcome ?? (passed ? 'pass' : 'fail'),
  severity,
  reason: passed ? 'ok' : 'bad',
  evidenceUrls: [],
});

const firstBuild = () =>
  reconcileGaps({ chainId: 'r1|PAY-1', workItemKey: 'PAY-1', results: [res('R-REVIEW', false), res('R-PR', true, 'high')], existing: [], now: T0 });

describe('reconcileGaps', () => {
  it('creates one open gap per failing rule', () => {
    const out = firstBuild();
    expect(out.created).toHaveLength(1);
    expect(out.created[0]).toMatchObject({ id: gapId('r1|PAY-1', 'R-REVIEW'), status: 'open', severity: 'critical', workItemKey: 'PAY-1' });
  });

  it('is idempotent: a rebuild with the same results changes nothing', () => {
    const existing = firstBuild().upserts;
    const again = reconcileGaps({ chainId: 'r1|PAY-1', workItemKey: 'PAY-1', results: [res('R-REVIEW', false), res('R-PR', true, 'high')], existing, now: T1 });
    expect(again.upserts).toEqual([]);
  });

  it('auto-resolves an open gap when a rebuild finds the link', () => {
    const existing = firstBuild().upserts;
    const out = reconcileGaps({ chainId: 'r1|PAY-1', workItemKey: 'PAY-1', results: [res('R-REVIEW', true)], existing, now: T1 });
    expect(out.autoResolved[0]).toMatchObject({ status: 'resolved', resolution: 'auto', resolvedAt: T1 });
  });

  it('auto-resolves an accepted risk when the link appears, keeping the justification', () => {
    const accepted = acceptRisk(firstBuild().upserts[0], 'Emergency hotfix, CTO approved afterwards', 'grace', T0);
    const out = reconcileGaps({ chainId: 'r1|PAY-1', workItemKey: 'PAY-1', results: [res('R-REVIEW', true)], existing: [accepted], now: T1 });
    expect(out.autoResolved[0]).toMatchObject({ status: 'resolved', justification: 'Emergency hotfix, CTO approved afterwards' });
  });

  it('keeps an accepted risk accepted while the rule still fails', () => {
    const accepted = acceptRisk(firstBuild().upserts[0], 'Emergency hotfix, CTO approved afterwards', 'grace', T0);
    const out = reconcileGaps({ chainId: 'r1|PAY-1', workItemKey: 'PAY-1', results: [res('R-REVIEW', false)], existing: [accepted], now: T1 });
    expect(out.upserts).toEqual([]);
  });

  it('reopens a resolved gap that fails again', () => {
    const resolved = resolveManually(firstBuild().upserts[0], 'grace', T0);
    const out = reconcileGaps({ chainId: 'r1|PAY-1', workItemKey: 'PAY-1', results: [res('R-REVIEW', false)], existing: [resolved], now: T1 });
    expect(out.reopened[0]).toMatchObject({ status: 'open', resolution: undefined, decidedByAccountId: undefined });
  });

  it('updates severity when the admin changes it', () => {
    const existing = firstBuild().upserts;
    const out = reconcileGaps({ chainId: 'r1|PAY-1', workItemKey: 'PAY-1', results: [res('R-REVIEW', false, 'high')], existing, now: T1 });
    expect(out.upserts[0].severity).toBe('high');
  });

  it('flags no-access gaps', () => {
    const out = reconcileGaps({ chainId: 'c', workItemKey: 'PAY-2', results: [res('R-PR', false, 'high', 'no_access')], existing: [], now: T0 });
    expect(out.created[0].noAccess).toBe(true);
  });
});

describe('gap transitions', () => {
  const open = (): GapRecord => firstBuild().upserts[0];

  it('accept risk requires a justification', () => {
    expect(() => acceptRisk(open(), '', 'grace', T1)).toThrow(expect.objectContaining({ code: 'JUSTIFICATION_REQUIRED' }));
    expect(() => acceptRisk(open(), '   short  ', 'grace', T1)).toThrow(expect.objectContaining({ code: 'JUSTIFICATION_REQUIRED' }));
    expect(() => acceptRisk(open(), undefined, 'grace', T1)).toThrow(expect.objectContaining({ code: 'JUSTIFICATION_REQUIRED' }));
  });

  it('accept risk records who and when', () => {
    expect(acceptRisk(open(), '  Emergency hotfix approved by CTO ', 'grace', T1)).toMatchObject({
      status: 'accepted_risk',
      justification: 'Emergency hotfix approved by CTO',
      decidedByAccountId: 'grace',
      decidedAt: T1,
    });
  });

  it('cannot accept risk on a resolved gap', () => {
    expect(() => acceptRisk(resolveManually(open(), 'g', T1), 'a long enough reason', 'g', T1)).toThrow(/resolved/);
  });

  it('assigns an owner', () => {
    expect(assignOwner(open(), 'em-1', T1).ownerAccountId).toBe('em-1');
    expect(() => assignOwner(open(), '', T1)).toThrow(expect.objectContaining({ code: 'VALIDATION_ERROR' }));
  });

  it('reopens an accepted risk and clears the decision', () => {
    const g = reopen(acceptRisk(open(), 'a long enough reason', 'g', T0), T1);
    expect(g).toMatchObject({ status: 'open', justification: undefined, decidedAt: undefined });
    expect(() => reopen(open(), T1)).toThrow();
  });

  it('toGapDTO strips internal fields', () => {
    expect(Object.keys(toGapDTO(open())).sort()).toEqual(['chainId', 'id', 'reason', 'ruleId', 'severity', 'status', 'workItemKey'].sort());
  });

  it('only open critical/high gaps block', () => {
    expect(isBlocking({ status: 'open', severity: 'critical' })).toBe(true);
    expect(isBlocking({ status: 'open', severity: 'medium' })).toBe(false);
    expect(isBlocking({ status: 'accepted_risk', severity: 'critical' })).toBe(false);
  });
});

describe('computeCoverage', () => {
  const configs = resolveRuleConfigs('soc2-cc8');
  const passingChain = (id: string) => ({ chainId: id, results: [res('R-PR', true)], gaps: [] });

  it('matches the demo arc: 34 of 38 passing = 89.5%', () => {
    const chains = [
      ...Array.from({ length: 34 }, (_, i) => passingChain(`c${i}`)),
      { chainId: 'x1', results: [res('R-REVIEW', false)], gaps: [{ ruleId: 'R-REVIEW' as const, severity: 'critical' as const, status: 'open' as const }] },
      { chainId: 'x2', results: [res('R-REVIEW', false)], gaps: [{ ruleId: 'R-REVIEW' as const, severity: 'critical' as const, status: 'open' as const }] },
      { chainId: 'x3', results: [res('R-REQ', false, 'high')], gaps: [{ ruleId: 'R-REQ' as const, severity: 'high' as const, status: 'open' as const }] },
      { chainId: 'x4', results: [res('R-APPROVAL', false)], gaps: [{ ruleId: 'R-APPROVAL' as const, severity: 'critical' as const, status: 'open' as const }] },
    ];
    const c = computeCoverage('r1', chains, configs);
    expect(c).toMatchObject({ totalChains: 38, passingChains: 34, coveragePercent: 89.5, acceptedRiskCount: 0 });
    expect(c.gapsBySeverity).toEqual({ critical: 3, high: 1, medium: 0, low: 0 });
    expect(c.byRule.find((r) => r.ruleId === 'R-REVIEW')).toMatchObject({ passedCount: 0, failedCount: 2 });
  });

  it('accepted risks and medium gaps do not block', () => {
    const c = computeCoverage(
      'r1',
      [
        { chainId: 'a', results: [], gaps: [{ ruleId: 'R-APPROVAL', severity: 'critical', status: 'accepted_risk' }] },
        { chainId: 'b', results: [], gaps: [{ ruleId: 'R-DEPLOY', severity: 'medium', status: 'open' }] },
      ],
      configs,
    );
    expect(c).toMatchObject({ coveragePercent: 100, acceptedRiskCount: 1 });
  });

  it('ignores gaps for disabled rules', () => {
    const c = computeCoverage('r1', [{ chainId: 'a', results: [], gaps: [{ ruleId: 'R-WINDOW', severity: 'critical', status: 'open' }] }], configs);
    expect(c.coveragePercent).toBe(100);
    expect(c.byRule.find((r) => r.ruleId === 'R-WINDOW')).toMatchObject({ enabled: false, passedCount: 0, failedCount: 0 });
  });

  it('empty scope is 0%', () => {
    expect(computeCoverage('r1', [], configs).coveragePercent).toBe(0);
  });
});

describe('completeness', () => {
  it('is the share of passed rules', () => {
    expect(completeness([res('R-PR', true), res('R-REVIEW', false), res('R-BUILD', true), res('R-DEPLOY', true)])).toBe(0.75);
    expect(completeness([])).toBe(1);
  });
});
