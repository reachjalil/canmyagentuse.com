import { z } from "zod";
import { seoSchema } from "./schema.ts";
import { productPath, productMarkdownPath, productJsonPath } from "./paths.ts";
import { toEntryMarkdown } from "./llms.ts";

export const PRODUCT_CLIENTS = [
  "chatgpt",
  "claude",
  "codex",
  "claude-code",
] as const;
export type ProductClient = (typeof PRODUCT_CLIENTS)[number];
export const PRODUCT_CLIENT_LABELS = {
  chatgpt: "ChatGPT",
  claude: "Claude",
  codex: "Codex",
  "claude-code": "Claude Code",
} as const;
const clientTaskSchema = z.object({
  client: z.enum(PRODUCT_CLIENTS),
  question: z.string().trim().min(1),
  answer: z.string().trim().min(1),
  setup: z.string().trim().min(1),
  limit: z.string().trim().min(1),
  prompt: z.string().trim().min(1),
  sourceIds: z.array(z.string().min(1)).min(1),
});
export type ClientTask = z.infer<typeof clientTaskSchema>;
export const PRODUCT_ACTIONS = [
  "sign-up",
  "connect-account",
  "buy-subscribe",
  "use-product",
] as const;
export const PRODUCT_ACTION_LABELS = {
  "sign-up": "Sign up / create an account",
  "connect-account": "Connect an existing account",
  "buy-subscribe": "Buy / enable paid services",
  "use-product": "Get work done",
} as const;
export const PRODUCT_STATUS_LABELS = {
  "agent-ready": "Agent can do it",
  "human-step": "Human step",
  conditional: "With conditions",
  unknown: "Not verified",
} as const;
export const PRODUCT_INTERFACES = [
  "mcp",
  "mcp-apps",
  "api",
  "cli",
  "local-files",
] as const;
export const PRODUCT_INTERFACE_LABELS = {
  mcp: "MCP tools",
  "mcp-apps": "MCP Apps",
  api: "API",
  cli: "CLI",
  "local-files": "Local files",
} as const;
export const PRODUCT_INTEGRATION_LABELS = {
  official: "Official",
  community: "Community",
  unknown: "Not verified",
  unsupported: "Explicit no",
} as const;
export const PRODUCT_REVIEW_NOTE =
  "Ratings come from documentation. Any observed public reads are labeled separately. A human step means the documented route needs user or admin setup. Not verified means there is insufficient evidence of autonomous completion.";

export const UNAUTHENTICATED_ACCESS_METHODS = [
  "public-api",
  "public-mcp",
  "public-web",
  "browser-automation",
  "local-tools",
] as const;

export const UNAUTHENTICATED_ACCESS_METHOD_LABELS = {
  "public-api": "Public API",
  "public-mcp": "Public MCP",
  "public-web": "Public web page",
  "browser-automation": "Browser automation",
  "local-tools": "Local tools",
} as const;

export const UNAUTHENTICATED_ACTION_KINDS = [
  "search",
  "browse",
  "check-availability",
  "compare-options",
  "get-quote",
  "preview-result",
  "prepare-purchase",
  "local-dev",
] as const;

export const UNAUTHENTICATED_ACTION_KIND_LABELS = {
  search: "Search",
  browse: "Browse",
  "check-availability": "Check availability",
  "compare-options": "Compare options",
  "get-quote": "Get quote",
  "preview-result": "Preview result",
  "prepare-purchase": "Prepare purchase",
  "local-dev": "Local operation",
} as const;

export const unauthenticatedActionSchema = z.object({
  name: z.string().min(1),
  kind: z.enum(UNAUTHENTICATED_ACTION_KINDS),
  accessMethod: z.enum(UNAUTHENTICATED_ACCESS_METHODS),
  summary: z.string().min(1),
  entrypoint: z.string().optional(),
  inputs: z.string().min(1),
  outputs: z.string().min(1),
  requirements: z.string().optional(),
  sourceIds: z.array(z.string()).min(1),
});

export const authBoundarySchema = z.object({
  firstAction: z.string().min(1),
  detail: z.string().min(1),
  sourceIds: z.array(z.string()).default([]),
});

export const unauthenticatedSchema = z.object({
  usefulWithoutAccount: z
    .boolean()
    .describe(
      "True means this guide documents a useful pre-account workflow; false means none is established within its scope, not proof of impossibility."
    ),
  publicApiWithoutCredentials: z
    .boolean()
    .describe(
      "True means a documented API or MCP action needs no private account credential; public test constants may still be required."
    ),
  summary: z.string().min(1),
  actions: z.array(unauthenticatedActionSchema).default([]),
  authBoundary: authBoundarySchema,
});

export type UnauthenticatedAction = z.infer<typeof unauthenticatedActionSchema>;
export type AuthBoundary = z.infer<typeof authBoundarySchema>;
export type UnauthenticatedWork = z.infer<typeof unauthenticatedSchema>;

const sourceSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  href: z.url().startsWith("https://"),
  publisher: z.string().min(1),
  reviewedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});
export const productSchema = seoSchema("product")
  .extend({
    contentKind: z.literal("product").default("product"),
    category: z.string().min(1),
    vendor: z.string().min(1),
    summary: z.string().min(1),
    homepage: z.url(),
    order: z.number().int().default(0),
    aliases: z.array(z.string()).default([]),
    scope: z.string().min(1),
    categorySlug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    bestFor: z.string().min(1),
    integrations: z
      .array(
        z.object({
          kind: z.enum(PRODUCT_INTERFACES),
          status: z.enum(["official", "community", "unknown", "unsupported"]),
          detail: z.string().min(1),
          sourceIds: z.array(z.string()).default([]),
        })
      )
      .length(PRODUCT_INTERFACES.length),
    actions: z
      .array(
        z.object({
          id: z.enum(PRODUCT_ACTIONS),
          status: z.enum([
            "agent-ready",
            "human-step",
            "conditional",
            "unknown",
          ]),
          summary: z.string().min(1),
          detail: z.string().min(1),
          sourceIds: z.array(z.string()).default([]),
        })
      )
      .length(PRODUCT_ACTIONS.length),
    routes: z
      .array(
        z.object({
          name: z.string().min(1),
          description: z.string().min(1),
          feature: z.string().min(1),
          sourceIds: z.array(z.string()).min(1),
        })
      )
      .min(1),
    setup: z
      .array(
        z.object({
          title: z.string().min(1),
          actor: z.enum(["You", "Agent", "Admin", "You + agent"]),
          detail: z.string().min(1),
        })
      )
      .min(1),
    unauthenticated: unauthenticatedSchema,
    clientTasks: z
      .array(clientTaskSchema)
      .min(1)
      .optional()
      .describe(
        "Documented tasks in specific agent clients, with prerequisites, limits and primary sources. No task means unreviewed."
      ),
    publicRead: z
      .object({
        task: z.string().min(1),
        checkedAt: z.iso.datetime(),
        url: z.url().startsWith("https://"),
        result: z.string().min(1),
        status: z.literal(200),
      })
      .optional()
      .describe(
        "One observed HTTP GET without credentials, separate from agent compatibility and account tests."
      ),
    sources: z.array(sourceSchema).min(1),
  })
  .superRefine((product, context) => {
    if (
      product.publicRead &&
      (!product.unauthenticated.publicApiWithoutCredentials ||
        !product.unauthenticated.actions.some(
          (a) => a.accessMethod === "public-api"
        ))
    ) {
      context.addIssue({
        code: "custom",
        path: ["publicRead"],
        message:
          "A public GET requires a documented unauthenticated API action.",
      });
    }
    const ids = new Set(product.sources.map((source) => source.id));
    if (ids.size !== product.sources.length)
      context.addIssue({
        code: "custom",
        path: ["sources"],
        message: "Source IDs must be unique.",
      });
    if (
      new Set(product.actions.map((action) => action.id)).size !==
      PRODUCT_ACTIONS.length
    )
      context.addIssue({
        code: "custom",
        path: ["actions"],
        message: "Include every product action exactly once.",
      });
    for (const [index, action] of product.actions.entries()) {
      if (action.status !== "unknown" && !action.sourceIds.length)
        context.addIssue({
          code: "custom",
          path: ["actions", index, "sourceIds"],
          message: "An assessed action needs a dated source.",
        });
    }
    if (
      new Set(product.integrations.map((item) => item.kind)).size !==
      PRODUCT_INTERFACES.length
    )
      context.addIssue({
        code: "custom",
        path: ["integrations"],
        message: "Include each access interface exactly once.",
      });
    for (const [index, item] of product.integrations.entries()) {
      if (item.status !== "unknown" && !item.sourceIds.length)
        context.addIssue({
          code: "custom",
          path: ["integrations", index, "sourceIds"],
          message: "An integration claim needs a dated source.",
        });
    }
    if (
      product.clientTasks &&
      new Set(product.clientTasks.map((t) => t.client)).size !==
        product.clientTasks.length
    )
      context.addIssue({
        code: "custom",
        path: ["clientTasks"],
        message: "One reviewed task per client.",
      });
    for (const collection of [
      "actions",
      "routes",
      "integrations",
      "clientTasks",
    ] as const) {
      for (const [index, item] of (product[collection] ?? []).entries()) {
        for (const id of item.sourceIds)
          if (!ids.has(id))
            context.addIssue({
              code: "custom",
              path: [collection, index, "sourceIds"],
              message: `Unknown source: ${id}`,
            });
      }
    }
    if (product.unauthenticated.publicApiWithoutCredentials) {
      if (!product.unauthenticated.usefulWithoutAccount) {
        context.addIssue({
          code: "custom",
          path: ["unauthenticated", "usefulWithoutAccount"],
          message:
            "A service with a public API without credentials must be useful without an account.",
        });
      }
      const hasPublicApi = product.unauthenticated.actions.some(
        (action) =>
          action.accessMethod === "public-api" ||
          action.accessMethod === "public-mcp"
      );
      if (!hasPublicApi) {
        context.addIssue({
          code: "custom",
          path: ["unauthenticated", "actions"],
          message:
            "A service claiming a public API without credentials must include at least one action with accessMethod public-api or public-mcp.",
        });
      }
    }
    if (!product.unauthenticated.usefulWithoutAccount) {
      if (product.unauthenticated.publicApiWithoutCredentials) {
        context.addIssue({
          code: "custom",
          path: ["unauthenticated", "publicApiWithoutCredentials"],
          message:
            "A service not useful without an account cannot have a public API without credentials.",
        });
      }
      if (product.unauthenticated.actions.length > 0) {
        context.addIssue({
          code: "custom",
          path: ["unauthenticated", "actions"],
          message:
            "A service not useful without an account should not define unauthenticated actions.",
        });
      }
    } else if (product.unauthenticated.actions.length === 0) {
      context.addIssue({
        code: "custom",
        path: ["unauthenticated", "actions"],
        message:
          "A service useful without an account must define at least one unauthenticated action.",
      });
    }
    for (const [index, action] of product.unauthenticated.actions.entries()) {
      for (const id of action.sourceIds) {
        if (!ids.has(id)) {
          context.addIssue({
            code: "custom",
            path: ["unauthenticated", "actions", index, "sourceIds"],
            message: `Unknown source: ${id}`,
          });
        }
      }
    }
    for (const id of product.unauthenticated.authBoundary.sourceIds) {
      if (!ids.has(id)) {
        context.addIssue({
          code: "custom",
          path: ["unauthenticated", "authBoundary", "sourceIds"],
          message: `Unknown source: ${id}`,
        });
      }
    }
  });
export type ProductData = z.infer<typeof productSchema>;

export function productRecord(product: ProductData, body?: string) {
  return {
    ...product,
    html: productPath(product.slug),
    markdown: productMarkdownPath(product.slug),
    json: productJsonPath(product.slug),
    reviewNote: PRODUCT_REVIEW_NOTE,
    ...(body === undefined ? {} : { body }),
  };
}

export function productMarkdown(product: ProductData, body = ""): string {
  const sourcesFor = (ids: string[]) =>
    ids
      .map((id) => product.sources.find((source) => source.id === id))
      .filter((source) => source !== undefined)
      .map((source) => `[${source.title}](${source.href})`)
      .join("; ");
  return toEntryMarkdown({
    title: product.title,
    htmlPath: productPath(product.slug),
    markdownPath: productMarkdownPath(product.slug),
    jsonPath: productJsonPath(product.slug),
    contentKind: "product",
    locale: product.locale,
    description: product.description,
    llmSummary: product.llmSummary,
    audience: product.audience,
    tags: product.tags,
    updatedAt: product.updated,
    publishedAt: product.published,
    body: [
      product.summary,
      "",
      `Scope: ${product.scope}`,
      "",
      PRODUCT_REVIEW_NOTE,
      "",
      ...(product.clientTasks ?? []).flatMap((task) => [
        `## ${task.question}`,
        "",
        task.answer,
        "",
        `**Setup** — ${task.setup}`,
        "",
        `**Limit** — ${task.limit}`,
        "",
        `**Try in ${PRODUCT_CLIENT_LABELS[task.client]}** — ${task.prompt}`,
        "",
        `Sources: ${sourcesFor(task.sourceIds)}`,
        "",
      ]),
      ...(product.publicRead
        ? [
            "## Observed public read",
            "",
            `[${product.publicRead.task}](${product.publicRead.url}) · GET without credentials · HTTP ${product.publicRead.status} · ${product.publicRead.checkedAt}`,
            "",
            product.publicRead.result,
            "",
            "Only this public request was checked. Account setup, writes and agent clients were outside the test.",
            "",
          ]
        : []),
      "## Before you connect",
      "",
      `Useful without an account: ${product.unauthenticated.usefulWithoutAccount ? "Yes" : "Not documented here"}.`,
      `Public API without credentials: ${product.unauthenticated.publicApiWithoutCredentials ? "Yes" : "Not documented here"}.`,
      "",
      product.unauthenticated.summary,
      "",
      ...(product.unauthenticated.actions.length
        ? [
            "### Actions before authentication",
            "",
            ...product.unauthenticated.actions.map(
              (action) =>
                `- **${action.name}** (${UNAUTHENTICATED_ACTION_KIND_LABELS[action.kind]} via ${UNAUTHENTICATED_ACCESS_METHOD_LABELS[action.accessMethod]}): ${action.summary}${action.entrypoint ? ` Entrypoint: \`${action.entrypoint}\`.` : ""} Inputs: ${action.inputs}. Outputs: ${action.outputs}.${action.requirements ? ` Requirements: ${action.requirements}.` : ""} Sources: ${sourcesFor(action.sourceIds) || "No conclusive evidence recorded."}`
            ),
            "",
          ]
        : []),
      "## When you need to sign in",
      "",
      `First action requiring authentication: ${product.unauthenticated.authBoundary.firstAction}.`,
      "",
      product.unauthenticated.authBoundary.detail,
      "",
      `Sources: ${sourcesFor(product.unauthenticated.authBoundary.sourceIds) || "No conclusive evidence recorded."}`,
      "",
      "## Account to first task",
      "",
      ...product.actions.flatMap((action) => [
        `### ${PRODUCT_ACTION_LABELS[action.id]} — ${PRODUCT_STATUS_LABELS[action.status]}`,
        "",
        action.summary,
        "",
        action.detail,
        "",
        `Sources: ${sourcesFor(action.sourceIds) || "No conclusive evidence recorded."}`,
        "",
      ]),
      "## Agent access",
      "",
      `Best suited to: ${product.bestFor}`,
      "",
      ...product.integrations.map(
        (item) =>
          `- ${PRODUCT_INTERFACE_LABELS[item.kind]}: ${PRODUCT_INTEGRATION_LABELS[item.status]}. ${item.detail} Sources: ${sourcesFor(item.sourceIds) || "Not verified."}`
      ),
      "",
      "## Ways in",
      "",
      ...product.routes.map(
        (route) =>
          `- ${route.name}: ${route.description} [Agent capability](/features/${route.feature}.md). Sources: ${sourcesFor(route.sourceIds)}`
      ),
      "",
      "## What it takes",
      "",
      ...product.setup.map(
        (step, index) =>
          `${index + 1}. **${step.title}** (${step.actor}): ${step.detail}`
      ),
      "",
      body,
      "",
      "## Sources",
      "",
      ...product.sources.map(
        (source) =>
          `- [${source.title}](${source.href}) — ${source.publisher}; reviewed ${source.reviewedAt}.`
      ),
    ].join("\n"),
  });
}

export function productFilterRecord(product: ProductData) {
  return {
    slug: product.slug,
    categorySlug: product.categorySlug,
    publicApiWithoutCredentials:
      product.unauthenticated.publicApiWithoutCredentials,
    usefulWithoutAccount: product.unauthenticated.usefulWithoutAccount,
    clients: product.clientTasks?.map((task) => task.client) ?? [],
    observedRead: Boolean(product.publicRead),
    official: product.integrations
      .filter((i) => i.status === "official")
      .map((i) => i.kind),
    community: product.integrations
      .filter((i) => i.status === "community")
      .map((i) => i.kind),
    searchText: [
      product.title,
      product.slug,
      product.vendor,
      product.category,
      product.summary,
      product.bestFor,
      ...product.integrations
        .filter((i) => i.status === "official" || i.status === "community")
        .map((i) => PRODUCT_INTERFACE_LABELS[i.kind]),
      ...product.aliases,
      ...(product.clientTasks ?? []).flatMap((task) => [
        task.client,
        task.question,
        task.answer,
      ]),
      product.unauthenticated.summary,
      product.unauthenticated.authBoundary.firstAction,
      product.unauthenticated.authBoundary.detail,
      ...product.unauthenticated.actions.flatMap((action) => [
        action.name,
        action.summary,
        action.inputs,
        action.outputs,
        action.requirements ?? "",
        UNAUTHENTICATED_ACTION_KIND_LABELS[action.kind],
        UNAUTHENTICATED_ACCESS_METHOD_LABELS[action.accessMethod],
      ]),
    ]
      .join(" ")
      .toLocaleLowerCase("en"),
  };
}
export type ProductFilterRecord = ReturnType<typeof productFilterRecord>;

export function filterProducts<T extends ProductData | ProductFilterRecord>(
  products: readonly T[],
  filters: {
    category?: string;
    interfaces?: readonly string[];
    officialOnly?: boolean;
    query?: string;
    client?: ProductClient;
    observedRead?: boolean;
    usefulWithoutAccount?: boolean;
    publicApiWithoutCredentials?: boolean;
  }
) {
  const query = filters.query?.trim().toLocaleLowerCase("en");
  return products.filter((input: ProductData | ProductFilterRecord) => {
    const p = "searchText" in input ? input : productFilterRecord(input);
    return (
      (!filters.client || p.clients.includes(filters.client)) &&
      (!filters.category || p.categorySlug === filters.category) &&
      (filters.usefulWithoutAccount === undefined ||
        p.usefulWithoutAccount === filters.usefulWithoutAccount) &&
      (filters.publicApiWithoutCredentials === undefined ||
        p.publicApiWithoutCredentials ===
          filters.publicApiWithoutCredentials) &&
      (filters.observedRead === undefined ||
        p.observedRead === filters.observedRead) &&
      (!query ||
        query.split(/\s+/).every((token) => p.searchText.includes(token))) &&
      (!filters.officialOnly || p.official.length > 0) &&
      (filters.interfaces ?? []).every(
        (kind) =>
          p.official.some((k) => k === kind) ||
          (!filters.officialOnly && p.community.some((k) => k === kind))
      )
    );
  });
}

/** JSON contract mirrors the serializer, replacing in-memory Date values with ISO strings. */
export const productJsonSchema = z.toJSONSchema(
  z.object({
    ...productSchema.shape,
    updated: z.iso.datetime(),
    published: z.iso.datetime().optional(),
    html: z.string(),
    markdown: z.string(),
    json: z.string(),
    reviewNote: z.string(),
    body: z.string().optional(),
  })
);
