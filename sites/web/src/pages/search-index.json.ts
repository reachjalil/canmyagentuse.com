import {
  referenceIdentity,
  PRODUCT_INTERFACE_LABELS,
} from "@canmyagentuse/catalog";
import type { APIRoute } from "astro";
import { publishedCollection } from "../lib/collections";
import { jsonResponse } from "../lib/security";

export const GET: APIRoute = async () => {
  const [products, features, harnesses, specifications] = await Promise.all([
    publishedCollection("products").then((a) => a.map((e) => e.data)),
    publishedCollection("features").then((a) => a.map((e) => e.data)),
    publishedCollection("harnesses").then((a) => a.map((e) => e.data)),
    publishedCollection("specifications").then((a) => a.map((e) => e.data)),
  ]);
  const index = [
    ...products.map((product) => {
      const identity = referenceIdentity({
        provider: product.vendor,
        productSlug: product.slug,
      });
      return {
        title: product.title,
        aliases: [product.slug, ...product.aliases],
        searchText: [
          product.summary,
          product.category,
          product.vendor,
          ...(product.clientTasks ?? []).map((t) => t.question),
          ...product.integrations
            .filter((i) => i.status === "official" || i.status === "community")
            .map((i) => `${i.status} ${PRODUCT_INTERFACE_LABELS[i.kind]}`),
          ...product.actions.map((action) => action.summary),
        ].join(" "),
        summary: product.summary,
        meta: product.category,
        path: `/products/${product.slug}`,
        kind: "product",
        kindLabel: "Product",
        markPath:
          identity.mark?.id === "salesforce"
            ? undefined
            : identity.mark?.assetPath,
        monogram: identity.monogram,
        tone: identity.tone,
      };
    }),
    ...features.map((feature) => ({
      title: feature.title,
      aliases: [feature.slug, ...feature.aliases],
      searchText: [
        feature.summary,
        feature.description,
        feature.specLabel,
        feature.category,
        ...feature.tags,
      ].join(" "),
      summary: feature.summary,
      meta: `${feature.specLabel} · ${feature.category}`,
      path: `/features/${feature.slug}`,
      kind: "feature",
      kindLabel: "Capability",
    })),
    ...harnesses.map((harness) => {
      const identity = referenceIdentity({
        provider: harness.vendor,
        product: harness.title,
        productSlug: harness.slug,
      });
      return {
        title: `${harness.title} (${harness.surface})`,
        aliases: [
          harness.slug,
          harness.title,
          harness.family,
          harness.vendor,
          harness.surface,
        ],
        searchText: [
          harness.summary,
          harness.description,
          ...harness.tags,
        ].join(" "),
        summary: harness.summary,
        meta: `${harness.family} · ${harness.vendor}`,
        path: `/harnesses/${harness.slug}`,
        kind: "harness",
        kindLabel: "Agent harness",
        markPath: identity.mark?.assetPath,
        monogram: identity.monogram,
        tone: identity.tone,
      };
    }),
    ...specifications.map((specification) => ({
      title: specification.title,
      aliases: [specification.slug, ...specification.aliases],
      searchText: [
        specification.summary,
        specification.description,
        specification.authority,
        specification.revision,
        ...specification.roles,
        ...specification.tags,
      ].join(" "),
      summary: specification.summary,
      meta: `${specification.authority} · ${specification.revision}`,
      path: `/specs/${specification.slug}`,
      kind: "specification",
      kindLabel: "Specification",
    })),
  ];

  return jsonResponse(index);
};
