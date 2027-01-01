import { describe, expect, it } from "vitest";
import {
  cellsDiffer,
  clientLabel,
  comparisonCell,
  comparisonLink,
  compareClients,
  compactRows,
  comparisonSummary,
  filterComparisonRows,
  type ComparisonRow,
} from "./comparison";

const rows: ComparisonRow[] = [
  {
    slug: "tools",
    title: "MCP tools",
    summary: "Call tools exposed by MCP servers.",
    category: "interfaces",
    cells: {
      alpha: { status: "yes", evidenceCount: 1, qualifiers: [] },
      beta: {
        status: "partial",
        evidenceCount: 1,
        qualifiers: ["preview: opt-in"],
      },
    },
  },
  {
    slug: "vision",
    title: "Image input",
    summary: "Interpret image attachments.",
    category: "perception",
    cells: {
      alpha: { status: "unknown", evidenceCount: 0, qualifiers: [] },
      beta: { status: "unknown", evidenceCount: 0, qualifiers: [] },
    },
  },
];

describe("harness comparison", () => {
  it("disambiguates web and desktop labels without duplicating CLI", () => {
    expect(
      clientLabel({ slug: "chatgpt-web", title: "ChatGPT", surface: "web" })
    ).toBe("ChatGPT web");
    expect(
      clientLabel({
        slug: "chatgpt-desktop",
        title: "ChatGPT",
        surface: "desktop",
      })
    ).toBe("ChatGPT desktop");
    expect(
      clientLabel({ slug: "claude-cli", title: "Claude Code", surface: "cli" })
    ).toBe("Claude Code");
    expect(
      clientLabel({ slug: "codex-cli", title: "Codex CLI", surface: "cli" })
    ).toBe("Codex CLI");
  });
  it("treats status and constraints as meaningful differences", () => {
    expect(cellsDiffer(rows[0].cells.alpha, rows[0].cells.beta)).toBe(true);
    expect(cellsDiffer(rows[1].cells.alpha, rows[1].cells.beta)).toBe(false);
  });

  it("summarizes differences without inventing a winner score", () => {
    expect(comparisonSummary(rows, "alpha", "beta")).toEqual({
      total: 2,
      matched: 1,
      different: 1,
      evidenceGaps: 1,
      leftSupported: 1,
      rightSupported: 0,
    });
  });

  it("combines category, text, and evidence lenses", () => {
    expect(
      filterComparisonRows(rows, {
        leftSlug: "alpha",
        rightSlug: "beta",
        lens: "evidence-gaps",
        category: "perception",
        query: "image",
      }).map((row) => row.slug)
    ).toEqual(["vision"]);
  });
});

describe("shareable comparisons", () => {
  const shared = { leftSlug: "alpha", rightSlug: "beta" };
  it("distinguishes a change in support from a condition and a gap", () => {
    const sample: ComparisonRow[] = [
      ...rows,
      {
        ...rows[0],
        slug: "permission",
        cells: {
          alpha: { ...rows[0].cells.alpha, qualifiers: ["team only"] },
          beta: rows[0].cells.alpha,
        },
      },
      { ...rows[0], slug: "missing", cells: { alpha: rows[0].cells.alpha } },
    ];
    for (const list of [sample, compactRows(sample)]) {
      const filtered = (
        lens: "different" | "status" | "both" | "evidence-gaps"
      ) =>
        filterComparisonRows(list, { ...shared, lens }).map((row) => row.slug);
      expect(filtered("status")).toEqual(["tools"]);
      expect(filtered("both")).toEqual(["permission"]);
      expect(filtered("different")).toEqual(["tools", "permission", "missing"]);
      expect(filtered("evidence-gaps")).toEqual(["vision", "missing"]);
      expect(comparisonCell(list[1], "beta").status).toBe("unknown");
    }
  });
  it("resolves labels and aliases in either word order", () => {
    const list = [{ ...rows[0], aliases: ["tool calls"] }, rows[1]];
    expect(
      filterComparisonRows(list, { ...shared, lens: "all", query: "calls MCP" })
    ).toHaveLength(1);
    expect(
      filterComparisonRows(list, { ...shared, lens: "all", query: "image-mcp" })
    ).toEqual([]);
  });
  it("preserves an explicit side, defaults to two distinct clients and shares only relevant filters", () => {
    const names = ["claude-cli", "codex-cli", "gemini-web"];
    expect(compareClients(names)).toEqual(["codex-cli", "claude-cli"]);
    expect(compareClients(names, "claude-cli")).toEqual([
      "claude-cli",
      "codex-cli",
    ]);
    expect(compareClients(names, null, "codex-cli")).toEqual([
      "claude-cli",
      "codex-cli",
    ]);
    expect(compareClients(names, "bad", "gemini-web")).toEqual([
      "codex-cli",
      "gemini-web",
    ]);
    expect(compareClients(names, "gemini-web", "gemini-web")).toEqual([
      "gemini-web",
      "claude-cli",
    ]);
    expect(
      comparisonLink({
        ...shared,
        lens: "status",
        query: "  MCP apps  ",
        category: "interfaces",
      })
    ).toBe(
      "/compare?a=alpha&b=beta&view=status&category=interfaces&q=MCP+apps"
    );
    expect(comparisonLink({ ...shared, lens: "all" }, true)).toBe(
      "/compare.md?a=alpha&b=beta"
    );
  });
});
