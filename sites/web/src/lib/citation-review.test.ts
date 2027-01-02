import {
  articleLinks,
  reviewState,
  canReuseCheck,
  citationQueue,
  acknowledgeChange,
  retryAfter,
  conditionalHeaders,
} from "./citation-review";
import { describe, expect, it } from "vitest";

const now = Date.parse("2027-01-02T00:00:00Z");
const at = new Date(now).toISOString();
const page = {
  url: "https://example.org/docs",
  references: [{ path: "features/a", reviewedAt: "2026-10-03" }],
};
const old = {
  ...page,
  status: 200,
  state: "reachable",
  checkedAt: at,
  signature: "a",
  etag: '"v1"',
};

describe("editorial citations", () => {
  it("extracts HTTPS inline citations and autolinks but skips examples and assets", () => {
    const body = [
      "[guide](https://example.org/docs#header) and [again](https://example.org/docs#another)",
      '[text](https://example.org/ref_(docs)?x=1&v=2 "caption")',
      "<https://example.org/three>",
      "![image](https://example.org/image.png)",
      "[internal](/page) [credentials](https://user@example.org/r) [draft](http://example.org/)",
      "`[inline](https://example.org/inline)`",
      "~~~text",
      "[demo](https://example.org/demo)",
      "~~~",
      "```",
      "[sample](https://example.org/sample)",
      "```",
      "[self](https://canmyagentuse.com/)",
      "[local](https://localhost/a)",
      "[port](https://example.org:8443/abc)",
    ].join("\n");
    expect(articleLinks(body)).toEqual([
      "https://example.org/docs",
      "https://example.org/ref_(docs)?x=1&v=2",
      "https://example.org/three",
    ]);
  });
  it("excludes URLs already tracked in the entry's typed citations", () => {
    expect(
      articleLinks(
        "[doc](https://example.org/docs#go) [extra](https://example.org/extra)",
        [{ href: "https://example.org/docs#source" }]
      )
    ).toEqual(["https://example.org/extra"]);
  });
});
describe("incremental document review", () => {
  it("retains the first change until its exact current copy is acknowledged, even after another successful fetch or a timeout", () => {
    const changed = reviewState(page, old, {
      checkedAt: at,
      status: 200,
      signature: "b",
    });
    expect(changed.state).toBe("changed");
    const unavailable = reviewState(page, changed, {
      checkedAt: at,
      status: 503,
    });
    expect(unavailable.state).toBe("unavailable");
    expect(unavailable.changedSince).toBe(at);
    const later = reviewState(page, unavailable, {
      checkedAt: at,
      status: 200,
      signature: "b",
    });
    expect(later).toMatchObject({
      state: "changed",
      changedSince: at,
      signature: "b",
    });
    expect(acknowledgeChange(later, "a")).toBeUndefined();
    expect(acknowledgeChange(unavailable, "b")).toBeUndefined();
    const accepted = acknowledgeChange(later, "b");
    expect(accepted?.changedSince).toBeUndefined();
    expect(accepted?.state).toBe("reachable");
    expect(accepted?.references).toEqual(old.references);
    expect(
      reviewState(page, accepted, {
        checkedAt: at,
        status: 200,
        signature: "b",
      }).state
    ).toBe("reachable");
    expect(
      reviewState(page, accepted, {
        checkedAt: at,
        status: 200,
        signature: "c",
      }).state
    ).toBe("changed");
  });
  it("handles conditional responses without dropping newly attached references or changed flags", () => {
    expect(conditionalHeaders(old)).toEqual({ "If-None-Match": old.etag });
    expect(
      conditionalHeaders({ ...old, state: "redirect", status: 302 })
    ).toEqual({});
    const more = { ...page, references: [{ path: "pages/a" }] };
    const refreshed = reviewState(
      more,
      { ...old, state: "changed", changedSince: at },
      { status: 304, checkedAt: at }
    );
    expect(refreshed).toMatchObject({
      state: "changed",
      signature: "a",
      references: more.references,
      etag: old.etag,
      status: 304,
    });
    expect(
      reviewState(more, undefined, { status: 304, checkedAt: at }).state
    ).toBe("unavailable");
    expect(
      reviewState(page, old, { status: 200, failed: true, checkedAt: at }).state
    ).toBe("unavailable");
  });
  it("reuses recent results only within their freshness window and respects backoff", () => {
    for (const state of ["reachable", "redirect", "changed", "restricted"])
      expect(canReuseCheck({ ...old, state }, now + 60000, true)).toBe(true);
    expect(canReuseCheck(old, now + 86400000, true)).toBe(false);
    expect(canReuseCheck(old, now, false)).toBe(false);
    expect(
      canReuseCheck({ ...old, state: "missing" }, now + 3600000, true)
    ).toBe(false);
    expect(
      canReuseCheck({ ...old, state: "unavailable" }, now + 60000, true)
    ).toBe(false);
    expect(
      canReuseCheck(
        {
          ...old,
          state: "restricted",
          retryAt: new Date(now + 10000).toISOString(),
        },
        now,
        false
      )
    ).toBe(true);
    expect(retryAfter("30", now)).toBe(new Date(now + 30000).toISOString());
    expect(retryAfter(new Date(now + 30000).toUTCString(), now)).toBe(
      new Date(now + 30000).toISOString()
    );
    expect(retryAfter("nonsense", now)).toBeUndefined();
  });
  it("puts missing and changed documents first, then sorts by affected pages", () => {
    const queue = citationQueue([
      old,
      { ...old, state: "restricted" },
      { ...old, state: "unavailable" },
      { ...old, state: "changed" },
      { ...old, state: "redirect" },
      { ...old, state: "missing" },
      { ...old, state: "changed", references: [{ path: "a" }, { path: "b" }] },
    ]);
    expect(queue.map((r) => r.state)).toEqual([
      "missing",
      "changed",
      "changed",
      "unavailable",
      "restricted",
      "redirect",
    ]);
    expect(queue[1]?.references.length).toBe(2);
  });
});
