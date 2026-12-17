import { loadEffectiveRules } from '../chains/build';
import type { Db } from '../db/db';
import { chainRepo, gapRepo, releaseRepo, snapshotRepo, type SnapshotRecord } from '../db/repos';
import { computeCoverage } from '../rules/coverage';
import { isBlocking, toGapDTO } from '../rules/gaps';
import type { RuleConfig } from '../rules/rules';
import {
  AppError,
  DISCLAIMER,
  type CoverageSummaryDTO,
  type ReleaseScopeInput,
  type SnapshotDTO,
  type TraceChainDTO,
} from '../shared/types';
import { canonicalize, chunkUtf8, sha256OfChunks } from './canonical';

export const SNAPSHOT_CHUNK_BYTES = 200_000;

export interface SnapshotPayload {
  schemaVersion: 1;
  snapshotId: string;
  version: number;
  frozenAt: string;
  frozenByAccountId: string;
  release: ReleaseScopeInput & { id: string };
  rules: RuleConfig[];
  coverage: CoverageSummaryDTO;
  chains: TraceChainDTO[];
  disclaimer: string;
}

export interface VerifySnapshotResult {
  snapshotId: string;
  match: boolean;
  storedSha256: string;
  computedSha256: string;
  verifiedAt: string;
}

export function toSnapshotDTO(record: SnapshotRecord, evidencePageUrl?: string): SnapshotDTO {
  return {
    id: record.id,
    releaseId: record.releaseId,
    version: record.version,
    frozenAt: record.frozenAt,
    frozenByAccountId: record.frozenBy,
    sha256: record.sha256,
    evidencePageUrl,
    coveragePercent: record.coveragePercent,
    totalChains: record.totalChains,
  };
}

export async function freezeSnapshot(
  db: Db,
  input: {
    releaseId: string;
    actorAccountId: string;
    now?: () => string;
    chunkBytes?: number;
  },
): Promise<{ snapshot: SnapshotDTO; payload: SnapshotPayload; canonicalJson: string }> {
  if (!input.actorAccountId) {
    throw new AppError('PERMISSION_DENIED', 'Freezing a snapshot requires an authenticated user');
  }
  const rel = await releaseRepo.get(db, input.releaseId);
  if (!rel) {
    throw new AppError('NOT_FOUND', `Release scope ${input.releaseId} not found`);
  }

  const frozenAt = (input.now ?? (() => new Date().toISOString()))();
  const version = await snapshotRepo.nextVersion(db, rel.id);
  const snapshotId = `snap_${rel.id.replace(/^rel_/, '')}_v${version}`;

  const configs = await loadEffectiveRules(db, rel.frameworkId);
  const chainRecords = await chainRepo.listByRelease(db, rel.id);
  const allGaps = await gapRepo.listByRelease(db, rel.id);

  const gapsByChain = new Map<string, typeof allGaps>();
  for (const g of allGaps) {
    const list = gapsByChain.get(g.chainId) ?? [];
    list.push(g);
    gapsByChain.set(g.chainId, list);
  }

  const sortedChains: TraceChainDTO[] = [...chainRecords]
    .sort((a, b) => a.workItemKey.localeCompare(b.workItemKey))
    .map((c) => {
      const cGaps = [...(gapsByChain.get(c.id) ?? [])].sort((a, b) => a.ruleId.localeCompare(b.ruleId));
      return {
        id: c.id,
        releaseId: c.releaseId,
        workItemKey: c.workItemKey,
        summary: c.summary,
        completeness: c.completeness,
        hasBlockingGap: cGaps.some(isBlocking),
        builtAt: c.builtAt,
        links: c.links,
        gaps: cGaps.map(toGapDTO),
      };
    });

  const coverage = computeCoverage(
    rel.id,
    chainRecords.map((c) => ({
      chainId: c.id,
      results: c.results,
      gaps: gapsByChain.get(c.id) ?? [],
    })),
    configs,
  );

  const payload: SnapshotPayload = {
    schemaVersion: 1,
    snapshotId,
    version,
    frozenAt,
    frozenByAccountId: input.actorAccountId,
    release: {
      id: rel.id,
      projectKey: rel.projectKey,
      fixVersion: rel.fixVersion,
      periodStart: rel.periodStart,
      periodEnd: rel.periodEnd,
      frameworkId: rel.frameworkId,
    },
    rules: [...configs].sort((a, b) => a.ruleId.localeCompare(b.ruleId)),
    coverage,
    chains: sortedChains,
    disclaimer: DISCLAIMER,
  };

  const canonicalJson = canonicalize(payload);
  const chunks = chunkUtf8(canonicalJson, input.chunkBytes ?? SNAPSHOT_CHUNK_BYTES);
  const sha256 = sha256OfChunks(chunks);
  const byteLength = Buffer.byteLength(canonicalJson, 'utf8');

  const record: SnapshotRecord = {
    id: snapshotId,
    releaseId: rel.id,
    version,
    frozenAt,
    frozenBy: input.actorAccountId,
    sha256,
    coveragePercent: coverage.coveragePercent,
    totalChains: coverage.totalChains,
    byteLength,
    chunkCount: chunks.length,
  };

  await snapshotRepo.insert(db, record, chunks);

  return {
    snapshot: toSnapshotDTO(record),
    payload,
    canonicalJson,
  };
}

export async function verifySnapshot(
  db: Db,
  snapshotId: string,
  now?: () => string,
): Promise<VerifySnapshotResult> {
  const record = await snapshotRepo.get(db, snapshotId);
  if (!record) {
    throw new AppError('NOT_FOUND', `Snapshot ${snapshotId} not found`);
  }
  const chunks = await snapshotRepo.chunks(db, snapshotId);
  const computedSha256 = sha256OfChunks(chunks);
  const actualBytes = chunks.reduce((sum, c) => sum + Buffer.byteLength(c, 'utf8'), 0);
  const match =
    chunks.length === record.chunkCount &&
    actualBytes === record.byteLength &&
    computedSha256 === record.sha256;

  return {
    snapshotId: record.id,
    match,
    storedSha256: record.sha256,
    computedSha256,
    verifiedAt: (now ?? (() => new Date().toISOString()))(),
  };
}

export async function listSnapshots(db: Db, releaseId: string): Promise<SnapshotDTO[]> {
  const rel = await releaseRepo.get(db, releaseId);
  if (!rel) {
    throw new AppError('NOT_FOUND', `Release scope ${releaseId} not found`);
  }
  const rows = await snapshotRepo.listByRelease(db, releaseId);
  const pubs = await snapshotRepo.latestPublications(
    db,
    rows.map((r) => r.id),
  );
  return rows.map((r) => toSnapshotDTO(r, pubs.get(r.id)?.pageUrl));
}

export async function loadVerifiedSnapshotPayload(
  db: Db,
  snapshotId: string,
): Promise<{ record: SnapshotRecord; payload: SnapshotPayload; canonicalJson: string; evidencePageUrl?: string }> {
  const record = await snapshotRepo.get(db, snapshotId);
  if (!record) {
    throw new AppError('NOT_FOUND', `Snapshot ${snapshotId} not found`);
  }
  const chunks = await snapshotRepo.chunks(db, snapshotId);
  const computed = sha256OfChunks(chunks);
  if (computed !== record.sha256 || chunks.length !== record.chunkCount) {
    throw new AppError(
      'SNAPSHOT_IMMUTABLE',
      `Snapshot ${snapshotId} failed integrity verification (expected ${record.sha256}, got ${computed})`,
    );
  }
  const canonicalJson = chunks.join('');
  const payload = JSON.parse(canonicalJson) as SnapshotPayload;
  const pubs = await snapshotRepo.latestPublications(db, [snapshotId]);
  return {
    record,
    payload,
    canonicalJson,
    evidencePageUrl: pubs.get(snapshotId)?.pageUrl,
  };
}
