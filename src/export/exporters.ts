import { getFramework, RULE_CHECKS } from '../rules/frameworks';
import { DISCLAIMER, type LinkType, type TraceChainDTO } from '../shared/types';
import type { SnapshotPayload } from '../snapshot/service';

/**
 * Pure formatters for CSV, JSON, IEC 62304 trace matrix CSV, Confluence XHTML
 * storage format, and the print-view data payload.
 *
 * Callers must pass a visibility-filtered SnapshotPayload (`filterPayloadForViewer`)
 * so exports never include work items the viewing user cannot access.
 */

export interface FilteredSnapshotView {
  payload: SnapshotPayload;
  redactedChainCount: number;
}

export function filterPayloadForViewer(
  payload: SnapshotPayload,
  visibleWorkItemKeys: Set<string>,
): FilteredSnapshotView {
  const visibleChains = payload.chains.filter((c) => visibleWorkItemKeys.has(c.workItemKey));
  const redactedChainCount = payload.chains.length - visibleChains.length;
  return {
    payload: {
      ...payload,
      chains: visibleChains,
    },
    redactedChainCount,
  };
}

const FORMULA_LEAD_RE = /^[=+\-@\t\r]/;

/** RFC 4180 cell serializer with spreadsheet formula-injection guard. */
export function csvCell(raw: unknown): string {
  if (raw === null || raw === undefined) return '';
  let s = String(raw);
  if (FORMULA_LEAD_RE.test(s)) {
    s = `'${s}`;
  }
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

const csvRow = (cells: unknown[]): string => cells.map(csvCell).join(',');

function linkCell(chain: TraceChainDTO, type: LinkType): string {
  const link = chain.links.find((l) => l.type === type);
  if (!link) return 'n/a';
  if (link.status === 'no_access') return 'no_access';
  if (link.status === 'missing') return 'missing';
  return link.evidenceUrl ? `${link.status}: ${link.ref} (${link.evidenceUrl})` : `${link.status}: ${link.ref}`;
}

/** UTF-8 BOM + CRLF CSV that opens cleanly in Excel and Google Sheets (QA 14.3). */
export function formatEvidenceCsv(view: FilteredSnapshotView, sha256: string): string {
  const { payload, redactedChainCount } = view;
  const header = [
    'Snapshot ID',
    'Version',
    'Snapshot SHA-256',
    'Frozen At (UTC)',
    'Project',
    'Scope',
    'Framework Template',
    'Work Item',
    'Summary',
    'Completeness %',
    'Requirement',
    'Pull Request',
    'Peer Review',
    'Build',
    'Deployment',
    'Approval',
    'Test Evidence',
    'Open Gaps',
    'Accepted Risks (Who / When / Justification)',
  ];
  const scopeLabel = payload.release.fixVersion
    ? `Release ${payload.release.fixVersion}`
    : `${payload.release.periodStart}..${payload.release.periodEnd}`;

  const lines: string[] = [csvRow(header)];
  for (const chain of payload.chains) {
    const openGaps = chain.gaps
      .filter((g) => g.status === 'open')
      .map((g) => `${g.ruleId} [${g.severity}]: ${g.reason}`)
      .join('; ');
    const accepted = chain.gaps
      .filter((g) => g.status === 'accepted_risk')
      .map(
        (g) =>
          `${g.ruleId} (by ${g.decidedByAccountId ?? 'unknown'} at ${g.decidedAt ?? 'unknown'}): ${g.justification ?? ''}`,
      )
      .join('; ');

    lines.push(
      csvRow([
        payload.snapshotId,
        payload.version,
        sha256,
        payload.frozenAt,
        payload.release.projectKey,
        scopeLabel,
        payload.release.frameworkId,
        chain.workItemKey,
        chain.summary,
        Math.round(chain.completeness * 100),
        linkCell(chain, 'requirement'),
        linkCell(chain, 'pull_request'),
        linkCell(chain, 'review'),
        linkCell(chain, 'build'),
        linkCell(chain, 'deployment'),
        linkCell(chain, 'approval'),
        linkCell(chain, 'test_evidence'),
        openGaps || 'none',
        accepted || 'none',
      ]),
    );
  }
  lines.push(
    csvRow([
      'DISCLAIMER',
      payload.version,
      sha256,
      payload.frozenAt,
      payload.release.projectKey,
      scopeLabel,
      payload.release.frameworkId,
      redactedChainCount > 0 ? `${redactedChainCount} item(s) omitted due to viewer permissions` : '',
      DISCLAIMER,
    ]),
  );
  return '\uFEFF' + lines.join('\r\n') + '\r\n';
}

/** IEC 62304 style Requirement x Work Item x Verification matrix (Stretch 6.3). */
export function formatIec62304MatrixCsv(view: FilteredSnapshotView, sha256: string): string {
  const header = [
    'Requirement Ref',
    'Requirement URL',
    'Requirement Status',
    'Work Item',
    'Work Item Summary',
    'Build Verification',
    'Test Evidence',
    'Production Deployment',
    'Snapshot SHA-256',
  ];
  const lines = [csvRow(header)];
  for (const chain of view.payload.chains) {
    const req = chain.links.find((l) => l.type === 'requirement');
    lines.push(
      csvRow([
        req?.ref ?? 'missing',
        req?.evidenceUrl ?? '',
        req?.status ?? 'missing',
        chain.workItemKey,
        chain.summary,
        linkCell(chain, 'build'),
        linkCell(chain, 'test_evidence'),
        linkCell(chain, 'deployment'),
        sha256,
      ]),
    );
  }
  lines.push(csvRow(['DISCLAIMER', '', '', '', DISCLAIMER, '', '', '', sha256]));
  return '\uFEFF' + lines.join('\r\n') + '\r\n';
}

export function formatEvidenceJson(view: FilteredSnapshotView, sha256: string, evidencePageUrl?: string): string {
  return JSON.stringify(
    {
      snapshotSha256: sha256,
      evidencePageUrl,
      redactedChainCount: view.redactedChainCount,
      ...view.payload,
      disclaimer: DISCLAIMER,
    },
    null,
    2,
  );
}

export interface PrintViewModel {
  title: string;
  generatedAt: string;
  snapshot: {
    id: string;
    version: number;
    sha256: string;
    frozenAt: string;
    frozenByAccountId: string;
    evidencePageUrl?: string;
  };
  scope: {
    projectKey: string;
    label: string;
    frameworkName: string;
    frameworkVersion: string;
    controlReferences: Array<{ id: string; title: string }>;
  };
  summary: {
    coveragePercent: number;
    passingChains: number;
    visibleChains: number;
    totalChainsInSnapshot: number;
    redactedChainCount: number;
    acceptedRiskCount: number;
    gapsBySeverity: Record<string, number>;
  };
  rulesBreakdown: Array<{
    ruleId: string;
    check: string;
    severity: string;
    enabled: boolean;
    passedCount: number;
    failedCount: number;
  }>;
  chains: TraceChainDTO[];
  openGaps: Array<{
    workItemKey: string;
    ruleId: string;
    severity: string;
    reason: string;
    ownerAccountId?: string;
  }>;
  acceptedRisks: Array<{
    workItemKey: string;
    ruleId: string;
    severity: string;
    justification: string;
    decidedByAccountId?: string;
    decidedAt?: string;
  }>;
  signOffFields: string[];
  disclaimer: string;
}

export function buildPrintViewModel(
  view: FilteredSnapshotView,
  sha256: string,
  generatedAt: string,
  evidencePageUrl?: string,
): PrintViewModel {
  const { payload, redactedChainCount } = view;
  const fw = getFramework(payload.release.frameworkId);
  const scopeLabel = payload.release.fixVersion
    ? `Release ${payload.release.fixVersion}`
    : `Period ${payload.release.periodStart} to ${payload.release.periodEnd}`;

  const openGaps = payload.chains.flatMap((c) =>
    c.gaps
      .filter((g) => g.status === 'open')
      .map((g) => ({
        workItemKey: c.workItemKey,
        ruleId: g.ruleId,
        severity: g.severity,
        reason: g.reason,
        ownerAccountId: g.ownerAccountId,
      })),
  );

  const acceptedRisks = payload.chains.flatMap((c) =>
    c.gaps
      .filter((g) => g.status === 'accepted_risk')
      .map((g) => ({
        workItemKey: c.workItemKey,
        ruleId: g.ruleId,
        severity: g.severity,
        justification: g.justification ?? '',
        decidedByAccountId: g.decidedByAccountId,
        decidedAt: g.decidedAt,
      })),
  );

  return {
    title: `Evyplex Change Evidence Pack — ${payload.release.projectKey} (${scopeLabel})`,
    generatedAt,
    snapshot: {
      id: payload.snapshotId,
      version: payload.version,
      sha256,
      frozenAt: payload.frozenAt,
      frozenByAccountId: payload.frozenByAccountId,
      evidencePageUrl,
    },
    scope: {
      projectKey: payload.release.projectKey,
      label: scopeLabel,
      frameworkName: fw.name,
      frameworkVersion: fw.version,
      controlReferences: fw.controls,
    },
    summary: {
      coveragePercent: payload.coverage.coveragePercent,
      passingChains: payload.coverage.passingChains,
      visibleChains: payload.chains.length,
      totalChainsInSnapshot: payload.coverage.totalChains,
      redactedChainCount,
      acceptedRiskCount: payload.coverage.acceptedRiskCount,
      gapsBySeverity: payload.coverage.gapsBySeverity,
    },
    rulesBreakdown: payload.coverage.byRule.map((r) => ({
      ruleId: r.ruleId,
      check: RULE_CHECKS[r.ruleId],
      severity: r.severity,
      enabled: r.enabled,
      passedCount: r.passedCount,
      failedCount: r.failedCount,
    })),
    chains: payload.chains,
    openGaps,
    acceptedRisks,
    signOffFields: ['Prepared by', 'Reviewed by (Engineering / QA)', 'Reviewed by (GRC / Audit)'],
    disclaimer: DISCLAIMER,
  };
}

const escXml = (s: string): string =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

/** Confluence XHTML storage format body for the frozen snapshot evidence page. */
export function buildConfluenceStorageXhtml(
  view: FilteredSnapshotView,
  sha256: string,
  dashboardBacklinkUrl?: string,
): { title: string; storageBody: string } {
  const model = buildPrintViewModel(view, sha256, view.payload.frozenAt);
  const title = `Evyplex Evidence Pack: ${model.scope.projectKey} ${model.scope.label} (v${model.snapshot.version})`;

  const linkBadge = (chain: TraceChainDTO, type: LinkType): string => {
    const link = chain.links.find((l) => l.type === type);
    if (!link) return 'n/a';
    const label = `${link.status.toUpperCase()} (${link.ref})`;
    return link.evidenceUrl
      ? `<a href="${escXml(link.evidenceUrl)}">${escXml(label)}</a>`
      : escXml(label);
  };

  const chainRows = model.chains
    .map(
      (c) =>
        `<tr>
          <td>${escXml(c.workItemKey)}</td>
          <td>${escXml(c.summary)}</td>
          <td>${linkBadge(c, 'requirement')}</td>
          <td>${linkBadge(c, 'pull_request')}</td>
          <td>${linkBadge(c, 'review')}</td>
          <td>${linkBadge(c, 'build')}</td>
          <td>${linkBadge(c, 'deployment')}</td>
          <td>${linkBadge(c, 'approval')}</td>
        </tr>`,
    )
    .join('\n');

  const gapRows =
    model.openGaps.length === 0 && model.acceptedRisks.length === 0
      ? '<tr><td colspan="5">No open gaps or accepted risks in visible scope.</td></tr>'
      : [
          ...model.openGaps.map(
            (g) =>
              `<tr><td>${escXml(g.workItemKey)}</td><td>${escXml(g.ruleId)}</td><td>${escXml(g.severity)}</td><td>OPEN</td><td>${escXml(g.reason)}</td></tr>`,
          ),
          ...model.acceptedRisks.map(
            (r) =>
              `<tr><td>${escXml(r.workItemKey)}</td><td>${escXml(r.ruleId)}</td><td>${escXml(r.severity)}</td><td>ACCEPTED RISK</td><td>${escXml(r.justification)} (by ${escXml(r.decidedByAccountId ?? 'unknown')} at ${escXml(r.decidedAt ?? '')})</td></tr>`,
          ),
        ].join('\n');

  const backlinkHtml = dashboardBacklinkUrl
    ? `<p><a href="${escXml(dashboardBacklinkUrl)}">Open snapshot in Evyplex Release Evidence Dashboard</a></p>`
    : '';

  const redactedNotice =
    view.redactedChainCount > 0
      ? `<p><em>${view.redactedChainCount} work item(s) omitted because the publishing user lacked Jira view permission.</em></p>`
      : '';

  const storageBody = `
<h2>Snapshot Verification Metadata</h2>
${backlinkHtml}
<table>
  <tbody>
    <tr><th>Snapshot ID</th><td><code>${escXml(model.snapshot.id)}</code> (v${model.snapshot.version})</td></tr>
    <tr><th>SHA-256 Digest</th><td><code>${escXml(model.snapshot.sha256)}</code></td></tr>
    <tr><th>Frozen At (UTC)</th><td><code>${escXml(model.snapshot.frozenAt)}</code></td></tr>
    <tr><th>Frozen By</th><td><code>${escXml(model.snapshot.frozenByAccountId)}</code></td></tr>
    <tr><th>Scope</th><td>${escXml(model.scope.projectKey)} — ${escXml(model.scope.label)}</td></tr>
    <tr><th>Framework Template (Reference Only)</th><td>${escXml(model.scope.frameworkName)} (${escXml(model.scope.frameworkVersion)})</td></tr>
    <tr><th>Evidence Coverage</th><td>${model.summary.coveragePercent}% (${model.summary.passingChains}/${model.summary.totalChainsInSnapshot} chains with zero open Critical/High gaps; ${model.summary.acceptedRiskCount} accepted risk(s))</td></tr>
  </tbody>
</table>
${redactedNotice}
<h2>Traceability Chains</h2>
<table>
  <thead>
    <tr><th>Work Item</th><th>Summary</th><th>Requirement</th><th>Pull Request</th><th>Review</th><th>Build</th><th>Deployment</th><th>Approval</th></tr>
  </thead>
  <tbody>
    ${chainRows}
  </tbody>
</table>
<h2>Gaps &amp; Accepted Risks</h2>
<table>
  <thead>
    <tr><th>Work Item</th><th>Rule</th><th>Severity</th><th>Status</th><th>Detail / Justification</th></tr>
  </thead>
  <tbody>
    ${gapRows}
  </tbody>
</table>
<hr />
<p><small>${escXml(DISCLAIMER)}</small></p>
`.trim();

  return { title, storageBody };
}
