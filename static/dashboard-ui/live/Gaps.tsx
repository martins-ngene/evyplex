import { useState, useRef } from "react";
import { call, acceptRisk } from "./api";
import { Resource, useTask } from "./shared";
import { SEVERITIES, type GapDTO } from "../../../src/shared/types";

export function Gaps({
  releaseId,
  refresh,
}: {
  releaseId: string;
  refresh: () => Promise<void>;
}) {
  const [revision, set] = useState(0);
  return (
    <section>
      <h2>Evidence gaps</h2>
      <Resource key={revision} load={() => call("listGaps", { releaseId })}>
        {({ gaps }) =>
          gaps.length ? (
            SEVERITIES.map((level) => {
              const group = gaps.filter((g) => g.severity === level);
              return group.length ? (
                <div key={level}>
                  <h3>
                    {level.toUpperCase()} · {group.length}
                  </h3>
                  {group.map((g) => (
                    <Gap
                      key={g.id}
                      gap={g}
                      refresh={async () => {
                        await refresh();
                        set((v) => v + 1);
                      }}
                    />
                  ))}
                </div>
              ) : null;
            })
          ) : (
            <p>No gaps in this scope.</p>
          )
        }
      </Resource>
    </section>
  );
}
function Gap({
  gap: g,
  refresh,
}: {
  gap: GapDTO;
  refresh: () => Promise<void>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { run, busy, feedback } = useTask();
  const [reason, set] = useState("");
  const [modal, show] = useState(false);
  const isOpen = g.status === "open";
  const gapId = g.id;
  return (
    <article>
      <header>
        <strong>
          {g.workItemKey} · {g.ruleId}
        </strong>
        <b>{g.status.replaceAll("_", " ")}</b>
      </header>
      <p>{g.reason}</p>
      {g.justification && (
        <p>
          {g.justification} · {g.decidedByAccountId} · {g.decidedAt}
        </p>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          void run(async () => {
            await call("assignGap", {
              gapId,
              ownerAccountId: String(data.get("owner")).trim(),
              notifyOnIssue: data.has("notify"),
            });
            await refresh();
          });
        }}
      >
        <fieldset disabled={busy}>
          <label>
            Owner account ID
            <input
              name="owner"
              required
              pattern=".*\S.*"
              defaultValue={g.ownerAccountId}
            />
          </label>
          {g.severity === "critical" ? (
            <span>Critical assignments notify the owner.</span>
          ) : (
            <label>
              <input type="checkbox" name="notify" /> Notify in Jira
            </label>
          )}
          <button>Assign</button>
          <button
            type="button"
            onClick={() =>
              run(async () => {
                await call("reopenOrResolveGap", {
                  gapId,
                  action: isOpen ? "resolve" : "reopen",
                });
                await refresh();
              })
            }
          >
            {isOpen ? "Resolve" : "Reopen"}
          </button>
          {isOpen && (
            <button
              type="button"
              onClick={() => {
                show(true);
                dialog.current?.showModal();
              }}
            >
              Accept risk
            </button>
          )}
        </fieldset>
      </form>
      {!modal && feedback}
      <dialog ref={dialog} aria-label="Accept risk" onClose={() => show(false)}>
        <h2>Accept risk for {g.workItemKey}</h2>
        <label>
          Justification
          <textarea value={reason} onChange={(e) => set(e.target.value)} />
        </label>
        <p>
          Enter at least 10 characters. This decision records your identity and
          the time.
        </p>
        {modal && feedback}
        <button disabled={busy} onClick={() => dialog.current?.close()}>
          Cancel
        </button>
        <button
          className="primary"
          disabled={busy || reason.trim().length < 10}
          onClick={() =>
            run(async () => {
              await acceptRisk(gapId, reason);
              dialog.current?.close();
              await refresh();
            })
          }
        >
          Confirm acceptance
        </button>
      </dialog>
    </article>
  );
}
