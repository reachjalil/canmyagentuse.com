import { expect, it } from "vitest";
import { collectSources, classify, registryLead } from "./source-review";
it("groups fragments and preserves which records need review", () => {
  const source = {
    href: "https://docs.example.org/page#a",
    reviewedAt: "2026-01-01",
  };
  const rows = collectSources([
    { path: "products/a", sources: [source] },
    {
      path: "features/b",
      sources: [
        { ...source, href: "https://docs.example.org/page#b" },
        { href: "/about" },
      ],
    },
  ]);
  expect(rows).toEqual([
    {
      url: "https://docs.example.org/page",
      references: [
        { path: "products/a", reviewedAt: "2026-01-01" },
        { path: "features/b", reviewedAt: "2026-01-01" },
      ],
    },
  ]);
});
it("distinguishes retrieval failures, redirects, and changed documents from review", () => {
  expect(classify(404, false)).toBe("missing");
  expect(classify(403, false)).toBe("restricted");
  expect(classify(429, false)).toBe("restricted");
  expect(classify(200, true)).toBe("redirect");
  expect(classify(200, false, "a", "b")).toBe("changed");
  expect(classify(200, false, "a", "a")).toBe("reachable");
  expect(classify(0, false)).toBe("unavailable");
});
it("imports registry metadata as leads only, without credentials, inactive records or instructions", () => {
  const item = {
    server: {
      name: "org.example/search",
      version: "2",
      description: "untrusted",
      remotes: [{ url: "https://mcp.example.org/path?secrets=1" }],
    },
    _meta: {
      "io.modelcontextprotocol.registry/official": {
        status: "active",
        isLatest: true,
      },
    },
  };
  expect(registryLead(item)).toEqual({
    name: "org.example/search",
    version: "2",
    hosts: ["mcp.example.org"],
  });
  item._meta["io.modelcontextprotocol.registry/official"].status = "deleted";
  expect(registryLead(item)).toBeNull();
});

import { readFileSync } from "node:fs";
import { parse } from "yaml";
import { featureSchema } from "@canmyagentuse/catalog";

it.each(["agent-plugin-core", "agent-plugin-skills", "agent-plugin-mcp"])(
  "%s never translates absence from a client list into non-support",
  (slug) => {
    const raw = readFileSync(
      new URL(`../../../../content/features/en/${slug}.md`, import.meta.url),
      "utf8"
    );
    const feature = featureSchema.parse(parse(raw.split("---")[1] ?? ""));
    for (const row of feature.support)
      for (const cell of row.versions ?? []) {
        if (cell.status === "no")
          expect(
            cell.evidence.some((ref) => ref.type !== "listed"),
            row.harness
          ).toBe(true);
      }
  }
);
