import { describe, expect, it } from "vitest";
import {
  directoryMatch,
  directoryLink,
  directoryParams,
  directoryTarget,
  packSupport,
  selectedSupport,
} from "./directory";

describe("agent and feature exploration", () => {
  const ids = ["chatgpt-web", "chatgpt-desktop", "codex-cli"];
  const record = {
    terms: "mcp tools tools list tool calling",
    group: "tools",
    review: "reviewed",
    kind: "atomic",
    packed: packSupport(["yes", "partial", "no"]),
  };
  const parse = (q: string) =>
    directoryParams("features", new URLSearchParams(q), ids, [
      "tools",
      "runtime",
    ]);
  it("matches aliases and multi-word queries, filters by topic and distinguishes surfaces", () => {
    expect(directoryMatch(record, parse("q=list+MCP&category=tools"))).toBe(
      true
    );
    expect(directoryMatch(record, parse("q=tools/list&category=runtime"))).toBe(
      false
    );
    expect(
      directoryMatch(record, parse("agent=chatgpt-desktop&status=partial"))
    ).toBe(true);
    expect(
      directoryMatch(record, parse("agent=chatgpt-web&status=partial"))
    ).toBe(false);
    expect(directoryMatch(record, parse("agent=codex-cli&status=no"))).toBe(
      true
    );
    expect(directoryTarget("features", "mcp-tools", "codex-cli")).toBe(
      "/features/mcp-tools#cell-codex-cli-current"
    );
    expect(directoryTarget("harnesses", "codex-cli", "mcp-tools")).toBe(
      "/features/mcp-tools#cell-codex-cli-current"
    );
  });
  it("only individual features have cells and unknown stays separate from no", () => {
    const group = { ...record, kind: "family", packed: "" };
    expect(directoryMatch(group, parse(""))).toBe(true);
    expect(directoryMatch(group, parse("kind=atomic"))).toBe(false);
    expect(directoryMatch(group, parse("agent=codex-cli"))).toBe(false);
    expect(directoryMatch(record, parse("kind=family"))).toBe(false);
    expect(selectedSupport("?", 0)).toBe("unknown");
    expect(selectedSupport("", 0)).toBe("unknown");
    expect(selectedSupport(packSupport(["na"]), 0)).toBe("na");
    expect(
      directoryMatch(
        { ...record, packed: "" },
        parse("agent=codex-cli&status=no")
      )
    ).toBe(false);
  });
  it("keeps old surface and review URLs, resets invalid settings and round-trips focused links", () => {
    const clients = (q: string) =>
      directoryParams(
        "harnesses",
        new URLSearchParams(q),
        ["mcp-tools"],
        ["desktop", "web", "cli"]
      );
    const first = clients(
      "q=code&surface=cli&review=reviewed&feature=mcp-tools&status=yes"
    );
    expect(clients(directoryLink(first).split("?")[1])).toEqual(first);
    expect(
      directoryMatch({ ...record, terms: "claude code", group: "cli" }, first)
    ).toBe(true);
    expect(
      directoryMatch(
        { ...record, terms: "claude code", group: "cli", review: "pending" },
        first
      )
    ).toBe(false);
    expect(
      directoryLink(clients("surface=other&review=maybe&feature=no&status=yes"))
    ).toBe("/harnesses");
    expect(
      directoryLink(parse("agent=missing&status=no&kind=all&category=other"))
    ).toBe("/features");
    expect(
      directoryLink(parse("agent=codex-cli&status=pending&kind=family"))
    ).toBe("/features?agent=codex-cli");
  });
});
