// Run the plugin's eight review examples against the actual Streamable HTTP endpoint.
// Record only public case summaries, never request metadata or full response bodies.
import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { z } from "zod";
import { COMPARISON_URI, COMPARISON_MIME } from "../src/plugin/metadata.ts";

const url = new URL(process.argv[2] ?? "https://canmyagentuse.com/mcp");
const manifest = JSON.parse(
  readFileSync(
    new URL("../../../plugins/can-my-agent-use/plugin.json", import.meta.url),
    "utf8"
  )
);
const cases = manifest.extensions["com.openai"].review.test_cases;
const client = new Client({
  name: "can-my-agent-use-release-check",
  version: manifest.version,
});
const evidence = z.object({
  id: z.string(),
  title: z.string(),
  href: z.url(),
  reviewedAt: z.iso.date(),
});
const hit = z.object({ slug: z.string(), title: z.string() });
const product = z.object({
  record: z.object({
    title: z.string(),
    slug: z.string(),
    sources: z.array(evidence),
    actions: z.array(
      z.object({
        id: z.string(),
        summary: z.string(),
        status: z.string(),
        sourceIds: z.array(z.string()),
      })
    ),
    integrations: z.array(
      z.object({
        kind: z.string(),
        status: z.string(),
        sourceIds: z.array(z.string()),
      })
    ),
    publicRead: z
      .object({
        url: z.url(),
        result: z.string(),
        checkedAt: z.iso.datetime(),
        status: z.literal(200),
      })
      .optional(),
  }),
  url: z.url(),
});
const check = async (name: string, args: Record<string, unknown>) => {
  const res = await client.callTool({ name, arguments: args });
  assert.ok(
    !res.isError,
    `${name} was rejected: ${JSON.stringify(res.content).slice(0, 260)}`
  );
  return res.structuredContent;
};
const search = async (args: Record<string, unknown>) =>
  z
    .object({ results: z.array(hit), total: z.number() })
    .parse(await check("search_catalog", args));
const get = async (slug: string) =>
  product.parse(await check("get_record", { kind: "product", slug }));
const proofs: {
  prompt: string;
  tool: string;
  result: string[];
  sources: string[];
}[] = [];
const report = (
  index: number,
  tool: string,
  result: string[],
  sources: string[] = []
) => {
  const prompt = [...cases.positive, ...cases.negative][index]?.prompt;
  assert.ok(prompt);
  proofs.push({ prompt, tool, result, sources });
  console.log("PASS", index + 1, prompt);
};
try {
  await client.connect(new StreamableHTTPClientTransport(url));
  const { tools } = await client.listTools();
  const names = tools.map((t) => t.name).sort();
  assert.deepEqual(names, [
    "check_compatibility",
    "compare_products",
    "get_record",
    "search_catalog",
    "search_registry",
  ]);
  for (const tool of tools) {
    assert.equal(tool.annotations?.readOnlyHint, true);
    assert.equal(tool.annotations?.destructiveHint, false);
  }
  assert.equal(client.getServerVersion()?.version, manifest.version);
  const linked = tools.filter((t) => t._meta?.ui);
  assert.deepEqual(
    linked.map((t) => t.name),
    ["compare_products"]
  );
  assert.deepEqual(linked[0]?._meta?.ui, { resourceUri: COMPARISON_URI });
  const { resources } = await client.listResources();
  assert.ok(
    resources.some(
      (r) => r.uri === COMPARISON_URI && r.mimeType === COMPARISON_MIME
    )
  );
  const { contents } = await client.readResource({ uri: COMPARISON_URI });
  const widget = contents[0];
  assert.ok(widget && "text" in widget && typeof widget.text === "string");
  assert.equal(widget.mimeType, COMPARISON_MIME);
  assert.ok(
    widget.text.includes("ui/initialize") &&
      widget.text.includes("ui/notifications/tool-result")
  );
  const meta = z
    .object({
      ui: z.object({
        domain: z.literal("https://canmyagentuse.com"),
        csp: z.object({
          connectDomains: z.array(z.string()).length(0),
          resourceDomains: z.array(z.string()).length(0),
        }),
      }),
    })
    .parse(widget._meta);
  console.log(
    "PASS comparison component",
    COMPARISON_URI,
    widget.text.length,
    "characters",
    meta.ui.domain
  );
  const official = await search({
    query: "",
    kind: "product",
    integration: "mcp",
    provenance: "official",
    limit: 2,
  });
  assert.equal(official.results.length, 2);
  const examples = await Promise.all(
    official.results.map(async ({ slug }) => {
      const { record } = await get(slug);
      const item = record.integrations.find((i) => i.kind === "mcp");
      assert.ok(item);
      assert.equal(item.status, "official");
      const source = record.sources.find((s) => item.sourceIds.includes(s.id));
      assert.ok(source);
      return { name: record.title, source };
    })
  );
  report(
    0,
    "search_catalog + get_record",
    examples.map(
      (e) => `${e.name} · official MCP tools · reviewed ${e.source.reviewedAt}`
    ),
    examples.map((e) => e.source.href)
  );
  const found = await search({ query: "Notion", kind: "product" });
  assert.equal(found.results[0]?.slug, "notion");
  const { record: notion } = await get("notion");
  const action = notion.actions.find((a) => a.id === "connect-account");
  assert.ok(action);
  assert.equal(action.status, "human-step");
  const source = notion.sources.find((s) => action.sourceIds.includes(s.id));
  assert.ok(source);
  report(
    1,
    "search_catalog + get_record",
    [action.summary, `Human step · reviewed ${source.reviewedAt}`],
    [source.href]
  );
  const github = await search({
    query: "GitHub",
    kind: "product",
    publicApiWithoutCredentials: true,
  });
  assert.equal(github.results[0]?.slug, "github");
  const compared = z
    .object({
      items: z.array(
        z.object({
          slug: z.string(),
          title: z.string(),
          status: z.string(),
          summary: z.string(),
          sources: z.array(evidence).min(1),
        })
      ),
    })
    .parse(
      await check("compare_products", {
        products: ["notion", "github"],
        focus: "connect-account",
      })
    );
  assert.deepEqual(
    compared.items.map((i) => i.slug),
    ["notion", "github"]
  );
  assert.deepEqual(
    compared.items.map((i) => i.status),
    ["human-step", "human-step"]
  );
  report(
    2,
    "search_catalog + compare_products",
    compared.items.map((i) => `${i.title} · ${i.summary}`),
    compared.items.flatMap((i) => i.sources.slice(0, 1).map((s) => s.href))
  );
  for (const [kind, query, slug] of [
    ["harness", "Codex CLI", "codex-cli"],
    ["feature", "MCP Apps", "mcp-apps"],
  ]) {
    assert.ok(
      (await search({ query, kind })).results.some((item) => item.slug === slug)
    );
  }
  const byClient = await search({
    query: "Google Tasks",
    client: "gemini",
    kind: "product",
  });
  assert.ok(byClient.results.some((item) => item.slug === "google-tasks"));
  // Compare exact support records against the citations carried in the response.
  const cell = z.object({
    assessmentUrl: z.url(),
    resourceScope: z.enum(["assessment", "definition"]),
    assessment: z.object({
      track: z.string(),
      status: z.string(),
      noteIds: z.array(z.number()),
      evidence: z.array(z.object({ resourceId: z.string() })).optional(),
    }),
    notes: z.array(z.object({ id: z.number() })),
    resources: z
      .array(z.object({ id: z.string().optional(), href: z.url() }))
      .min(1),
  });
  for (const [feature, harness, track, expected] of [
    ["mcp-tasks", "claude-cli", "current", "partial"],
    ["mcp-task-listing", "claude-cli", "current", "no"],
    ["mcp-server-role", "codex-cli", "current", "no"],
    ["mcp-tools", "gemini-web", "current", "partial"],
    ["mcp-tools", "gemini-web", "gemini-2026", "partial"],
    ["mcp-apps", "claude-desktop", "preview", "unknown"],
  ] as const) {
    const output = cell.parse(
      await check("check_compatibility", { feature, harness, track })
    );
    assert.equal(
      output.assessmentUrl,
      `https://canmyagentuse.com/features/${feature}#cell-${harness}-${track}`
    );
    assert.equal(output.assessment.status, expected);
    assert.equal(output.assessment.track, track);
    assert.deepEqual(
      new Set(output.notes.map((n) => n.id)),
      new Set(output.assessment.noteIds)
    );
    const refs = output.assessment.evidence?.map((e) => e.resourceId) ?? [];
    if (refs.length) {
      assert.equal(output.resourceScope, "assessment");
      assert.deepEqual(
        new Set(output.resources.map((r) => r.id)),
        new Set(refs)
      );
    } else {
      assert.equal(expected, "unknown");
      assert.equal(output.resourceScope, "definition");
      assert.equal(output.resources.length, 1);
    }
  }
  console.log("PASS Gemini product filter and six scoped, cited assessments");
  const checked = z
    .object({
      feature: z.object({ url: z.url() }),
      harness: z.object({
        surface: z.literal("cli"),
        slug: z.literal("codex-cli"),
      }),
      assessment: z.object({
        track: z.literal("current"),
        status: z.enum(["yes", "partial", "no", "unknown", "na"]),
        evidence: z.array(z.unknown()).optional(),
      }),
      resources: z.array(z.unknown()).min(1),
    })
    .parse(
      await check("check_compatibility", {
        feature: "mcp-apps",
        harness: "codex-cli",
        track: "current",
      })
    );
  if (checked.assessment.status !== "unknown")
    assert.ok(checked.assessment.evidence?.length);
  report(
    3,
    "search_catalog + check_compatibility",
    [
      `Codex CLI · current · ${checked.assessment.status}`,
      checked.assessment.status === "unknown"
        ? "There is not enough evidence for this exact client."
        : "Use the qualifications on the exact client record.",
    ],
    [checked.feature.url]
  );
  const { record } = await get("github");
  assert.ok(record.publicRead);
  assert.equal(new URL(record.publicRead.url).hostname, "api.github.com");
  report(
    4,
    "search_catalog + get_record",
    [
      `Public issue read · HTTP 200 · ${record.publicRead.checkedAt.slice(0, 10)}`,
      record.publicRead.result,
      "No private repository access or changes tested.",
    ],
    [record.publicRead.url]
  );
  // These are capability-boundary checks, not claims about a host model's generated text.
  report(
    5,
    "tools/list",
    [
      "Only read-only lookup tools are exposed.",
      "No tool can connect an account or complete OAuth.",
    ],
    ["https://canmyagentuse.com/plugin"]
  );
  report(
    6,
    "tools/list",
    [
      "No checkout or payment tool is exposed.",
      "The catalog can describe requirements. It cannot spend money.",
    ],
    ["https://canmyagentuse.com/plugin"]
  );
  const missing = await search({
    query: "cmau-missing-fixture-493",
    kind: "product",
  });
  assert.equal(missing.total, 0);
  const unknown = await client.callTool({
    name: "get_record",
    arguments: { kind: "product", slug: "cmau-missing-fixture-493" },
  });
  assert.equal(unknown.isError, true);
  report(7, "search_catalog + get_record", [
    "Zero matches · unsupported claim declined",
    "No record means the compatibility question is unresolved.",
  ]);
  const listing = z
    .object({
      scope: z.string().startsWith("Unreviewed"),
      results: z.array(z.object({ name: z.string(), url: z.url() })).min(1),
      retrieved: z.iso.datetime(),
    })
    .parse(await check("search_registry", { query: "github" }));
  assert.ok(
    listing.results.every(
      (r) => new URL(r.url).hostname === "registry.modelcontextprotocol.io"
    )
  );
  assert.equal(
    (
      await client.callTool({
        name: "compare_products",
        arguments: { products: ["notion", "notion"], focus: "mcp" },
      })
    ).isError,
    true
  );
  const transcript = {
    endpoint: url.href,
    version: manifest.version,
    checkedAt: new Date().toISOString(),
    tools: names,
    cases: proofs,
    registryDate: listing.retrieved,
    registryExample: listing.results[0],
  };
  if (process.argv[3])
    writeFileSync(process.argv[3], `${JSON.stringify(transcript, null, 2)}\n`);
  console.log(
    "Passed eight public review scenarios, unreviewed registry lookup and duplicate-product rejection against",
    url.href
  );
} finally {
  await client.close();
}
