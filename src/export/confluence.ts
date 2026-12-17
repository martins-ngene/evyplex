import api, { route } from '@forge/api';
import { AppError } from '../shared/types';

export interface ConfluencePagePublisher {
  publishPage(input: {
    spaceKey: string;
    title: string;
    storageBody: string;
  }): Promise<{ pageId: string; pageUrl: string }>;
}

/**
 * Publishes an evidence page to Confluence Cloud using `api.asUser()` so
 * Confluence enforces the invoking user's space/page creation permissions.
 */
export function createForgeConfluencePublisher(): ConfluencePagePublisher {
  return {
    async publishPage({ spaceKey, title, storageBody }) {
      const cleanKey = spaceKey.trim();
      if (!cleanKey) {
        throw new AppError('VALIDATION_ERROR', 'Confluence spaceKey is required', 'confluenceSpaceKey');
      }

      // Look up numeric space ID via Confluence v2 API
      const spaceRes = await api
        .asUser()
        .requestConfluence(route`/wiki/api/v2/spaces?keys=${cleanKey}&limit=1`, {
          headers: { Accept: 'application/json' },
        });

      if (spaceRes.status === 401 || spaceRes.status === 403) {
        throw new AppError('PERMISSION_DENIED', `You do not have permission to access Confluence space ${cleanKey}`);
      }
      if (!spaceRes.ok) {
        throw new AppError('INTERNAL_ERROR', `Failed to look up Confluence space ${cleanKey} (${spaceRes.status})`);
      }

      const spaceJson = (await spaceRes.json()) as {
        results?: Array<{ id: string; key: string }>;
        _links?: { base?: string };
      };
      const space = spaceJson.results?.[0];
      if (!space) {
        throw new AppError('NOT_FOUND', `Confluence space ${cleanKey} not found`);
      }

      const createRes = await api.asUser().requestConfluence(route`/wiki/api/v2/pages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          spaceId: String(space.id),
          status: 'current',
          title,
          body: {
            representation: 'storage',
            value: storageBody,
          },
        }),
      });

      if (createRes.status === 401 || createRes.status === 403) {
        throw new AppError('PERMISSION_DENIED', `You do not have permission to create pages in space ${cleanKey}`);
      }
      if (!createRes.ok) {
        throw new AppError('INTERNAL_ERROR', `Failed to create Confluence evidence page (${createRes.status})`);
      }

      const created = (await createRes.json()) as {
        id: string;
        _links?: { base?: string; webui?: string };
      };
      const base = created._links?.base ?? spaceJson._links?.base ?? '';
      const webui = created._links?.webui ?? `/spaces/${encodeURIComponent(cleanKey)}/pages/${encodeURIComponent(created.id)}`;
      const pageUrl = base ? `${base.replace(/\/$/, '')}${webui}` : `/wiki${webui}`;

      return { pageId: String(created.id), pageUrl };
    },
  };
}
