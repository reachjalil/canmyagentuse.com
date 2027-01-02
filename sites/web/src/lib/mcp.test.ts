import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  checkCatalogCompatibility,
  featureSchema,
  harnessSchema,
  productSchema,
  searchMcpCatalog,
} from "@canmyagentuse/catalog";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";
import { handleCatalogMcp, type McpCatalogSource } from "./mcp";

function entry(path: string) {
  const raw = readFileSync(
    new URL(`../../../../content/${path}`, import.meta.url),
    "utf8"
  );
  return parse(raw.split("---")[1] ?? "");
}
const feature = featureSchema.parse(entry("features/en/mcp-apps.md"));
const harnesses = feature.support.map((row) =>
  harnessSchema.parse(entry(`harnesses/en/${row.harness}.md`))
);
it("returns only the selected client's current numeric rules with matching citations", () => {
  const guide = featureSchema.parse(entry("features/en/upload-limits.md"));
  const client = harnessSchema.parse(entry("harnesses/en/chatgpt-web.md"));
  const catalog = {
    features: [guide],
    harnesses: guide.support.map((row) =>
      harnessSchema.parse(entry(`harnesses/en/${row.harness}.md`))
    ),
    specifications: [],
    products: [],
  };
  const answer = checkCatalogCompatibility(
    catalog,
    guide.slug,
    client.slug,
    "current",
    "assessment"
  );
  expect(
    answer.uploadLimits?.find((r) => r.formats.includes("csv"))
  ).toMatchObject({ approximate: true, maxMB: 50 });
  expect(
    answer.uploadLimits?.find((r) => r.formats.includes("pdf"))
  ).toMatchObject({ maxMB: 512 });
  for (const rule of answer.uploadLimits ?? []) {
    expect(rule.harness).toEqual(client.slug);
    expect(
      answer.resources.some((r) => "id" in r && r.id === rule.resourceId)
    ).toBe(true);
  }
  expect(
    checkCatalogCompatibility(
      catalog,
      guide.slug,
      client.slug,
      "preview",
      "assessment"
    ).uploadLimits
  ).toBeUndefined();
});
const firstHarness = harnesses[0];
assert.ok(firstHarness);
const source: McpCatalogSource = {
  catalog: {
    products: [
      productSchema.parse(entry("products/en/notion.md")),
      productSchema.parse(entry("products/en/github.md")),
    ],
    features: [feature],
    harnesses,
    specifications: [],
  },
  body: () => "A published record body.",
  registry: async () => ({
    retrieved: "2027-01-01T00:00:00.000Z",
    items: [["org.example/notion-mcp", "1.0", "2026-12-15", 1]],
  }),
};
async function rpc(method: string, params = {}, id: number | undefined = 1) {
  const response = await handleCatalogMcp(
    new Request("https://canmyagentuse.com/mcp", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        accept: "application/json, text/event-stream",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        ...(id === undefined ? {} : { id }),
        method,
        params,
      }),
    }),
    async () => source
  );
  return {
    json: async () =>
      (await response.json()) as {
        result: {
          serverInfo: { name: string };
          tools: {
            name: string;
            annotations: Record<string, boolean>;
            _meta?: { ui?: { resourceUri?: string } };
          }[];
          resources: { uri: string; mimeType: string }[];
          contents: {
            uri: string;
            mimeType: string;
            text: string;
            _meta?: Record<string, unknown>;
          }[];
          isError?: boolean;
          content: { type: "text"; text: string }[];
          structuredContent: {
            assessmentUrl: string;
            resourceScope: "definition" | "assessment";
            notes: { id: number; text: string }[];
            resources: { href: string; id?: string }[];
            results: { slug: string }[];
            record: Record<string, unknown>;
            assessment: { status: string };
          };
        };
        error?: unknown;
      },
  };
}
describe("public catalog MCP", () => {
  it("initializes and discovers only annotated read-only tools", async () => {
    const initialized = await (
      await rpc("initialize", {
        protocolVersion: "2025-11-25",
        capabilities: {},
        clientInfo: { name: "test", version: "1" },
      })
    ).json();
    expect(initialized.result.serverInfo.name).toBe("can-my-agent-use");
    const listed = await (await rpc("tools/list")).json();
    expect(
      listed.result.tools.map((tool: { name: string }) => tool.name)
    ).toEqual([
      "search_catalog",
      "get_record",
      "check_compatibility",
      "compare_products",
      "search_registry",
    ]);
    for (const tool of listed.result.tools)
      expect(tool.annotations).toMatchObject({
        readOnlyHint: true,
        destructiveHint: false,
      });
  });
  it("only renders the final comparison in a self-contained MCP App", async () => {
    const {
      result: { tools },
    } = await (await rpc("tools/list")).json();
    const linked = tools.filter((t) => t._meta?.ui?.resourceUri);
    expect(linked.map((t) => t.name)).toEqual(["compare_products"]);
    const uri = linked[0]?._meta?.ui?.resourceUri;
    expect(uri).toMatch(/^ui:\/\/can-my-agent-use\/comparison-v[0-9]+\.html$/);
    const {
      result: { resources },
    } = await (await rpc("resources/list")).json();
    expect(resources).toContainEqual(
      expect.objectContaining({ uri, mimeType: "text/html;profile=mcp-app" })
    );
    const {
      result: { contents },
    } = await (await rpc("resources/read", { uri })).json();
    expect(contents).toHaveLength(1);
    const widget = contents[0];
    assert.ok(widget);
    expect(widget.uri).toBe(uri);
    expect(widget.mimeType).toBe("text/html;profile=mcp-app");
    expect(widget._meta).toMatchObject({
      ui: {
        domain: "https://canmyagentuse.com",
        csp: { connectDomains: [], resourceDomains: [] },
      },
    });
    expect(widget.text).toContain("ui/initialize");
    expect(widget.text).toContain("ui/notifications/tool-result");
    expect(widget.text).not.toMatch(
      /<(script|link|iframe)\b[^>]+(?:src|href)\s*=/i
    );
    expect(widget.text).toContain("<title>Compare app access</title>");
  });
  it("keeps unreviewed registry listings separate from assessed products", async () => {
    const response = await (
      await rpc("tools/call", {
        name: "search_registry",
        arguments: { query: "notion" },
      })
    ).json();
    expect(response.result.structuredContent).toMatchObject({
      retrieved: "2027-01-01T00:00:00.000Z",
      total: 1,
      results: [{ name: "org.example/notion-mcp", version: "1.0" }],
    });
    expect(response.result.structuredContent.results[0]).not.toHaveProperty(
      "status"
    );
    const vague = await (
      await rpc("tools/call", {
        name: "search_registry",
        arguments: { query: "MCP" },
      })
    ).json();
    expect(vague.result.isError).toBe(true);
  });
  it("searches real records and pages without crossing kind boundaries", async () => {
    const response = await (
      await rpc("tools/call", {
        name: "search_catalog",
        arguments: { query: "Notion", kind: "product" },
      })
    ).json();
    expect(response.result.structuredContent.results[0].slug).toBe("notion");
    const first = searchMcpCatalog(source.catalog, "", "harness", 1, 0);
    const second = searchMcpCatalog(source.catalog, "", "harness", 1, 1);
    expect(first.nextOffset).toBe(1);
    expect(first.results[0]?.slug).not.toBe(second.results[0]?.slug);
    expect(first.results.every((hit) => hit.kind === "harness")).toBe(true);
  });
  it("restricts agent examples to the selected client", async () => {
    const result = await (
      await rpc("tools/call", {
        name: "search_catalog",
        arguments: { query: "", client: "claude-code" },
      })
    ).json();
    expect(
      result.result.structuredContent.results
        .map((item: { slug: string }) => item.slug)
        .sort()
    ).toEqual(["github", "notion"]);
    const publicRead = await (
      await rpc("tools/call", {
        name: "search_catalog",
        arguments: {
          query: "",
          client: "claude-code",
          publicApiWithoutCredentials: true,
        },
      })
    ).json();
    expect(
      publicRead.result.structuredContent.results.map((item) => item.slug)
    ).toEqual(["github"]);
    const both = await (
      await rpc("tools/call", {
        name: "search_catalog",
        arguments: {
          query: "",
          client: "chatgpt",
          publicApiWithoutCredentials: false,
        },
      })
    ).json();
    expect(
      both.result.structuredContent.results.map(
        (item: { slug: string }) => item.slug
      )
    ).toEqual(["notion"]);
  });
  it("filters search results by unauthenticated capabilities", async () => {
    const withPublicApi = await (
      await rpc("tools/call", {
        name: "search_catalog",
        arguments: {
          kind: "product",
          query: "",
          publicApiWithoutCredentials: true,
        },
      })
    ).json();
    const publicApiSlugs = withPublicApi.result.structuredContent.results.map(
      (r: { slug: string }) => r.slug
    );
    expect(publicApiSlugs).toContain("github");
    expect(publicApiSlugs).not.toContain("notion");

    const withoutAccount = await (
      await rpc("tools/call", {
        name: "search_catalog",
        arguments: { kind: "product", query: "", usefulWithoutAccount: false },
      })
    ).json();
    const withoutAccountSlugs =
      withoutAccount.result.structuredContent.results.map(
        (r: { slug: string }) => r.slug
      );
    expect(withoutAccountSlugs).toContain("notion");
    expect(withoutAccountSlugs).not.toContain("github");
  });
  it("compares a single action with only its own dated sources and preserves order", async () => {
    const response = await (
      await rpc("tools/call", {
        name: "compare_products",
        arguments: { products: ["github", "notion"], focus: "connect-account" },
      })
    ).json();
    const answer = response.result.structuredContent as unknown as {
      items: {
        slug: string;
        status: string;
        sources: { id: string; reviewedAt: string; href: string }[];
      }[];
    };
    expect(answer.items.map((p) => p.slug)).toEqual(["github", "notion"]);
    for (const item of answer.items) {
      const data = source.catalog.products.find((p) => p.slug === item.slug);
      assert.ok(data);
      const action = data.actions.find((a) => a.id === "connect-account");
      assert.ok(action);
      expect(item.status).toBe(action.status);
      expect(item.sources).toEqual(
        data.sources.filter((s) => action.sourceIds.includes(s.id))
      );
    }
  });
  it("rejects duplicate and missing comparison targets without guessing", async () => {
    for (const products of [
      ["notion", "notion"],
      ["notion", "missing"],
      ["github"],
    ]) {
      const response = await (
        await rpc("tools/call", {
          name: "compare_products",
          arguments: { products, focus: "api" },
        })
      ).json();
      expect(response.result.isError).toBe(true);
    }
  });
  it("filters by verified interface and provenance without mixing in harnesses", async () => {
    const response = await (
      await rpc("tools/call", {
        name: "search_catalog",
        arguments: {
          query: "",
          integration: "mcp-apps",
          provenance: "official",
        },
      })
    ).json();
    expect(response.result.structuredContent.results).toEqual([]);
    const result = await (
      await rpc("tools/call", {
        name: "search_catalog",
        arguments: { query: "", integration: "api", provenance: "official" },
      })
    ).json();
    expect(result.result.structuredContent.results.map((r) => r.slug)).toEqual([
      "github",
      "notion",
    ]);
  });
  it("returns complete records and canonical citations", async () => {
    const response = await (
      await rpc("tools/call", {
        name: "get_record",
        arguments: { kind: "product", slug: "notion" },
      })
    ).json();
    expect(response.result.structuredContent).toMatchObject({
      body: "A published record body.",
      url: "https://canmyagentuse.com/products/notion",
    });
    expect(response.result.structuredContent.record).toHaveProperty("actions");
  });
  it("preserves the authored assessment and referenced sources", async () => {
    const row = feature.support.find((item) =>
      item.versions?.some((version) => version.track === "current")
    );
    assert.ok(row);
    const checked = checkCatalogCompatibility(
      source.catalog,
      feature.slug,
      row.harness
    );
    const authored = row.versions?.find(
      (version) => version.track === "current"
    );
    assert.ok(authored);
    expect(checked.assessment?.status).toBe(authored.status);
    expect(checked.assessment?.evidence).toEqual(authored.evidence);
    expect(checked.resources).toEqual(feature.resources);
    const response = await (
      await rpc("tools/call", {
        name: "check_compatibility",
        arguments: { feature: feature.slug, harness: row.harness },
      })
    ).json();
    expect(response.result.structuredContent.assessment.status).toBe(
      authored.status
    );
  });
  it("returns only the cited resources and notes of the exact client assessment", async () => {
    const args = {
      feature: feature.slug,
      harness: "claude-desktop",
      track: "current",
    };
    const out = (
      await (
        await rpc("tools/call", {
          name: "check_compatibility",
          arguments: args,
        })
      ).json()
    ).result;
    const version = feature.support
      .find((r) => r.harness === args.harness)
      ?.versions?.find((v) => v.track === args.track);
    assert.ok(version?.evidence?.length);
    const ids = version.evidence.map((e) => e.resourceId);
    expect(out.structuredContent.resources).toEqual(
      feature.resources.filter((r) => r.id && ids.includes(r.id))
    );
    expect(out.structuredContent.notes).toEqual(
      feature.notes.filter((n) => version.noteIds.includes(n.id))
    );
    expect(out.structuredContent.resourceScope).toBe("assessment");
    expect(out.structuredContent.assessmentUrl).toBe(
      "https://canmyagentuse.com/features/mcp-apps#cell-claude-desktop-current"
    );
    expect(JSON.parse(out.content[0].text)).toEqual(out.structuredContent);
  });
  it("gives an unknown track only definition context without borrowing another assessment", async () => {
    const args = {
      feature: feature.slug,
      harness: "claude-desktop",
      track: "preview",
    };
    const out = (
      await (
        await rpc("tools/call", {
          name: "check_compatibility",
          arguments: args,
        })
      ).json()
    ).result.structuredContent;
    expect(out.assessment.status).toBe("unknown");
    expect(out.notes).toEqual([]);
    expect(out.resourceScope).toBe("definition");
    expect(out.resources).toHaveLength(1);
    expect(out.resources[0].href).toBe(feature.specification?.canonicalUrl);
    expect(out.assessmentUrl).toContain("#cell-claude-desktop-preview");
  });
  it("keeps missing evidence unknown and rejects unknown tracks and slugs", async () => {
    const empty = {
      ...source.catalog,
      features: [{ ...feature, support: [] }],
    };
    expect(
      checkCatalogCompatibility(empty, feature.slug, firstHarness.slug)
        .assessment?.status
    ).toBe("unknown");
    expect(() =>
      checkCatalogCompatibility(
        empty,
        feature.slug,
        firstHarness.slug,
        "invented"
      )
    ).toThrow("Unknown track");
    const missing = await (
      await rpc("tools/call", {
        name: "check_compatibility",
        arguments: { feature: "made-up", harness: firstHarness.slug },
      })
    ).json();
    expect(missing.result.isError).toBe(true);
  });
  it("rejects invalid arguments, missing records, and broad family claims", async () => {
    const invalid = await (
      await rpc("tools/call", {
        name: "search_catalog",
        arguments: { query: "x", limit: 1000 },
      })
    ).json();
    expect(invalid.result?.isError || invalid.error).toBeTruthy();
    const missing = await (
      await rpc("tools/call", {
        name: "get_record",
        arguments: { kind: "product", slug: "made-up" },
      })
    ).json();
    expect(missing.result.isError).toBe(true);
    const family = {
      ...source.catalog,
      features: [{ ...feature, capabilityKind: "family" as const }],
    };
    expect(() =>
      checkCatalogCompatibility(family, feature.slug, firstHarness.slug)
    ).toThrow("capability family");
  });
  it("handles malformed JSON, method rejection, CORS, and bounded requests", async () => {
    const load = async () => source;
    expect(
      (
        await handleCatalogMcp(
          new Request("https://canmyagentuse.com/mcp"),
          load
        )
      ).status
    ).toBe(405);
    const options = await handleCatalogMcp(
      new Request("https://canmyagentuse.com/mcp", { method: "OPTIONS" }),
      load
    );
    expect(options.status).toBe(204);
    const denied = await handleCatalogMcp(
      new Request("https://canmyagentuse.com/mcp", {
        method: "POST",
        headers: { origin: "https://untrusted.example" },
      }),
      load
    );
    expect(denied.status).toBe(403);
    expect(options.headers.get("access-control-allow-methods")).toContain(
      "POST"
    );
    const bad = await handleCatalogMcp(
      new Request("https://canmyagentuse.com/mcp", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          accept: "application/json, text/event-stream",
        },
        body: "{",
      }),
      load
    );
    expect(bad.status).toBe(400);
    const huge = await handleCatalogMcp(
      new Request("https://canmyagentuse.com/mcp", {
        method: "POST",
        body: "x".repeat(65537),
      }),
      load
    );
    expect(huge.status).toBe(413);
  });
});
