import api, { route } from '@forge/api';
import { DISCLAIMER, type GapDTO } from '../shared/types';

export interface GapNotifier {
  notifyGapOwnerOnIssue(input: {
    workItemKey: string;
    ownerAccountId: string;
    gap: Pick<GapDTO, 'id' | 'ruleId' | 'severity' | 'reason'>;
  }): Promise<{ commentId?: string }>;
}

/** Builds a Jira Cloud v3 Atlassian Document Format (ADF) comment mentioning the assigned owner. */
export function buildGapMentionAdf(input: {
  ownerAccountId: string;
  gap: Pick<GapDTO, 'ruleId' | 'severity' | 'reason'>;
}) {
  return {
    version: 1,
    type: 'doc',
    content: [
      {
        type: 'paragraph',
        content: [
          { type: 'text', text: 'Evyplex Evidence Alert: ', marks: [{ type: 'strong' }] },
          { type: 'mention', attrs: { id: input.ownerAccountId } },
          {
            type: 'text',
            text: ` — ${input.gap.severity.toUpperCase()} gap on rule ${input.gap.ruleId}: ${input.gap.reason}`,
          },
        ],
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: DISCLAIMER,
            marks: [{ type: 'em' }],
          },
        ],
      },
    ],
  };
}

export function createForgeGapNotifier(): GapNotifier {
  return {
    async notifyGapOwnerOnIssue({ workItemKey, ownerAccountId, gap }) {
      const body = buildGapMentionAdf({ ownerAccountId, gap });
      const res = await api.asUser().requestJira(route`/rest/api/3/issue/${workItemKey}/comment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ body }),
      });
      if (!res.ok) {
        // Non-fatal: gap assignment itself should not roll back if comment permission is restricted
        return {};
      }
      const created = (await res.json()) as { id?: string };
      return { commentId: created.id ? String(created.id) : undefined };
    },
  };
}
