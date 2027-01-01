import { env } from "cloudflare:workers";
import type { RegistryPartition } from "@canmyagentuse/catalog";
import type { CatalogWorkerEnv } from "../worker";
import type { APIRoute } from "astro";
import { publishedCollection } from "../lib/collections";
import { handleCatalogMcp } from "../lib/mcp";
const bindings = env as unknown as Pick<CatalogWorkerEnv, "ASSETS">;
export const prerender = false;
export const ALL: APIRoute = ({ request }) =>
  handleCatalogMcp(request, async () => {
    const [products, features, harnesses, specifications] = await Promise.all([
      publishedCollection("products"),
      publishedCollection("features"),
      publishedCollection("harnesses"),
      publishedCollection("specifications"),
    ]);
    const entries = {
      product: products,
      feature: features,
      harness: harnesses,
      specification: specifications,
    };
    return {
      catalog: {
        products: products.map((e) => e.data),
        features: features.map((e) => e.data),
        harnesses: harnesses.map((e) => e.data),
        specifications: specifications.map((e) => e.data),
      },
      registry: async (path: string) => {
        const response = await bindings.ASSETS.fetch(
          new URL(path, request.url).href
        );
        if (!response.ok) throw Error("Missing registry snapshot.");
        return (await response.json()) as RegistryPartition;
      },
      body: (kind, slug) =>
        entries[kind].find((e) => e.data.slug === slug)?.body ?? "",
    };
  });
