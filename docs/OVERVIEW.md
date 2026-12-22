# Evyplex: How It Works

**Audit-ready evidence for every change, from requirement to release.**

Evyplex is an Atlassian Forge app for Jira and Confluence. It gathers the evidence behind each change in a release, shows what is missing, and freezes a record that can be checked later. This page describes the app as it is built today.

Evyplex helps teams gather evidence. It doesn't certify compliance or replace an auditor.

## The problem

Before an audit, teams in regulated industries have to show that every change was requested, reviewed, tested and approved. The proof is spread over Jira, Confluence and development tools, so people collect screenshots and links by hand, often months after the work was done. Missing evidence is found late, when it is hardest to fix.

## Who it is for

| Person | What Evyplex gives them |
|---|---|
| Compliance or quality lead | One view of a release, with its coverage and open gaps |
| Engineering lead | A list of what to fix before the release goes out |
| Developer | The evidence for their own work item, inside Jira |
| Auditor | A frozen evidence pack with a fingerprint that can be verified |

## The main flow

1. **Choose a scope.** Open **Release Evidence** in a Jira project and pick a fix version, or a date range.
2. **Build the evidence.** Evyplex builds one trace chain for each work item, 10 at a time, and shows its progress.
3. **Read the result.** The dashboard shows the coverage, the result for each rule, and every chain.
4. **Close the gaps.** Fix the cause and rebuild, assign the gap to someone, or accept the risk with a written reason.
5. **Freeze a snapshot.** Evyplex stores a copy of the evidence that is never edited, with its SHA-256 fingerprint.
6. **Verify and share.** **Verify** recomputes the fingerprint. The pack can be printed, exported, or published as a Confluence page.

## Architecture

```mermaid
flowchart LR
  subgraph SRC["Evidence sources"]
    CONF["Confluence<br/>requirement and test pages"]
    JIRA["Jira<br/>work items, versions, approvals"]
    DEV["Teamwork Graph<br/>pull requests, builds, deployments<br/>(not connected yet)"]
  end
  subgraph APP["Evyplex on Forge"]
    CHAIN["Chain builder<br/>10 work items per batch"]
    RULES["Evidence rules<br/>8 rules, 4 templates"]
    GAPS["Gap tracking"]
    SNAP["Snapshots<br/>SHA-256"]
    SQL[("Forge SQL")]
    UI["Dashboard, issue panel, admin page"]
    ROVO["Audit Assistant for Rovo"]
  end
  OUT["Print view, CSV, JSON,<br/>Confluence page"]
  CONF --> CHAIN
  JIRA --> CHAIN
  DEV -.-> CHAIN
  CHAIN --> RULES --> GAPS --> SQL
  CHAIN --> SQL
  SQL --> SNAP --> OUT
  UI <--> SQL
  ROVO --> SQL
```

### Forge modules

| Module | Key | What it is |
|---|---|---|
| `jira:projectPage` | `evidence-dashboard` | Release Evidence: dashboard, chains, gaps and evidence packs |
| `jira:issuePanel` | `item-evidence` | Change Evidence: the chain and open gaps for one work item |
| `jira:adminPage` | `evyplex-admin` | Evyplex Controls & Rules: setup wizard and rule settings |
| `rovo:agent` | `audit-assistant` | Evyplex Audit Assistant |
| `action` | `find-gaps`, `explain-chain`, `coverage-summary` | The actions the agent can use |
| `trigger` | `schema-lifecycle` | Creates or updates the database tables on install and upgrade |
| `sql` | `main` | Forge SQL database |

There is no background job. A user starts each build from the screen, and the screen asks for one batch after another until the release is done.

### Code map

| Folder | What it does |
|---|---|
| `src/chains/` | Collects evidence and builds trace chains |
| `src/rules/` | Rules, framework templates, gaps and coverage, as pure functions |
| `src/db/` | Database tables and queries |
| `src/snapshot/` | Freezing and verifying snapshots |
| `src/export/` | CSV, JSON, print view and the Confluence page |
| `src/notifications/` | Jira comments that mention a gap's owner |
| `src/rovo/` | Audit Assistant actions |
| `src/resolvers/` | The calls between the screens and the backend |
| `static/` | The dashboard, issue panel and admin page |
| `site/` | The evyplex.xyz website |

## Where evidence comes from

| Evidence | Source |
|---|---|
| Requirement | Confluence pages linked to the work item, in the requirement space chosen during setup, or a linked Jira requirement issue |
| Test evidence | Linked pages with "test plan" or "verification" in the title |
| Approval | Jira or Jira Service Management approval fields, or the `prod-approved` label as a fallback |
| Pull request, review, build, deployment | Teamwork Graph. The code is in place, but the data source is not connected in this version |

A link the viewer isn't allowed to see is marked **no access**, never **missing**.

## Security and trust

- Evidence is read with the signed-in user's own permissions.
- Exports leave out items that the person exporting can't see.
- Snapshots are only ever added. There is no code path that edits one.
- Accepting a risk needs a written reason of at least 10 characters, and records who accepted it and when.
- The app declares no external network access.

## What is not in this version

- **Pull request, review, build and deployment evidence.** It needs a connected Bitbucket workspace and three registered Teamwork Graph queries. See [twg-queries.md](twg-queries.md). Until then, the rules that depend on this data can't find it.
- **Background rebuilding.** Evidence is refreshed when someone opens or rebuilds a release.
- **A live check of the Audit Assistant in Rovo Chat.** The agent and its three actions are deployed with the app, but this check is still open.

## More detail

- [rules-spec.md](rules-spec.md): the rules and framework templates
- [snapshot-spec.md](snapshot-spec.md): how snapshots are frozen and verified
- [data-model.md](data-model.md): what is stored
- [data-contract.md](data-contract.md): every backend call
- [screens.md](screens.md): every screen
- [milestones.md](milestones.md): what is done and what is open
