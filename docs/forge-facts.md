# Forge & Atlassian platform facts

Verified against Atlassian developer docs on Nov 25, 2026. **Add every spike result from M0 here.** Agents must read this before writing Forge code.

**Important platform facts (checked Nov 25, 2026):**

- The Teamwork Graph has object types for **External pull request, External build, External deployment, External commit, External branch, External repository**, plus Jira work items and Confluence pages. These are the raw material for trace chains.
- Teamwork Graph API: GraphQL, read-only, Preview, **always runs as the current user**. Chain building is triggered by a user (opening a release, clicking "Rebuild") so it can run as that user. For big releases, split the work into UI-triggered batches.
- New apps can't send raw Cypher. The chain traversal (work item → PR → build → deployment) needs **persisted Cypher queries**. Register them in M0, because registration has a propagation delay.
- Curated queries return at most 25 rows per page, so paginate.
- Teamwork Graph scopes follow `read:graph:<object>:<product>`. List exactly the object types used.
- Marketplace listing needs: name, description, category, visual assets; links to privacy policy, EULA/terms, documentation and support; a security/privacy section; the Forge app linked with distribution enabled; install tested on a fresh site.


## Spike results (fill in during M0)

| Spike | Result | Date | Who |
|---|---|---|---|
| | | | |
