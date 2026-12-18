import { beforeEach, describe, it, expect, vi } from "vitest";
import { invoke, router } from "@forge/bridge";
import { call, rebuild, acceptRisk, openEvidence } from "./api";
vi.mock("@forge/bridge", () => ({
  invoke: vi.fn(),
  router: { open: vi.fn() },
  view: {},
}));
const send = vi.mocked(invoke);
const scope = {
  projectKey: "T",
  frameworkId: "soc2-cc8" as const,
  fixVersion: "R",
};
beforeEach(() => vi.resetAllMocks());
describe("Forge client", () => {
  it("follows all cursors and reloads the authoritative overview", async () => {
    for (const n of [10, 20, 30, 38])
      send.mockResolvedValueOnce({
        ok: true,
        data: {
          processedCount: n,
          totalCount: 38,
          nextCursor: n === 38 ? null : String(n),
        },
      });
    send.mockResolvedValueOnce({ ok: true, data: { releaseId: "id" } });
    const progress = vi.fn();
    expect(await rebuild(scope, true, progress)).toEqual({ releaseId: "id" });
    expect(progress.mock.calls).toEqual([
      [10, 38],
      [20, 38],
      [30, 38],
      [38, 38],
    ]);
    expect(send.mock.calls[0]).toEqual([
      "buildChainsBatch",
      { scope, forceRebuild: true },
    ]);
    expect(send.mock.calls[3]).toEqual([
      "buildChainsBatch",
      { scope, forceRebuild: true, cursor: "30" },
    ]);
    expect(send.mock.calls[4]).toEqual(["getReleaseOverview", scope]);
  });
  it("stops a stalled cursor loop", async () => {
    send.mockResolvedValue({ ok: true, data: { nextCursor: "same" } });
    await expect(rebuild(scope, false, vi.fn())).rejects.toThrow("cursor");
    expect(send).toHaveBeenCalledTimes(2);
  });
  it.each([
    "PERMISSION_DENIED",
    "TWG_UNAVAILABLE",
    "SNAPSHOT_IMMUTABLE",
    "VALIDATION_ERROR",
  ])("retains %s details", async (code) => {
    send.mockResolvedValueOnce({
      ok: false,
      error: { code, message: "failure", field: "scope" },
    });
    await expect(call("getReleaseOverview", scope)).rejects.toMatchObject({
      code,
      field: "scope",
    });
  });
  it("requires a trimmed justification before invoking Jira", async () => {
    expect(() => acceptRisk("g", "  123456789  ")).toThrow("10 characters");
    expect(send).not.toHaveBeenCalled();
    send.mockResolvedValueOnce({ ok: true, data: {} });
    await acceptRisk("g", " 1234567890 ");
    expect(send).toHaveBeenCalledWith("acceptGapRisk", {
      gapId: "g",
      justification: "1234567890",
    });
  });
  it("opens secure evidence via Forge", async () => {
    await expect(openEvidence("javascript:void(0)")).rejects.toThrow();
    expect(router.open).not.toHaveBeenCalled();
    await openEvidence("https://example.org/evidence");
    expect(router.open).toHaveBeenCalledWith("https://example.org/evidence");
  });
});
