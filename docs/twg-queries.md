# Evyplex: Teamwork Graph Queries

Single source of truth for Teamwork Graph (TWG) queries, persisted Cypher query keys, object scopes, and response shapes used by `src/chains/`.
**Confirm exact field names, persisted query keys, and scopes during M0 Spikes 1 & 2 before coding Lane A.**

## Hard Platform Rules
1. **User-context only:** Always call via `api.asUser().requestTeamworkGraph(...)` (backend) or `requestTeamworkGraph(...)` (`@forge/bridge`). Never call `asApp` and never call from scheduled triggers or background consumers without an active user invocation.
2. **No raw Cypher:** Never send `cypherQuery` strings at runtime. Use curated GraphQL fields or pre-registered **persisted Cypher query keys** only.
3. **Pagination:** Curated and persisted queries return at most **25 rows per page**. Always pass `first: 25` and loop with `after` cursors when needed.
4. **Batching:** Build at most **10 work items per resolver invocation** and return `nextCursor` so the UI drives subsequent batches without hitting Forge invocation timeouts.
5. **Access vs. absence:** When TWG omits a linked dev object because the viewing user lacks repository permissions (or returns a permission error), record link status as `no_access` — **never** `missing` (see QA checklist 14.3).

## Required Scopes (Verify Minimal Set in M0)
Teamwork Graph scopes follow `read:graph:<object>:<product>`. Only declare scopes actually queried:
- Jira work items & projects (e.g. `read:graph:issue:jira`)
- Confluence requirement pages (e.g. `read:graph:page:confluence`)
- Dev-tool external objects linked to Jira work items:
  - External pull request
  - External build
  - External deployment
  - External commit / branch / repository (only if needed to bridge work item → PR → build → deploy)

*Check exact scope identifiers via the Forge MCP Server (`https://mcp.atlassian.com/v1/forge/mcp`) before editing `manifest.yml`.*

## Planned Queries

| Query ID / Purpose | Type | Input Parameters | Expected Traverse / Fields | Used For |
|---|---|---|---|---|
| `evyplex.workItemDevLinks` | Persisted Cypher (primary) or Curated | `workItemAris: string[]`, `after?: string`, `first?: number` (<= 25) | `WorkItem` → `ExternalPullRequest` (id, url, state, authorAccountId, reviewers/approvals, mergedAt, sourceBranch, targetBranch) | Rules `R-PR`, `R-REVIEW` |
| `evyplex.prBuildsAndDeploys` | Persisted Cypher | `pullRequestAris: string[]` or `commitShas: string[]`, `after?: string` | `ExternalPullRequest` / `ExternalCommit` → `ExternalBuild` (id, url, state, completedAt) → `ExternalDeployment` (id, url, environmentName, environmentType, state, deployedAt) | Rules `R-BUILD`, `R-DEPLOY`, `R-WINDOW` |
| `evyplex.workItemRequirementPages` | Curated GraphQL (+ Jira issue links REST) | `workItemAris: string[]`, `after?: string` | `WorkItem` → linked `ConfluencePage` (id, url, title, status, version) | Rules `R-REQ`, `R-TEST-EVIDENCE` |

## Normalized Output Contract (`src/chains/`)
Query wrappers in `src/chains/` normalize TWG responses into `RawDevChainData` before passing to pure rules:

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

## M0 Spike Checklist for This File
- [ ] Confirm exact ARI formats for Jira work items, Bitbucket PRs, Pipelines builds, and deployments on the Lumen Pay demo site.
- [ ] Register persisted Cypher query key(s) and record exact keys + propagation time here and in [forge-facts.md](forge-facts.md).
- [ ] Paste one sanitized sample GraphQL request and response payload for tests/fixtures.
- [ ] Confirm fallback decision if Bitbucket Pipelines deployments are missing in TWG (see `PLAN.md` §16).
