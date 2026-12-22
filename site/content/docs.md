# Evyplex Documentation

## Overview

Evyplex indexes change-management evidence that already lives inside Jira, Confluence, and connected development tools via the Atlassian Teamwork Graph. For each work item in a Jira release (`fixVersion`) or audit date range, Evyplex traverses:

`Requirement -> Work Item -> Pull Request -> Peer Review -> Build -> Production Deployment -> Approval`

Pull request, review, build and deployment evidence is not connected in this version. Requirement, test and approval evidence comes from Jira and Confluence.

Evyplex runs entirely on Atlassian Forge (**Runs on Atlassian**) with zero external network egress.

## Setup & Onboarding

1. Install Evyplex from the Atlassian Marketplace onto your Jira and Confluence Cloud site.
2. Open **Jira Settings -> Apps -> Evyplex Controls & Rules**.
3. Select a reference framework template (**SOC 2 CC8.1**, **ISO/IEC 27001:2022 A.8.32**, **PCI DSS 4.0.1**, or **IEC 62304**).
4. Configure your requirement source (a Confluence space key such as `PAYREQ`, or a Jira requirement issue type) and your production deployment environment name (for example `production`).
5. Run a single-item preview chain to verify Teamwork Graph visibility, then save settings.

## Evidence Rules Reference

Control identifiers are displayed as **references only**; your compliance or GRC lead decides the final control mapping.

| Rule ID | Check | Default Severity |
|---|---|---|
| `R-REQ` | Work item links to an approved Confluence page or requirement issue | High |
| `R-PR` | Code change links to at least one merged pull request | High |
| `R-REVIEW` | Every merged pull request is approved by at least one reviewer other than the author | Critical |
| `R-BUILD` | Last finished build prior to production deployment succeeded | High |
| `R-DEPLOY` | Successful deployment to the configured production environment is recorded | Medium |
| `R-APPROVAL` | Production deployment has a recorded approval prior to deployment | Critical |
| `R-WINDOW` | Production deployment occurred within the configured UTC change window | Low |
| `R-TEST-EVIDENCE` | Linked test plan page or test execution issue is present | Medium |

### Coverage Formula

`Coverage % = (Chains with zero open Critical or High gaps) / (Total chains in scope) * 100`

When a viewing user lacks repository or space permissions for a linked object, Evyplex records the link status as `no_access` rather than `missing`.

## Frozen Snapshots & SHA-256 Verification

- **Freeze:** Serialises all chains, links, gaps, rule configurations, and coverage metrics in scope into canonical JSON (lexicographically sorted keys, ISO-8601 UTC timestamps, UTF-8 encoding) and stores the SHA-256 digest, UTC timestamp, and freezing user's Atlassian account ID.
- **Immutability:** Snapshots are strictly insert-only. Remediating a gap and freezing again creates a new snapshot version (`v2`, `v3`, ...) without altering prior versions.
- **Verify:** Recomputes SHA-256 over the stored canonical JSON chunks and compares it against the recorded digest (`Match` / `Mismatch`).
- **Exports:** Exports (CSV, JSON, Confluence evidence page, and print-to-PDF model) automatically omit any work items the viewing user lacks Jira permission to view.
