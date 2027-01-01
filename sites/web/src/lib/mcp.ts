import {
  absoluteUrl,
  CATALOG_EVIDENCE_POLICY,
  checkCatalogCompatibility,
  compareProducts,
  registryPath,
  registrySearch,
  type RegistryPartition,
  PRODUCT_ACTIONS,
  PRODUCT_INTERFACES,
  PRODUCT_CLIENTS,
  type McpCatalog,
  type SearchKind,
  searchMcpCatalog,
} from "@canmyagentuse/catalog";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { z } from "zod";
import comparisonHTML from "virtual:comparison-app";
import {
  PLUGIN_VERSION,
  COMPARISON_URI,
  COMPARISON_MIME,
} from "../plugin/metadata";

export interface McpCatalogSource {
  catalog: McpCatalog;
  registry: (path: string) => Promise<RegistryPartition>;
  body: (kind: SearchKind, slug: string) => string;
}
const kinds = z.enum(["product", "feature", "harness", "specification"]);
const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  .max(120);
const annotations = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
};
const directories = {
  product: "products",
  feature: "features",
  harness: "harnesses",
  specification: "specs",
};
const collections = {
  product: "products",
  feature: "features",
  harness: "harnesses",
  specification: "specifications",
} as const;
function result(data: Record<string, unknown>) {
  return {
    content: [{ type: "text" as const, text: JSON.stringify(data) }],
    structuredContent: JSON.parse(JSON.stringify(data)) as Record<
      string,
      unknown
    >,
  };
}

export function createCatalogMcpServer(source: McpCatalogSource) {
  const server = new McpServer(
    { name: "can-my-agent-use", version: PLUGIN_VERSION },
    { instructions: CATALOG_EVIDENCE_POLICY }
  );
  server.registerResource(
    "App comparison",
    COMPARISON_URI,
    {
      title: "Compare app access",
      description:
        "Compare account requirements or connection methods with dates and source links.",
      mimeType: COMPARISON_MIME,
    },
    async () => ({
      contents: [
        {
          uri: COMPARISON_URI,
          mimeType: COMPARISON_MIME,
          text: comparisonHTML,
          _meta: {
            ui: {
              domain: "https://canmyagentuse.com",
              prefersBorder: true,
              csp: { connectDomains: [], resourceDomains: [] },
            },
            "openai/widgetDescription":
              "Side-by-side app access with expandable conditions and dated sources.",
          },
        },
      ],
    })
  );
  server.registerTool(
    "search_catalog",
    {
      title: "Search Can My Agent Use",
      description:
        "Find services, agent capabilities, exact web/desktop/CLI harnesses, and specifications in the published evidence catalog. Returns ranked records and canonical URLs. Use concise terms such as 'MCP Apps', 'Codex', or 'Notion'; fetch records before making support claims. Empty query browses the catalog.",
      inputSchema: {
        query: z.string().trim().max(200),
        kind: kinds.optional(),
        client: z
          .enum(PRODUCT_CLIENTS)
          .optional()
          .describe(
            "Products with a sourced example for this client. Missing examples are unreviewed. Use get_record for setup, limits, prompt and sources."
          ),
        integration: z
          .enum(PRODUCT_INTERFACES)
          .optional()
          .describe(
            "Products with this documented interface. MCP tools and MCP Apps are distinct."
          ),
        provenance: z
          .enum(["official", "community"])
          .optional()
          .describe(
            "Restrict product integrations to this provenance. Combine with integration to match the same interface."
          ),
        usefulWithoutAccount: z
          .boolean()
          .optional()
          .describe(
            "Filter to products where an agent can perform useful work before creating an account or authenticating."
          ),
        publicApiWithoutCredentials: z
          .boolean()
          .optional()
          .describe(
            "Filter to products offering public API endpoints without credentials."
          ),
        limit: z.number().int().min(1).max(25).default(10),
        offset: z.number().int().min(0).max(10000).default(0),
      },
      annotations,
    },
    async ({
      query,
      kind,
      client,
      integration,
      provenance,
      usefulWithoutAccount,
      publicApiWithoutCredentials,
      limit,
      offset,
    }) =>
      result(
        searchMcpCatalog(source.catalog, query, kind, limit, offset, {
          client,
          integration,
          provenance,
          usefulWithoutAccount,
          publicApiWithoutCredentials,
        })
      )
  );
  server.registerTool(
    "get_record",
    {
      title: "Get an evidence record",
      description:
        "Read a complete product, feature, harness, or specification record by exact slug from search_catalog. Includes narrative, primary sources, dates, and qualifications. Product records distinguish signup, connection, purchase, and useful work; documentation is not a live account test.",
      inputSchema: { kind: kinds, slug },
      annotations,
    },
    async ({ kind, slug: recordSlug }) => {
      const record = source.catalog[collections[kind]].find(
        (item) => item.slug === recordSlug
      );
      if (!record)
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: "Record not found. Use search_catalog for exact identifiers.",
            },
          ],
        };
      const path = `/${directories[kind]}/${recordSlug}`;
      return result({
        evidencePolicy: CATALOG_EVIDENCE_POLICY,
        record,
        body: source.body(kind, recordSlug),
        url: absoluteUrl(path),
        markdown: absoluteUrl(`${path}.md`),
      });
    }
  );
  server.registerTool(
    "check_compatibility",
    {
      title: "Check exact agent compatibility",
      description:
        "Check one atomic feature against an exact agent harness and release track. Returns the status, conditions, dates and assessmentUrl for this exact track. A resourceScope of definition provides background only and supplies no support evidence. Does not inspect installed tools or your account. Unknown is not unsupported. Resolve slugs with search_catalog first.",
      inputSchema: {
        feature: slug,
        harness: slug,
        track: z.string().min(1).max(80).default("current"),
      },
      annotations,
    },
    async ({ feature, harness, track }) => {
      try {
        return result(
          checkCatalogCompatibility(
            source.catalog,
            feature,
            harness,
            track,
            "assessment"
          )
        );
      } catch (error) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text:
                error instanceof Error
                  ? error.message
                  : "Unable to check compatibility.",
            },
          ],
        };
      }
    }
  );
  server.registerTool(
    "compare_products",
    {
      title: "Compare product evidence",
      description:
        "Compare one action or interface across two to four distinct services. Returns the exact finding and the dated sources for that finding in input order. Use product slugs from search_catalog. No accounts are accessed.",
      inputSchema: {
        products: z.array(slug).min(2).max(4),
        focus: z.enum([...PRODUCT_ACTIONS, ...PRODUCT_INTERFACES]),
      },
      annotations,
      _meta: {
        ui: { resourceUri: COMPARISON_URI },
        "openai/toolInvocation/invoking": "Comparing access",
        "openai/toolInvocation/invoked": "Compared access",
      },
    },
    async ({ products, focus }) => {
      try {
        return result(compareProducts(source.catalog, products, focus));
      } catch (error) {
        return {
          isError: true,
          content: [
            {
              type: "text" as const,
              text:
                error instanceof Error
                  ? error.message
                  : "Unable to compare products.",
            },
          ],
        };
      }
    }
  );
  server.registerTool(
    "search_registry",
    {
      title: "Find unreviewed MCP Registry listings",
      description:
        "Search a dated local copy of public MCP Registry names by word prefix or exact namespace/name. Use for discovery only. A listing does not prove official status or compatibility. Use search_catalog for reviewed guides. No individual MCP servers are contacted.",
      inputSchema: {
        query: z.string().trim().min(2).max(256),
        httpsOnly: z
          .boolean()
          .default(false)
          .describe(
            "Restrict to listings declaring a fixed HTTPS remote host. Availability has not been checked."
          ),
        limit: z.number().int().min(1).max(25).default(10),
        offset: z.number().int().min(0).max(200000).default(0),
      },
      annotations,
    },
    async ({ query, httpsOnly, limit, offset }) => {
      try {
        const { items, retrieved } = await source.registry(registryPath(query));
        return result({
          retrieved,
          url: absoluteUrl("/mcp-registry"),
          ...registrySearch(items, query, httpsOnly, offset, limit),
        });
      } catch {
        return {
          isError: true,
          content: [
            {
              type: "text" as const,
              text: "No lookup completed. Use a specific name such as Notion. If that fails the registry snapshot may be unavailable.",
            },
          ],
        };
      }
    }
  );
  return server;
}

export async function handleCatalogMcp(
  request: Request,
  load: () => Promise<McpCatalogSource>
): Promise<Response> {
  const headers = new Headers({
    "access-control-allow-origin": "*",
    "access-control-allow-methods": "POST, GET, DELETE, OPTIONS",
    "access-control-allow-headers":
      "Content-Type, Accept, MCP-Protocol-Version, MCP-Session-Id",
    "access-control-expose-headers": "MCP-Protocol-Version",
    "cache-control": "no-store",
  });
  // MCP requires Origin validation when the header is present. Native MCP clients
  // normally omit it; browser clients must use a reviewed origin.
  const origin = request.headers.get("origin");
  const allowedOrigins = new Set([
    new URL(request.url).origin,
    "https://canmyagentuse.com",
    "https://chatgpt.com",
    "https://chat.openai.com",
    "https://claude.ai",
  ]);
  if (origin && !allowedOrigins.has(origin))
    return new Response("Origin not allowed", { status: 403 });
  if (request.method === "OPTIONS")
    return new Response(null, { status: 204, headers });
  if (request.method !== "POST") {
    headers.set("allow", "POST, OPTIONS");
    return new Response("Stateless MCP endpoint: use POST.", {
      status: 405,
      headers,
    });
  }
  // Bound the actual streamed body as Content-Length may be missing or inaccurate.
  const reader = request.body?.getReader();
  const chunks: Uint8Array[] = [];
  let length = 0;
  if (reader) {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      length += chunk.value.byteLength;
      if (length > 65536) {
        await reader.cancel();
        return new Response("Request too large", { status: 413, headers });
      }
      chunks.push(chunk.value);
    }
  }
  const body = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  const boundedRequest = new Request(request.url, {
    method: "POST",
    headers: request.headers,
    body,
  });
  const server = createCatalogMcpServer(await load());
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });
  try {
    await server.connect(transport);
    const response = await transport.handleRequest(boundedRequest);
    for (const [name, value] of headers) response.headers.set(name, value);
    return response;
  } finally {
    await server.close();
  }
}
