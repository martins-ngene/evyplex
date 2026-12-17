import type { ChainEvidence } from '../rules/evidence';
import { productionDeployments, type RuleConfig, type RuleContext } from '../rules/rules';
import type { LinkStatus, LinkType, TraceLinkDTO } from '../shared/types';

/**
 * Builds the ordered left-to-right TraceLinkDTO nodes for a work item:
 * Requirement -> Work item -> PR -> Review -> Build -> Deploy -> Approval (+ Test evidence when enabled or present).
 */
export function buildTraceLinks(
  chainId: string,
  evidence: ChainEvidence,
  configs: RuleConfig[],
  ctx: RuleContext,
  capturedAt: string,
): TraceLinkDTO[] {
  const links: TraceLinkDTO[] = [];
  let idx = 0;

  const push = (
    type: LinkType,
    ref: string,
    status: LinkStatus,
    evidenceUrl: string | undefined,
    attributes: Record<string, unknown>,
  ) => {
    links.push({
      id: `${chainId}|${type}|${idx++}`,
      chainId,
      type,
      ref,
      status,
      evidenceUrl,
      attributes,
      capturedAt,
    });
  };

  // 1. Requirement
  if (evidence.requirements.length > 0) {
    const approved = evidence.requirements.find((r) => r.approved);
    const chosen = approved ?? evidence.requirements[0];
    push(
      'requirement',
      chosen.ref,
      chosen.approved ? 'ok' : 'failed',
      chosen.url,
      {
        title: chosen.title,
        kind: chosen.kind,
        approved: chosen.approved,
        count: evidence.requirements.length,
      },
    );
  } else if (evidence.access.requirements === 'no_access') {
    push('requirement', 'no-access', 'no_access', undefined, { reason: 'Requirement source not accessible' });
  } else {
    push('requirement', 'none', 'missing', undefined, {});
  }

  // 2. Work item (always present)
  push('work_item', evidence.workItem.key, 'ok', evidence.workItem.url, {
    summary: evidence.workItem.summary,
    issueType: evidence.workItem.issueType,
    status: evidence.workItem.status,
  });

  // 3. Pull request
  const mergedPrs = evidence.pullRequests.filter((p) => p.status === 'merged');
  if (mergedPrs.length > 0) {
    const primary = mergedPrs[0];
    push('pull_request', primary.ref, 'ok', primary.url, {
      title: primary.title,
      status: primary.status,
      mergedCount: mergedPrs.length,
      mergedAt: primary.mergedAt,
    });
  } else if (evidence.access.devTools === 'no_access') {
    push('pull_request', 'no-access', 'no_access', undefined, { reason: 'Repository not accessible' });
  } else if (evidence.pullRequests.length > 0) {
    const primary = evidence.pullRequests[0];
    push('pull_request', primary.ref, 'failed', primary.url, {
      title: primary.title,
      status: primary.status,
    });
  } else {
    push('pull_request', 'none', 'missing', undefined, {});
  }

  // 4. Peer review
  const reviewCfg = configs.find((c) => c.ruleId === 'R-REVIEW');
  const minReviewers =
    typeof reviewCfg?.params.minReviewers === 'number' ? Math.max(1, reviewCfg.params.minReviewers) : 1;
  if (mergedPrs.length > 0) {
    const failingPr = mergedPrs.find((p) => {
      const independent = new Set(p.approverAccountIds.filter((a) => a && a !== p.authorAccountId));
      return independent.size < minReviewers;
    });
    if (!failingPr) {
      const primary = mergedPrs[0];
      push('review', `${primary.ref}:review`, 'ok', primary.url, {
        independentApprovers: primary.approverAccountIds.filter((a) => a !== primary.authorAccountId).length,
      });
    } else {
      const selfApproved =
        failingPr.approverAccountIds.length > 0 &&
        failingPr.approverAccountIds.every((a) => a === failingPr.authorAccountId);
      push('review', `${failingPr.ref}:review`, 'failed', failingPr.url, {
        selfApproved,
        authorAccountId: failingPr.authorAccountId,
        approverAccountIds: failingPr.approverAccountIds,
      });
    }
  } else if (evidence.access.devTools === 'no_access') {
    push('review', 'no-access', 'no_access', undefined, { reason: 'Repository not accessible' });
  } else {
    push('review', 'none', 'missing', undefined, {});
  }

  // 5. Build
  const prodDeploys = productionDeployments(evidence, ctx);
  const finishedBuilds = [...evidence.builds]
    .filter((b) => b.status !== 'in_progress')
    .sort((a, b) => (Date.parse(a.finishedAt ?? '') || 0) - (Date.parse(b.finishedAt ?? '') || 0));
  if (finishedBuilds.length > 0) {
    const firstProdTs = prodDeploys[0]?.deployedAt ? Date.parse(prodDeploys[0].deployedAt) : NaN;
    const beforeDeploy = Number.isNaN(firstProdTs)
      ? finishedBuilds
      : finishedBuilds.filter((b) => !(Date.parse(b.finishedAt ?? '') > firstProdTs));
    const chosen = beforeDeploy[beforeDeploy.length - 1] ?? finishedBuilds[finishedBuilds.length - 1];
    const ok = beforeDeploy.length > 0 && chosen.status === 'successful';
    push('build', chosen.ref, ok ? 'ok' : 'failed', chosen.url, {
      name: chosen.name,
      buildStatus: chosen.status,
      finishedAt: chosen.finishedAt,
    });
  } else if (evidence.access.devTools === 'no_access') {
    push('build', 'no-access', 'no_access', undefined, { reason: 'Pipelines not accessible' });
  } else {
    push('build', 'none', 'missing', undefined, {});
  }

  // 6. Deployment
  if (prodDeploys.length > 0) {
    const primary = prodDeploys[0];
    push('deployment', primary.ref, 'ok', primary.url, {
      environmentName: primary.environmentName,
      deployedAt: primary.deployedAt,
      count: prodDeploys.length,
    });
  } else if (evidence.access.devTools === 'no_access') {
    push('deployment', 'no-access', 'no_access', undefined, { reason: 'Deployments not accessible' });
  } else {
    const failedProd = evidence.deployments.find(
      (d) =>
        d.environmentType === 'production' ||
        d.environmentName.trim().toLowerCase() === ctx.prodEnvironmentName.trim().toLowerCase(),
    );
    if (failedProd) {
      push('deployment', failedProd.ref, 'failed', failedProd.url, {
        environmentName: failedProd.environmentName,
        deploymentStatus: failedProd.status,
      });
    } else {
      push('deployment', 'none', 'missing', undefined, {});
    }
  }

  // 7. Approval
  const approvedList = evidence.approvals.filter((a) => a.status === 'approved');
  if (approvedList.length > 0) {
    const firstProdTs = prodDeploys[0]?.deployedAt ? Date.parse(prodDeploys[0].deployedAt) : NaN;
    const approvalCfg = configs.find((c) => c.ruleId === 'R-APPROVAL');
    const requireBefore = approvalCfg?.params.requireBeforeDeploy !== false;
    const timely = approvedList.find(
      (a) =>
        !requireBefore ||
        Number.isNaN(firstProdTs) ||
        !a.approvedAt ||
        Date.parse(a.approvedAt) <= firstProdTs,
    );
    const chosen = timely ?? approvedList[0];
    push('approval', chosen.ref, timely ? 'ok' : 'failed', chosen.url, {
      source: chosen.source,
      approvedAt: chosen.approvedAt,
      approverAccountIds: chosen.approverAccountIds,
      afterDeployment: !timely,
    });
  } else if (evidence.access.approvals === 'no_access') {
    push('approval', 'no-access', 'no_access', undefined, { reason: 'Approval source not accessible' });
  } else if (evidence.approvals.length > 0) {
    const pending = evidence.approvals[0];
    push('approval', pending.ref, 'failed', pending.url, {
      source: pending.source,
      approvalStatus: pending.status,
    });
  } else {
    push('approval', 'none', 'missing', undefined, {});
  }

  // 8. Test evidence (included when rule enabled or test evidence exists)
  const testRuleEnabled = configs.some((c) => c.ruleId === 'R-TEST-EVIDENCE' && c.enabled);
  if (testRuleEnabled || evidence.testEvidence.length > 0) {
    if (evidence.testEvidence.length > 0) {
      const t = evidence.testEvidence[0];
      push('test_evidence', t.ref, 'ok', t.url, {
        title: t.title,
        kind: t.kind,
        count: evidence.testEvidence.length,
      });
    } else if (evidence.access.requirements === 'no_access') {
      push('test_evidence', 'no-access', 'no_access', undefined, {});
    } else {
      push('test_evidence', 'none', 'missing', undefined, {});
    }
  }

  return links;
}
