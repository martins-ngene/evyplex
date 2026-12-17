import type { AtlassianClient } from '../chains/atlassian';
import type { Db } from '../db/db';
import { snapshotRepo } from '../db/repos';
import { AppError } from '../shared/types';
import { loadVerifiedSnapshotPayload } from '../snapshot/service';
import type { ConfluencePagePublisher } from './confluence';
import {
  buildConfluenceStorageXhtml,
  buildPrintViewModel,
  filterPayloadForViewer,
  formatEvidenceCsv,
  formatEvidenceJson,
  formatIec62304MatrixCsv,
  type PrintViewModel,
} from './exporters';

export type ExportFormat = 'csv' | 'json' | 'confluence_page' | 'print_model' | 'iec62304_csv';

export interface ExportDeps {
  db: Db;
  atlassian: AtlassianClient;
  confluence: ConfluencePagePublisher;
  now?: () => string;
}

export interface ExportResult {
  format: ExportFormat;
  filename?: string;
  content?: string;
  pageUrl?: string;
  printModel?: PrintViewModel;
}

export async function exportEvidencePack(
  deps: ExportDeps,
  input: {
    snapshotId: string;
    format: ExportFormat;
    confluenceSpaceKey?: string;
    actorAccountId: string;
    dashboardBacklinkUrl?: string;
  },
): Promise<ExportResult> {
  const now = (deps.now ?? (() => new Date().toISOString()))();
  const { record, payload, evidencePageUrl } = await loadVerifiedSnapshotPayload(deps.db, input.snapshotId);

  // Security gate: filter snapshot chains to only those visible to the viewing user (asUser).
  const allKeys = payload.chains.map((c) => c.workItemKey);
  const visibleKeys = await deps.atlassian.filterVisibleWorkItems(allKeys);
  const view = filterPayloadForViewer(payload, visibleKeys);

  const fileStem = `evyplex-${payload.release.projectKey.toLowerCase()}-v${record.version}`;

  switch (input.format) {
    case 'csv':
      return {
        format: 'csv',
        filename: `${fileStem}.csv`,
        content: formatEvidenceCsv(view, record.sha256),
      };
    case 'iec62304_csv':
      return {
        format: 'iec62304_csv',
        filename: `${fileStem}-iec62304-matrix.csv`,
        content: formatIec62304MatrixCsv(view, record.sha256),
      };
    case 'json':
      return {
        format: 'json',
        filename: `${fileStem}.json`,
        content: formatEvidenceJson(view, record.sha256, evidencePageUrl),
      };
    case 'print_model':
      return {
        format: 'print_model',
        printModel: buildPrintViewModel(view, record.sha256, now, evidencePageUrl),
      };
    case 'confluence_page': {
      if (!input.confluenceSpaceKey?.trim()) {
        throw new AppError('VALIDATION_ERROR', 'confluenceSpaceKey is required to publish a Confluence evidence page', 'confluenceSpaceKey');
      }
      const { title, storageBody } = buildConfluenceStorageXhtml(view, record.sha256, input.dashboardBacklinkUrl);
      const published = await deps.confluence.publishPage({
        spaceKey: input.confluenceSpaceKey,
        title,
        storageBody,
      });
      await snapshotRepo.insertPublication(deps.db, {
        snapshotId: record.id,
        pageId: published.pageId,
        pageUrl: published.pageUrl,
        spaceKey: input.confluenceSpaceKey.trim(),
        publishedAt: now,
        publishedBy: input.actorAccountId,
      });
      return {
        format: 'confluence_page',
        pageUrl: published.pageUrl,
      };
    }
    default:
      throw new AppError('VALIDATION_ERROR', `Unsupported export format: ${String(input.format)}`, 'format');
  }
}
