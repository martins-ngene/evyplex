import { AppError, RULE_IDS, SEVERITIES, type FrameworkId, type RuleId, type Severity } from '../shared/types';
import type { RuleConfig } from './rules';

/**
 * Framework templates. Control IDs are REFERENCES ONLY; the compliance lead
 * decides the final mapping. Mapping text is human-owned (AGENTS.md):
 * treat the strings below as a draft for review.
 */

export interface ControlRef {
  id: string;
  title: string;
}

export interface FrameworkRule {
  ruleId: RuleId;
  enabled: boolean;
  severity: Severity;
  controlIds: string[];
  params?: Record<string, unknown>;
}

export interface FrameworkTemplate {
  id: FrameworkId;
  name: string;
  version: string;
  controls: ControlRef[];
  rules: FrameworkRule[];
}

export const RULE_CHECKS: Record<RuleId, string> = {
  'R-REQ': 'Work item links to an approved requirement (Confluence page or requirement issue)',
  'R-PR': 'Code change linked to at least one merged pull request',
  'R-REVIEW': 'Pull request approved by at least 1 reviewer who is not the author',
  'R-BUILD': 'Last build before deployment passed',
  'R-DEPLOY': 'Deployment to production recorded',
  'R-APPROVAL': 'Production deployment approved',
  'R-WINDOW': 'Deployment inside the allowed change window',
  'R-TEST-EVIDENCE': 'Test evidence linked (test plan page or test run)',
};

export const DEFAULT_SEVERITY: Record<RuleId, Severity> = {
  'R-REQ': 'high',
  'R-PR': 'high',
  'R-REVIEW': 'critical',
  'R-BUILD': 'high',
  'R-DEPLOY': 'medium',
  'R-APPROVAL': 'critical',
  'R-WINDOW': 'low',
  'R-TEST-EVIDENCE': 'medium',
};

const r = (ruleId: RuleId, enabled: boolean, controlIds: string[], severity: Severity = DEFAULT_SEVERITY[ruleId]): FrameworkRule => ({
  ruleId,
  enabled,
  severity,
  controlIds,
});

export const FRAMEWORKS: Record<FrameworkId, FrameworkTemplate> = {
  'soc2-cc8': {
    id: 'soc2-cc8',
    name: 'SOC 2 (Change management)',
    version: '2017 TSC (rev. 2022)',
    controls: [{ id: 'CC8.1', title: 'Changes to infrastructure, data, software and procedures are authorised, designed, developed, tested, approved and implemented' }],
    rules: [
      r('R-REQ', true, ['CC8.1']),
      r('R-PR', true, ['CC8.1']),
      r('R-REVIEW', true, ['CC8.1']),
      r('R-BUILD', true, ['CC8.1']),
      r('R-DEPLOY', true, ['CC8.1']),
      r('R-APPROVAL', true, ['CC8.1']),
      r('R-WINDOW', false, ['CC8.1']),
      r('R-TEST-EVIDENCE', false, ['CC8.1']),
    ],
  },
  'iso27001-a8': {
    id: 'iso27001-a8',
    name: 'ISO/IEC 27001 (Change management)',
    version: '2022',
    controls: [
      { id: 'A.8.32', title: 'Change management' },
      { id: 'A.8.25', title: 'Secure development life cycle' },
      { id: 'A.8.29', title: 'Security testing in development and acceptance' },
    ],
    rules: [
      r('R-REQ', true, ['A.8.32', 'A.8.25']),
      r('R-PR', true, ['A.8.32']),
      r('R-REVIEW', true, ['A.8.25'], 'high'),
      r('R-BUILD', true, ['A.8.29']),
      r('R-DEPLOY', true, ['A.8.32']),
      r('R-APPROVAL', true, ['A.8.32']),
      r('R-WINDOW', false, ['A.8.32']),
      r('R-TEST-EVIDENCE', true, ['A.8.29'], 'low'),
    ],
  },
  'pcidss-6': {
    id: 'pcidss-6',
    name: 'PCI DSS (Change control)',
    version: '4.0.1',
    controls: [
      { id: '6.2.3', title: 'Bespoke and custom software is reviewed prior to release' },
      { id: '6.5.1', title: 'Changes to system components in production are made according to established procedures' },
    ],
    rules: [
      r('R-REQ', true, ['6.5.1']),
      r('R-PR', true, ['6.2.3']),
      r('R-REVIEW', true, ['6.2.3']),
      r('R-BUILD', true, ['6.5.1']),
      r('R-DEPLOY', true, ['6.5.1']),
      r('R-APPROVAL', true, ['6.5.1']),
      r('R-WINDOW', true, ['6.5.1']),
      r('R-TEST-EVIDENCE', true, ['6.5.1']),
    ],
  },
  iec62304: {
    id: 'iec62304',
    name: 'IEC 62304 (Traceability)',
    version: '2006 + A1:2015',
    controls: [
      { id: '5.1.1', title: 'Software development plan: traceability between requirements, verification and risk controls' },
      { id: '5.7', title: 'Software system testing' },
      { id: '6.2', title: 'Problem and modification analysis' },
      { id: '8.2', title: 'Change control' },
    ],
    rules: [
      r('R-REQ', true, ['5.1.1', '8.2']),
      r('R-PR', true, ['8.2']),
      r('R-REVIEW', true, ['8.2'], 'high'),
      r('R-BUILD', true, ['5.7']),
      r('R-DEPLOY', true, ['8.2']),
      r('R-APPROVAL', true, ['8.2']),
      r('R-WINDOW', false, ['8.2']),
      r('R-TEST-EVIDENCE', true, ['5.7'], 'high'),
    ],
  },
};

export function getFramework(id: string): FrameworkTemplate {
  const f = FRAMEWORKS[id as FrameworkId];
  if (!f) throw new AppError('VALIDATION_ERROR', `Unknown framework: ${id}`, 'frameworkId');
  return f;
}

export function isFrameworkId(id: unknown): id is FrameworkId {
  return typeof id === 'string' && id in FRAMEWORKS;
}

export interface RuleOverride {
  ruleId: RuleId;
  enabled?: boolean;
  severity?: Severity;
  params?: Record<string, unknown>;
}

/** Template + admin overrides -> effective rule configs, in canonical rule order. */
export function resolveRuleConfigs(frameworkId: FrameworkId, overrides: RuleOverride[] = []): RuleConfig[] {
  const f = getFramework(frameworkId);
  const byId = new Map(overrides.map((o) => [o.ruleId, o]));
  return RULE_IDS.map((ruleId) => {
    const t = f.rules.find((x) => x.ruleId === ruleId) ?? r(ruleId, false, []);
    const o = byId.get(ruleId);
    return {
      ruleId,
      enabled: o?.enabled ?? t.enabled,
      severity: o?.severity ?? t.severity,
      params: { ...(t.params ?? {}), ...(o?.params ?? {}) },
    };
  });
}

/** Validates admin input for updateRuleConfig. */
export function validateOverrides(input: unknown): RuleOverride[] {
  if (!Array.isArray(input)) throw new AppError('VALIDATION_ERROR', 'rules must be an array', 'rules');
  const seen = new Set<string>();
  return input.map((raw, i) => {
    const o = raw as Record<string, unknown>;
    if (!o || !RULE_IDS.includes(o.ruleId as RuleId)) throw new AppError('VALIDATION_ERROR', `rules[${i}].ruleId is invalid`, 'rules');
    if (seen.has(o.ruleId as string)) throw new AppError('VALIDATION_ERROR', `Duplicate rule ${o.ruleId}`, 'rules');
    seen.add(o.ruleId as string);
    if (o.enabled !== undefined && typeof o.enabled !== 'boolean') throw new AppError('VALIDATION_ERROR', `rules[${i}].enabled must be boolean`, 'rules');
    if (o.severity !== undefined && !SEVERITIES.includes(o.severity as Severity)) throw new AppError('VALIDATION_ERROR', `rules[${i}].severity is invalid`, 'rules');
    if (o.params !== undefined && (typeof o.params !== 'object' || o.params === null || Array.isArray(o.params))) {
      throw new AppError('VALIDATION_ERROR', `rules[${i}].params must be an object`, 'rules');
    }
    return {
      ruleId: o.ruleId as RuleId,
      enabled: o.enabled as boolean | undefined,
      severity: o.severity as Severity | undefined,
      params: o.params as Record<string, unknown> | undefined,
    };
  });
}

/** Shape for the listFrameworks resolver. */
export function describeFramework(f: FrameworkTemplate, overrides: RuleOverride[] = []) {
  const effective = resolveRuleConfigs(f.id, overrides);
  return {
    id: f.id,
    name: f.name,
    version: f.version,
    controls: f.controls,
    rules: effective.map((c) => ({
      ruleId: c.ruleId,
      enabled: c.enabled,
      severity: c.severity,
      check: RULE_CHECKS[c.ruleId],
      controlIds: f.rules.find((x) => x.ruleId === c.ruleId)?.controlIds ?? [],
    })),
  };
}
