import { useState } from "react";
import { mount, Resource, Chain, Brand, useTask } from "./shared";
import { call, rebuild, type Data } from "./api";
import type { ReleaseScopeInput } from "../../../src/shared/types";
import { Gaps } from "./Gaps";
import { Packs } from "./Packs";

type Overview = Data<"getReleaseOverview">;
function Summary({ data }: { data: Overview }) {
  const c = data.coverage;
  const [query, search] = useState("");
  const rows = data.chains.filter((v) =>
    (v.workItemKey + " " + v.summary)
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <div className="metrics">
        <section>
          <small>Release coverage</small>
          <strong className="number">{c.coveragePercent}%</strong>
          <progress
            aria-label="Release coverage"
            max="100"
            value={c.coveragePercent}
          />
        </section>
        <section>
          <small>Passing chains</small>
          <strong className="number">
            {c.passingChains} / {c.totalChains}
          </strong>
        </section>
        <section>
          <small>Accepted risks</small>
          <strong className="number">{c.acceptedRiskCount}</strong>
        </section>
        <section>
          <small>Open gaps</small>
          <div>
            {Object.entries(c.gapsBySeverity).map(([severity, n]) => (
              <b className={severity} key={severity}>
                {n} {severity}
              </b>
            ))}
          </div>
        </section>
      </div>
      <section>
        <h2>Coverage by evidence rule</h2>
        <div className="metrics">
          {c.byRule
            .filter((r) => r.enabled)
            .map((r) => (
              <div key={r.ruleId}>
                <strong>{r.ruleId}</strong> · {r.passedCount} /{" "}
                {r.passedCount + r.failedCount}
                <progress
                  aria-label={r.ruleId}
                  max={r.passedCount + r.failedCount || 1}
                  value={r.passedCount}
                />
              </div>
            ))}
        </div>
      </section>
      <section>
        <header>
          <h2>Trace chains</h2>
          <input
            aria-label="Search work items"
            type="search"
            value={query}
            onChange={(e) => search(e.target.value)}
            placeholder="Find work item"
          />
        </header>
        {!rows.length && <p>No matching work items.</p>}
        {rows.map((chain) => (
          <details key={chain.id}>
            <summary>
              <strong>{chain.workItemKey}</strong> · {chain.summary}{" "}
              <b className={chain.hasBlockingGap ? "high" : "ok"}>
                {chain.hasBlockingGap ? "Blocking gap" : "Passing"}
              </b>
            </summary>
            <Chain chain={chain} />
          </details>
        ))}
      </section>
    </>
  );
}
function Workspace({
  projectKey,
  versions,
  settings,
}: {
  projectKey: string;
  versions: Data<"listProjectReleases">["versions"];
  settings: Data<"getSettings">;
}) {
  const [tab, select] = useState("Overview");
  const [period, setPeriod] = useState(!versions.length);
  const [retryForce, retry] = useState(false);
  const [scope, setScope] = useState<ReleaseScopeInput>();
  const [data, set] = useState<Overview>();
  const [progress, report] = useState<[number, number]>();
  const { run, feedback, busy, error } = useTask();
  function load(next: ReleaseScopeInput, force = false) {
    void run(async () => {
      retry(force);
      setScope(next);
      set(undefined);
      report(undefined);
      select("Overview");
      let result = force ? undefined : await call("getReleaseOverview", next);
      if (!result || (!result.chains.length && !result.lastBuiltAt)) {
        try {
          result = await rebuild(next, force, (n, total) => report([n, total]));
        } finally {
          report(undefined);
        }
      }
      set(result);
    });
  }
  return (
    <div className="workspace">
      <aside>
        <Brand />
        <h3>{projectKey}</h3>
        <small>Evidence</small>
        {["Overview", "Gaps", "Evidence packs"].map((t) => (
          <button
            key={t}
            disabled={!data || busy}
            aria-current={tab === t ? "page" : undefined}
            onClick={() => select(t)}
          >
            {t}
          </button>
        ))}
      </aside>
      <main>
        <section>
          <small>
            {projectKey} / {settings.defaultFrameworkId}
          </small>
          <h1>{scope?.periodStart ? "Period evidence" : "Release evidence"}</h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const form = new FormData(e.currentTarget);
              const common = {
                projectKey,
                frameworkId: settings.defaultFrameworkId,
              };
              load(
                period
                  ? {
                      ...common,
                      periodStart: String(form.get("start")),
                      periodEnd: String(form.get("end")),
                    }
                  : { ...common, fixVersion: String(form.get("version")) },
              );
            }}
          >
            <fieldset disabled={busy}>
              <label>
                Evidence scope
                <select
                  value={period ? "period" : "release"}
                  onChange={(e) => setPeriod(e.target.value === "period")}
                >
                  <option disabled={!versions.length} value="release">
                    Release
                  </option>
                  <option value="period">Audit period</option>
                </select>
              </label>
              {period ? (
                <>
                  <label>
                    From
                    <input type="date" required name="start" />
                  </label>
                  <label>
                    Through
                    <input type="date" required name="end" />
                  </label>
                </>
              ) : (
                <label>
                  Version
                  <select name="version" required>
                    {versions.map((v) => (
                      <option key={v.id}>{v.name}</option>
                    ))}
                  </select>
                </label>
              )}
              <button className="primary">Load evidence</button>
              {scope && (
                <button type="button" onClick={() => load(scope, true)}>
                  Rebuild chains
                </button>
              )}
            </fieldset>
          </form>
          {scope && (
            <p>
              Selected ·{" "}
              {scope.fixVersion ?? scope.periodStart + " – " + scope.periodEnd}{" "}
              {data?.lastBuiltAt && " · Built " + data.lastBuiltAt}
            </p>
          )}
          {feedback}
          {error && scope && (
            <button onClick={() => load(scope, retryForce)}>Retry</button>
          )}
          {progress && (
            <div role="status">
              Built {progress[0]} of {progress[1]} chains
              <progress max={progress[1] || 1} value={progress[0]} />
            </div>
          )}
        </section>
        {!data && !busy && !error && (
          <section>
            {versions.length
              ? "Choose a release or audit period to build its evidence."
              : "No releases found. Select an audit period."}
          </section>
        )}
        {data && tab === "Overview" && <Summary data={data} />}
        {data && tab === "Gaps" && (
          <Gaps
            releaseId={data.releaseId}
            refresh={async () =>
              set(await call("getReleaseOverview", data.scope))
            }
          />
        )}
        {data && tab === "Evidence packs" && (
          <Packs releaseId={data.releaseId} canFreeze={!!data.chains.length} />
        )}
      </main>
    </div>
  );
}
mount(({ projectKey }) =>
  projectKey ? (
    <Resource
      load={() =>
        Promise.all([
          call("listProjectReleases", { projectKey }),
          call("getSettings", { projectKey }),
        ])
      }
    >
      {([{ versions }, settings]) => (
        <Workspace
          projectKey={projectKey}
          versions={versions}
          settings={settings}
        />
      )}
    </Resource>
  ) : (
    <p role="alert">Open Evyplex in a Jira project.</p>
  ),
);
