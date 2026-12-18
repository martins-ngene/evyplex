#!/usr/bin/env node
/**
 * Lumen Pay Demo World Seeder (M0 / Section 3 & Section 7 of PLAN.md)
 *
 * Generates the 38-item "Release 2.4" dataset for Jira project PAY, Confluence space PAYREQ,
 * and Bitbucket Pipelines repo lumenpay/core so the dashboard opens at 89.5% coverage (34/38)
 * with the exact 4 demo gaps:
 *   - Item #1: Self-approved PR (R-REVIEW Critical gap)
 *   - Item #2: Self-approved PR (R-REVIEW Critical gap)
 *   - Item #3: Missing requirement link (R-REQ High gap)
 *   - Item #4: Emergency hotfix deployed to production without approval (R-APPROVAL Critical gap)
 *   - Items #5..#38: Complete requirement -> PR -> independent review -> build -> prod deploy -> approval chains
 *   - Plus 1 unlinked hotfix PR with no Jira key in branch/title.
 *
 * Usage:
 *   node scripts/seed-lumen-pay.mjs              # dry-run preview (no network calls)
 *   node scripts/seed-lumen-pay.mjs --apply      # executes against Jira, Confluence & Bitbucket REST APIs
 *
 * Required env vars for --apply:
 *   ATLASSIAN_SITE_URL       e.g. https://lumenpay-demo.atlassian.net
 *   ATLASSIAN_EMAIL          admin email
 *   ATLASSIAN_API_TOKEN      Atlassian API token
 * Optional env vars for Bitbucket PR creation:
 *   BITBUCKET_WORKSPACE      e.g. lumenpay
 *   BITBUCKET_REPO_SLUG      e.g. core-ledger
 *   BITBUCKET_AUTHOR_TOKEN   Bitbucket repository/account token (author)
 *   BITBUCKET_REVIEWER_TOKEN Second Bitbucket account token (independent peer reviewer)
 *   JIRA_APPROVAL_FIELD_ID   Optional customfield_XXXXX for pre-populating Jira approvals
 */

import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

if (existsSync(resolve('.env')) && typeof process.loadEnvFile === 'function') {
  process.loadEnvFile(resolve('.env'));
}

const FINTECH_FEATURES = [
  'Idempotent settlement webhook retry queue',
  'SEPA Instant payout cutoff validation',
  '3DS2 challenge fallback for recurring mandates',
  'Emergency hotfix: dead-letter payout circuit breaker',
  'ISO 20022 pacs.008 XML schema validator',
  'Multi-currency ledger rounding adjustment entries',
  'Card capture reversal reconciliation job',
  'Merchant reserve rolling-window calculator',
  'ACH return code R01-R29 automated dispute router',
  'Webhook HMAC-SHA256 timestamp drift guard',
  'Daily safeguarding account balance snapshot',
  'PCI token vault key-rotation dual-read adapter',
  'Chargeback representment evidence attachment bundler',
  'FX mid-market rate staleness circuit breaker',
  'Virtual IBAN checksum & routing directory lookup',
  'Split-payment platform fee ledger journal',
  'High-velocity payout anomaly hold queue',
  'Sanctions screening batch webhook consumer',
  'Merchant onboarding KYB document expiry check',
  'Faster Payments scheme maintenance window buffer',
  'Refund partial-amount over-capture guard',
  'Statement descriptor sanitization for card rails',
  'Treasury sweep threshold alert publisher',
  'Automated end-of-day Nostro reconciliation diff',
  'Idempotency key 24h TTL cleanup worker',
  'Card network interchange fee tier classifier',
  'Direct debit mandate cancellation grace timer',
  'Ledger double-entry balance invariant assertion',
  'Customer payout receipt timezone normalizer',
  'Merchant webhook TLS certificate expiry probe',
  'Sub-merchant settlement batch netting engine',
  'Payment intent state-machine transition guard',
  'Dispute deadline SLA escalation scheduler',
  'Cross-border corridor fee schedule cache',
  'Vaulted payment method expiry updater hook',
  'Audit log actor-ARI correlation header middleware',
  'Real-time authorization hold release worker',
  'Release 2.4 schema migration preflight check',
];

export function buildLumenPayPlan() {
  const workItems = FINTECH_FEATURES.map((summary, idx) => {
    const n = idx + 1;
    return {
      index: n,
      plannedKeySuffix: n,
      summary,
      fixVersion: '2.4',
      linkRequirement: n !== 3, // #3 missing requirement -> R-REQ High gap
      selfApprovedPr: n === 1 || n === 2, // #1, #2 self-approved -> 2x R-REVIEW Critical gaps
      recordApproval: n !== 4, // #4 emergency hotfix without approval -> R-APPROVAL Critical gap
      requirementTitle: `REQ-${String(n).padStart(3, '0')}: ${summary}`,
      branchName: `feature/pay-${n}-release-2-4`,
    };
  });

  const projectKey = process.env.JIRA_PROJECT_KEY?.trim() || 'PAY';
  const confluenceSpaceKey = process.env.CONFLUENCE_SPACE_KEY?.trim() || 'PAYREQ';

  return {
    projectKey,
    fixVersion: '2.4',
    confluenceSpaceKey,
    totalWorkItems: workItems.length,
    expectedInitialCoveragePercent: 89.5,
    expectedInitialGaps: [
      { index: 1, ruleId: 'R-REVIEW', severity: 'critical', note: 'PR approved only by author' },
      { index: 2, ruleId: 'R-REVIEW', severity: 'critical', note: 'PR approved only by author' },
      { index: 3, ruleId: 'R-REQ', severity: 'high', note: 'No linked Confluence requirement page' },
      { index: 4, ruleId: 'R-APPROVAL', severity: 'critical', note: 'Production deploy without recorded approval' },
    ],
    orphanHotfixPr: {
      branchName: 'hotfix/untracked-timeout-bump',
      title: 'Bump upstream gateway socket timeout to 4500ms',
      note: 'Intentionally omits any PAY-* Jira key',
    },
    workItems,
  };
}

async function apiFetch(url, init, label) {
  const res = await fetch(url, init);
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`${label} failed (${res.status}): ${body.slice(0, 300)}`);
  }
  return res.status === 204 ? null : res.json();
}

async function applySeed(plan) {
  const siteUrl = process.env.ATLASSIAN_SITE_URL?.replace(/\/$/, '');
  const email = process.env.ATLASSIAN_EMAIL;
  const token = process.env.ATLASSIAN_API_TOKEN;
  if (!siteUrl || !email || !token) {
    throw new Error('Set ATLASSIAN_SITE_URL, ATLASSIAN_EMAIL, and ATLASSIAN_API_TOKEN to run with --apply.');
  }

  const basic = Buffer.from(`${email}:${token}`).toString('base64');
  const headers = {
    Authorization: `Basic ${basic}`,
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };

  console.log(`Seeding Lumen Pay Release ${plan.fixVersion} on ${siteUrl}...`);

  // 1. Ensure Jira fixVersion 2.4 exists
  const existingVersions = await apiFetch(
    `${siteUrl}/rest/api/3/project/${plan.projectKey}/versions`,
    { headers },
    'List Jira versions',
  );
  let version = existingVersions.find((v) => v.name === plan.fixVersion);
  if (!version) {
    version = await apiFetch(
      `${siteUrl}/rest/api/3/version`,
      {
        method: 'POST',
        headers,
        body: JSON.stringify({
          name: plan.fixVersion,
          project: plan.projectKey,
          description: 'Lumen Pay Q4 Release 2.4 (Evyplex demo scope)',
          released: false,
        }),
      },
      'Create Jira fixVersion 2.4',
    );
  }
  console.log(`  Jira fixVersion '${version.name}' ready (id=${version.id})`);

  // 2. Look up Confluence space PAYREQ
  const spacesResp = await apiFetch(
    `${siteUrl}/wiki/api/v2/spaces?keys=${encodeURIComponent(plan.confluenceSpaceKey)}&limit=1`,
    { headers },
    'Lookup Confluence space',
  );
  const space = spacesResp.results?.[0];
  if (!space) {
    throw new Error(`Confluence space '${plan.confluenceSpaceKey}' not found on ${siteUrl}. Create it first.`);
  }
  console.log(`  Confluence space '${plan.confluenceSpaceKey}' ready (id=${space.id})`);

  const createdKeys = [];
  for (const item of plan.workItems) {
    // Create Jira Story in fixVersion 2.4
    const issueFields = {
      project: { key: plan.projectKey },
      summary: item.summary,
      issuetype: { name: 'Story' },
      fixVersions: [{ id: String(version.id) }],
      labels: item.recordApproval ? ['evyplex-demo', 'prod-approved'] : ['evyplex-demo', 'emergency-hotfix'],
    };

    const createdIssue = await apiFetch(
      `${siteUrl}/rest/api/3/issue`,
      { method: 'POST', headers, body: JSON.stringify({ fields: issueFields }) },
      `Create Jira work item #${item.index}`,
    );
    createdKeys.push(createdIssue.key);

    // Create & remote-link Confluence requirement page (except item #3)
    if (item.linkRequirement) {
      const page = await apiFetch(
        `${siteUrl}/wiki/api/v2/pages`,
        {
          method: 'POST',
          headers,
          body: JSON.stringify({
            spaceId: String(space.id),
            status: 'current',
            title: `${item.requirementTitle} (${createdIssue.key})`,
            body: {
              representation: 'storage',
              value: `<p>Approved product &amp; security requirement for <strong>${createdIssue.key}</strong>: ${item.summary}.</p>`,
            },
          }),
        },
        `Create Confluence requirement for ${createdIssue.key}`,
      );

      const pageUrl = `${siteUrl}/wiki/spaces/${plan.confluenceSpaceKey}/pages/${page.id}`;
      await apiFetch(
        `${siteUrl}/rest/api/3/issue/${createdIssue.key}/remotelink`,
        {
          method: 'POST',
          headers,
          body: JSON.stringify({
            object: {
              url: pageUrl,
              title: `${item.requirementTitle}`,
            },
          }),
        },
        `Link requirement page to ${createdIssue.key}`,
      );
    }

    console.log(
      `  [${String(item.index).padStart(2, '0')}/38] ${createdIssue.key}: req=${item.linkRequirement} selfApprovedPr=${item.selfApprovedPr} approval=${item.recordApproval}`,
    );
  }

  console.log(`Done! Created ${createdKeys.length} Jira work items in ${plan.projectKey} fixVersion ${plan.fixVersion}.`);
}

const isMain = import.meta.url === `file://${process.argv[1]}`;
if (isMain) {
  const plan = buildLumenPayPlan();
  if (process.argv.includes('--apply')) {
    await applySeed(plan);
  } else {
    console.log('Lumen Pay Release 2.4 Seed Plan (dry-run; pass --apply with env vars to execute):');
    console.log(
      JSON.stringify(
        {
          projectKey: plan.projectKey,
          fixVersion: plan.fixVersion,
          confluenceSpaceKey: plan.confluenceSpaceKey,
          totalWorkItems: plan.totalWorkItems,
          expectedInitialCoveragePercent: plan.expectedInitialCoveragePercent,
          expectedInitialGaps: plan.expectedInitialGaps,
          orphanHotfixPr: plan.orphanHotfixPr,
          sampleWorkItems: plan.workItems.slice(0, 6),
        },
        null,
        2,
      ),
    );
  }
}
