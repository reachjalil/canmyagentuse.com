import type { ProductData } from "./product.ts";
import {
  PRODUCT_CLIENT_LABELS,
  PRODUCT_INTEGRATION_LABELS,
  PRODUCT_INTERFACE_LABELS,
  PRODUCT_STATUS_LABELS,
} from "./product-filters.ts";

export const comparisonRows = [
  { key: "task", label: "Good for" },
  { key: "clients", label: "Agent examples" },
  { key: "before", label: "Before sign-in" },
  { key: "publicRead", label: "Public API test" },
  { key: "connect-account", label: "Connect an account" },
  { key: "mcp", label: PRODUCT_INTERFACE_LABELS.mcp },
  { key: "mcp-apps", label: PRODUCT_INTERFACE_LABELS["mcp-apps"] },
  { key: "api", label: PRODUCT_INTERFACE_LABELS.api },
  { key: "cli", label: PRODUCT_INTERFACE_LABELS.cli },
  { key: "local-files", label: PRODUCT_INTERFACE_LABELS["local-files"] },
  { key: "sign-up", label: "Sign up" },
  { key: "buy-subscribe", label: "Buy a plan" },
] as const;

export type ComparisonRowKey = (typeof comparisonRows)[number]["key"];
type Cell = {
  label: string;
  href: string;
  detail?: string;
  tone: "positive" | "limited" | "negative" | "neutral";
};
export type AppComparisonColumn = {
  slug: string;
  title: string;
  cells: Record<ComparisonRowKey, Cell>;
};
export function comparisonColumn(product: ProductData): AppComparisonColumn {
  const base = `/products/${product.slug}`;
  const cell = (
    label: string,
    anchor: string,
    tone: Cell["tone"],
    detail?: string
  ): Cell => ({
    label,
    href: anchor ? `${base}#${anchor}` : base,
    tone,
    detail,
  });
  const action = (key: ProductData["actions"][number]["id"]) => {
    const item = product.actions.find((a) => a.id === key);
    if (!item) throw Error(`Missing ${key} on ${product.slug}`);
    return cell(
      PRODUCT_STATUS_LABELS[item.status],
      key,
      item.status === "unknown"
        ? "neutral"
        : item.status === "agent-ready"
          ? "positive"
          : "limited",
      key === "use-product" ? product.bestFor : item.summary
    );
  };
  const route = (key: ProductData["integrations"][number]["kind"]) => {
    const item = product.integrations.find((i) => i.kind === key);
    if (!item) throw Error(`Missing ${key} on ${product.slug}`);
    return cell(
      PRODUCT_INTEGRATION_LABELS[item.status],
      `interface-${key}`,
      (
        {
          official: "positive",
          community: "limited",
          unknown: "neutral",
          unsupported: "negative",
        } as const
      )[item.status]
    );
  };
  const pre = product.unauthenticated;
  const names = product.clientTasks?.map(
    (t) => PRODUCT_CLIENT_LABELS[t.client]
  );
  return {
    title: product.title,
    slug: product.slug,
    cells: {
      task: action("use-product"),
      clients: names?.length
        ? cell(
            `${names.length} ${names.length === 1 ? "example" : "examples"}`,
            "pd-client-title",
            "neutral",
            names.join(", ")
          )
        : cell("Not reviewed", "", "neutral"),
      before: pre.usefulWithoutAccount
        ? cell(
            pre.publicApiWithoutCredentials ? "Public API" : "Some tasks",
            "before-auth",
            "positive",
            pre.actions[0]?.name
          )
        : cell("Not documented", "before-auth", "neutral"),
      publicRead: product.publicRead
        ? cell(
            "HTTP 200",
            "public-read",
            "positive",
            product.publicRead.checkedAt.slice(0, 10)
          )
        : cell("Not tested", "before-auth", "neutral"),
      "connect-account": action("connect-account"),
      "sign-up": action("sign-up"),
      "buy-subscribe": action("buy-subscribe"),
      mcp: route("mcp"),
      "mcp-apps": route("mcp-apps"),
      api: route("api"),
      cli: route("cli"),
      "local-files": route("local-files"),
    },
  };
}

export function comparisonHash(slugs: readonly string[]) {
  return `#apps=${slugs.join(",")}`;
}
export function comparisonChoice(
  hash: string,
  columns: readonly AppComparisonColumn[],
  fallback: readonly string[]
) {
  const entries = new URLSearchParams(hash.replace(/^#/, "")).getAll("apps");
  const slugs = entries[0]?.split(",") ?? [];
  if (
    entries.length !== 1 ||
    slugs.length < 2 ||
    slugs.length > 4 ||
    new Set(slugs).size !== slugs.length ||
    slugs.some((s) => !columns.some((c) => c.slug === s))
  )
    return [...fallback];
  return slugs;
}
export function comparisonMarkdown(columns: readonly AppComparisonColumn[]) {
  return [
    "## Compare access",
    "Each service has its own account and permission requirements. An absent assessment is inconclusive. A public read covers only the indicated request.",
    ...columns.map((c) =>
      [
        `### [${c.title}](/products/${c.slug}.md)`,
        "",
        ...comparisonRows.map(({ key, label }) => {
          const item = c.cells[key];
          return `- **${label}** — ${item.label}${item.detail ? `. ${item.detail}` : ""}`;
        }),
      ].join("\n")
    ),
  ].join("\n\n");
}
