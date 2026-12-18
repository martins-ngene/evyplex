import { useState } from "react";
import {
  mount,
  Brand,
  Chain,
  Resource,
  useTask,
} from "../../dashboard-ui/live/shared";
import { call, type Data } from "../../dashboard-ui/live/api";
import {
  DISCLAIMER,
  SEVERITIES,
  type Settings,
  type Severity,
  type FrameworkId,
  type TraceChainDTO,
} from "../../../src/shared/types";

type Framework = Data<"listFrameworks">["frameworks"][number];
function Controls({
  framework,
  onSaved,
}: {
  framework: Framework;
  onSaved: (f: Framework) => void;
}) {
  const [rules, edit] = useState(framework.rules);
  const changed = rules.filter(
    (r, i) =>
      r.enabled !== framework.rules[i].enabled ||
      r.severity !== framework.rules[i].severity,
  );
  const [saved, stamp] = useState("");
  const { busy, run, feedback } = useTask();
  return (
    <section>
      <h2>Controls &amp; rules</h2>
      <p>
        Reference control IDs ·{" "}
        {framework.controls.map((c) => c.id + " " + c.title).join(" · ")}
      </p>
      <fieldset disabled={busy} className="rules">
        {rules.map((r) => (
          <article key={r.ruleId}>
            <label>
              <input
                type="checkbox"
                checked={r.enabled}
                onChange={(e) => {
                  stamp("");
                  edit(
                    rules.map((v) =>
                      v === r ? { ...v, enabled: e.target.checked } : v,
                    ),
                  );
                }}
              />{" "}
              {r.ruleId} · {r.check}
            </label>
            <span>{r.controlIds.join(", ")}</span>
            <select
              aria-label={r.ruleId + " severity"}
              value={r.severity}
              onChange={(e) => {
                stamp("");
                edit(
                  rules.map((v) =>
                    v === r
                      ? { ...v, severity: e.target.value as Severity }
                      : v,
                  ),
                );
              }}
            >
              {SEVERITIES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </article>
        ))}
        <button
          disabled={!changed.length}
          className="primary"
          onClick={() =>
            run(async () => {
              const res = await call("updateRuleConfig", {
                frameworkId: framework.id,
                rules: changed.map(({ ruleId, enabled, severity }) => ({
                  ruleId,
                  enabled,
                  severity,
                })),
              });
              onSaved({ ...framework, rules });
              stamp(res.updatedAt);
            })
          }
        >
          Save rules
        </button>
      </fieldset>
      {saved && <p role="status">Saved {saved}</p>}
      {feedback}
    </section>
  );
}
const steps = [
  "Choose a framework",
  "Connect requirements",
  "Define production",
  "Test your first chain",
];
function Admin({
  initial,
  frameworks,
  projectKey,
}: {
  initial: Settings;
  frameworks: Framework[];
  projectKey?: string;
}) {
  const [saved, save] = useState(initial);
  const [config, edit] = useState(initial);
  const [step, go] = useState(initial.onboarded ? -1 : 0);
  const [issue, change] = useState("");
  const [chain, preview] = useState<TraceChainDTO>();
  const [selected, choose] = useState(initial.defaultFrameworkId);
  const [revision, bump] = useState(0);
  const { busy, run, feedback } = useTask();
  const source = config.requirementSource;
  const [templates, remember] = useState(frameworks);
  const frame = templates.find((f) => f.id === selected);
  const wizard = step >= 0;
  return (
    <div className="workspace">
      <aside>
        <Brand />
        <small>{projectKey || "Global settings"}</small>
        {wizard ? (
          steps.map((s, i) => (
            <p key={s} aria-current={step === i ? "step" : undefined}>
              {i + 1}. {s}
            </p>
          ))
        ) : (
          <h3>Controls &amp; rules</h3>
        )}
      </aside>
      <main>
        {!wizard ? (
          <>
            <section>
              <header>
                <h1>Framework configuration</h1>
                <button
                  onClick={() => {
                    edit(saved);
                    go(0);
                    preview(undefined);
                  }}
                >
                  Re-run setup wizard
                </button>
              </header>
              <label>
                Framework
                <select
                  value={selected}
                  onChange={(e) => choose(e.target.value as FrameworkId)}
                >
                  {frameworks.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name}
                    </option>
                  ))}
                </select>
              </label>
            </section>
            {frame && (
              <Controls
                key={selected + revision}
                framework={frame}
                onSaved={(f) =>
                  remember(templates.map((t) => (t.id === f.id ? f : t)))
                }
              />
            )}
          </>
        ) : (
          <section>
            <small>Step {step + 1} of 4</small>
            <h1>{steps[step]}</h1>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (step < 3) {
                  go(step + 1);
                  return;
                }
                void run(async () => {
                  if (!chain) {
                    preview(
                      (
                        await call("previewTestChain", {
                          frameworkId: config.defaultFrameworkId,
                          workItemKey: issue.trim(),
                        })
                      ).chain,
                    );
                    return;
                  }
                  const {
                    defaultFrameworkId,
                    requirementSource,
                    prodEnvironmentName,
                    approvalSource,
                    changeWindow,
                  } = config;
                  await call("saveSettings", {
                    defaultFrameworkId,
                    requirementSource,
                    prodEnvironmentName,
                    approvalSource,
                    changeWindow,
                    projectKey,
                  });
                  save({ ...config, onboarded: true });
                  choose(config.defaultFrameworkId);
                  go(-1);
                  bump((v) => v + 1);
                });
              }}
            >
              <fieldset className="wizard" disabled={busy}>
                {step === 0 &&
                  frameworks.map((f) => (
                    <label key={f.id}>
                      <input
                        name="framework"
                        type="radio"
                        required
                        checked={config.defaultFrameworkId === f.id}
                        onChange={() =>
                          edit({ ...config, defaultFrameworkId: f.id })
                        }
                      />{" "}
                      {f.name} · {f.controls.map((c) => c.id).join(", ")}
                    </label>
                  ))}
                {step === 1 && (
                  <>
                    <label>
                      Requirement source
                      <select
                        value={source.mode}
                        onChange={(e) =>
                          edit({
                            ...config,
                            requirementSource: {
                              mode: e.target.value as typeof source.mode,
                              value: "",
                            },
                          })
                        }
                      >
                        <option value="confluence_space">
                          Confluence space
                        </option>
                        <option value="jira_issue_type">Jira issue type</option>
                      </select>
                    </label>
                    <label>
                      {source.mode === "confluence_space"
                        ? "Space key"
                        : "Issue type"}
                      <input
                        required
                        pattern=".*\S.*"
                        value={source.value}
                        onChange={(e) =>
                          edit({
                            ...config,
                            requirementSource: {
                              ...source,
                              value: e.target.value,
                            },
                          })
                        }
                      />
                    </label>
                  </>
                )}
                {step === 2 && (
                  <>
                    <label>
                      Production environment
                      <input
                        required
                        pattern=".*\S.*"
                        value={config.prodEnvironmentName}
                        onChange={(e) =>
                          edit({
                            ...config,
                            prodEnvironmentName: e.target.value,
                          })
                        }
                      />
                    </label>
                    <label>
                      Approval source
                      <select
                        value={config.approvalSource}
                        onChange={(e) =>
                          edit({
                            ...config,
                            approvalSource: e.target
                              .value as Settings["approvalSource"],
                          })
                        }
                      >
                        <option value="jira_approval">Jira approval</option>
                        <option value="jsm_change">JSM change</option>
                        <option value="deploy_gate">Deployment gate</option>
                      </select>
                    </label>
                  </>
                )}
                {step === 3 && (
                  <>
                    <label>
                      Jira issue key
                      <input
                        required
                        pattern=".*\S.*"
                        value={issue}
                        onChange={(e) => {
                          change(e.target.value);
                          preview(undefined);
                        }}
                      />
                    </label>
                    <p>
                      The preview uses the chosen framework and currently saved
                      environment settings.
                    </p>
                    {chain && <Chain chain={chain} />}
                  </>
                )}
                <div>
                  {step > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        preview(undefined);
                        go(step - 1);
                      }}
                    >
                      Back
                    </button>
                  )}
                  <button className="primary">
                    {step < 3
                      ? "Continue"
                      : chain
                        ? "Finish setup"
                        : "Preview chain"}
                  </button>
                </div>
              </fieldset>
            </form>
            {feedback}
            <footer>{DISCLAIMER}</footer>
          </section>
        )}
      </main>
    </div>
  );
}
mount(({ projectKey }) => (
  <Resource
    load={() =>
      Promise.all([
        call("getSettings", { projectKey }),
        call("listFrameworks", {}),
      ])
    }
  >
    {([initial, { frameworks }]) =>
      frameworks.length ? (
        <Admin
          initial={initial}
          frameworks={frameworks}
          projectKey={projectKey}
        />
      ) : (
        <section>No frameworks available.</section>
      )
    }
  </Resource>
));
