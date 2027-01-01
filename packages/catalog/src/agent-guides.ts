import {
  PRODUCT_CLIENTS,
  PRODUCT_CLIENT_LABELS,
  type ProductClient,
  type ProductData,
} from "./product.ts";
import { productMarkdownPath } from "./paths.ts";

export function agentGuideClient(slug: string) {
  return PRODUCT_CLIENTS.find((c) => slug === `${c}-integrations`);
}
export function agentGuideEntries(
  client: ProductClient,
  products: readonly ProductData[]
) {
  return products
    .flatMap((product) => {
      const task = product.clientTasks?.find((t) => t.client === client);
      if (!task) return [];
      const citations = product.sources.filter((s) =>
        task.sourceIds.includes(s.id)
      );
      return [{ product, task, citations }];
    })
    .toSorted((a, b) => a.product.title.localeCompare(b.product.title, "en"));
}
export function agentGuideMarkdown(
  client: ProductClient,
  products: readonly ProductData[]
) {
  const entries = agentGuideEntries(client, products);
  return [
    `## Apps with a documented ${PRODUCT_CLIENT_LABELS[client]} example`,
    "These are suggested prompts based on documentation. Replace bracketed text. The actions available depend on the connected account.",
    ...entries.map(({ product, task, citations }) =>
      [
        `### ${task.question}`,
        task.answer,
        `**Setup** — ${task.setup}`,
        `**Limit** — ${task.limit}`,
        `**Example prompt** — ${task.prompt}`,
        `[${product.title} guide](${productMarkdownPath(product.slug)}) · ${citations.map((s) => `[${s.title}](${s.href}) (reviewed ${s.reviewedAt})`).join(" · ")}`,
      ].join("\n\n")
    ),
  ].join("\n\n");
}
