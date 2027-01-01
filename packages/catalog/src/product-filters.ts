// Keep this entry point free of validation and serialization code for browser use.
import type { ProductData } from "./product.ts";

export const PRODUCT_CLIENTS = [
  "chatgpt",
  "claude",
  "codex",
  "claude-code",
  "gemini",
] as const;
export type ProductClient = (typeof PRODUCT_CLIENTS)[number];
export const PRODUCT_CLIENT_LABELS = {
  chatgpt: "ChatGPT",
  claude: "Claude",
  codex: "Codex",
  "claude-code": "Claude Code",
  gemini: "Gemini",
} as const;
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
export const UNAUTHENTICATED_ACCESS_METHOD_LABELS = {
  "public-api": "Public API",
  "public-mcp": "Public MCP",
  "public-web": "Public web page",
  "browser-automation": "Browser automation",
  "local-tools": "Local tools",
} as const;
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
