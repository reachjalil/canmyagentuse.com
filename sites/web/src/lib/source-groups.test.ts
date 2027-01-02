import type { EvidenceLedgerRecord } from "@canmyagentuse/catalog";
import { describe, it, expect } from "vitest";
import { sourceGroups, sourceView } from "./source-groups";

const doc: EvidenceLedgerRecord = {
  id: "a",
  feature: { slug: "mcp-tools", title: "MCP tools" },
  title: "Tools guide",
  href: "https://example.org/mcp",
  kind: "docs",
  publisher: "Product",
  evidenceType: "documented",
  reviewedAt: "2026-03-30",
  locator: "Tools",
  statements: [
    {
      harness: "first",
      track: "current",
      status: "partial",
      observedAt: "2026-03-30",
    },
    {
      harness: "second",
      track: "earlier",
      status: "no",
      observedAt: "2026-01-10",
    },
  ],
};
const names = new Map([
  ["first", "First Agent"],
  ["second", "Other client"],
]);
const rows: EvidenceLedgerRecord[] = [
  doc,
  {
    ...doc,
    id: "b",
    feature: { slug: "mcp-server-role", title: "Server role" },
    title: "Server guide",
    evidenceType: "inferred",
    reviewedAt: "2026-04-01",
    statements: [{ ...doc.statements[0], harness: "second", status: "yes" }],
  },
  {
    ...doc,
    id: "c",
    href: `${doc.href}#setup`,
    title: "Setup",
    reviewedAt: "2026-04-22",
    statements: [],
  },
];

describe("searchable references", () => {
  it("counts distinct URLs while preserving fragments, uncited records, dates and every citation", () => {
    const groups = sourceGroups(rows, names, {});
    expect(
      groups.map((s) => [s.title, s.reviewedAt, s.records.length, s.citations])
    ).toEqual([
      ["Setup", "2026-04-22", 1, 0],
      ["Server guide", "2026-04-01", 2, 3],
    ]);
    const lines = sourceView(groups[1], names).lines;
    expect(lines.map((l) => l.href)).toEqual([
      "/features/mcp-server-role#cell-second-current",
      "/features/mcp-tools#cell-first-current",
      "/features/mcp-tools#cell-second-earlier",
    ]);
    expect(lines[2].label).toMatch(/Other client.*earlier.*No.*2026-01-10/);
    expect(sourceView(groups[0], names).lines[0].href).toBe(
      "/features/mcp-tools"
    );
  });
  it("prioritizes a matching feature over words split across titles and documents", () => {
    const client = {
      ...doc,
      feature: { slug: "mcp-client-role", title: "MCP client role" },
      locator: "Configure a server",
    };
    const rowsWithClient = [client, rows[1]];
    const found = sourceGroups(rowsWithClient, names, { q: "role server" });
    expect(found[0].records.map((row) => row.feature.slug)).toEqual([
      "mcp-server-role",
    ]);
    expect(
      sourceGroups(rowsWithClient, names, { q: "configure server" })[0]
        .records[0].feature.slug
    ).toBe("mcp-client-role");
  });
  it("requires every selected facet to apply to the same record and the same client", () => {
    expect(
      sourceGroups(rows, names, { q: "server", agent: "first" })
    ).toHaveLength(0);
    expect(
      sourceGroups(rows, names, {
        agent: "second",
        track: "current",
        kind: "documented",
      })
    ).toHaveLength(0);
    expect(
      sourceGroups(rows, names, {
        q: "Other client",
        track: "current",
        publisher: "product",
      })[0]?.citations
    ).toBe(1);
    const match = sourceGroups(rows, names, {
      q: "mcp_tools",
      agent: "second",
      track: "archive",
      kind: "documented",
    });
    expect(match.map((g) => [g.title, g.citations, g.records.length])).toEqual([
      ["Tools guide", 1, 1],
    ]);
    expect(
      sourceGroups(rows, names, { track: "uncited" }).map((g) => g.title)
    ).toEqual(["Setup"]);
    expect(rows[0].statements.length).toBe(2);
  });
});
