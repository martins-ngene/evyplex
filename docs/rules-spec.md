# Evyplex: Rules Spec


| Rule ID | Check | Default severity | Typical mapping |
|---|---|---|---|
| R-REQ | Work item links to an approved requirement (Confluence page or requirement issue) | High | SOC 2 CC8.1, ISO 27001 A.8.32, IEC 62304 traceability |
| R-PR | Code change linked to at least one merged PR | High | All |
| R-REVIEW | PR approved by at least 1 reviewer who isn't the author | Critical | SOC 2 CC8.1, PCI DSS change control |
| R-BUILD | Last build before deploy passed | High | All |
| R-DEPLOY | Deployment to production recorded | Medium | All |
| R-APPROVAL | Production deployment approved (Jira approval field, JSM change request, or deployment gate) | Critical | SOC 2 CC8.1, PCI DSS |
| R-WINDOW | Deployment inside the allowed change window | Low | Optional |
| R-TEST-EVIDENCE | Test evidence linked (test plan page or test run) | Medium | IEC 62304 verification |

**Framework templates:** each template turns rules on or off and adjusts severities. Show control IDs as references only. The compliance lead decides the final mapping.

**Coverage formula:** coverage % = chains with zero open Critical/High gaps ÷ total chains in scope. Shown with a breakdown by rule.

