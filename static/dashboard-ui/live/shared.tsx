import { useEffect, useState, useRef, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { context, ResolverError, openEvidence } from "./api";
import type { TraceChainDTO } from "../../../src/shared/types";
import "./style.css";

export function message(error: unknown) {
  if (error instanceof ResolverError) {
    switch (error.code) {
      case "TWG_UNAVAILABLE":
        return "Teamwork Graph is temporarily unavailable. Please retry.";
      case "PERMISSION_DENIED":
        return "Access denied. Check the permissions on your Atlassian account.";
      case "SNAPSHOT_IMMUTABLE":
        return "Snapshot integrity check failed. Export blocked.";
      case "NOT_FOUND":
        return "No record was found for this selection.";
      case "INTERNAL_ERROR":
        return "Jira could not complete this request. Please retry.";
      default:
        return [error.field, error.message].filter(Boolean).join(" · ");
    }
  }
  return error instanceof Error
    ? error.message
    : "Unable to reach Jira. Please try again.";
}
export function useTask() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const running = useRef(false);
  async function run(work: () => Promise<void>) {
    if (running.current) return;
    running.current = true;
    setBusy(true);
    setError("");
    try {
      await work();
    } catch (e) {
      setError(message(e));
    } finally {
      running.current = false;
      setBusy(false);
    }
  }
  return {
    run,
    busy,
    error,
    feedback: (
      <>
        {busy && <p role="status">Working…</p>}
        {error && <p role="alert">{error}</p>}
      </>
    ),
  };
}
export function Resource<T>({
  load,
  children,
}: {
  load: () => Promise<T>;
  children: (value: T) => ReactNode;
}) {
  const [value, set] = useState<T>();
  const { run, feedback, error } = useTask();
  const initial = useRef(load);
  function fetchData() {
    void run(async () => set(await initial.current()));
  }
  useEffect(fetchData, []);
  return value === undefined ? (
    <section>
      {feedback}
      {error && <button onClick={fetchData}>Retry</button>}
    </section>
  ) : (
    children(value)
  );
}
export function mount(
  render: (ctx: Awaited<ReturnType<typeof context>>) => ReactNode,
) {
  createRoot(document.getElementById("root")!).render(
    <Resource load={context}>{render}</Resource>,
  );
}
export function Brand() {
  return (
    <strong className="brand">
      <i aria-hidden="true" />
      Evyplex
    </strong>
  );
}
export function Evidence({
  url,
  children,
}: {
  url: string;
  children: ReactNode;
}) {
  const { run, feedback } = useTask();
  return (
    <>
      <button
        type="button"
        className="link"
        onClick={() => run(() => openEvidence(url))}
      >
        {children}
      </button>
      {feedback}
    </>
  );
}
const status = {
  ok: "✓ Verified",
  failed: "✕ Failed check",
  missing: "⚠ Missing link",
  no_access: "🔒 No access",
};
export function Chain({ chain }: { chain: TraceChainDTO }) {
  return (
    <div className="chain">
      <h3>
        {chain.workItemKey} · {chain.summary}
      </h3>
      <p>
        {Math.round(chain.completeness * 100)}% complete · Built {chain.builtAt}
      </p>
      <ol aria-label="Evidence chain">
        {chain.links.map((link) => {
          const locked = link.status === "no_access";
          const label = link.type.replaceAll("_", " ");
          return (
            <li
              key={link.id}
              aria-label={label + " " + status[link.status]}
              title={
                (locked
                  ? "You don't have permission to view this repository or space. "
                  : "") + link.capturedAt
              }
            >
              <strong>{label}</strong>
              <span className={link.status}>{status[link.status]}</span>
              {!locked &&
                (link.evidenceUrl ? (
                  <Evidence url={link.evidenceUrl}>
                    {link.ref || "Open evidence"}
                  </Evidence>
                ) : (
                  link.ref
                ))}
            </li>
          );
        })}
      </ol>
      {!chain.links.length && <p>No evidence links found.</p>}
      {chain.gaps
        .filter((g) => g.status === "open")
        .map((g) => (
          <p key={g.id}>
            <b className={g.severity}>{g.severity}</b> {g.reason}
          </p>
        ))}
    </div>
  );
}
