import { describe, it, expect } from "vitest";
import { gridState, gridLink, gridView } from "./grid";
const agents = [
  { slug: "z", title: "Zed", surface: "desktop" },
  { slug: "b", title: "B", surface: "cli" },
  { slug: "a", title: "A", surface: "cli" },
];
const rows = [
  {
    slug: "tools",
    title: "Tools",
    terms: "mcp tools tools list",
    packed: "y?p",
  },
  { slug: "api", title: "API", terms: "api", packed: "n??" },
  { slug: "browser", title: "Browser", terms: "browser", packed: "?yn" },
];
describe("matrix and Markdown filters", () => {
  it("uses the visible surface for the coverage counts and keeps packed statuses aligned when sorting", () => {
    const state = gridState(
      new URLSearchParams("surface=cli&sort=alphabetical&coverage=sourced"),
      agents
    );
    const result = gridView(state, agents, rows);
    expect(result.indexes).toEqual([2, 1]);
    expect(result.items.map((i) => i.slug)).toEqual(["browser", "tools"]);
    expect(
      gridView({ ...state, coverage: "unknown" }, agents, rows).items.map(
        (i) => i.slug
      )
    ).toEqual(["api"]);
    expect(
      gridView({ ...state, coverage: "yes" }, agents, rows).items.map(
        (i) => i.slug
      )
    ).toEqual(["browser"]);
  });
  it("puts a chosen agent first and shares the exact same query in both formats", () => {
    const state = gridState(new URLSearchParams("q=List+MCP&pin=a"), agents);
    const result = gridView(state, agents, rows);
    expect(result.indexes).toEqual([2, 0, 1]);
    expect(result.items.map((i) => i.slug)).toEqual(["tools"]);
    expect(gridLink(state, true)).toBe(
      gridLink(state).replace("/matrix", "/matrix.md")
    );
    expect(
      gridState(new URLSearchParams(gridLink(state).split("?")[1]), agents)
    ).toEqual(state);
  });
  it("resets only unavailable filters, discarding a pin when its agent becomes hidden", () => {
    const state = gridState(
      new URLSearchParams("pin=b&surface=desktop&sort=bad&coverage=bogus"),
      agents
    );
    expect(gridLink(state)).toBe("/matrix?surface=desktop");
    expect(gridView(state, agents, rows).indexes).toEqual([0]);
    expect(
      gridLink(gridState(new URLSearchParams("surface=alien"), agents))
    ).toBe("/matrix");
  });
});
