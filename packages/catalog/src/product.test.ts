import { describe, expect, it } from "vitest";
import {
  productSchema,
  productMarkdown,
  productRecord,
  filterProducts,
  PRODUCT_ACTIONS,
  PRODUCT_INTERFACES,
  type UnauthenticatedAction,
} from "./product.ts";
import { markdownPathForPagePath, jsonPathForPagePath } from "./paths.ts";
import { searchCatalog } from "./search.ts";
import {
  agentGuideEntries,
  agentGuideMarkdown,
  agentGuideClient,
} from "./agent-guides.ts";

function first<T>(items: T[]): T {
  const item = items[0];
  if (item === undefined) throw new Error("Test fixture must not be empty");
  return item;
}

const fixture = () => ({
  title: "Test Notes",
  slug: "test-notes",
  locale: "en",
  description: "Notes with scoped access",
  seoTitle: "Test notes setup",
  socialTitle: "Test Notes",
  socialDescription: "Notes with scoped access",
  llmSummary: "Notes with scoped access",
  audience: "People choosing notes",
  updated: "2026-09-04",
  published: "2026-09-04",
  tags: ["notes"],
  category: "Notes",
  categorySlug: "note-taking",
  vendor: "Test",
  summary: "Notes with scoped access",
  homepage: "https://example.com",
  scope: "Test integration",
  bestFor: "Local note workflows",
  unauthenticated: {
    usefulWithoutAccount: true,
    publicApiWithoutCredentials: false,
    summary: "Can read local vault files without an account.",
    actions: [
      {
        name: "Read local notes",
        kind: "local-dev" as const,
        accessMethod: "local-tools" as UnauthenticatedAction["accessMethod"],
        summary: "Inspect local markdown files",
        entrypoint: "local/vault",
        inputs: "Vault file path",
        outputs: "Markdown note content",
        requirements: "Local filesystem read permission",
        sourceIds: ["docs"],
      },
    ],
    authBoundary: {
      firstAction: "Connecting cloud sync service",
      detail: "Cloud sync requires an account and API key.",
      sourceIds: ["docs"],
    },
  },
  actions: PRODUCT_ACTIONS.map((id) => ({
    id,
    status: "unknown",
    summary: "Not assessed",
    detail: "Account flow not assessed",
    sourceIds: [],
  })),
  integrations: PRODUCT_INTERFACES.map((kind) => ({
    kind,
    status: kind === "mcp" ? "community" : "unknown",
    detail: `${kind} scope`,
    sourceIds: kind === "mcp" ? ["docs"] : [],
  })),
  routes: [
    {
      name: "MCP",
      description: "Scoped route",
      feature: "mcp-tools",
      sourceIds: ["docs"],
    },
  ],
  setup: [
    { title: "Select access", actor: "You", detail: "Choose the workspace" },
  ],
  sources: [
    {
      id: "docs",
      title: "Docs",
      href: "https://example.com/docs",
      publisher: "Test",
      reviewedAt: "2026-09-04",
    },
  ],
});

describe("product evidence integrity", () => {
  it("rejects duplicate actions and unresolved evidence references", () => {
    const data = fixture();
    data.actions[1] = first(data.actions);
    expect(productSchema.safeParse(data).success).toBe(false);
    const missing = fixture();
    first(missing.routes).sourceIds = ["absent"];
    expect(productSchema.safeParse(missing).success).toBe(false);
  });
  it("requires sources for positive actions and interface claims", () => {
    const data = fixture();
    first(data.actions).status = "agent-ready";
    expect(productSchema.safeParse(data).success).toBe(false);
    const integration = fixture();
    first(integration.integrations).sourceIds = [];
    expect(productSchema.safeParse(integration).success).toBe(false);
  });
  it("rejects repeated interface types instead of silently omitting MCP Apps", () => {
    const data = fixture();
    data.integrations[1] = first(data.integrations);
    expect(productSchema.safeParse(data).success).toBe(false);
  });
  it("validates unauthenticated claims and access methods", () => {
    const invalidApi = fixture();
    invalidApi.unauthenticated.publicApiWithoutCredentials = true;
    // actions has local-tools, not public-api or public-mcp
    expect(productSchema.safeParse(invalidApi).success).toBe(false);

    first(invalidApi.unauthenticated.actions).accessMethod = "public-api";
    expect(productSchema.safeParse(invalidApi).success).toBe(true);

    const conflicting = fixture();
    conflicting.unauthenticated.usefulWithoutAccount = false;
    conflicting.unauthenticated.actions = [];
    conflicting.unauthenticated.publicApiWithoutCredentials = true;
    expect(productSchema.safeParse(conflicting).success).toBe(false);

    const emptyActions = fixture();
    emptyActions.unauthenticated.usefulWithoutAccount = true;
    emptyActions.unauthenticated.actions = [];
    expect(productSchema.safeParse(emptyActions).success).toBe(false);

    const unsourcedAction = fixture();
    first(unsourcedAction.unauthenticated.actions).sourceIds = [];
    expect(productSchema.safeParse(unsourcedAction).success).toBe(false);

    const unknownSource = fixture();
    first(unknownSource.unauthenticated.actions).sourceIds = ["missing-source"];
    expect(productSchema.safeParse(unknownSource).success).toBe(false);
  });
  it("keeps uncertainty, human setup, sources, and body in machine copies", () => {
    const product = productSchema.parse(fixture());
    const md = productMarkdown(product, "An important limitation.");
    expect(md).toContain("An important limitation.");
    expect(md).toContain("Community");
    expect(md).toContain("MCP Apps: Not verified");
    expect(md).toContain("https://example.com/docs");
    expect(md).toContain("2026-09-04");
    expect(md).toContain("Choose the workspace");
    expect(md).toContain("## Before you connect");
    expect(md).toContain("Useful without an account: Yes.");
    expect(md).toContain(
      "Public API without credentials: Not documented here."
    );
    expect(md).toContain("Can read local vault files without an account.");
    expect(md).toContain("## When you need to sign in");
    expect(md).toContain("Connecting cloud sync service");
    expect(productRecord(product).integrations).toEqual(product.integrations);
    expect(markdownPathForPagePath("/products/test-notes")).toBe(
      "/products/test-notes.md"
    );
    expect(jsonPathForPagePath("/products/test-notes")).toBe(
      "/api/v1/products/test-notes.json"
    );
  });
});
describe("product discovery", () => {
  it("requires every selected interface and never counts unknown as support", () => {
    const products = [productSchema.parse(fixture())];
    expect(filterProducts(products, { interfaces: ["mcp"] })).toHaveLength(1);
    expect(
      filterProducts(products, { interfaces: ["mcp", "mcp-apps"] })
    ).toHaveLength(0);
    expect(
      filterProducts(products, { interfaces: ["mcp"], officialOnly: true })
    ).toHaveLength(0);
    expect(filterProducts(products, { category: "email" })).toHaveLength(0);
  });
  it("filters products by unauthenticated capabilities", () => {
    const localProduct = productSchema.parse(fixture());
    const authOnlyProduct = productSchema.parse({
      ...fixture(),
      slug: "cloud-crm",
      title: "Cloud CRM",
      unauthenticated: {
        usefulWithoutAccount: false,
        publicApiWithoutCredentials: false,
        summary: "Requires account and API key for all operations.",
        actions: [],
        authBoundary: {
          firstAction: "API token generation in web dashboard",
          detail: "All operations require an authorized workspace token.",
          sourceIds: ["docs"],
        },
      },
    });
    const publicApiProduct = productSchema.parse({
      ...fixture(),
      slug: "public-code",
      title: "Public Code",
      unauthenticated: {
        usefulWithoutAccount: true,
        publicApiWithoutCredentials: true,
        summary: "Public REST API available up to rate limit.",
        actions: [
          {
            name: "Search repositories",
            kind: "search" as const,
            accessMethod: "public-api" as const,
            summary: "Search public code",
            entrypoint: "https://api.example.com/search",
            inputs: "Query",
            outputs: "JSON results",
            requirements: "Rate limit applies",
            sourceIds: ["docs"],
          },
        ],
        authBoundary: {
          firstAction: "Creating issues or private clones",
          detail: "Write access requires a Personal Access Token.",
          sourceIds: ["docs"],
        },
      },
    });

    const products = [localProduct, authOnlyProduct, publicApiProduct];
    expect(
      filterProducts(products, { usefulWithoutAccount: false }).map(
        (p) => p.slug
      )
    ).toEqual(["cloud-crm"]);
    expect(
      filterProducts(products, { publicApiWithoutCredentials: false })
    ).toHaveLength(2);

    expect(
      filterProducts(products, { usefulWithoutAccount: true })
    ).toHaveLength(2);
    expect(
      filterProducts(products, { publicApiWithoutCredentials: true })
    ).toHaveLength(1);
    expect(
      filterProducts(products, { publicApiWithoutCredentials: true })[0]?.slug
    ).toBe("public-code");
  });
  it("finds products in unified search without removing the existing collections", () => {
    const product = productSchema.parse(fixture());
    const result = searchCatalog("test notes", {
      products: [product],
      features: [],
      harnesses: [],
    });
    expect(result.products).toEqual([product]);
    expect(result.hits[0]?.path).toBe("/products/test-notes");
  });
});

it("distinguishes a dated public GET from a documentation review", () => {
  const publicRead = {
    url: "https://example.com/id",
    status: 200,
    task: "Check a record",
    checkedAt: "2027-01-01T10:01:04Z",
    result: "Found one matching item.",
  };
  const data = fixture();
  expect(productSchema.safeParse({ ...data, publicRead }).success).toBe(false);
  const logged = {
    ...data,
    unauthenticated: {
      ...data.unauthenticated,
      publicApiWithoutCredentials: true,
      actions: [
        { ...first(data.unauthenticated.actions), accessMethod: "public-api" },
      ],
    },
    publicRead,
  };
  const product = productSchema.parse(logged);
  expect(productRecord(product).publicRead).toEqual(publicRead);
  expect(productMarkdown(product)).toContain(publicRead.url);
  expect(productMarkdown(product)).toContain(publicRead.result);
  expect(
    productSchema.safeParse({
      ...logged,
      publicRead: { ...publicRead, status: 404 },
    }).success
  ).toBe(false);
});

it("filters official integrations even without a selected interface", () => {
  const data = productSchema.parse(fixture());
  expect(filterProducts([data], { officialOnly: true })).toHaveLength(0);
});

it("makes specific agent tasks discoverable and ties the prompt to a reviewed source", () => {
  const task = {
    client: "chatgpt",
    question: "Can ChatGPT find this note?",
    answer: "Yes, within your workspace.",
    setup: "Connect your account.",
    limit: "Check sharing permissions.",
    prompt: "Find the agenda and link to it.",
    sourceIds: ["docs"],
  };
  const item = productSchema.parse({ ...fixture(), clientTasks: [task] });
  expect(productMarkdown(item)).toContain(task.question);
  expect(productMarkdown(item)).toContain(task.prompt);
  expect(productRecord(item).clientTasks).toEqual([task]);
  expect(agentGuideClient("chatgpt-integrations")).toBe("chatgpt");
  expect(agentGuideClient("random-integrations")).toBeUndefined();
  expect(agentGuideEntries("claude", [item])).toEqual([]);
  expect(agentGuideMarkdown("chatgpt", [item])).toContain(task.prompt);
  expect(agentGuideMarkdown("chatgpt", [item])).toContain(
    item.sources[0]?.href
  );
  expect(markdownPathForPagePath("/claude-code-integrations")).toBe(
    "/claude-code-integrations.md"
  );
  expect(filterProducts([item], { query: "chatgpt notes" })).toHaveLength(1);
  expect(filterProducts([item], { client: "chatgpt" })).toHaveLength(1);
  expect(filterProducts([item], { client: "claude" })).toHaveLength(0);
  expect(
    productSchema.safeParse({
      ...fixture(),
      clientTasks: [{ ...task, sourceIds: ["missing"] }],
    }).success
  ).toBe(false);
  expect(
    productSchema.safeParse({ ...fixture(), clientTasks: [task, task] }).success
  ).toBe(false);
});
