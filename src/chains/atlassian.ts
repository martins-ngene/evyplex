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
}

export interface AtlassianClient {
  listProjectReleases(projectKey: string): Promise<ProjectVersionSummary[]>;
  searchScopeWorkItems(
    scope: ReleaseScopeInput,
    offset: number,
    limit: number,
    settings: Settings,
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

function buildScopeJql(scope: ReleaseScopeInput): string {
  const clauses = [`project = "${scope.projectKey.replace(/"/g, '')}"`];
  if (scope.fixVersion) {
    clauses.push(`fixVersion = "${scope.fixVersion.replace(/"/g, '')}"`);
  }
  if (scope.periodStart && scope.periodEnd) {
    clauses.push(`updated >= "${scope.periodStart}" AND updated <= "${scope.periodEnd} 23:59"`);
  }
  return `${clauses.join(' AND ')} ORDER BY key ASC`;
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

    // JSM / Jira Approvals array or single object shape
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

  return approvals;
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

    // Test evidence linked issue
    if (typeName.includes('test')) {
      testEvidence.push({
        ref: target.key,
        url: targetUrl,
        title: target.fields?.summary ?? target.key,
        kind: 'jira_issue',
      });
      continue;
    }

    // JSM change request approval source (stretch / optional)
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

    // Requirement issue link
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
    ): Promise<WorkItemSearchPage> {
      const jql = buildScopeJql(scope);
      const res = await api.asUser().requestJira(route`/rest/api/3/search`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          jql,
          startAt: offset,
          maxResults: limit,
          fields: ['*all'],
        }),
      });
      if (res.status === 401 || res.status === 403) {
        throw new AppError('PERMISSION_DENIED', `You do not have permission to search project ${scope.projectKey}`);
      }
      if (res.status === 400 || res.status === 404) {
        throw new AppError('NOT_FOUND', `Release scope in ${scope.projectKey} was not found`);
      }
      if (!res.ok) {
        throw new AppError('INTERNAL_ERROR', `Jira issue search failed (${res.status})`);
      }
      const payload = (await res.json()) as { total?: number; issues?: RawJiraIssue[] };
      const issues = payload.issues ?? [];
      return {
        items: issues.map((iss) => normalizeJiraIssue(iss, settings, cloudId)),
        totalCount: typeof payload.total === 'number' ? payload.total : offset + issues.length,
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
      return normalizeJiraIssue(issue, settings, cloudId);
    },

    async filterVisibleWorkItems(workItemKeys: string[]): Promise<Set<string>> {
      const visible = new Set<string>();
      if (workItemKeys.length === 0) return visible;
      const sanitized = workItemKeys.map((k) => `"${k.replace(/"/g, '')}"`).join(',');
      const res = await api.asUser().requestJira(route`/rest/api/3/search`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          jql: `key in (${sanitized})`,
          startAt: 0,
          maxResults: workItemKeys.length,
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
