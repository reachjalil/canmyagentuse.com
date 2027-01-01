import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { parse } from "yaml";
import { guideBody, comparisonProducts } from "./page-guides";
import {
  markdownPathForPagePath,
  productSchema,
  pageSchema,
  comparisonColumn,
  comparisonChoice,
  comparisonHash,
  comparisonRows,
  comparisonMarkdown,
} from "@canmyagentuse/catalog";

const apps = ["notion", "obsidian", "github", "gitlab"].map((slug) =>
  productSchema.parse(
    JSON.parse(
      readFileSync(
        new URL(`../../../../content/products/en/${slug}.md`, import.meta.url),
        "utf8"
      )
        .split("\n---\n")[0]
        ?.slice(4) ?? ""
    )
  )
);
const columns = apps.map(comparisonColumn);
const fallback = ["notion", "obsidian"];
describe("shared app comparisons", () => {
  it("preserves requested order and only restores a complete, distinct selection", () => {
    const selected = ["github", "notion", "gitlab"];
    expect(
      comparisonChoice(comparisonHash(selected), columns, fallback)
    ).toEqual(selected);
    for (const hash of [
      "",
      "#apps=github",
      "#apps=github,github",
      "#apps=github,missing",
      "#apps=github,notion,gitlab,obsidian,fifth",
      "#apps=github%2Cnotion&apps=gitlab,obsidian",
    ]) {
      expect(comparisonChoice(hash, columns, fallback)).toEqual(fallback);
    }
  });
  it("keeps documented community access, unknowns and tested reads distinct", () => {
    const [notion, obsidian, github] = columns;
    expect(obsidian?.cells.mcp.label).toBe("Community");
    expect(notion?.cells["mcp-apps"].label).toBe("Not verified");
    expect(github?.cells.publicRead.label).toContain("HTTP 200");
    expect(obsidian?.cells.publicRead.label).toBe("Not tested");
    expect(github?.cells.clients.detail).toContain("Codex");
    for (const col of columns)
      for (const { key } of comparisonRows) {
        expect(col.cells[key].label).toBeTruthy();
        expect(col.cells[key].href).toMatch(
          /^\/products\/[a-z0-9-]+(#[-a-z]+)?$/
        );
      }
  });
  it("renders the published comparison order and fails on missing slugs", () => {
    const raw = readFileSync(
      new URL(
        "../../../../content/pages/en/notion-vs-obsidian.md",
        import.meta.url
      ),
      "utf8"
    );
    const page = pageSchema.parse(parse(raw.split("---")[1] ?? ""));
    const body = guideBody(page, "Task guide", apps.toReversed());
    expect(body.startsWith("Task guide")).toBe(true);
    expect(body.indexOf("[Notion]")).toBeGreaterThan(0);
    expect(body.indexOf("[Obsidian]")).toBeGreaterThan(
      body.indexOf("[Notion]")
    );
    expect(() => comparisonProducts(["notion", "missing"], apps)).toThrow(
      /missing/
    );
  });
  it("puts the same evidence in the machine document", () => {
    const md = comparisonMarkdown(columns);
    expect(md).toContain("/products/obsidian.md");
    expect(md).toContain("Community");
    expect(md).toContain("HTTP 200");
    expect(markdownPathForPagePath("/compare-apps")).toBe("/compare-apps.md");
    expect(markdownPathForPagePath("/notion-vs-obsidian")).toBe(
      "/notion-vs-obsidian.md"
    );
  });
});
