# Evyplex: Design

Evyplex should read like an audit report: precise, calm and easy to check.

## Principles

- Every claim links to its evidence.
- Status is never shown by color alone. It always has an icon and a text label.
- Red means a real problem. It is never decoration.
- Fingerprints are shown in full, in a monospace font, with a copy button.
- The app never says "compliant" or "certified".

## Styles

The styles are in `static/dashboard-ui/live/style.css`, shared by all three screens.

| Use | Token |
|---|---|
| Text, quiet text | `--ds-text`, `--ds-text-subtle` |
| Surface, page background | `--ds-surface`, `--ds-surface-sunken` |
| Lines | `--ds-border` |
| Selected | `--ds-background-selected` |
| Good, warning, problem | `--ds-text-success`, `--ds-text-warning`, `--ds-text-danger`, with matching backgrounds |

These are Atlassian Design System tokens with fallback colors, so the app follows Jira's light and dark themes. The layout adapts to screens narrower than 780 px.

## Shared states

| State | What the user sees |
|---|---|
| Loading | A loading message, or progress while a release is building |
| Empty | "No matching work items." or a similar plain message |
| Error | What went wrong, with **Retry** |
| No access | The step is labelled "no access", separate from "missing" |

## Print view

The print view has its own print styles: title and scope, coverage, trace chains, open gaps, accepted risks, and a sign-off section.
