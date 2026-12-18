import { useState } from "react";
import { call, type Data } from "./api";
import { Resource, Evidence, useTask } from "./shared";
import { DISCLAIMER, type SnapshotDTO } from "../../../src/shared/types";
import type { PrintViewModel } from "../../../src/export/exporters";
import type { ExportFormat } from "../../../src/export/service";

function Report({
  model: m,
  close,
}: {
  model: PrintViewModel;
  close: () => void;
}) {
  return (
    <section className="report">
      <header className="tools">
        <button onClick={close}>Back to packs</button>
        <button className="primary" onClick={() => window.print()}>
          Print / Save as PDF
        </button>
      </header>
      <small>
        {m.scope.projectKey} · {m.scope.frameworkName}{" "}
        {m.scope.frameworkVersion} · {m.scope.label}
      </small>
      <h1>{m.title}</h1>
      <p>
        Snapshot v{m.snapshot.version} · {m.snapshot.frozenAt} ·{" "}
        {m.snapshot.frozenByAccountId}
      </p>
      <code>SHA-256 {m.snapshot.sha256}</code>
      <h2>Coverage · {m.summary.coveragePercent}%</h2>
      <p>
        {m.summary.passingChains} passing · {m.summary.visibleChains} visible ·{" "}
        {m.summary.redactedChainCount} restricted
      </p>
      <table>
        <thead>
          <tr>
            <th>Rule</th>
            <th>Severity</th>
            <th>Passed</th>
            <th>Failed</th>
          </tr>
        </thead>
        <tbody>
          {m.rulesBreakdown
            .filter((r) => r.enabled)
            .map((r) => (
              <tr key={r.ruleId}>
                <td>
                  {r.ruleId} · {r.check}
                </td>
                <td>{r.severity}</td>
                <td>{r.passedCount}</td>
                <td>{r.failedCount}</td>
              </tr>
            ))}
        </tbody>
      </table>
      <h2>Trace chains</h2>
      <table>
        <thead>
          <tr>
            <th>Work item</th>
            <th>Evidence</th>
          </tr>
        </thead>
        <tbody>
          {m.chains.map((c) => (
            <tr key={c.id}>
              <td>
                {c.workItemKey} · {c.summary}
              </td>
              <td>
                {c.links.map((l) => (
                  <div key={l.id}>
                    {l.type.replaceAll("_", " ")} ·{" "}
                    {l.status === "no_access"
                      ? "No access"
                      : l.ref + " · " + l.status}
                  </div>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>Open gaps</h2>
      {!m.openGaps.length && "None"}
      {m.openGaps.map((g, i) => (
        <p key={i}>
          {g.workItemKey} · {g.severity} · {g.ruleId} · {g.reason} ·{" "}
          {g.ownerAccountId || "Unassigned"}
        </p>
      ))}
      <h2>Accepted risks</h2>
      {!m.acceptedRisks.length && "None"}
      {m.acceptedRisks.map((g, i) => (
        <p key={i}>
          {g.workItemKey} · {g.ruleId} · {g.justification} ·{" "}
          {g.decidedByAccountId} · {g.decidedAt}
        </p>
      ))}
      <h2>Sign-off</h2>
      {m.signOffFields.map((f) => (
        <article key={f}>{f} __________________________</article>
      ))}
      <footer>
        {m.generatedAt} · {m.disclaimer}
      </footer>
    </section>
  );
}
function Hash({ label, value }: { label: string; value: string }) {
  const [copied, set] = useState(false);
  const { run, feedback } = useTask();
  return (
    <div>
      {label} <code>{value}</code>{" "}
      <button
        onClick={() =>
          run(async () => {
            await navigator.clipboard.writeText(value);
            set(true);
          })
        }
      >
        {copied ? "Copied" : "Copy"}
      </button>
      {feedback}
    </div>
  );
}
function Snapshot({
  item,
  print,
}: {
  item: SnapshotDTO;
  print: (m: PrintViewModel) => void;
}) {
  const [result, set] = useState<Data<"verifySnapshot">>();
  const [format, choose] = useState<ExportFormat>("print_model");
  const [url, link] = useState(item.evidencePageUrl);
  const { run, busy, feedback } = useTask();
  const snapshotId = item.id;
  async function exportPack(space: string) {
    const exp = await call("exportEvidencePack", {
      snapshotId,
      format,
      ...(space ? { confluenceSpaceKey: space } : {}),
    });
    if (exp.printModel) return print(exp.printModel);
    if (exp.pageUrl) return link(exp.pageUrl);
    if (!exp.filename || exp.content === undefined)
      throw new Error("No file returned.");
    const blob = new Blob([exp.content], {
      type:
        format === "json"
          ? "application/json;charset=utf-8"
          : "text/csv;charset=utf-8",
    });
    const anchor = document.createElement("a");
    anchor.href = URL.createObjectURL(blob);
    anchor.download = exp.filename;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(anchor.href), 1000);
  }
  return (
    <article>
      <header>
        <h3>
          Snapshot v{item.version} · {item.coveragePercent}% coverage
        </h3>
        <button
          disabled={busy}
          onClick={() =>
            run(async () => {
              set(undefined);
              set(await call("verifySnapshot", { snapshotId }));
            })
          }
        >
          Verify snapshot
        </button>
      </header>
      <p>
        Frozen <code>{item.frozenAt}</code> by {item.frozenByAccountId}
      </p>
      <Hash
        label="Recorded SHA-256"
        value={result?.storedSha256 ?? item.sha256}
      />
      {result && (
        <>
          <b role="status" className={result.match ? "ok" : "failed"}>
            {result.match ? "Hash Match" : "Hash Mismatch"}
          </b>{" "}
          {result.verifiedAt}
          <Hash label="Computed SHA-256" value={result.computedSha256} />
        </>
      )}
      {url && <Evidence url={url}>Open in Confluence</Evidence>}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const space = String(
            new FormData(e.currentTarget).get("space") ?? "",
          ).trim();
          void run(() => exportPack(space));
        }}
      >
        <fieldset disabled={busy || result?.match === false}>
          <label>
            Format
            <select
              value={format}
              onChange={(e) => choose(e.target.value as ExportFormat)}
            >
              <option value="print_model">Print-ready report</option>
              <option value="csv">CSV</option>
              <option value="json">JSON</option>
              <option value="iec62304_csv">IEC 62304 CSV</option>
              <option value="confluence_page">Confluence page</option>
            </select>
          </label>
          {format === "confluence_page" && (
            <label>
              Space key
              <input required name="space" pattern=".*\S.*" />
            </label>
          )}
          <button className="primary">
            {format === "confluence_page" ? "Publish to Confluence" : "Export"}
          </button>
        </fieldset>
      </form>
      {feedback}
    </article>
  );
}
export function Packs({
  releaseId,
  canFreeze,
}: {
  releaseId: string;
  canFreeze: boolean;
}) {
  const [revision, set] = useState(0);
  const [model, print] = useState<PrintViewModel>();
  const { run, busy, feedback } = useTask();
  if (model) return <Report model={model} close={() => print(undefined)} />;
  return (
    <section>
      <h2>Evidence packs</h2>
      <details>
        <summary>Freeze new snapshot</summary>
        <p>
          Frozen snapshots are permanent. Leave the space key empty to skip
          publishing. If publishing fails, check the list below before trying
          again.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const space = String(
              new FormData(e.currentTarget).get("space"),
            ).trim();
            void run(async () => {
              try {
                await call("freezeSnapshot", {
                  releaseId,
                  ...(space ? { publishConfluenceSpaceKey: space } : {}),
                });
              } finally {
                set((v) => v + 1);
              }
            });
          }}
        >
          <fieldset disabled={busy || !canFreeze}>
            <label>
              Confluence space key (optional)
              <input name="space" />
            </label>
            <button className="primary">Freeze snapshot</button>
          </fieldset>
        </form>
        {!canFreeze && <p>Build chains before freezing.</p>}
        {feedback}
      </details>
      <Resource
        key={revision}
        load={() => call("listSnapshots", { releaseId })}
      >
        {({ snapshots }) =>
          snapshots.length ? (
            snapshots.map((s) => <Snapshot key={s.id} item={s} print={print} />)
          ) : (
            <p>No snapshots yet.</p>
          )
        }
      </Resource>
      <footer>{DISCLAIMER}</footer>
    </section>
  );
}
