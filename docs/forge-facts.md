# Forge and Atlassian Platform Facts

Platform rules that shaped Evyplex, checked against Atlassian's developer documentation on Nov 25, 2026. Read this before changing Forge code, and check the current documentation too, because Preview features change.

## Platform rules

- The Teamwork Graph API is GraphQL, read-only and in Preview. It **always runs as the current user**.
- It has object types for external pull requests, builds, deployments and commits, as well as Jira work items and Confluence pages.
- New apps can't send raw Cypher. Longer paths, such as work item to pull request to build to deployment, need **persisted queries** that are registered ahead of time.
- Curated queries return at most 25 rows per page.
- Teamwork Graph scopes follow `read:graph:<object>:<product>`.

## What this means in Evyplex

| Rule | How the app handles it |
|---|---|
| Graph queries run as the user | A user starts every build. There is no background build |
| Forge calls have a time limit | A build handles 10 work items per call and the screen asks for the next batch |
| Storage limits on large values | Snapshots are stored in pieces of up to 200,000 bytes |
| Forge can't make a PDF on the server | The app has a print view, and the browser saves it as a PDF |

## Current setup

| Item | State |
|---|---|
| Forge SQL | In use. It holds all app data |
| Persisted Teamwork Graph queries | Not registered. See [twg-queries.md](twg-queries.md) |
| Bitbucket workspace | Not connected |
| Production app | Deployed, with a Marketplace listing submitted for review |
