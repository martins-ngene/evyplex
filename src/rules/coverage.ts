import { SEVERITIES, type CoverageSummaryDTO, type GapDTO, type Severity } from '../shared/types';
import { isBlocking } from './gaps';
import type { RuleConfig, RuleResult } from './rules';

export interface ChainCoverageInput {
  chainId: string;
  results: RuleResult[];
  gaps: Pick<GapDTO, 'ruleId' | 'severity' | 'status'>[];
}

/** Share of enabled rules that passed for one chain (0..1). */
export function completeness(results: RuleResult[]): number {
  if (results.length === 0) return 1;
  return round(results.filter((r) => r.passed).length / results.length, 4);
}

const round = (n: number, dp: number) => Math.round(n * 10 ** dp) / 10 ** dp;

/**
 * coverage % = chains with zero open Critical/High gaps / total chains in scope.
 * Gaps for disabled rules are ignored. Accepted risks don't block.
 */
export function computeCoverage(releaseId: string, chains: ChainCoverageInput[], configs: RuleConfig[]): CoverageSummaryDTO {
  const enabled = new Set(configs.filter((c) => c.enabled).map((c) => c.ruleId));
  const gapsBySeverity = Object.fromEntries(SEVERITIES.map((s) => [s, 0])) as Record<Severity, number>;
  let passingChains = 0;
  let acceptedRiskCount = 0;

  for (const chain of chains) {
    const relevant = chain.gaps.filter((g) => enabled.has(g.ruleId));
    if (!relevant.some(isBlocking)) passingChains++;
    for (const g of relevant) {
      if (g.status === 'open') gapsBySeverity[g.severity]++;
      if (g.status === 'accepted_risk') acceptedRiskCount++;
    }
  }

  const byRule = configs.map((c) => {
    let passedCount = 0;
    let failedCount = 0;
    if (c.enabled) {
      for (const chain of chains) {
        const r = chain.results.find((x) => x.ruleId === c.ruleId);
        if (!r) continue;
        if (r.passed) passedCount++;
        else failedCount++;
      }
    }
    return { ruleId: c.ruleId, passedCount, failedCount, enabled: c.enabled, severity: c.severity };
  });

  const totalChains = chains.length;
  return {
    releaseId,
    totalChains,
    passingChains,
    coveragePercent: totalChains === 0 ? 0 : round((passingChains / totalChains) * 100, 1),
    gapsBySeverity,
    acceptedRiskCount,
    byRule,
  };
}
