/**
 * Normalised evidence for one work item, produced by src/chains/ and
 * consumed by the pure rules in src/rules/. No I/O types live here.
 * Dev-tool shapes follow docs/twg-queries.md "Normalized Output Contract".
 */

export type AccessState = 'ok' | 'no_access';

export interface WorkItemEvidence {
  key: string;
  summary: string;
  url: string;
  issueType?: string;
  status?: string;
}

export interface RequirementEvidence {
  ref: string; // page id or issue key
  url: string;
  title: string;
  kind: 'confluence_page' | 'jira_issue';
  /** Resolved by the chain builder from page status / issue status vs settings. */
  approved: boolean;
  statusLabel?: string;
}

export interface RawPullRequestEvidence {
  ref: string;
  url: string;
  status: 'merged' | 'open' | 'declined';
  authorAccountId: string;
  approverAccountIds: string[];
  mergedAt?: string;
  title?: string;
}

export interface RawBuildEvidence {
  ref: string;
  url: string;
  status: 'successful' | 'failed' | 'in_progress' | 'cancelled';
  finishedAt?: string;
  name?: string;
}

export interface RawDeploymentEvidence {
  ref: string;
  url: string;
  environmentName: string;
  environmentType: 'production' | 'staging' | 'testing' | 'development' | 'unmapped';
  status: 'successful' | 'failed' | 'rolled_back' | 'in_progress';
  deployedAt?: string;
}

export interface ApprovalEvidence {
  ref: string;
  url: string;
  source: 'jira_approval' | 'jsm_change' | 'deploy_gate';
  status: 'approved' | 'pending' | 'rejected';
  approverAccountIds: string[];
  approvedAt?: string;
}

export interface TestEvidence {
  ref: string;
  url: string;
  title: string;
  kind: 'confluence_page' | 'jira_issue' | 'test_run';
}

export interface ChainEvidence {
  workItem: WorkItemEvidence;
  requirements: RequirementEvidence[];
  pullRequests: RawPullRequestEvidence[];
  builds: RawBuildEvidence[];
  deployments: RawDeploymentEvidence[];
  approvals: ApprovalEvidence[];
  testEvidence: TestEvidence[];
  /**
   * 'no_access' when the source refused or hid data for the viewing user.
   * Rules then report "no access", never "missing" (QA 14.3).
   */
  access: {
    devTools: AccessState;
    requirements: AccessState;
    approvals: AccessState;
  };
}

export function emptyEvidence(workItem: WorkItemEvidence): ChainEvidence {
  return {
    workItem,
    requirements: [],
    pullRequests: [],
    builds: [],
    deployments: [],
    approvals: [],
    testEvidence: [],
    access: { devTools: 'ok', requirements: 'ok', approvals: 'ok' },
  };
}
