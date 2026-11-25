# Evyplex: Milestones

![milestones](diagrams/evyplex-5-milestones.png)


Team members set their own target dates. A milestone is done only when every exit criterion is ticked. **The Marketplace track starts in M0**, because listing review takes time and is outside your control.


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

