import { describe, expect, it } from 'vitest';
import { buildGapMentionAdf } from './notifier';

describe('gap owner Jira ADF mention builder (F14)', () => {
  it('constructs valid v1 ADF with an account mention node and non-certification disclaimer', () => {
    const adf = buildGapMentionAdf({
      ownerAccountId: 'acc-eng-mgr',
      gap: {
        ruleId: 'R-REVIEW',
        severity: 'critical',
        reason: '1 pull request(s) approved only by their author.',
      },
    });
    expect(adf.type).toBe('doc');
    const firstPara = adf.content[0].content;
    expect(firstPara).toContainEqual({ type: 'mention', attrs: { id: 'acc-eng-mgr' } });
    const serialized = JSON.stringify(adf);
    expect(serialized).toContain('CRITICAL gap on rule R-REVIEW');
    expect(serialized.toLowerCase()).not.toMatch(/\bcompliant\b|\bcertified\b/);
  });
});
