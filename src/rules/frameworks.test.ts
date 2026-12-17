import { describe, expect, it } from 'vitest';
import { RULE_IDS, type FrameworkId } from '../shared/types';
import { describeFramework, FRAMEWORKS, getFramework, resolveRuleConfigs, validateOverrides } from './frameworks';

describe('framework templates', () => {
  it('every template covers every rule exactly once and references known controls', () => {
    for (const f of Object.values(FRAMEWORKS)) {
      expect(f.rules.map((r) => r.ruleId).sort()).toEqual([...RULE_IDS].sort());
      const controlIds = new Set(f.controls.map((c) => c.id));
      for (const rule of f.rules) for (const c of rule.controlIds) expect(controlIds.has(c)).toBe(true);
    }
  });

  it('SOC 2 keeps R-REVIEW and R-APPROVAL critical', () => {
    const cfgs = resolveRuleConfigs('soc2-cc8');
    expect(cfgs.find((c) => c.ruleId === 'R-REVIEW')).toMatchObject({ enabled: true, severity: 'critical' });
    expect(cfgs.find((c) => c.ruleId === 'R-APPROVAL')).toMatchObject({ enabled: true, severity: 'critical' });
  });

  it('no template text claims compliance or certification', () => {
    const text = JSON.stringify(FRAMEWORKS).toLowerCase();
    expect(text).not.toMatch(/\bcompliant\b|\bcertified\b/);
  });

  it('rejects unknown frameworks', () => {
    expect(() => getFramework('hipaa' as FrameworkId)).toThrow(/Unknown framework/);
  });
});

describe('resolveRuleConfigs', () => {
  it('applies overrides on top of the template', () => {
    const cfgs = resolveRuleConfigs('soc2-cc8', [
      { ruleId: 'R-WINDOW', enabled: true },
      { ruleId: 'R-REQ', severity: 'medium', params: { requireApproved: false } },
    ]);
    expect(cfgs).toHaveLength(RULE_IDS.length);
    expect(cfgs.find((c) => c.ruleId === 'R-WINDOW')!.enabled).toBe(true);
    expect(cfgs.find((c) => c.ruleId === 'R-REQ')).toMatchObject({ severity: 'medium', params: { requireApproved: false } });
  });
});

describe('validateOverrides', () => {
  it('accepts valid input', () => {
    expect(validateOverrides([{ ruleId: 'R-PR', enabled: false }])).toEqual([{ ruleId: 'R-PR', enabled: false, severity: undefined, params: undefined }]);
  });
  it.each([
    ['not an array', {}],
    ['bad rule id', [{ ruleId: 'R-NOPE' }]],
    ['duplicate', [{ ruleId: 'R-PR' }, { ruleId: 'R-PR' }]],
    ['bad severity', [{ ruleId: 'R-PR', severity: 'urgent' }]],
    ['bad enabled', [{ ruleId: 'R-PR', enabled: 'yes' }]],
    ['bad params', [{ ruleId: 'R-PR', params: [] }]],
  ])('rejects %s', (_n, input) => {
    expect(() => validateOverrides(input)).toThrow();
  });
});

describe('describeFramework', () => {
  it('returns checks and control references', () => {
    const d = describeFramework(FRAMEWORKS['pcidss-6']);
    expect(d.rules.find((r) => r.ruleId === 'R-REVIEW')).toMatchObject({ controlIds: ['6.2.3'], check: expect.stringContaining('not the author') });
  });
});
