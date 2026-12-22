# Evyplex: Screens

The screens live in `static/` and use live data from the backend.

| Screen | Where to find it | What it shows |
|---|---|---|
| S1 Release evidence | Jira project, **Release Evidence** | Release or audit period picker, build progress, coverage, open gaps, passing chains, accepted risks, coverage by rule, and the list of trace chains |
| S2 Trace chain | Inside S1 | Each step from requirement to approval, with an icon, a text label and a link to the evidence |
| S3 Evidence gaps | Inside S1 | Gaps by severity, with assign, resolve, reopen and accept risk. Accepting a risk needs a written reason |
| S4 Evidence packs | Inside S1 | Snapshots with their fingerprint, who froze them and when; freeze, verify, print view and exports |
| S5 Change Evidence | Panel on a Jira work item | The chain for that work item, with a refresh button |
| S6 Controls & Rules | Jira admin, **Evyplex Controls & Rules** | Framework template, rules on or off, severity, and control references |
| S7 Setup wizard | Same admin page, first time | Four steps, with a test chain preview and the disclaimer |
| Rovo | Rovo Chat, **Evyplex Audit Assistant** | Answers about gaps, chains and coverage |

The website also has an interactive preview of these screens. The preview uses sample data. The Jira app doesn't.

See [design-spec.md](design-spec.md) for the design rules.
