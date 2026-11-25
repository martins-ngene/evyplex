# Evyplex: Screens & UX

![screens](diagrams/evyplex-4-screens.png)



| Screen | Module | Key elements | Priority |
|---|---|---|---|
| S1 Release Evidence Dashboard | jira:projectPage | Release/period picker, coverage gauge, severity counters, rules breakdown, chains table | Must |
| S2 Trace Chain view | in S1 | Horizontal chain: Requirement → Work item → PR → Review → Build → Deploy → Approval; each node green/amber/red with link | Must |
| S3 Gaps board | in S1 | Table grouped by severity; assign, resolve, accept risk (modal with required justification) | Must |
| S4 Evidence Packs | in S1 | Snapshot list with hash, who froze it, verify button, exports | Must |
| S5 Issue panel | jira:issuePanel | Compact chain + gap chips | Must |
| S6 Controls & Rules | jira:adminPage | Framework picker, rules on/off, severities, control references | Should |
| S7 Onboarding wizard | jira:adminPage | 4 steps, test chain preview | Must |
| Rovo | rovo:agent | Answers with tables and links | Should |

**Design principles (compliance users):**

- Precise and calm. Think "audit report", not "developer tool".
- Every claim links to its evidence. No unlinked green ticks.
- Red means a real problem; don't use red for decoration. Use colour + icon + text label.
- Hashes and timestamps are shown in monospace and are easy to copy.
- The print view looks like a professional report: cover, summary, chain tables, gaps, signatures box.

**Marketplace assets (DS):** app icon (simple, readable at 48px), 3–5 screenshots at the size the listing requires, a short highlight description, and an optional banner.

---

