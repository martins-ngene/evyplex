import { isFrameworkId } from '../rules/frameworks';
import { AppError, type ReleaseScopeInput } from '../shared/types';
import { canonicalize, sha256Hex } from '../snapshot/canonical';

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const PROJECT_KEY_RE = /^[A-Z][A-Z0-9_]{0,31}$/i;

export function validateReleaseScope(scope: ReleaseScopeInput): ReleaseScopeInput {
  if (!scope || typeof scope !== 'object') {
    throw new AppError('VALIDATION_ERROR', 'Release scope is required', 'scope');
  }
  const projectKey = typeof scope.projectKey === 'string' ? scope.projectKey.trim().toUpperCase() : '';
  if (!PROJECT_KEY_RE.test(projectKey)) {
    throw new AppError('VALIDATION_ERROR', 'Valid Jira projectKey is required', 'projectKey');
  }
  if (!isFrameworkId(scope.frameworkId)) {
    throw new AppError('VALIDATION_ERROR', `Invalid frameworkId: ${String(scope.frameworkId)}`, 'frameworkId');
  }

  const fixVersion = scope.fixVersion?.trim() || undefined;
  const periodStart = scope.periodStart?.trim() || undefined;
  const periodEnd = scope.periodEnd?.trim() || undefined;

  if (!fixVersion && (!periodStart || !periodEnd)) {
    throw new AppError(
      'VALIDATION_ERROR',
      'Provide either fixVersion or both periodStart and periodEnd (YYYY-MM-DD)',
      'fixVersion',
    );
  }

  if (periodStart || periodEnd) {
    if (!periodStart || !DATE_RE.test(periodStart)) {
      throw new AppError('VALIDATION_ERROR', 'periodStart must be YYYY-MM-DD', 'periodStart');
    }
    if (!periodEnd || !DATE_RE.test(periodEnd)) {
      throw new AppError('VALIDATION_ERROR', 'periodEnd must be YYYY-MM-DD', 'periodEnd');
    }
    if (periodStart > periodEnd) {
      throw new AppError('VALIDATION_ERROR', 'periodStart must be on or before periodEnd', 'periodStart');
    }
  }

  return {
    projectKey,
    fixVersion,
    periodStart,
    periodEnd,
    frameworkId: scope.frameworkId,
  };
}

/** Deterministic release scope ID so identical scopes resolve to the same rows. */
export function releaseScopeId(raw: ReleaseScopeInput): string {
  const s = validateReleaseScope(raw);
  const hash = sha256Hex(
    canonicalize({
      projectKey: s.projectKey,
      fixVersion: s.fixVersion ?? null,
      periodStart: s.periodStart ?? null,
      periodEnd: s.periodEnd ?? null,
      frameworkId: s.frameworkId,
    }),
  );
  return `rel_${hash.slice(0, 24)}`;
}

export const chainIdFor = (releaseId: string, workItemKey: string): string =>
  `${releaseId}|${workItemKey.trim().toUpperCase()}`;

export interface DecodedBatchCursor {
  offset: number;
  pageToken?: string;
}

export function encodeBatchCursor(offset: number, pageToken?: string): string {
  if (!Number.isInteger(offset) || offset < 0) {
    throw new AppError('VALIDATION_ERROR', 'Invalid batch offset', 'cursor');
  }
  return Buffer.from(
    JSON.stringify(pageToken ? { offset, pageToken } : { offset }),
    'utf8',
  ).toString('base64url');
}

export function decodeBatchCursor(cursor?: string | null): number {
  return decodeBatchCursorFull(cursor).offset;
}

export function decodeBatchCursorFull(cursor?: string | null): DecodedBatchCursor {
  if (!cursor) return { offset: 0 };
  try {
    const parsed = JSON.parse(Buffer.from(cursor, 'base64url').toString('utf8')) as {
      offset?: unknown;
      pageToken?: unknown;
    };
    if (typeof parsed.offset === 'number' && Number.isInteger(parsed.offset) && parsed.offset >= 0) {
      return {
        offset: parsed.offset,
        pageToken: typeof parsed.pageToken === 'string' && parsed.pageToken ? parsed.pageToken : undefined,
      };
    }
  } catch {
    // fall through
  }
  throw new AppError('VALIDATION_ERROR', 'Invalid batch cursor', 'cursor');
}
