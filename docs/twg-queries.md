# Evyplex: Teamwork Graph Queries

Evyplex uses the Teamwork Graph to follow a work item to its pages, pull requests, builds and deployments. The code is in `src/chains/`.

## Status

| Query key | What it follows | Rules that use it | Status |
|---|---|---|---|
| `evyplex.workItemRequirementPages` | Work item to Confluence pages | R-REQ, R-TEST-EVIDENCE | Written, not registered. Jira links to Confluence pages supply this evidence today |
| `evyplex.workItemDevLinks` | Work item to pull requests and reviews | R-PR, R-REVIEW | Written, not registered |
| `evyplex.prBuildsAndDeploys` | Pull request to builds and deployments | R-BUILD, R-DEPLOY, R-WINDOW | Written, not registered |

No Bitbucket workspace is connected either. When a query isn't available, the build carries on with the evidence from Jira and Confluence.

To turn on development evidence: connect a Bitbucket workspace to the Jira site, register the three queries under these keys, then rebuild a release.

## Rules the code follows

1. Queries always run as the signed-in user, never as the app.
2. The app sends query keys, never raw Cypher.
3. Results come 25 rows per page, and the code reads further pages when there are more.
4. A build handles at most 10 work items per call.
5. Something the user isn't allowed to see is recorded as **no access**, never as **missing**.

## Scopes

`read:graph:issue:jira`, `read:graph:page:confluence`, `read:graph:pull-request:external`, `read:graph:build:external`, `read:graph:deployment:external`, `read:graph:commit:external`.

## Evidence shape

The query results are turned into these types before they reach the rules:

```ts
export interface RawPullRequestEvidence {
  ref: string;
  url: string;
  status: 'merged' | 'open' | 'declined';
  authorAccountId: string;
  approverAccountIds: string[];
  mergedAt?: string; // ISO-8601 UTC
}

export interface RawBuildEvidence {
  ref: string;
  url: string;
  status: 'successful' | 'failed' | 'in_progress' | 'cancelled';
  finishedAt?: string;
}

export interface RawDeploymentEvidence {
  ref: string;
  url: string;
  environmentName: string;
  environmentType: 'production' | 'staging' | 'testing' | 'development' | 'unmapped';
  status: 'successful' | 'failed' | 'rolled_back' | 'in_progress';
  deployedAt?: string;
}
```
