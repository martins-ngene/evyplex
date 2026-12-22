# Evyplex: Evidence Rules

The rules are pure functions in `src/rules/`. The same evidence always gives the same result, and no AI is involved.

Each rule returns one of four outcomes: **pass**, **fail**, **no access** or **not applicable**. "Not applicable" counts as passed.

## The eight rules

| Rule | What it checks | Default severity |
|---|---|---|
| R-REQ | The work item links to a requirement, and the requirement is approved (the approval check can be turned off) | High |
| R-PR | At least one merged pull request is linked | High |
| R-REVIEW | Every merged pull request has enough approvals from people other than its author | Critical |
| R-BUILD | The last finished build before the first production deployment passed | High |
| R-DEPLOY | A successful production deployment is recorded | Medium |
| R-APPROVAL | An approval is recorded, by default before the deployment. Not applicable when there is no production deployment | Critical |
| R-WINDOW | The deployment happened inside a change window, in UTC. Overnight windows work. Not applicable when no window is set | Low |
| R-TEST-EVIDENCE | A test plan or verification page is linked | Medium |

R-PR, R-REVIEW, R-BUILD, R-DEPLOY and R-WINDOW depend on development data that is not connected in this version. See [twg-queries.md](twg-queries.md).

## Framework templates

| Template | Controls referenced | Differences from the defaults |
|---|---|---|
| SOC 2 | CC8.1 | R-WINDOW and R-TEST-EVIDENCE off |
| ISO/IEC 27001:2022 | A.8.32, A.8.25, A.8.29 | R-REVIEW high, R-WINDOW off, R-TEST-EVIDENCE low |
| PCI DSS 4.0.1 | 6.2.3, 6.5.1 | All rules on |
| IEC 62304 | 5.1.1, 5.7, 6.2, 8.2 | R-REVIEW high, R-WINDOW off, R-TEST-EVIDENCE high |

Control numbers are references only. An admin can turn a rule on or off and change its severity and parameters for each template. The compliance lead decides the final mapping.

## Gaps

- A failed rule opens one gap for that work item and rule. Building again updates the same gap and never creates a copy.
- When the rule passes on a later build, the gap is resolved automatically.
- A resolved gap opens again if the rule fails again.
- An open gap can be accepted as a risk, with a written reason.
- Assigning a critical gap always mentions its owner in a comment on the Jira work item. For other severities the mention is optional.

## Coverage

Coverage % = chains with no open critical or high gap ÷ all chains in scope.

The dashboard also shows the result for each rule.
