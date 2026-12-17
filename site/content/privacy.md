# Privacy Policy (`evyplex.xyz/privacy`)

> **Human review required before Marketplace submission (AGENTS.md):** Review legal entity details, contact address, and effective date before publishing on `evyplex.xyz/privacy`.

**Effective date:** December 2026  
**Contact:** `support@evyplex.xyz`

## 1. Scope

This Privacy Policy describes how Evyplex ("we", "us") handles data within the Evyplex Atlassian Forge application and on `evyplex.xyz`.

## 2. Architecture & Data Residency

Evyplex operates on the **Atlassian Forge** platform (**Runs on Atlassian**). All customer operational data processed by the app stays inside Atlassian Cloud infrastructure (Forge runtime and Forge SQL) and is never transmitted to external servers operated by us or third parties.

## 3. Personal Data Processed

Inside your Atlassian Cloud site, Evyplex stores minimal Atlassian opaque user identifiers (`accountId`) solely to provide audit-trail attribution:

- `built_by`: the `accountId` of the user who triggered a trace chain build;
- `owner_account_id`: the `accountId` assigned to remediate an evidence gap;
- `decided_by` / `actor_account_id`: the `accountId` of the user who accepted a risk or updated a gap;
- `frozen_by` / `published_by`: the `accountId` of the user who froze a snapshot or published a Confluence evidence page.

Evyplex does not collect or store names, email addresses, IP addresses, or payment card details inside Forge SQL. If you contact `support@evyplex.xyz` directly, we use your email address and message solely to respond to your support enquiry.

## 4. How Data Is Used

Data processed by Evyplex is used strictly to:

1. Traverse linked Jira, Confluence, and Teamwork Graph metadata requested by signed-in users;
2. Evaluate configured change-management evidence rules and track remediation or risk acceptance;
3. Generate SHA-256 hashed evidence snapshots and user-requested exports.

We do not sell personal data, use customer data for advertising, or train external machine-learning models on your data.

## 5. Data Sharing & Subprocessors

Because the Evyplex app runs entirely on Atlassian Forge with zero external egress, the app uses no external subprocessors outside Atlassian Cloud. Our static documentation website (`evyplex.xyz`) is hosted via Cloudflare Pages/DNS and does not receive data from your Atlassian site.

## 6. Retention & User Rights

App data remains within your Atlassian Cloud tenant for the duration of your installation and follows Atlassian Forge platform deletion policies upon app uninstallation. Requests regarding personal data or Atlassian `accountId` lifecycle handling may be sent to `support@evyplex.xyz`.
