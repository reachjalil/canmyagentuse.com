import { expandFeatureSupport } from "./matrix.ts";
import { absoluteUrl } from "./paths.ts";
import type { ProductData, ProductClient } from "./product.ts";
import type { FeatureData, HarnessData, SpecificationData } from "./schema.ts";
import { type SearchKind, searchCatalog } from "./search.ts";

export interface McpCatalog {
  products: ProductData[];
  features: FeatureData[];
  harnesses: HarnessData[];
  specifications: SpecificationData[];
}

export const CATALOG_EVIDENCE_POLICY =
  "Results reflect the published catalog, not a live test of your account. Unknown means insufficient evidence, not unsupported. Preserve exact surface, track, qualifications, evidence class, and observation/review dates. Cite catalog and primary source URLs.";

export function searchMcpCatalog(
  catalog: McpCatalog,
  query: string,
  kind?: SearchKind,
  limit = 10,
  offset = 0,
  filters?: {
    client?: ProductClient;
    usefulWithoutAccount?: boolean;
    publicApiWithoutCredentials?: boolean;
    integration?: ProductData["integrations"][number]["kind"];
    provenance?: "official" | "community";
  }
) {
  const productsOnly =
    filters?.client !== undefined ||
    filters?.usefulWithoutAccount !== undefined ||
    filters?.publicApiWithoutCredentials !== undefined ||
    filters?.integration !== undefined ||
    filters?.provenance !== undefined;
  const products =
    filters?.integration || filters?.provenance
      ? catalog.products.filter((p) =>
          p.integrations.some(
            (i) =>
              (!filters.integration || i.kind === filters.integration) &&
              (filters.provenance
                ? i.status === filters.provenance
                : i.status === "official" || i.status === "community")
          )
        )
      : catalog.products;
  const hits = searchCatalog(
    query,
    { ...catalog, products },
    filters
  ).hits.filter(
    (hit) =>
      (!kind || hit.kind === kind) && (!productsOnly || hit.kind === "product")
  );
  return {
    evidencePolicy: CATALOG_EVIDENCE_POLICY,
    total: hits.length,
    nextOffset: offset + limit < hits.length ? offset + limit : null,
    results: hits.slice(offset, offset + limit).map((hit) => ({
      ...hit,
      url: absoluteUrl(hit.path),
      markdown: absoluteUrl(`${hit.path}.md`),
    })),
  };
}

export function checkCatalogCompatibility(
  catalog: McpCatalog,
  featureSlug: string,
  harnessSlug: string,
  track = "current",
  scope: "feature" | "assessment" = "feature"
) {
  const feature = catalog.features.find((item) => item.slug === featureSlug);
  const harness = catalog.harnesses.find((item) => item.slug === harnessSlug);
  if (!feature || !harness)
    throw new Error(
      "Unknown feature or harness slug. Use search_catalog to find exact identifiers."
    );
  if (feature.capabilityKind === "family")
    throw new Error(
      "This is a capability family, not a support assertion. Fetch its record and check an atomic child feature."
    );
  if (!harness.tracks.includes(track))
    throw new Error(
      `Unknown track. Available tracks: ${harness.tracks.join(", ")}`
    );
  const version = expandFeatureSupport(feature, [
    harness,
    ...catalog.harnesses.filter((item) => item.slug !== harnessSlug),
  ])[0]?.versions.find((item) => item.track === track);
  const featureUrl = absoluteUrl(`/features/${feature.slug}`);
  // Preserve full catalog reads. A tool answer cites just the selected cell.
  const citations = new Set(version?.evidence?.map((item) => item.resourceId));
  const referenced = feature.resources.filter(
    (item) => item.id && citations.has(item.id)
  );
  const resourceScope =
    scope === "feature"
      ? "feature"
      : referenced.length
        ? "assessment"
        : "definition";
  const definition = {
    title: `${feature.title} definition`,
    href: feature.specification?.canonicalUrl ?? featureUrl,
    kind: feature.specification?.canonicalUrl
      ? ("spec" as const)
      : ("note" as const),
  };
  return {
    assessmentUrl: `${featureUrl}#cell-${harness.slug}-${encodeURIComponent(track)}`,
    resourceScope,
    evidencePolicy: CATALOG_EVIDENCE_POLICY,
    feature: {
      slug: feature.slug,
      title: feature.title,
      url: featureUrl,
      updated: feature.updated,
    },
    harness: {
      slug: harness.slug,
      title: harness.title,
      surface: harness.surface,
      url: absoluteUrl(`/harnesses/${harness.slug}`),
      updated: harness.updated,
    },
    assessment: version,
    ...(track === "current" && feature.uploadLimits
      ? {
          uploadLimits: feature.uploadLimits.filter(
            (limit) => limit.harness === harness.slug
          ),
        }
      : {}),
    notes:
      scope === "feature"
        ? feature.notes
        : feature.notes.filter((note) => version?.noteIds.includes(note.id)),
    resources:
      scope === "feature"
        ? feature.resources
        : referenced.length
          ? referenced
          : [definition],
  };
}

export type ComparisonFocus =
  | ProductData["actions"][number]["id"]
  | ProductData["integrations"][number]["kind"];

export function compareProducts(
  catalog: Pick<McpCatalog, "products">,
  slugs: string[],
  focus: ComparisonFocus
) {
  if (
    slugs.length < 2 ||
    slugs.length > 4 ||
    new Set(slugs).size !== slugs.length
  )
    throw Error("Choose two to four distinct product slugs.");
  return {
    evidencePolicy: CATALOG_EVIDENCE_POLICY,
    focus,
    items: slugs.map((slug) => {
      const product = catalog.products.find((p) => p.slug === slug);
      if (!product)
        throw Error(
          "Product not found. Resolve each service with search_catalog."
        );
      const claim =
        product.actions.find((a) => a.id === focus) ??
        product.integrations.find((i) => i.kind === focus);
      if (!claim) throw Error("Unknown comparison focus.");
      return {
        slug,
        title: product.title,
        url: absoluteUrl(`/products/${slug}`),
        status: claim.status,
        ...("summary" in claim ? { summary: claim.summary } : {}),
        detail: claim.detail,
        sources: product.sources.filter((s) => claim.sourceIds.includes(s.id)),
      };
    }),
  };
}
