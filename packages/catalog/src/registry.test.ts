import { expect, it } from "vitest";
import {
  registryBucket,
  registryBuckets,
  registrySearch,
  type RegistryRow,
} from "./registry.ts";
const rows: RegistryRow[] = [
  ["io.github.example/test-mcp", "1.0", "2026-11-01", 0],
  ["com.demo/testing", "2.0", "2026-12-01", 1],
  ["io.github.another/github-mcp-server", "0.1", "2026-10-01", 2],
];
it("builds a bounded local lookup for multi-word prefixes and exact identifiers", () => {
  for (const query of [
    "test MCP",
    "Example test",
    "io.github.example/test-mcp",
  ]) {
    expect(registryBuckets(rows[0]?.[0] ?? "")).toContain(
      registryBucket(query)
    );
    expect(registrySearch(rows, query).results[0]?.name).toBe(
      "io.github.example/test-mcp"
    );
  }
  expect(registrySearch(rows, "github").total).toBe(1);
  expect(() => registryBucket("MCP server")).toThrow();
});
it("paginates unreviewed records without promoting them to verified guides", () => {
  const page = registrySearch(rows, "test", false, 0, 1);
  expect(page.nextOffset).toBe(1);
  expect(page.results[0]?.url).toBe(
    "https://registry.modelcontextprotocol.io/v0.1/servers/io.github.example%2Ftest-mcp/versions/1.0"
  );
  expect(page.results[0]).not.toHaveProperty("status");
  expect(registrySearch(rows, "test", true).results[0]?.name).toBe(
    "com.demo/testing"
  );
  expect(registrySearch(rows, "missing").total).toBe(0);
});
