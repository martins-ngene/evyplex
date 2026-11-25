# Evyplex: Product & Build Plan

**Audit-ready evidence for every change, from requirement to release.**

*Evyplex = evidence + complex index: one index of every piece of evidence behind a change.*

| Item | Detail |
|---|---|
| Hackathon | Atlassian Codegeist 2026 (codegeist2026.devpost.com) |
| Category | Apps for Specialized Industries (fintech and health-tech software teams) |
| Bonus prize target | Best Marketplace published app (primary). Also enter: Best apps with Teamwork Graph integration |
| Domain | evyplex.xyz |
| Platform | Atlassian Forge (Runs on Atlassian), Jira + Confluence + Teamwork Graph + Rovo (+ JSM optional) |
| Team | Backend Lead (BE), Frontend Engineer (FE), Designer (DS), plus coding agents |
| Hard deadline | Dec 22, 2026, 12:00 PM PT (9:00 PM WAT). No edits after this. |
| Document status | v1.0, Nov 25, 2026 |

**Google Docs:** the same file pastes into Google Docs. turn on Tools → Preferences → "Enable Markdown", then use Edit → "Paste from Markdown". Diagrams are in docs/diagrams/.

**Compliance note:** the framework templates in Evyplex help teams **gather evidence**. They don't certify compliance or replace an auditor's judgement. Say this clearly in the app, on the website and in the video.

---

## 1. The Problem

Software teams in regulated industries (payments, banking, health, medical devices) must prove that **every change to production was controlled**:

- it came from an approved requirement,
- the code was reviewed by someone other than the author,
- tests passed,
- the deployment was approved and recorded.

Auditors check this for SOC 2 (change management), ISO 27001 (change management control), PCI DSS (change control for systems in scope) and IEC 62304 (traceability for medical device software).

Today, teams build this evidence by hand before every audit: screenshots of PRs, spreadsheets of Jira keys, pipeline logs copied into folders. It takes **weeks** each audit cycle. Gaps (a self-approved PR, a hotfix with no ticket) are found by the auditor instead of the team, which turns into audit findings.

## 2. The Solution

Evyplex builds the evidence chain automatically from data already in Atlassian and finds the gaps before the auditor does.

1. **Pick a framework template:** SOC 2, ISO 27001, PCI DSS or IEC 62304. Each comes with evidence rules ("every change has a linked requirement", "PR reviewed by someone other than the author", "deployment to production approved").
2. **Build trace chains:** for each work item in a release, Evyplex follows requirement → work item → pull request → review → build → deployment → approval, using the **Teamwork Graph** (dev-tool data) and Jira/Confluence APIs.
3. **Detect gaps:** each broken link becomes a gap with a severity and an owner. Gaps can be fixed, or accepted as a risk with a written justification.
4. **Freeze & export:** at release or audit time, freeze a snapshot with a SHA-256 hash. Export an evidence pack: a Confluence evidence page, CSV, JSON and a print-ready PDF view.
5. **Ask:** the "Audit Assistant" Rovo agent answers questions like "Which production changes in Q3 had no peer review?"

**One-line pitch for judges:** "Evyplex turns weeks of audit evidence gathering into one click, by reading the requirement-to-release chain that already lives in Jira, Confluence and your dev tools."

## 3. Target Users

| Persona | Pain | What Evyplex gives them |
|---|---|---|
| Compliance / GRC lead | Weeks of manual evidence collection | One-click evidence packs per release or period |
| Engineering manager | Audit findings from process slips | Gaps found and fixed early, with owners |
| QA / release manager (med-tech) | IEC 62304 traceability matrices by hand | A live trace matrix |
| External auditor | Inconsistent, unverifiable screenshots | Hashed, timestamped snapshots with source links |

**Demo world:** "Lumen Pay", a fictional fintech with Jira project PAY, Confluence space "PAY Requirements", a Bitbucket repo with Pipelines (test + production environments), framework SOC 2 CC8.1.

## 4. Why This Wins

| Judging criterion (20% each) | How Evyplex scores |
|---|---|
| Technological implementation | Real multi-source traversal (TWG + Jira + Confluence), rules engine, immutable snapshots with hashes, exports |
| Design | Clear dashboards for non-engineers; a trace chain that reads left to right |
| Potential impact | Saves regulated teams weeks per audit; reduces audit findings |
| Innovation | Uses the Teamwork Graph as an audit trail; snapshot hashing for tamper evidence |
| Presentation | "Coverage 89% → 4 gaps → fixed → 100% → evidence pack" is a satisfying arc to show |

**Marketplace angle:** compliance buyers care about "Runs on Atlassian" (no data leaves Atlassian), so a real Marketplace listing adds credibility, not just bonus eligibility.

---

## 5. Architecture

![evyplex-1-architecture.png](diagrams/evyplex-1-architecture.png)

**Simplified text version:**

```
 Requirements (Confluence / Jira)   Work items (Jira)   Dev tools via Teamwork Graph
            \                            |                 (PRs, reviews, builds, deploys)
             \                           |                      /
              +-----------> Trace chain builder <--------------+
                                   |   (TWG queries run as the viewing user)
                                   v
 Framework library ---> Evidence rules engine ---> Gap detector
 (SOC2/ISO/PCI/62304)              |                     |
                                   v                     v
                          Forge SQL (chains, links, gaps, snapshots)
                                   |
                     Snapshot service (freeze + SHA-256)
                                   |
         Export: Confluence evidence page | CSV | JSON | print-to-PDF ---> Auditor
                                   |
            Dashboard UI / Issue panel / Audit Assistant (Rovo)
```

### 5.1 Forge modules (planned manifest)

| Module | Key | Purpose |
|---|---|---|
| `jira:projectPage` | `evidence-dashboard` | S1 Dashboard, S2 Chain view, S3 Gaps, S4 Packs |
| `jira:issuePanel` | `item-evidence` | S5 Chain for the current work item |
| `jira:adminPage` | `evyplex-admin` | S6 Controls & Rules, S7 Onboarding |
| `rovo:agent` | `audit-assistant` | Question answering over chains and gaps |
| `action` | `find-gaps` | Rovo action: gaps by period, rule, severity |
| `action` | `explain-chain` | Rovo action: chain for a work item in plain language |
| `action` | `coverage-summary` | Rovo action: coverage by release |
| `consumer` / async events | `build-chains` | Builds chains for big releases in batches |
| `function` / resolvers | various | Backend |

**Important platform facts (checked Nov 25, 2026):**

- The Teamwork Graph has object types for **External pull request, External build, External deployment, External commit, External branch, External repository**, plus Jira work items and Confluence pages. These are the raw material for trace chains.
- Teamwork Graph API: GraphQL, read-only, Preview, **always runs as the current user**. Chain building is triggered by a user (opening a release, clicking "Rebuild") so it can run as that user. For big releases, split the work into UI-triggered batches.
- New apps can't send raw Cypher. The chain traversal (work item → PR → build → deployment) needs **persisted Cypher queries**. Register them in M0, because registration has a propagation delay.
- Curated queries return at most 25 rows per page, so paginate.
- Teamwork Graph scopes follow `read:graph:<object>:<product>`. List exactly the object types used.
- Marketplace listing needs: name, description, category, visual assets; links to privacy policy, EULA/terms, documentation and support; a security/privacy section; the Forge app linked with distribution enabled; install tested on a fresh site.

### 5.2 Evidence rules (MVP set)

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

### 5.3 Snapshot & tamper evidence

- **Freeze:** serialise every chain, link and gap in the release to canonical JSON (sorted keys, ISO timestamps).
- Compute SHA-256 of the JSON and store the hash, timestamp and the user who froze it.
- Write a Confluence evidence page containing a summary table, the hash, and a link back to the snapshot.
- **Verify:** "Verify snapshot" recomputes the hash from stored JSON and shows Match / Mismatch.
- Snapshots are **never edited**. Fixes after freezing create a new snapshot version.

---

## 6. Features

### 6.1 Must-have (MVP)

| ID | Feature | Description | Owner |
|---|---|---|---|
| F1 | Onboarding wizard | Choose framework, requirement source (Confluence space or Jira issue type), production environment name, run a test chain | FE + DS |
| F2 | Trace chain builder | Persisted TWG queries + Jira/Confluence REST; batches; caching | BE |
| F3 | Rules engine | Rules in 5.2, pure functions, unit-tested | BE |
| F4 | Release Evidence Dashboard | Release/period picker, coverage gauge, gaps by severity, chains table | FE + DS |
| F5 | Trace Chain view | Left-to-right chain with status per link, evidence links | FE + DS |
| F6 | Gaps board | Assign owner, resolve, accept risk with justification (required text) | FE + BE |
| F7 | Issue panel | Chain for the current work item, green/red links | FE |
| F8 | Snapshot + hash + verify | 5.3 | BE |
| F9 | Evidence pack export | Confluence evidence page + CSV + JSON + print-friendly view (browser "Save as PDF") | BE + FE |
| F10 | Marketplace listing submitted | Free listing; privacy, EULA, docs, support live on evyplex.xyz | All |

### 6.2 Should-have

| ID | Feature | Description |
|---|---|---|
| F11 | Audit Assistant Rovo agent | Ask about gaps, coverage and chains in plain language |
| F12 | All 4 framework templates | SOC 2, ISO 27001, PCI DSS, IEC 62304 |
| F13 | Period view | Evidence across a date range (audit period), not just a release |
| F14 | Gap notifications | Mention the owner on the work item when a Critical gap is found |

### 6.3 Stretch

- JSM change request as an approval source.
- Trace matrix export in the IEC 62304 style (requirements × verification).
- Scheduled "pre-audit" reminder (no TWG; Jira-only check).

### 6.4 Out of scope

- Claiming certification or "compliant" status.
- Editing PRs, builds or deployments (read-only on dev data).
- Server-side PDF rendering (use a print-optimised view instead).

---

## 7. Main User Flow

![evyplex-2-flow.png](diagrams/evyplex-2-flow.png)

**Steps in words:**

1. Grace (compliance lead at Lumen Pay) opens Evyplex for release 2.4 with SOC 2 CC8.1 selected.
2. Evyplex loads the 38 work items in fix version 2.4 and builds each chain: the Teamwork Graph supplies linked PRs, reviews, builds and deployments; Jira and Confluence supply requirement links and approvals.
3. The rules engine shows **coverage 89%** and **4 gaps**: 2 self-approved PRs, 1 work item with no requirement, 1 production deploy with no approval.
4. Grace assigns the PR gaps to the engineering manager, links the missing requirement, and accepts one risk with a written justification (emergency hotfix, approved by the CTO afterwards).
5. Coverage reaches 100% with one accepted risk on record.
6. Grace freezes a snapshot. Evyplex hashes it, creates the Confluence evidence page, and offers CSV, JSON and PDF.
7. The auditor gets the pack; "Verify snapshot" shows the hash matches.

---

## 8. Data Model

![evyplex-3-data-model.png](diagrams/evyplex-3-data-model.png)

| Entity | Purpose | Key fields |
|---|---|---|
| Framework | A compliance framework template | id, name, version |
| Control | A control inside a framework | id (for example CC8.1), title |
| EvidenceRule | A check mapped to a control | check, severity, params |
| ReleaseScope | What is being evidenced | project_key, fix_version or period, framework |
| TraceChain | One work item's chain | work_item_key, completeness, built_at |
| TraceLink | One link in a chain | type, ref, status, evidence_url, captured_at |
| Gap | A failed rule | rule, severity, status, owner, justification |
| Snapshot | A frozen, hashed copy | frozen_at, frozen_by, sha256, evidence_page_url |

**Gap status machine:**

```
 open --fix + rebuild--> resolved
  |  --accept risk (justification required)--> accepted_risk
  |  (rebuild finds the link) --> resolved automatically
```

**Storage:** Forge SQL (relational queries, coverage maths). Snapshot JSON may be large; store it in chunks if Forge SQL row or KVS value limits require it. Check the limits in M0.

---

## 9. Screens & UX (for DS and FE)

![evyplex-4-screens.png](diagrams/evyplex-4-screens.png)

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

## 10. Roles & Responsibilities

| Area | Backend Lead (BE) | Frontend Engineer (FE) | Designer (DS) |
|---|---|---|---|
| Architecture & manifest | Owns | Reviews | — |
| Persisted TWG queries + chain builder | Owns | — | — |
| Rules engine, snapshot, hashing, exports | Owns | Print view | Print layout |
| Data contract | Co-owns | Co-owns | Reviews naming |
| Custom UI | Reviews | Owns | Reviews quality |
| Design + Marketplace visual assets | — | — | Owns |
| Demo world (Lumen Pay repo, pipelines, PRs) | Owns | Helps | — |
| Marketplace partner profile + listing text | Owns | Reviews | Assets |
| Privacy policy, EULA, docs on evyplex.xyz | Writes | Builds site | Designs |
| Video | Technical parts | UI parts | Storyboard + edit |
| Devpost | Owns | Reviews | Visuals |

---

## 11. Agent Delegation Plan

**Rule:** agents write the code, humans own the decisions and the review.

### 11.1 What agents do and what humans keep

| Delegate to agents | Keep with humans |
|---|---|
| Scaffolding + manifest entries | Scopes (especially TWG object scopes) |
| SQL schema + repositories | Persisted query design + registration |
| Rules as pure functions + table-driven tests | Rule semantics and framework mapping text |
| Canonical JSON + SHA-256 utilities + tests | Snapshot immutability review |
| UI components from DS specs | Final visual polish, print view sign-off |
| CSV/JSON exporters | Compliance wording, disclaimers |
| Seed scripts (PRs, pipelines, approvals) | Marketplace listing, privacy policy, EULA final text |
| Landing + docs site | Devpost narrative |

### 11.2 Context files every agent reads first

| File | Contents |
|---|---|
| `AGENTS.md` (+ `CLAUDE.md` → it) | Product summary, lanes, rules, never-do list, commands |
| `docs/data-contract.md` | Resolvers + actions |
| `docs/data-model.md` | Section 8 |
| `docs/rules-spec.md` | Section 5.2, with inputs and outputs per rule |
| `docs/twg-queries.md` | Persisted query keys, parameters, scopes, sample responses |
| `docs/snapshot-spec.md` | Section 5.3, including canonical JSON rules |
| `docs/design-spec.md` | DS screens, states, print layout |
| `docs/forge-facts.md` | Section 5.1 + spike results |

**Connect every coding agent to the Forge MCP Server** (`https://mcp.atlassian.com/v1/forge/mcp`).

### 11.3 Parallel lanes

| Lane | Folder | Human owner | Agent tasks |
|---|---|---|---|
| A: Chain builder | `src/chains/` | BE | Query wrappers, batching, cache |
| B: Rules + gaps | `src/rules/` | BE | Rule functions, gap lifecycle |
| C: Snapshot + export | `src/snapshot/`, `src/export/` | BE | Canonical JSON, hashing, Confluence page writer, CSV/JSON |
| D: Rovo | `src/rovo/` | BE | Actions |
| E: UI | `static/dashboard-ui/`, `static/panel-ui/`, `static/admin-ui/` | FE | Screens, print view |
| F: Site | `site/` | FE/DS | Landing, docs, privacy, EULA pages |

### 11.4 Ready-to-use prompts

**Prompt: Rules engine (Lane B)**

```
Read AGENTS.md, docs/rules-spec.md, docs/data-model.md.
Implement each rule in src/rules/ as a pure function: (chain, config) -> RuleResult
{ruleId, passed, severity, reason, evidenceUrls[]}.
R-REVIEW must fail if the only approver is the PR author.
Write table-driven tests per rule: pass, fail, missing-data cases.
No I/O inside rules.
```

**Prompt: Chain builder (Lane A)**

```
Read docs/twg-queries.md and docs/forge-facts.md.
Implement src/chains/build.ts: buildChains(releaseScope, cursor?) -> {chains[], nextCursor}.
Use ONLY persisted query keys from the doc via api.asUser().requestTeamworkGraph().
Never send raw Cypher. Paginate (max 25 per page). Batch at most 10 work items per
invocation; return nextCursor so the UI can continue. Merge in Jira REST data for
requirement links and approval fields. Cache results per work item with built_at.
```

**Prompt: Snapshot (Lane C)**

```
Implement src/snapshot/ per docs/snapshot-spec.md:
canonicalize(data) (sorted keys, ISO-8601 UTC timestamps, no undefined),
sha256(json) using a Forge-compatible implementation, freeze(releaseId, user),
verify(snapshotId). Snapshots are insert-only: no update/delete functions.
Tests: same data in a different key order gives the same hash; any change gives a different hash.
```

**Prompt: Trace Chain view (Lane E)**

```
Read docs/design-spec.md (S2). Build a horizontal chain component:
nodes Requirement, Work item, PR, Review, Build, Deploy, Approval.
Each node: status (ok/missing/failed) with icon + colour + label, link to evidence,
tooltip with captured_at. Responsive: wraps to two rows on narrow panels.
Accessible: nodes are a list with aria labels.
```

### 11.5 Review gates

- [ ] No raw Cypher (`grep -r "cypherQuery"` returns nothing)
- [ ] TWG called only asUser and only from user-triggered paths
- [ ] Rules are pure and fully tested; R-REVIEW author check verified
- [ ] Snapshot code has no update/delete paths; verify works
- [ ] Exports contain no data the viewing user can't access
- [ ] Wording never claims "compliant" or "certified"
- [ ] UI states complete; no demo data in production

### 11.6 Known agent pitfalls

- Assuming the Jira "development panel" data has a public REST API. Use the Teamwork Graph objects instead and confirm in M0.
- Raw Cypher; `asApp` TWG calls; TWG in async consumers.
- Building whole releases in one invocation (time limits). Batch with cursors.
- Server-side PDF libraries that don't run on Forge. Use a print view.
- Overclaiming compliance in UI copy.

---

## 12. Milestones

Team members set their own target dates. A milestone is done only when every exit criterion is ticked. **The Marketplace track starts in M0**, because listing review takes time and is outside your control.

![evyplex-5-milestones.png](diagrams/evyplex-5-milestones.png)

### M0: Setup, spikes & shared foundation

- **Owners:** All
- **Depends on:** nothing
- **Target date:** ________

**Exit criteria:**

- [ ] Dev site: Jira project PAY, Confluence space "PAY Requirements", Bitbucket workspace connected to Jira
- [ ] Demo repo with Bitbucket Pipelines: test + production deployment environments; at least 10 PRs (some self-approved, one with no ticket)
- [ ] Spike 1: dev data (PRs, builds, deployments) visible as Teamwork Graph objects linked to Jira work items
- [ ] Spike 2: persisted Cypher query registered for work item → PR → build → deployment; propagation delay noted
- [ ] Spike 3: how approvals are represented (Jira approval field / JSM / deployment gate), decided
- [ ] Spike 4: Forge SQL limits for snapshot JSON size checked
- [ ] Repo, lanes, `AGENTS.md`, docs skeletons; agents connected to the Forge MCP Server
- [ ] evyplex.xyz purchased; DNS on Cloudflare

### M0-MP: Marketplace track (runs in parallel)

- **Owners:** BE (lead), DS (assets)
- **Depends on:** M0 started
- **Target date:** ________

**Exit criteria:**

- [ ] Marketplace partner (vendor) profile created
- [ ] Privacy policy, EULA/terms, docs and support pages live on evyplex.xyz
- [ ] Listing draft: name, tagline, description, category, icon, screenshots placeholders
- [ ] Privacy & Security tab answers drafted (data stored, where, retention, RoA)
- [ ] Personal data handling reviewed against the Forge user privacy guidelines (stored account IDs)

### M1: Chain builder, rules & data contract

- **Owners:** BE (lead), FE (contract review)
- **Depends on:** M0
- **Target date:** ________

**Exit criteria:**

- [ ] `docs/data-contract.md` v1 frozen, signed off by FE
- [ ] Chains built for release 2.4 from real TWG + Jira data, batched
- [ ] All MVP rules implemented and tested
- [ ] Gaps created with severity; gap lifecycle working

### M2: Core UI

- **Owners:** DS (M2a), FE (M2b)
- **Depends on:** M0 for design; M1's contract for build
- **Target date (design):** ________   **Target date (build):** ________

**Exit criteria:**

- [ ] DS: S1, S2, S3, S4, S5, S7 + print layout + Marketplace assets designed
- [ ] FE: Dashboard, Chain view, Gaps board, Issue panel working against real resolvers
- [ ] Accessibility pass

### M3: End-to-end working flow (the most important milestone)

- **Owners:** All
- **Depends on:** M1 + M2
- **Target date:** ________

**Exit criteria:**

- [ ] Open release 2.4 → coverage + gaps shown from real data
- [ ] Fix a gap (link a requirement) → rebuild → gap resolved automatically
- [ ] Accept a risk with justification
- [ ] Freeze snapshot → hash → Confluence evidence page created → CSV/JSON export → verify shows a match
- [ ] Rough demo recording as a safety net

### M4: Marketplace submission & depth

- **Owners:** All
- **Depends on:** M3 + M0-MP
- **Target date:** ________ (aim for the earliest possible; review time is outside your control)

**Exit criteria:**

- [ ] Forge app deployed to production and linked to the listing; distribution enabled
- [ ] Listing submitted for review (screenshots from the real app)
- [ ] Onboarding wizard complete
- [ ] At least 2 framework templates (SOC 2 + one more)
- [ ] Print view polished
- [ ] Audit Assistant agent answers gap/coverage questions

### M5: Polish, QA & install link

- **Owners:** All
- **Depends on:** M4
- **Target date:** ________

**Exit criteria:**

- [ ] QA checklist (section 14) passed
- [ ] Install link (and Marketplace install, if approved) tested on a fresh site
- [ ] Listing updated with any changes requested by the review

### M6: Video, landing page & submission

- **Owners:** DS (video), BE (Devpost), FE (landing)
- **Depends on:** M5
- **Target date:** ________ (before Dec 22, 12:00 PM PT)

**Exit criteria:**

- [ ] Video under 5 minutes, public, shows the Marketplace listing (published or submitted)
- [ ] evyplex.xyz live
- [ ] Devpost: listing link or proof of submission included as supporting material
- [ ] Submitted at least 24 hours early

---

## 13. Domain & Web Presence: evyplex.xyz

For Evyplex, the website is **required infrastructure**, because the Marketplace listing links to the privacy policy, EULA, docs and support.

| Path | Content | Owner |
|---|---|---|
| `/` | Hero ("Audit-ready evidence for every change, from requirement to release."), video, how it works, "Runs on Atlassian" trust points, install / Marketplace button | DS + FE |
| `/docs` | Setup, frameworks, rules reference, snapshots & verification | BE |
| `/security` | Data handling: stays in Atlassian (RoA), what is stored, hashing, retention | BE |
| `/privacy` | Privacy policy (required for the listing) | BE |
| `/eula` | End-user licence / terms (required for the listing) | BE |
| `/support` | Support contact + response expectations | FE |
| `/disclaimer` | Not a certification; templates are aids | BE |

**Setup checklist:**

- [ ] Buy evyplex.xyz (check availability first)
- [ ] Cloudflare DNS + Pages
- [ ] support@evyplex.xyz email routing
- [ ] Privacy and EULA pages live **before** the listing is submitted
- [ ] OG image, favicon, logo (DS)

---

## 14. Checklists

### 14.1 Build quality

- [ ] Rules pure + tested; chain builder batched; no raw Cypher
- [ ] Snapshot insert-only; verify works
- [ ] `forge lint` clean; minimal scopes

### 14.2 Trust & compliance wording

- [ ] No "compliant" or "certified" claims anywhere
- [ ] Disclaimer visible in the app (onboarding + export footer)
- [ ] Accepted-risk always requires a justification and records who and when
- [ ] RoA eligible

### 14.3 QA (fresh site)

- [ ] Install, onboarding wizard, first chain
- [ ] Release with 30+ items builds in batches without timeouts
- [ ] User without repo access sees missing links marked "no access", not "missing"
- [ ] Export files open correctly (CSV in Excel/Sheets; print view to PDF)
- [ ] Verify mismatch shown if the stored JSON is changed (test only)
- [ ] Light/dark themes

### 14.4 Marketplace listing

- [ ] Partner profile
- [ ] Listing: name, tagline, description, category, icon, screenshots
- [ ] Links: privacy, EULA, docs, support
- [ ] Privacy & Security tab completed
- [ ] App linked, distribution enabled, install validated on a fresh site
- [ ] Submitted; status tracked daily

### 14.5 Devpost submission

- [ ] Title: Evyplex
- [ ] Category: Apps for Specialized Industries
- [ ] Bonus prizes: Best Marketplace published app (+ Best apps with Teamwork Graph integration)
- [ ] Install link + instructions + demo data note
- [ ] Marketplace listing URL or submission proof
- [ ] Explanation: Forge modules, Jira + Confluence + Teamwork Graph + Rovo
- [ ] YouTube link, screenshots

---

## 15. Demo Video Script (target 4:30)

| Time | Scene | What viewers see | Message |
|---|---|---|---|
| 0:00–0:30 | The problem | Folder of screenshots, a giant spreadsheet, "Audit in 2 weeks" calendar alert | "Regulated teams lose weeks to audit evidence." |
| 0:30–0:50 | Intro | Logo, tagline, "Runs on Atlassian" | "Evyplex builds the evidence chain for you." |
| 0:50–1:20 | Onboarding | Pick SOC 2 → requirement source → test chain | "Set up in two minutes." |
| 1:20–2:10 | Dashboard | Release 2.4 → coverage 89%, 4 gaps → open a chain: Requirement → PR → Review (red: self-approved) → Build → Deploy | "Every change, traced from requirement to production." |
| 2:10–2:50 | Fix the gaps | Assign, link requirement, accept risk with justification → coverage 100% | "Find gaps before your auditor does." |
| 2:50–3:30 | Evidence pack | Freeze → hash → Confluence evidence page → PDF → verify ✓ | "Tamper-evident, auditor-ready." |
| 3:30–3:55 | Audit Assistant | Rovo: "Which Q3 production changes had no peer review?" | "Ask your evidence questions in plain language." |
| 3:55–4:15 | Marketplace | Listing page | "Available on the Atlassian Marketplace." |
| 4:15–4:30 | Close | Architecture (TWG dev objects, persisted queries, Forge SQL), evyplex.xyz | "Evyplex: evidence, indexed." |

---

## 16. Risks & Fallbacks

| Risk | Likelihood | Impact | Fallback |
|---|---|---|---|
| Dev-tool data not appearing in the Teamwork Graph for the demo site | Medium | High | Spike in M0. Fallback: Bitbucket REST for PRs and pipelines (declare egress if needed; RoA trade-off noted) |
| Persisted query registration delay | Medium | Medium | Register in M0 |
| Marketplace review not finished by Dec 22 | Medium | Medium | "Submitted for listing" qualifies according to the event page. Submit as early as possible and include proof |
| Approval data inconsistent | Medium | Medium | Support one approval source well (Jira approval field) and mark the others as roadmap |
| Snapshot size limits | Low | Medium | Chunk the JSON; hash the full canonical stream |
| Overclaiming compliance | Low | High | Wording gate in review |
| Running out of time | Medium | High | M3 is the bar; cut frameworks 3–4, the period view and the agent first |

---

## 17. Glossary

- **Trace chain:** the linked evidence for one work item, from requirement to production.
- **Gap:** a rule that failed for a chain.
- **Accepted risk:** a gap knowingly left open, with justification.
- **Snapshot:** a frozen, hashed copy of the evidence at a moment in time.
- **RoA:** Runs on Atlassian, Forge's badge for apps whose data never leaves Atlassian.
- **TWG:** Teamwork Graph.

---

## Appendix A: Diagram Sources (Mermaid)

These are the sources for the PNG images. To edit: paste into https://mermaid.live, change it, export a new PNG, or ask Claude to re-render it.

### A.1 Architecture (evyplex-1-architecture.png)

```mermaid
flowchart LR
  subgraph SRC["Evidence sources"]
    REQ["Requirements<br/>Confluence pages / Jira req issues"]
    WI["Jira work items<br/>fix versions, approvals"]
    DEV["Dev tools via Teamwork Graph<br/>PRs, reviews, builds, deployments"]
    CHG["JSM change requests<br/>(optional)"]
  end
  subgraph FORGE["Evyplex Forge app (Runs on Atlassian)"]
    FW["Framework library<br/>SOC 2 · ISO 27001 · PCI DSS · IEC 62304 templates"]
    RULE["Evidence rules engine"]
    TB["Trace chain builder<br/>persisted Cypher queries (asUser)"]
    GAP["Gap detector<br/>severity + owner"]
    SNAP["Snapshot service<br/>freeze + SHA-256 hash"]
    EXP["Export<br/>CSV · JSON · Confluence evidence page · print-to-PDF"]
    AGT["Rovo agent 'Audit Assistant'"]
    ST[("Forge SQL<br/>chains · links · gaps · snapshots")]
    UI["Custom UI<br/>Release dashboard · Issue panel · Controls · Packs"]
  end
  AUDITOR(["Auditor / compliance lead"])
  FW --> RULE
  REQ & WI & DEV & CHG --> TB --> RULE --> GAP --> ST
  TB --> ST
  ST --> SNAP --> EXP --> AUDITOR
  UI <--> ST
  AGT <--> ST
  EXP --> REQ
```

### A.2 Main user flow (sequence) (evyplex-2-flow.png)

```mermaid
sequenceDiagram
  autonumber
  participant C as Compliance lead
  participant U as Evyplex UI
  participant B as Trace builder
  participant G as Teamwork Graph
  participant J as Jira REST
  participant R as Rules engine
  participant S as Snapshot + export
  C->>U: open Release 2.4 (framework: SOC 2 CC8.1)
  U->>J: work items in fix version 2.4
  U->>B: build chains for 38 items
  B->>G: item → PRs → reviews → builds → deployments
  B->>J: requirement links, approvals, custom fields
  G-->>B: linked dev objects
  B->>R: 38 chains
  R-->>U: coverage 89% · 4 gaps (2 self-approved PRs, 1 no requirement, 1 deploy w/o approval)
  C->>U: assign gaps to owners / accept risk with justification
  C->>S: freeze snapshot
  S->>S: hash evidence JSON (SHA-256)
  S-->>C: evidence pack: Confluence page + CSV + JSON + PDF
```

### A.3 Data model (evyplex-3-data-model.png)

```mermaid
erDiagram
  FRAMEWORK ||--|{ CONTROL : contains
  CONTROL ||--|{ EVIDENCE_RULE : "checked by"
  RELEASE_SCOPE ||--|{ TRACE_CHAIN : includes
  TRACE_CHAIN ||--|{ TRACE_LINK : "made of"
  TRACE_CHAIN ||--o{ GAP : has
  EVIDENCE_RULE ||--o{ GAP : raises
  RELEASE_SCOPE ||--o{ SNAPSHOT : "frozen as"
  FRAMEWORK {
    string id PK "soc2-cc8"
    string name
    string version
  }
  CONTROL {
    string id PK "CC8.1"
    string framework_id FK
    string title
    text description
  }
  EVIDENCE_RULE {
    string id PK "R-PEER-REVIEW"
    string control_id FK
    string check "has_requirement|peer_reviewed|tests_passed|deploy_approved|..."
    string severity "critical|high|medium|low"
    json params
  }
  RELEASE_SCOPE {
    string id PK
    string project_key
    string fix_version
    date period_start
    date period_end
    string framework_id FK
  }
  TRACE_CHAIN {
    string id PK
    string release_id FK
    string work_item_key "PAY-231"
    float completeness
    datetime built_at
  }
  TRACE_LINK {
    string id PK
    string chain_id FK
    string type "requirement|pull_request|review|build|deployment|approval"
    string ref
    string status "ok|missing|failed"
    string evidence_url
    json attributes
    datetime captured_at
  }
  GAP {
    string id PK
    string chain_id FK
    string rule_id FK
    string severity
    string status "open|resolved|accepted_risk"
    string owner_account_id
    text justification
  }
  SNAPSHOT {
    string id PK
    string release_id FK
    datetime frozen_at
    string frozen_by
    string sha256
    string evidence_page_url
  }
```

### A.4 Screen map (evyplex-4-screens.png)

```mermaid
flowchart TB
  NAV["Jira project sidebar"] --> DASH["S1 Release Evidence Dashboard<br/>jira:projectPage<br/>coverage % · gaps by severity · chains table"]
  DASH --> CH["S2 Trace Chain view<br/>requirement → PR → review → build → deploy → approval"]
  DASH --> GAPS["S3 Gaps board<br/>assign · resolve · accept risk w/ justification"]
  DASH --> PACK["S4 Evidence Packs<br/>freeze snapshot · hash · export"]
  ISS["Jira issue"] --> PAN["S5 Issue panel<br/>this item's chain, green/red links"]
  PAN --> CH
  ADM["Admin"] --> CTRL["S6 Controls & Rules<br/>framework templates · toggle rules · severities"]
  ADM --> ONB["S7 Onboarding<br/>pick framework · map requirement source · test run"]
  ROVO["Rovo chat"] --> AA["Audit Assistant agent"]
  AA -.-> GAPS
  classDef core fill:#0C66E4,color:#fff,stroke:#0C66E4
  class DASH,CH,PACK core
```

### A.5 Milestone dependencies (evyplex-5-milestones.png)

```mermaid
flowchart LR
  M0["M0 Setup + spikes<br/>dev data in TWG, demo repo"] --> M1["M1 Chain builder + rules<br/>+ data contract"]
  M0 --> M2D["M2a Screens + listing assets designed"]
  M1 --> M2["M2b Dashboard + Chain + Panel UI"]
  M2D --> M2
  M1 --> M3["M3 End-to-end:<br/>release → gaps → snapshot → export"]
  M2 --> M3
  M3 --> M4["M4 Bonus + depth:<br/>Marketplace submission, frameworks, agent"]
  M4 --> M5["M5 Polish, QA, install link"]
  M5 --> M6["M6 Video + landing + submit"]
  M0 --> MP["Marketplace partner profile<br/>+ privacy/EULA pages live"]
  MP --> M4
  style M3 fill:#DCFFF1,stroke:#1F845A
  style M6 fill:#FFF7D6,stroke:#B38600
```
