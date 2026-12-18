import api, { route } from '@forge/api';
import type {
  AccessState,
  ApprovalEvidence,
  RequirementEvidence,
  TestEvidence,
  WorkItemEvidence,
} from '../rules/evidence';
import { AppError, type ReleaseScopeInput, type Settings } from '../shared/types';

export interface ProjectVersionSummary {
  id: string;
  name: string;
  released: boolean;
  releaseDate?: string;
}

export interface JiraWorkItemData {
  ari: string;
  workItem: WorkItemEvidence;
  jiraRequirements: RequirementEvidence[];
  approvals: ApprovalEvidence[];
  testEvidence: TestEvidence[];
  requirementsAccess: AccessState;
  approvalsAccess: AccessState;
}

export interface WorkItemSearchPage {
  items: JiraWorkItemData[];
  totalCount: number;
  nextPageToken?: string;
}

export interface AtlassianClient {
  listProjectReleases(projectKey: string): Promise<ProjectVersionSummary[]>;
  searchScopeWorkItems(
    scope: ReleaseScopeInput,
    offset: number,
    limit: number,
    settings: Settings,
    pageToken?: string,
  ): Promise<WorkItemSearchPage>;
  getWorkItem(workItemKey: string, settings: Settings): Promise<JiraWorkItemData>;
  filterVisibleWorkItems(workItemKeys: string[]): Promise<Set<string>>;
}

interface RawJiraIssue {
  id: string;
  key: string;
  self?: string;
  fields?: {
    summary?: string;
    labels?: string[];
    issuetype?: { name?: string };
    status?: { name?: string; statusCategory?: { key?: string } };
    issuelinks?: Array<{
      type?: { name?: string; inward?: string; outward?: string };
      inwardIssue?: RawLinkedIssue;
      outwardIssue?: RawLinkedIssue;
    }>;
    [customField: string]: unknown;
  };
}

interface RawLinkedIssue {
  id: string;
  key: string;
  self?: string;
  fields?: {
    summary?: string;
    issuetype?: { name?: string };
    status?: { name?: string; statusCategory?: { key?: string } };
  };
}

interface RawRemoteLink {
  id?: number | string;
  object?: {
    url?: string;
    title?: string;
  };
}

function browseUrlFromSelf(selfUrl: string | undefined, key: string): string {
  if (selfUrl) {
    try {
      const u = new URL(selfUrl);
      return `${u.origin}/browse/${encodeURIComponent(key)}`;
    } catch {
      // ignore
    }
  }
  return `/browse/${encodeURIComponent(key)}`;
}

function buildScopeWhereClause(scope: ReleaseScopeInput): string {
  const clauses = [`project = "${scope.projectKey.replace(/"/g, '')}"`];
  if (scope.fixVersion) {
    clauses.push(`fixVersion = "${scope.fixVersion.replace(/"/g, '')}"`);
  }
  if (scope.periodStart && scope.periodEnd) {
    clauses.push(`updated >= "${scope.periodStart}" AND updated <= "${scope.periodEnd} 23:59"`);
  }
  return clauses.join(' AND ');
}

function buildScopeJql(scope: ReleaseScopeInput): string {
  return `${buildScopeWhereClause(scope)} ORDER BY key ASC`;
}

function extractApprovalsFromFields(
  issueKey: string,
  issueUrl: string,
  fields: Record<string, unknown>,
  settings: Settings,
): ApprovalEvidence[] {
  const approvals: ApprovalEvidence[] = [];

  for (const [fieldKey, val] of Object.entries(fields)) {
    if (!val || (!fieldKey.startsWith('customfield_') && fieldKey !== 'approvals')) continue;

    const candidates = Array.isArray(val) ? val : [val];
    for (const entry of candidates) {
      if (!entry || typeof entry !== 'object') continue;
      const obj = entry as Record<string, unknown>;
      const rawDecision =
        typeof obj.finalDecision === 'string'
          ? obj.finalDecision
          : typeof obj.decision === 'string'
            ? obj.decision
            : typeof obj.approvalStatus === 'string'
              ? obj.approvalStatus
              : undefined;
      if (!rawDecision) continue;

      const d = rawDecision.toLowerCase();
      const status: ApprovalEvidence['status'] =
        d === 'approved' ? 'approved' : d === 'declined' || d === 'rejected' ? 'rejected' : 'pending';

      const approverAccountIds: string[] = [];
      if (Array.isArray(obj.approvers)) {
        for (const ap of obj.approvers) {
          const holder = (ap as { approver?: { accountId?: string }; accountId?: string }) ?? {};
          const acc = holder.approver?.accountId ?? holder.accountId;
          if (acc) approverAccountIds.push(acc);
        }
      } else if (typeof (obj.approver as { accountId?: string })?.accountId === 'string') {
        approverAccountIds.push((obj.approver as { accountId: string }).accountId);
      }

      const completedEpoch = obj.completedDate as { epochMillis?: number; iso8601?: string } | string | undefined;
      const approvedAt =
        typeof completedEpoch === 'string'
          ? new Date(completedEpoch).toISOString()
          : typeof completedEpoch?.epochMillis === 'number'
            ? new Date(completedEpoch.epochMillis).toISOString()
            : completedEpoch?.iso8601
              ? new Date(completedEpoch.iso8601).toISOString()
              : undefined;

      approvals.push({
        ref: String(obj.id ?? `${issueKey}:${fieldKey}`),
        url: `${issueUrl}#approval`,
        source: settings.approvalSource,
        status,
        approverAccountIds,
        approvedAt: status === 'approved' ? approvedAt : undefined,
      });
    }
  }

  // Fallback for standard Jira Software projects without JSM custom approval fields:
  // recognise the 'prod-approved' workflow/seed label as a recorded Jira approval.
  if (approvals.length === 0 && Array.isArray(fields.labels)) {
    const labels = (fields.labels as unknown[]).map((l) => String(l).toLowerCase());
    if (labels.includes('prod-approved')) {
      approvals.push({
        ref: `${issueKey}:prod-approved`,
        url: issueUrl,
        source: 'jira_approval',
        status: 'approved',
        approverAccountIds: [],
      });
    }
  }

  return approvals;
}

function mergeRemoteLinksIntoItem(
  item: JiraWorkItemData,
  remoteLinks: RawRemoteLink[],
  settings: Settings,
): void {
  const wantedSpace =
    settings.requirementSource.mode === 'confluence_space'
      ? settings.requirementSource.value.trim().toUpperCase()
      : undefined;

  for (const rl of remoteLinks) {
    const url = rl.object?.url?.trim();
    if (!url) continue;
    const title = rl.object?.title?.trim() || url;

    const isConfluence = /\/wiki\/|\/spaces\//i.test(url);
    if (!isConfluence) continue;

    if (/\btest plan\b|\bverification\b/i.test(title)) {
      const pageIdMatch = /\/pages\/(\d+)/.exec(url);
      const ref = pageIdMatch ? `PAGE-${pageIdMatch[1]}` : String(rl.id ?? title);
      if (!item.testEvidence.some((t) => t.url === url)) {
        item.testEvidence.push({
          ref,
          url,
          title,
          kind: 'confluence_page',
        });
      }
      continue;
    }

    const spaceMatch = /\/spaces\/([^/]+)\//i.exec(url);
    if (wantedSpace && spaceMatch && spaceMatch[1].toUpperCase() !== wantedSpace) {
      continue;
    }

    const pageIdMatch = /\/pages\/(\d+)/.exec(url);
    const ref = pageIdMatch ? `PAGE-${pageIdMatch[1]}` : String(rl.id ?? title);
    if (!item.jiraRequirements.some((r) => r.url === url || r.ref === ref)) {
      item.jiraRequirements.push({
        ref,
        url,
        title,
        kind: 'confluence_page',
        approved: true,
        statusLabel: 'approved',
      });
    }
  }
}

export function normalizeJiraIssue(
  issue: RawJiraIssue,
  settings: Settings,
  cloudId = 'local',
): JiraWorkItemData {
  const issueUrl = browseUrlFromSelf(issue.self, issue.key);
  const fields = issue.fields ?? {};
  const workItem: WorkItemEvidence = {
    key: issue.key,
    summary: fields.summary ?? issue.key,
    url: issueUrl,
    issueType: fields.issuetype?.name,
    status: fields.status?.name,
  };

  const jiraRequirements: RequirementEvidence[] = [];
  const testEvidence: TestEvidence[] = [];
  const approvals = extractApprovalsFromFields(issue.key, issueUrl, fields, settings);

  const wantedReqIssueType =
    settings.requirementSource.mode === 'jira_issue_type'
      ? settings.requirementSource.value.trim().toLowerCase()
      : 'requirement';

  for (const link of fields.issuelinks ?? []) {
    const target = link.inwardIssue ?? link.outwardIssue;
    if (!target) continue;
    const targetUrl = browseUrlFromSelf(target.self ?? issue.self, target.key);
    const typeName = (target.fields?.issuetype?.name ?? '').toLowerCase();
    const statusName = (target.fields?.status?.name ?? '').toLowerCase();
    const catKey = (target.fields?.status?.statusCategory?.key ?? '').toLowerCase();

    if (typeName.includes('test')) {
      testEvidence.push({
        ref: target.key,
        url: targetUrl,
        title: target.fields?.summary ?? target.key,
        kind: 'jira_issue',
      });
      continue;
    }

    if (typeName.includes('change')) {
      const isApproved = statusName.includes('approved') || statusName.includes('implement') || catKey === 'done';
      approvals.push({
        ref: target.key,
        url: targetUrl,
        source: 'jsm_change',
        status: isApproved ? 'approved' : statusName.includes('reject') || statusName.includes('declin') ? 'rejected' : 'pending',
        approverAccountIds: [],
      });
      continue;
    }

    if (
      typeName === wantedReqIssueType ||
      typeName.includes('requirement') ||
      typeName.includes('epic') ||
      (link.type?.name ?? '').toLowerCase().includes('requirement')
    ) {
      const approved =
        statusName.includes('approved') ||
        statusName.includes('ready') ||
        statusName.includes('accepted') ||
        catKey === 'done';
      jiraRequirements.push({
        ref: target.key,
        url: targetUrl,
        title: target.fields?.summary ?? target.key,
        kind: 'jira_issue',
        approved,
        statusLabel: target.fields?.status?.name,
      });
    }
  }

  return {
    ari: `ari:cloud:jira:${cloudId}:issue/${issue.id}`,
    workItem,
    jiraRequirements,
    approvals,
    testEvidence,
    requirementsAccess: 'ok',
    approvalsAccess: 'ok',
  };
}

async function enrichWithRemoteLinks(item: JiraWorkItemData, settings: Settings): Promise<void> {
  try {
    const res = await api.asUser().requestJira(route`/rest/api/3/issue/${item.workItem.key}/remotelink`, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return;
    const links = (await res.json()) as RawRemoteLink[];
    if (Array.isArray(links)) {
      mergeRemoteLinksIntoItem(item, links, settings);
    }
  } catch {
    // Non-fatal: fall back to TWG / direct issue links
  }
}

export function createForgeAtlassianClient(cloudId = 'site'): AtlassianClient {
  return {
    async listProjectReleases(projectKey: string): Promise<ProjectVersionSummary[]> {
      const res = await api.asUser().requestJira(route`/rest/api/3/project/${projectKey}/versions`);
      if (res.status === 401 || res.status === 403) {
        throw new AppError('PERMISSION_DENIED', `You do not have access to Jira project ${projectKey}`);
      }
      if (res.status === 404) {
        throw new AppError('NOT_FOUND', `Jira project ${projectKey} not found`);
      }
      if (!res.ok) {
        throw new AppError('INTERNAL_ERROR', `Jira versions lookup failed (${res.status})`);
      }
      const versions = (await res.json()) as Array<{
        id: string;
        name: string;
        released?: boolean;
        releaseDate?: string;
      }>;
      return versions.map((v) => ({
        id: String(v.id),
        name: v.name,
        released: Boolean(v.released),
        releaseDate: v.releaseDate,
      }));
    },

    async searchScopeWorkItems(
      scope: ReleaseScopeInput,
      offset: number,
      limit: number,
      settings: Settings,
      pageToken?: string,
    ): Promise<WorkItemSearchPage> {
      const jql = buildScopeJql(scope);
      const countJql = buildScopeWhereClause(scope);

      // Use Jira Cloud v3 /rest/api/3/search/jql (replaces deprecated /rest/api/3/search)
      const searchBody: Record<string, unknown> = {
        jql,
        maxResults: limit,
        fields: ['*navigable'],
      };
      if (pageToken) {
        searchBody.nextPageToken = pageToken;
      }

      const [res, countRes] = await Promise.all([
        api.asUser().requestJira(route`/rest/api/3/search/jql`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(searchBody),
        }),
        api.asUser().requestJira(route`/rest/api/3/search/approximate-count`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ jql: countJql }),
        }),
      ]);

      if (res.status === 401 || res.status === 403) {
        throw new AppError('PERMISSION_DENIED', `You do not have permission to search project ${scope.projectKey}`);
      }
      if (res.status === 400 || res.status === 404) {
        throw new AppError('NOT_FOUND', `Release scope in ${scope.projectKey} was not found`);
      }
      if (!res.ok) {
        throw new AppError('INTERNAL_ERROR', `Jira issue search failed (${res.status})`);
      }

      const payload = (await res.json()) as {
        issues?: RawJiraIssue[];
        nextPageToken?: string;
        isLast?: boolean;
      };
      const issues = payload.issues ?? [];
      const items = issues.map((iss) => normalizeJiraIssue(iss, settings, cloudId));
      await Promise.all(items.map((item) => enrichWithRemoteLinks(item, settings)));

      const hasNext = Boolean(payload.nextPageToken) && payload.isLast !== true;
      let totalCount = offset + items.length;
      if (countRes.ok) {
        const countBody = (await countRes.json().catch(() => ({}))) as { count?: number };
        if (typeof countBody.count === 'number') {
          totalCount = hasNext ? Math.max(countBody.count, offset + items.length + 1) : offset + items.length;
        }
      } else if (hasNext) {
        totalCount = offset + items.length + 1;
      }

      return {
        items,
        totalCount,
        nextPageToken: hasNext ? payload.nextPageToken : undefined,
      };
    },

    async getWorkItem(workItemKey: string, settings: Settings): Promise<JiraWorkItemData> {
      const res = await api.asUser().requestJira(route`/rest/api/3/issue/${workItemKey}`);
      if (res.status === 401 || res.status === 403) {
        throw new AppError('PERMISSION_DENIED', `You do not have access to ${workItemKey}`);
      }
      if (res.status === 404) {
        throw new AppError('NOT_FOUND', `Work item ${workItemKey} not found`);
      }
      if (!res.ok) {
        throw new AppError('INTERNAL_ERROR', `Failed to load ${workItemKey} (${res.status})`);
      }
      const issue = (await res.json()) as RawJiraIssue;
      const item = normalizeJiraIssue(issue, settings, cloudId);
      await enrichWithRemoteLinks(item, settings);
      return item;
    },

    async filterVisibleWorkItems(workItemKeys: string[]): Promise<Set<string>> {
      const visible = new Set<string>();
      if (workItemKeys.length === 0) return visible;
      const sanitized = workItemKeys.map((k) => `"${k.replace(/"/g, '')}"`).join(',');
      const res = await api.asUser().requestJira(route`/rest/api/3/search/jql`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          jql: `key in (${sanitized})`,
          maxResults: Math.min(100, workItemKeys.length),
          fields: ['summary'],
        }),
      });
      if (!res.ok) return visible;
      const payload = (await res.json()) as { issues?: Array<{ key: string }> };
      for (const iss of payload.issues ?? []) visible.add(iss.key);
      return visible;
    },
  };
}
