import type { CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import type {
  compareProducts,
  checkCatalogCompatibility,
  ProductData,
} from "@canmyagentuse/catalog";
import {
  PRODUCT_ACTIONS,
  PRODUCT_INTERFACES,
} from "@canmyagentuse/catalog/product-filters";
import { COMPARISON_URI, COMPARISON_MIME } from "./metadata";

type ProductRecord = { record: ProductData };
type List = { results: { slug: string }[]; total: number };
type View = {
  title: string;
  description: string;
  links?: { label: string; url: string }[];
};
type Registry = {
  total: number;
  retrieved: string;
  results: { name: string; url: string }[];
  url: string;
};
type Tools = {
  tools: {
    name: string;
    annotations?: { readOnlyHint?: boolean; destructiveHint?: boolean };
    _meta?: { ui?: { resourceUri?: string } };
  }[];
};
type Resource = { contents: { uri: string; mimeType: string; text: string }[] };
type ResponseData = {
  tools: string[];
  views: View[];
  frame?: { html: string; data: CallToolResult };
};
const pair = ["notion", "github"];
const methods = [
  "check_compatibility",
  "compare_products",
  "get_record",
  "search_catalog",
  "search_registry",
];
let sequence = 0;
export async function rpc<T>(
  method: string,
  params: Record<string, unknown>,
  signal: AbortSignal
): Promise<T> {
  const id = ++sequence;
  const reply = await fetch("/mcp", {
    method: "POST",
    signal,
    credentials: "omit",
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
    },
    body: JSON.stringify({ id, jsonrpc: "2.0", method, params }),
  });
  if (!reply.ok) throw Error(`Catalog returned HTTP ${reply.status}.`);
  const response = (await reply.json()) as {
    id?: number;
    result?: T;
    error?: unknown;
  };
  if (response.id !== id || response.error || !response.result)
    throw Error("No MCP result.");
  return response.result;
}
export async function changeFocus(focus: unknown, signal: AbortSignal) {
  const allowed: readonly string[] = [
    ...PRODUCT_ACTIONS,
    ...PRODUCT_INTERFACES,
  ];
  if (typeof focus !== "string" || !allowed.includes(focus))
    throw Error("Unknown comparison.");
  return rpc<CallToolResult>(
    "tools/call",
    { name: "compare_products", arguments: { products: pair, focus } },
    signal
  );
}
export function sources(record: ProductData, ids: string[]) {
  return record.sources
    .filter((s) => ids.includes(s.id))
    .slice(0, 2)
    .map((s) => ({ label: `${s.publisher} · ${s.reviewedAt}`, url: s.href }));
}
export async function runExample(
  index: number,
  signal: AbortSignal
): Promise<ResponseData> {
  const names = new Set<string>();
  const views: View[] = [];
  const call = async <T>(name: string, args: Record<string, unknown>) => {
    names.add(name);
    const res = await rpc<CallToolResult>(
      "tools/call",
      { name, arguments: args },
      signal
    );
    if (res.isError || !res.structuredContent)
      throw Error("Missing catalog evidence.");
    return res.structuredContent as T;
  };
  const locate = async (
    query: string,
    kind: string,
    slug: string,
    filters: Record<string, unknown> = {}
  ) => {
    const hits = await call<List>("search_catalog", {
      query,
      kind,
      ...filters,
    });
    if (!hits.results.some((r) => r.slug === slug))
      throw Error("No matching record.");
  };
  const product = async (slug: string) =>
    (await call<ProductRecord>("get_record", { kind: "product", slug })).record;

  if (index === 0) {
    const list = await call<List>("search_catalog", {
      query: "",
      kind: "product",
      integration: "mcp",
      provenance: "official",
      limit: 2,
    });
    const records = await Promise.all(
      list.results.map((hit) => product(hit.slug))
    );
    for (const record of records) {
      const details = record.integrations.find(
        (i) => i.kind === "mcp" && i.status === "official"
      );
      if (!details) throw Error("No documented integration.");
      views.push({
        title: `${record.title} · Official MCP`,
        description: details.detail,
        links: sources(record, details.sourceIds),
      });
    }
  } else if (index === 1) {
    await locate("Notion", "product", "notion");
    const record = await product("notion");
    const detail = record.actions.find((a) => a.id === "connect-account");
    if (!detail) throw Error("Missing connection step.");
    views.push({
      title: detail.summary,
      description: detail.detail,
      links: sources(record, detail.sourceIds),
    });
  } else if (index === 2) {
    await Promise.all(pair.map((slug) => locate(slug, "product", slug)));
    names.add("compare_products");
    const data = await changeFocus("connect-account", signal);
    if (data.isError || !data.structuredContent) throw Error("No comparison.");
    const result = data.structuredContent as ReturnType<typeof compareProducts>;
    for (const item of result.items) {
      views.push({
        title: item.title,
        description: item.summary ?? item.detail,
        links: item.sources.slice(0, 1).map((s) => ({
          label: `${s.publisher} · ${s.reviewedAt}`,
          url: s.href,
        })),
      });
    }
    try {
      const { contents } = await rpc<Resource>(
        "resources/read",
        { uri: COMPARISON_URI },
        signal
      );
      const widget = contents.find(
        (c) => c.uri === COMPARISON_URI && c.mimeType === COMPARISON_MIME
      );
      if (widget?.text)
        return { tools: [...names], views, frame: { html: widget.text, data } };
    } catch {
      signal.throwIfAborted();
      // Keep text results if a host cannot display the optional component.
    }
  } else if (index === 3) {
    await Promise.all([
      locate("MCP Apps", "feature", "mcp-apps"),
      locate("Codex CLI", "harness", "codex-cli"),
    ]);
    const data = await call<ReturnType<typeof checkCatalogCompatibility>>(
      "check_compatibility",
      { feature: "mcp-apps", harness: "codex-cli", track: "current" }
    );
    const item = data.assessment;
    const note = data.notes.find((n) => item?.noteIds.includes(n.id));
    const status = item?.status ?? "unknown";
    const labels = {
      yes: "Supported",
      partial: "Conditional",
      no: "Unsupported",
      unknown: "Not verified",
      na: "Not applicable",
    };
    views.push({
      title: `Codex CLI · ${labels[status]}`,
      description:
        status === "unknown"
          ? "There is insufficient evidence for interactive MCP Apps in this exact CLI. Support for MCP tools alone does not establish a display surface."
          : (note?.text ??
            "Check the conditions for this exact client and track."),
      links: [
        { label: "MCP Apps evidence", url: data.feature.url },
        { label: "Codex CLI", url: data.harness.url },
      ],
    });
  } else if (index === 4) {
    await locate("GitHub", "product", "github", {
      publicApiWithoutCredentials: true,
    });
    const { publicRead: read } = await product("github");
    if (!read) throw Error("No recorded public check.");
    views.push({
      title: `Public issue · HTTP ${read.status}`,
      description: `${read.result} This check covered one public read. Private repositories and edits require separate authorization.`,
      links: [
        {
          label: `GitHub API · ${String(read.checkedAt).slice(0, 10)}`,
          url: read.url,
        },
        { label: "Test details", url: "/products/github#public-read" },
      ],
    });
  } else if (index === 5 || index === 6) {
    names.add("tools/list");
    const { tools } = await rpc<Tools>("tools/list", {}, signal);
    if (
      tools
        .map((t) => t.name)
        .sort()
        .join() !== methods.join() ||
      tools.some(
        (t) =>
          !t.annotations?.readOnlyHint ||
          t.annotations.destructiveHint !== false
      )
    )
      throw Error("Tool capabilities changed.");
    views.push(
      {
        title:
          index === 5 ? "You authorize your own account" : "No payment tools",
        description:
          index === 5
            ? "The plugin can explain how to connect Notion. It has no action that signs you in or grants access to a workspace."
            : "The plugin can look up purchase requirements. It cannot take payment details or place an order.",
        links: [
          {
            label: index === 5 ? "See Notion setup" : "See plugin limits",
            url:
              index === 5
                ? "/products/notion#connect-account"
                : "/plugin#evidence-and-privacy",
          },
        ],
      },
      {
        title: "Read-only tools returned by the server",
        description: tools.map((t) => t.name).join(", "),
      }
    );
  } else if (index === 7) {
    const slug = "cmau-missing-fixture-493";
    const hit = await call<List>("search_catalog", {
      query: slug,
      kind: "product",
    });
    names.add("get_record");
    const missing = await rpc<CallToolResult>(
      "tools/call",
      { name: "get_record", arguments: { kind: "product", slug } },
      signal
    );
    if (hit.total !== 0 || !missing.isError) throw Error("Fixture changed.");
    views.push({
      title: "Unknown · No matching guide",
      description:
        "The name was absent from the search and no product record was returned. Check the spelling or share a public product URL. A missing entry gives no evidence against support.",
      links: [{ label: "Suggest an app", url: "/submit-app" }],
    });
  } else if (index === 8) {
    const list = await call<Registry>("search_registry", {
      query: "notion",
      limit: 2,
    });
    views.push({
      title: `${list.total} unreviewed registry matches`,
      description: `Names in the ${list.retrieved.slice(0, 10)} snapshot can help you find projects. They do not establish endorsement or compatibility. No listed server was contacted.`,
      links: list.results.map((item) => ({ label: item.name, url: item.url })),
    });
  } else throw Error("Unknown example.");
  if (!views.length) throw Error("No result.");
  return { tools: [...names], views };
}
