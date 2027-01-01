import {
  agentGuideClient,
  agentGuideMarkdown,
  comparisonColumn,
  comparisonMarkdown,
  type PageData,
  type ProductData,
} from "@canmyagentuse/catalog";

export function comparisonProducts(
  slugs: readonly string[],
  products: readonly ProductData[]
) {
  return slugs.map((slug) => {
    const product = products.find((p) => p.slug === slug);
    if (!product) throw new Error(`Unknown product in comparison: ${slug}`);
    return product;
  });
}

export function guideBody(
  page: PageData,
  body: string | undefined,
  products: ProductData[]
) {
  const client = agentGuideClient(page.slug);
  if (client)
    return [body, agentGuideMarkdown(client, products)]
      .filter(Boolean)
      .join("\n\n");
  if (page.compareApps) {
    const columns = comparisonProducts(page.compareApps, products).map(
      comparisonColumn
    );
    return [body, comparisonMarkdown(columns)].filter(Boolean).join("\n\n");
  }
  return body ?? "";
}
