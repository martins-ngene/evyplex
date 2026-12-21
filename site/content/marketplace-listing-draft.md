# Atlassian Marketplace Listing & Privacy/Security Tab Draft

> **Human-owned submission artefact (AGENTS.md / M0-MP & M4):** Review and paste into the Atlassian Marketplace Partner Portal once screenshots from DS/FE are ready.

## Listing Metadata

- **Name:** Evyplex — Change Evidence & Audit Traceability
- **Tagline (short description):** Trace every release change from requirement to production deploy and freeze SHA-256 audit evidence packs on Atlassian.
- **Category:** Compliance, Security & Governance / DevOps & Release Management
- **Pricing:** Free
- **Links:**
  - Documentation: `https://evyplex.xyz/docs`
  - Privacy Policy: `https://evyplex.xyz/privacy`
  - EULA / Terms: `https://evyplex.xyz/eula`
  - Security & Data Handling: `https://evyplex.xyz/security`
  - Support: `https://evyplex.xyz/support` (`martinsngene9@gmail.com`)

## Full Overview Copy

Software teams in regulated industries (fintech, payments, banking, health-tech, and medical devices) spend weeks before every audit taking pull-request screenshots, exporting Jira spreadsheets, and hunting down deployment approvals.

**Evyplex** indexes the requirement-to-release evidence chain that already lives in Jira, Confluence, and your connected repositories via the **Atlassian Teamwork Graph**:

- **End-to-end trace chains:** Follows `Requirement -> Work Item -> Pull Request -> Peer Review -> Build -> Production Deployment -> Approval` per Jira release (`fixVersion`) or audit date range.
- **Framework rule templates:** Includes reference rule sets for **SOC 2 (CC8.1)**, **ISO/IEC 27001 (A.8.32)**, **PCI DSS 4.0.1**, and **IEC 62304** — catching self-approved pull requests, unlinked changes, failed pre-deploy builds, and unapproved production deployments early.
- **Gap remediation & risk acceptance:** Assign owners with Jira `@mention` alerts, resolve gaps automatically on rebuild, or record accepted risks with mandatory written justifications and actor timestamps.
- **Tamper-evident snapshots & exports:** Freeze insert-only canonical JSON snapshots with SHA-256 digests, verify integrity in one click, publish Confluence evidence pages, and export CSV, JSON, or print-ready reports.
- **Rovo Audit Assistant:** Ask plain-language questions about open gaps, work-item chains, and release coverage directly in Rovo Chat.
- **100% Runs on Atlassian:** Built on Forge and Forge SQL with zero external network egress and user-scoped (`asUser`) permission enforcement.

*Note: Evyplex helps teams gather change-management evidence against configured rules. It does not attest conformity with any framework or replace an auditor's judgement.*

## Marketplace "Privacy & Security" Questionnaire Answers

- **Does the app egress data outside Atlassian Cloud?** No (`permissions.external` is empty; Runs on Atlassian eligible).
- **Where is app data stored?** Exclusively in Atlassian Forge SQL within the customer's Atlassian Cloud app installation.
- **What customer data is stored?** Jira work item keys/summaries, linked Confluence/PR/build/deployment references and URLs, rule evaluation results, written risk-acceptance justifications, opaque Atlassian `accountId` identifiers for audit attribution, and SHA-256 hashed canonical JSON snapshots.
- **Does the app store source code, credentials, or end-user email addresses?** No.
- **How are user permissions enforced?** All Teamwork Graph, Jira, and Confluence reads execute `asUser()`. Links to objects the viewing user cannot access are recorded as `no_access`, and exports filter out work items hidden from the viewing user.
