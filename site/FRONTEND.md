# Evyplex frontend

Run these commands from the repository root with Node 22.12 or later. Root dependencies provide TypeScript, Vitest and the resolver types. The site provides React types and the local font. The three Forge apps share the dashboard package's Vite installation.

```sh
npm ci
npm ci --prefix site
npm ci --prefix static/dashboard-ui
npm run typecheck --prefix static/dashboard-ui
npm test --prefix static/dashboard-ui
npm run build --prefix static/dashboard-ui
npm run build --prefix static/panel-ui
npm run build --prefix static/admin-ui
```

## Forge Custom UI

Each static package uses live/main.tsx and generates a separate build directory with relative assets. The panel build includes icon.svg. These entry points require a Jira iframe. The shared client in static/dashboard-ui/live/api.ts derives payload and response types from createResolverMap. No backend implementation is bundled. Open evidence through the Forge router.

- Open the project page, pick a version or an inclusive audit period, then choose Load evidence. A new scope builds in cursor batches. Rebuild chains forces a refresh. Expanding a row shows source links.
- Gaps supports Jira account IDs, notifications, decisions and reopening. Critical assignments can post a Jira comment even if notifications are unchecked.
- Evidence packs freezes immutable versions. A space key also publishes to Confluence. If publishing fails, check the list before freezing again. Print and downloads use the server's viewer-filtered export.
- Issue panel reads the current Jira issue. Refresh bypasses cached evidence.
- Admin setup uses global settings unless Jira supplies a project key. Preview tests the chosen framework against the currently saved environment. Rule overrides apply to the selected framework.

Before deployment, validate the human-owned root manifest, register the persisted queries, and test permissions and the Jira iframe on the development site. The frontend cannot enforce access to cached records on behalf of the backend.

## Design preview

```sh
npm run dev --prefix site
npm run lint --prefix site
npm run build --prefix site
```

The Next.js demo routes use sample data and the original design components in static/*/src. They are separate from the Forge entry points and do not call Jira. Keep the product demo out of production evidence workflows.
