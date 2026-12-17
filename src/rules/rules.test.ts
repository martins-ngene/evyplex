import { describe, expect, it } from 'vitest';
import type { RuleId, Severity } from '../shared/types';
import { emptyEvidence, type ChainEvidence } from './evidence';
import { evaluateChain, insideWindow, RULES, type RuleConfig, type RuleContext, type RuleOutcome } from './rules';

const ctx: RuleContext = { prodEnvironmentName: 'production' };
const cfg = (ruleId: RuleId, params: Record<string, unknown> = {}, severity: Severity = 'high'): RuleConfig => ({
  ruleId,
  enabled: true,
  severity,
  params,
});
const base = (): ChainEvidence => emptyEvidence({ key: 'PAY-1', summary: 'Refund API', url: 'https://x/browse/PAY-1' });
const withChain = (patch: (c: ChainEvidence) => void): ChainEvidence => {
  const c = base();
  patch(c);
  return c;
};

const pr = (over: Partial<ChainEvidence['pullRequests'][number]> = {}) => ({
  ref: 'pr-1',
  url: 'https://bb/pr/1',
  status: 'merged' as const,
  authorAccountId: 'alice',
  approverAccountIds: ['bob'],
  mergedAt: '2026-12-01T10:00:00Z',
  ...over,
});
const prodDeploy = (over: Partial<ChainEvidence['deployments'][number]> = {}) => ({
  ref: 'dep-1',
  url: 'https://bb/deploy/1',
  environmentName: 'production',
  environmentType: 'production' as const,
  status: 'successful' as const,
  deployedAt: '2026-12-02T10:00:00Z', // Wednesday
  ...over,
});
const build = (status: 'successful' | 'failed', finishedAt: string, ref = 'b') => ({
  ref,
  url: `https://bb/build/${ref}`,
  status,
  finishedAt,
});
const approval = (over: Partial<ChainEvidence['approvals'][number]> = {}) => ({
  ref: 'appr-1',
  url: 'https://x/browse/PAY-1#approval',
  source: 'jira_approval' as const,
  status: 'approved' as const,
  approverAccountIds: ['cto'],
  approvedAt: '2026-12-02T09:00:00Z',
  ...over,
});
const noDevAccess = (c: ChainEvidence) => {
  c.access.devTools = 'no_access';
};

type Case = { name: string; chain: ChainEvidence; outcome: RuleOutcome; params?: Record<string, unknown>; ctx?: RuleContext; reason?: RegExp };

const table: Record<RuleId, Case[]> = {
  'R-REQ': [
    {
      name: 'approved Confluence requirement',
      outcome: 'pass',
      chain: withChain((c) => c.requirements.push({ ref: '123', url: 'https://c/123', title: 'REQ', kind: 'confluence_page', approved: true })),
    },
    {
      name: 'requirement not approved',
      outcome: 'fail',
      reason: /not in an approved state/,
      chain: withChain((c) => c.requirements.push({ ref: 'PAY-9', url: 'https://x/PAY-9', title: 'REQ', kind: 'jira_issue', approved: false })),
    },
    {
      name: 'unapproved accepted when requireApproved=false',
      outcome: 'pass',
      params: { requireApproved: false },
      chain: withChain((c) => c.requirements.push({ ref: 'PAY-9', url: 'https://x/PAY-9', title: 'REQ', kind: 'jira_issue', approved: false })),
    },
    { name: 'missing requirement', outcome: 'fail', reason: /No linked requirement/, chain: base() },
    {
      name: 'no access to requirement source',
      outcome: 'no_access',
      chain: withChain((c) => (c.access.requirements = 'no_access')),
    },
  ],
  'R-PR': [
    { name: 'merged PR', outcome: 'pass', chain: withChain((c) => c.pullRequests.push(pr())) },
    { name: 'only open PR', outcome: 'fail', reason: /not merged/, chain: withChain((c) => c.pullRequests.push(pr({ status: 'open' }))) },
    { name: 'no PR', outcome: 'fail', reason: /No linked pull request/, chain: base() },
    { name: 'no repo access', outcome: 'no_access', chain: withChain(noDevAccess) },
  ],
  'R-REVIEW': [
    { name: 'independent approver', outcome: 'pass', chain: withChain((c) => c.pullRequests.push(pr())) },
    {
      name: 'only approver is the author',
      outcome: 'fail',
      reason: /approved only by their author/,
      chain: withChain((c) => c.pullRequests.push(pr({ approverAccountIds: ['alice'] }))),
    },
    {
      name: 'author plus another approver',
      outcome: 'pass',
      chain: withChain((c) => c.pullRequests.push(pr({ approverAccountIds: ['alice', 'bob'] }))),
    },
    {
      name: 'no approvals at all',
      outcome: 'fail',
      reason: /lack 1 approval/,
      chain: withChain((c) => c.pullRequests.push(pr({ approverAccountIds: [] }))),
    },
    {
      name: 'minReviewers=2 with one independent approver',
      outcome: 'fail',
      params: { minReviewers: 2 },
      chain: withChain((c) => c.pullRequests.push(pr({ approverAccountIds: ['bob', 'bob', 'alice'] }))),
    },
    {
      name: 'one of two merged PRs self-approved',
      outcome: 'fail',
      chain: withChain((c) => c.pullRequests.push(pr(), pr({ ref: 'pr-2', url: 'https://bb/pr/2', approverAccountIds: ['alice'] }))),
    },
    { name: 'no merged PR', outcome: 'not_applicable', chain: base() },
    { name: 'no repo access', outcome: 'no_access', chain: withChain(noDevAccess) },
  ],
  'R-BUILD': [
    {
      name: 'last build before deploy passed',
      outcome: 'pass',
      chain: withChain((c) => {
        c.builds.push(build('failed', '2026-12-01T08:00:00Z', 'b1'), build('successful', '2026-12-01T09:00:00Z', 'b2'));
        c.deployments.push(prodDeploy());
      }),
    },
    {
      name: 'last build before deploy failed (later green build ignored)',
      outcome: 'fail',
      reason: /failed/,
      chain: withChain((c) => {
        c.builds.push(build('failed', '2026-12-02T09:00:00Z', 'b1'), build('successful', '2026-12-03T09:00:00Z', 'b2'));
        c.deployments.push(prodDeploy());
      }),
    },
    {
      name: 'no deploy: latest build used',
      outcome: 'pass',
      chain: withChain((c) => c.builds.push(build('failed', '2026-12-01T08:00:00Z', 'b1'), build('successful', '2026-12-01T09:00:00Z', 'b2'))),
    },
    {
      name: 'builds only after deploy',
      outcome: 'fail',
      reason: /before the production deployment/,
      chain: withChain((c) => {
        c.builds.push(build('successful', '2026-12-05T09:00:00Z'));
        c.deployments.push(prodDeploy());
      }),
    },
    { name: 'no builds', outcome: 'fail', reason: /No finished build/, chain: base() },
    { name: 'no pipeline access', outcome: 'no_access', chain: withChain(noDevAccess) },
  ],
  'R-DEPLOY': [
    { name: 'production deploy', outcome: 'pass', chain: withChain((c) => c.deployments.push(prodDeploy())) },
    {
      name: 'matched by configured environment name',
      outcome: 'pass',
      ctx: { prodEnvironmentName: 'Live' },
      chain: withChain((c) => c.deployments.push(prodDeploy({ environmentName: 'live', environmentType: 'unmapped' }))),
    },
    {
      name: 'only staging deploy',
      outcome: 'fail',
      chain: withChain((c) => c.deployments.push(prodDeploy({ environmentName: 'test', environmentType: 'testing' }))),
    },
    {
      name: 'failed production deploy',
      outcome: 'fail',
      chain: withChain((c) => c.deployments.push(prodDeploy({ status: 'failed' }))),
    },
    { name: 'no deploy', outcome: 'fail', chain: base() },
    { name: 'no access', outcome: 'no_access', chain: withChain(noDevAccess) },
  ],
  'R-APPROVAL': [
    {
      name: 'approved before deploy',
      outcome: 'pass',
      chain: withChain((c) => {
        c.deployments.push(prodDeploy());
        c.approvals.push(approval());
      }),
    },
    {
      name: 'approved only after deploy',
      outcome: 'fail',
      reason: /after the production deployment/,
      chain: withChain((c) => {
        c.deployments.push(prodDeploy());
        c.approvals.push(approval({ approvedAt: '2026-12-03T09:00:00Z' }));
      }),
    },
    {
      name: 'after-the-fact approval allowed by param',
      outcome: 'pass',
      params: { requireBeforeDeploy: false },
      chain: withChain((c) => {
        c.deployments.push(prodDeploy());
        c.approvals.push(approval({ approvedAt: '2026-12-03T09:00:00Z' }));
      }),
    },
    {
      name: 'pending approval',
      outcome: 'fail',
      reason: /pending/,
      chain: withChain((c) => {
        c.deployments.push(prodDeploy());
        c.approvals.push(approval({ status: 'pending', approvedAt: undefined }));
      }),
    },
    {
      name: 'deploy without approval',
      outcome: 'fail',
      reason: /No approval/,
      chain: withChain((c) => c.deployments.push(prodDeploy())),
    },
    {
      name: 'no access to approval source',
      outcome: 'no_access',
      chain: withChain((c) => {
        c.deployments.push(prodDeploy());
        c.access.approvals = 'no_access';
      }),
    },
    { name: 'no production deploy', outcome: 'not_applicable', chain: base() },
  ],
  'R-WINDOW': [
    {
      name: 'inside window',
      outcome: 'pass',
      ctx: { prodEnvironmentName: 'production', changeWindow: { days: [1, 2, 3, 4], startUtc: '08:00', endUtc: '16:00' } },
      chain: withChain((c) => c.deployments.push(prodDeploy())),
    },
    {
      name: 'outside window (weekend)',
      outcome: 'fail',
      ctx: { prodEnvironmentName: 'production', changeWindow: { days: [1, 2, 3, 4], startUtc: '08:00', endUtc: '16:00' } },
      chain: withChain((c) => c.deployments.push(prodDeploy({ deployedAt: '2026-12-05T10:00:00Z' }))),
    },
    {
      name: 'deploy with no timestamp counts as outside',
      outcome: 'fail',
      ctx: { prodEnvironmentName: 'production', changeWindow: { days: [0, 1, 2, 3, 4, 5, 6], startUtc: '00:00', endUtc: '23:59' } },
      chain: withChain((c) => c.deployments.push(prodDeploy({ deployedAt: undefined }))),
    },
    { name: 'no window configured', outcome: 'not_applicable', chain: withChain((c) => c.deployments.push(prodDeploy())) },
    {
      name: 'no production deploy',
      outcome: 'not_applicable',
      ctx: { prodEnvironmentName: 'production', changeWindow: { days: [1], startUtc: '08:00', endUtc: '16:00' } },
      chain: base(),
    },
  ],
  'R-TEST-EVIDENCE': [
    {
      name: 'test plan linked',
      outcome: 'pass',
      chain: withChain((c) => c.testEvidence.push({ ref: 't1', url: 'https://c/t1', title: 'Test plan', kind: 'confluence_page' })),
    },
    { name: 'none linked', outcome: 'fail', chain: base() },
    { name: 'no access', outcome: 'no_access', chain: withChain((c) => (c.access.requirements = 'no_access')) },
  ],
};

describe('evidence rules', () => {
  for (const [ruleId, cases] of Object.entries(table) as [RuleId, Case[]][]) {
    describe(ruleId, () => {
      it.each(cases)('$name -> $outcome', ({ chain, outcome, params, ctx: caseCtx, reason }) => {
        const r = RULES[ruleId](chain, cfg(ruleId, params ?? {}, 'critical'), caseCtx ?? ctx);
        expect(r.ruleId).toBe(ruleId);
        expect(r.outcome).toBe(outcome);
        expect(r.passed).toBe(outcome === 'pass' || outcome === 'not_applicable');
        expect(r.severity).toBe('critical');
        expect(r.reason.length).toBeGreaterThan(0);
        if (reason) expect(r.reason).toMatch(reason);
        if (outcome === 'pass') expect(r.evidenceUrls.length).toBeGreaterThan(0);
      });
    });
  }

  it('never uses the word "missing" for no-access outcomes', () => {
    for (const [ruleId, cases] of Object.entries(table) as [RuleId, Case[]][]) {
      for (const c of cases.filter((x) => x.outcome === 'no_access')) {
        const r = RULES[ruleId](c.chain, cfg(ruleId, c.params ?? {}), c.ctx ?? ctx);
        expect(r.reason.toLowerCase()).not.toContain('missing');
      }
    }
  });

  it('does not mutate its input', () => {
    const chain = withChain((c) => {
      c.pullRequests.push(pr());
      c.builds.push(build('successful', '2026-12-01T09:00:00Z', 'b2'), build('failed', '2026-12-01T08:00:00Z', 'b1'));
      c.deployments.push(prodDeploy());
    });
    const before = JSON.stringify(chain);
    evaluateChain(chain, Object.keys(RULES).map((id) => cfg(id as RuleId)), ctx);
    expect(JSON.stringify(chain)).toBe(before);
  });
});

describe('evaluateChain', () => {
  it('runs only enabled rules', () => {
    const results = evaluateChain(base(), [cfg('R-PR'), { ...cfg('R-REQ'), enabled: false }], ctx);
    expect(results.map((r) => r.ruleId)).toEqual(['R-PR']);
  });
});

describe('insideWindow', () => {
  const overnight = { days: [5], startUtc: '22:00', endUtc: '02:00' }; // Friday night
  it('handles overnight windows', () => {
    expect(insideWindow('2026-12-04T23:00:00Z', overnight)).toBe(true); // Fri 23:00
    expect(insideWindow('2026-12-05T01:00:00Z', overnight)).toBe(true); // Sat 01:00 belongs to Fri
    expect(insideWindow('2026-12-05T03:00:00Z', overnight)).toBe(false);
    expect(insideWindow('2026-12-03T23:00:00Z', overnight)).toBe(false); // Thu
  });
  it('end is exclusive', () => {
    expect(insideWindow('2026-12-02T16:00:00Z', { days: [3], startUtc: '08:00', endUtc: '16:00' })).toBe(false);
  });
});
