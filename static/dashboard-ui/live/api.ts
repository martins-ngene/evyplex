import { invoke, router, view } from "@forge/bridge";
import type { createResolverMap } from "../../../src/resolvers/handlers";
import type {
  ErrorCode,
  ReleaseScopeInput,
  Result,
} from "../../../src/shared/types";

type Handlers = ReturnType<typeof createResolverMap>;
type Key = keyof Handlers;
type Input<K extends Key> = NonNullable<Parameters<Handlers[K]>[0]>;
export type Data<K extends Key> = Extract<
  Awaited<ReturnType<Handlers[K]>>,
  { ok: true }
>["data"];
export class ResolverError extends Error {
  constructor(
    readonly code: ErrorCode,
    message: string,
    readonly field?: string,
  ) {
    super(message);
  }
}

export async function call<K extends Key>(
  key: K,
  input: Input<K>,
): Promise<Data<K>> {
  const response = await invoke<Result<Data<K>>>(key, { ...input });
  const result = response && "body" in response ? response.body : response;
  if (!result || !("ok" in result))
    throw new ResolverError("INTERNAL_ERROR", "No response from Jira.");
  if (!result.ok)
    throw new ResolverError(
      result.error.code,
      result.error.message,
      result.error.field,
    );
  return result.data;
}
export async function context() {
  await view.theme.enable();
  const { extension } = await view.getContext();
  return {
    projectKey: extension?.project?.key as string | undefined,
    issueKey: extension?.issue?.key as string | undefined,
  };
}
export async function openEvidence(url: string) {
  if (new URL(url).protocol !== "https:")
    throw new Error("Expected a secure evidence link.");
  await router.open(url);
}
export async function rebuild(
  scope: ReleaseScopeInput,
  forceRebuild: boolean,
  progress: (done: number, total: number) => void,
) {
  const seen = new Set<string>();
  let cursor: string | undefined;
  do {
    const batch = await call("buildChainsBatch", {
      scope,
      forceRebuild,
      ...(cursor ? { cursor } : {}),
    });
    progress(batch.processedCount, batch.totalCount);
    if (batch.nextCursor === null) break;
    if (!batch.nextCursor || seen.has(batch.nextCursor))
      throw new Error("Build stopped because the cursor did not advance.");
    cursor = batch.nextCursor;
    seen.add(cursor);
  } while (true);
  return call("getReleaseOverview", scope);
}
export function acceptRisk(gapId: string, text: string) {
  const justification = text.trim();
  if (justification.length < 10)
    throw new ResolverError(
      "JUSTIFICATION_REQUIRED",
      "Enter at least 10 characters.",
      "justification",
    );
  return call("acceptGapRisk", { gapId, justification });
}
