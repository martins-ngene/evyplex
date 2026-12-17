import type { ChangeWindow, RuleId, Severity } from '../shared/types';
import type { ChainEvidence, RawDeploymentEvidence } from './evidence';

/**
 * Outcome beyond pass/fail:
 * - pass / fail: the check ran.
 * - no_access: the viewing user can't see the source; never reported as "missing".
 * - not_applicable: a precondition another rule covers is absent
 *   (for example no production deploy for R-APPROVAL). Counts as passed.
 */
export type RuleOutcome = 'pass' | 'fail' | 'no_access' | 'not_applicable';

export interface RuleResult {
  ruleId: RuleId;
  passed: boolean;
  outcome: RuleOutcome;
  severity: Severity;
  reason: string;
  evidenceUrls: string[];
}

export interface RuleConfig {
  ruleId: RuleId;
  enabled: boolean;
  severity: Severity;
  params: Record<string, unknown>;
}

export interface RuleContext {
  prodEnvironmentName: string;
  changeWindow?: ChangeWindow;
}

export type RuleFn = (chain: ChainEvidence, config: RuleConfig, ctx: RuleContext) => RuleResult;

const result = (
  config: RuleConfig,
  outcome: RuleOutcome,
  reason: string,
  evidenceUrls: string[] = [],
): RuleResult => ({
  ruleId: config.ruleId,
  passed: outcome === 'pass' || outcome === 'not_applicable',
  outcome,
  severity: config.severity,
  reason,
  evidenceUrls,
});

const ts = (s?: string): number => (s ? Date.parse(s) : NaN);
const numParam = (config: RuleConfig, key: string, fallback: number): number => {
  const v = config.params[key];
  return typeof v === 'number' && Number.isFinite(v) ? v : fallback;
};
const boolParam = (config: RuleConfig, key: string, fallback: boolean): boolean => {
  const v = config.params[key];
  return typeof v === 'boolean' ? v : fallback;
};

export function isProduction(d: RawDeploymentEvidence, ctx: RuleContext): boolean {
  if (d.environmentType === 'production') return true;
  const want = ctx.prodEnvironmentName.trim().toLowerCase();
  return want.length > 0 && d.environmentName.trim().toLowerCase() === want;
}

export function productionDeployments(chain: ChainEvidence, ctx: RuleContext): RawDeploymentEvidence[] {
  return chain.deployments
    .filter((d) => d.status === 'successful' && isProduction(d, ctx))
    .sort((a, b) => (ts(a.deployedAt) || 0) - (ts(b.deployedAt) || 0));
}

const mergedPRs = (chain: ChainEvidence) => chain.pullRequests.filter((p) => p.status === 'merged');

/** R-REQ: work item links to an approved requirement. */
export const ruleRequirement: RuleFn = (chain, config) => {
  const requireApproved = boolParam(config, 'requireApproved', true);
  const candidates = chain.requirements.filter((r) => !requireApproved || r.approved);
  if (candidates.length > 0) {
    return result(config, 'pass', `Linked to ${candidates.length} approved requirement(s).`, candidates.map((r) => r.url));
  }
  if (chain.requirements.length > 0) {
    return result(
      config,
      'fail',
      'Linked requirement(s) are not in an approved state.',
      chain.requirements.map((r) => r.url),
    );
  }
  if (chain.access.requirements === 'no_access') {
    return result(config, 'no_access', 'Requirement source not visible to you, so this link could not be checked.');
  }
  return result(config, 'fail', 'No linked requirement found.');
};

/** R-PR: code change linked to at least one merged PR. */
export const rulePullRequest: RuleFn = (chain, config) => {
  const merged = mergedPRs(chain);
  if (merged.length > 0) {
    return result(config, 'pass', `${merged.length} merged pull request(s) linked.`, merged.map((p) => p.url));
  }
  if (chain.access.devTools === 'no_access') {
    return result(config, 'no_access', 'Repository not visible to you, so pull requests could not be checked.');
  }
  if (chain.pullRequests.length > 0) {
    return result(config, 'fail', 'Linked pull request(s) are not merged.', chain.pullRequests.map((p) => p.url));
  }
  return result(config, 'fail', 'No linked pull request found.');
};

/** R-REVIEW: every merged PR approved by >= minReviewers people who aren't the author. */
export const ruleReview: RuleFn = (chain, config) => {
  const min = Math.max(1, numParam(config, 'minReviewers', 1));
  const merged = mergedPRs(chain);
  if (merged.length === 0) {
    if (chain.access.devTools === 'no_access') {
      return result(config, 'no_access', 'Repository not visible to you, so reviews could not be checked.');
    }
    return result(config, 'not_applicable', 'No merged pull request to review (see R-PR).');
  }
  const failing = merged.filter((p) => {
    const independent = new Set(p.approverAccountIds.filter((a) => a && a !== p.authorAccountId));
    return independent.size < min;
  });
  if (failing.length === 0) {
    return result(config, 'pass', `All merged pull requests have ${min}+ independent approval(s).`, merged.map((p) => p.url));
  }
  const selfOnly = failing.filter((p) => p.approverAccountIds.length > 0 && p.approverAccountIds.every((a) => a === p.authorAccountId));
  const reason =
    selfOnly.length > 0
      ? `${selfOnly.length} pull request(s) approved only by their author.`
      : `${failing.length} pull request(s) lack ${min} approval(s) from someone other than the author.`;
  return result(config, 'fail', reason, failing.map((p) => p.url));
};

/** R-BUILD: the last finished build before the (first) production deploy passed. */
export const ruleBuild: RuleFn = (chain, config, ctx) => {
  const finished = chain.builds
    .filter((b) => b.status !== 'in_progress')
    .sort((a, b) => (ts(a.finishedAt) || 0) - (ts(b.finishedAt) || 0));
  if (finished.length === 0) {
    if (chain.access.devTools === 'no_access') {
      return result(config, 'no_access', 'Pipelines not visible to you, so builds could not be checked.');
    }
    return result(config, 'fail', 'No finished build found.');
  }
  const prod = productionDeployments(chain, ctx)[0];
  const cutoff = ts(prod?.deployedAt);
  const eligible = Number.isNaN(cutoff) ? finished : finished.filter((b) => !(ts(b.finishedAt) > cutoff));
  const last = eligible[eligible.length - 1];
  if (!last) {
    return result(config, 'fail', 'No build finished before the production deployment.', prod ? [prod.url] : []);
  }
  return last.status === 'successful'
    ? result(config, 'pass', 'Last build before deployment passed.', [last.url])
    : result(config, 'fail', `Last build before deployment ${last.status}.`, [last.url]);
};

/** R-DEPLOY: a successful deployment to production is recorded. */
export const ruleDeploy: RuleFn = (chain, config, ctx) => {
  const prod = productionDeployments(chain, ctx);
  if (prod.length > 0) {
    return result(config, 'pass', `${prod.length} production deployment(s) recorded.`, prod.map((d) => d.url));
  }
  if (chain.access.devTools === 'no_access') {
    return result(config, 'no_access', 'Deployments not visible to you, so this link could not be checked.');
  }
  return result(config, 'fail', 'No successful production deployment recorded.');
};

/** R-APPROVAL: production deployment approved (optionally before it happened). */
export const ruleApproval: RuleFn = (chain, config, ctx) => {
  const prod = productionDeployments(chain, ctx);
  if (prod.length === 0) {
    return result(config, 'not_applicable', 'No production deployment to approve (see R-DEPLOY).');
  }
  const requireBefore = boolParam(config, 'requireBeforeDeploy', true);
  const firstDeploy = ts(prod[0].deployedAt);
  const approved = chain.approvals.filter((a) => a.status === 'approved');
  const valid = approved.filter(
    (a) => !requireBefore || Number.isNaN(firstDeploy) || Number.isNaN(ts(a.approvedAt)) || ts(a.approvedAt) <= firstDeploy,
  );
  if (valid.length > 0) {
    return result(config, 'pass', 'Production deployment approved.', valid.map((a) => a.url));
  }
  if (approved.length > 0) {
    return result(config, 'fail', 'Approval recorded only after the production deployment.', approved.map((a) => a.url));
  }
  if (chain.access.approvals === 'no_access') {
    return result(config, 'no_access', 'Approval source not visible to you, so approval could not be checked.');
  }
  const pending = chain.approvals.filter((a) => a.status !== 'approved');
  return result(
    config,
    'fail',
    pending.length ? `Approval is ${pending[0].status}.` : 'No approval recorded for the production deployment.',
    prod.map((d) => d.url),
  );
};

function minutes(hhmm: string): number {
  const m = /^(\d{2}):(\d{2})$/.exec(hhmm);
  if (!m) return NaN;
  return Number(m[1]) * 60 + Number(m[2]);
}

export function insideWindow(iso: string, w: ChangeWindow): boolean {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return false;
  const start = minutes(w.startUtc);
  const end = minutes(w.endUtc);
  const now = d.getUTCHours() * 60 + d.getUTCMinutes();
  const day = d.getUTCDay();
  if (start <= end) return w.days.includes(day) && now >= start && now < end;
  // Overnight window (e.g. 22:00-02:00): late part belongs to the start day.
  if (now >= start) return w.days.includes(day);
  if (now < end) return w.days.includes((day + 6) % 7);
  return false;
}

/** R-WINDOW: every production deployment inside the configured change window. */
export const ruleWindow: RuleFn = (chain, config, ctx) => {
  if (!ctx.changeWindow) return result(config, 'not_applicable', 'No change window configured.');
  const prod = productionDeployments(chain, ctx);
  if (prod.length === 0) return result(config, 'not_applicable', 'No production deployment (see R-DEPLOY).');
  const outside = prod.filter((d) => !d.deployedAt || !insideWindow(d.deployedAt, ctx.changeWindow!));
  return outside.length === 0
    ? result(config, 'pass', 'All production deployments inside the change window.', prod.map((d) => d.url))
    : result(config, 'fail', `${outside.length} production deployment(s) outside the change window.`, outside.map((d) => d.url));
};

/** R-TEST-EVIDENCE: test plan page or test run linked. */
export const ruleTestEvidence: RuleFn = (chain, config) => {
  if (chain.testEvidence.length > 0) {
    return result(config, 'pass', `${chain.testEvidence.length} test evidence item(s) linked.`, chain.testEvidence.map((t) => t.url));
  }
  if (chain.access.requirements === 'no_access') {
    return result(config, 'no_access', 'Test evidence source not visible to you.');
  }
  return result(config, 'fail', 'No test evidence linked.');
};

export const RULES: Record<RuleId, RuleFn> = {
  'R-REQ': ruleRequirement,
  'R-PR': rulePullRequest,
  'R-REVIEW': ruleReview,
  'R-BUILD': ruleBuild,
  'R-DEPLOY': ruleDeploy,
  'R-APPROVAL': ruleApproval,
  'R-WINDOW': ruleWindow,
  'R-TEST-EVIDENCE': ruleTestEvidence,
};

/** Run every enabled rule. Pure: same input, same output. */
export function evaluateChain(chain: ChainEvidence, configs: RuleConfig[], ctx: RuleContext): RuleResult[] {
  return configs.filter((c) => c.enabled).map((c) => RULES[c.ruleId](chain, c, ctx));
}
