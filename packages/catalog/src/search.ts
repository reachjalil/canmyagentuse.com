import { relevance, searchAgentLabel } from "./search-match.ts";
import {
  PRODUCT_INTERFACE_LABELS,
  type ProductData,
  type ProductClient,
} from "./product.ts";
import type { FeatureData, HarnessData, SpecificationData } from "./schema.ts";
import type { CapabilityKind, SupportStage, SupportStatus } from "./status.ts";
import { supportStatusForFeature } from "./capability.ts";

export type SearchKind = "product" | "feature" | "harness" | "specification";

export interface CatalogSearchHit {
  kind: SearchKind;
  slug: string;
  title: string;
  summary: string;
  path: string;
  score: number;
  meta: string;
}

export interface CatalogSearchFilters {
  capabilityKind?: CapabilityKind;
  category?: string;
  family?: string;
  harness?: string;
  support?: SupportStatus;
  stage?: SupportStage;
  track?: string;
  client?: ProductClient;
  usefulWithoutAccount?: boolean;
  publicApiWithoutCredentials?: boolean;
}

export function featureLetter(title: string): string {
  const match = title.match(/[A-Za-z]/);
  return (match?.[0] ?? "#").toUpperCase();
}

export function featureIndex(
  features: readonly FeatureData[]
): { letter: string; items: FeatureData[] }[] {
  const groups = new Map<string, FeatureData[]>();
  for (const feature of features) {
    const letter = featureLetter(feature.title);
    const bucket = groups.get(letter) ?? [];
    bucket.push(feature);
    groups.set(letter, bucket);
  }
  return [...groups.entries()]
    .toSorted(([left], [right]) => left.localeCompare(right))
    .map(([letter, items]) => ({
      letter,
      items: items.toSorted((left, right) =>
        left.title.localeCompare(right.title)
      ),
    }));
}

export function searchCatalog(
  query: string,
  input: {
    products?: readonly ProductData[];
    features: readonly FeatureData[];
    harnesses: readonly HarnessData[];
    specifications?: readonly SpecificationData[];
  },
  filters: CatalogSearchFilters = {}
): {
  products: ProductData[];
  features: FeatureData[];
  harnesses: HarnessData[];
  specifications: SpecificationData[];
  hits: CatalogSearchHit[];
} {
  const specifications = input.specifications ?? [];
  const productScores = (input.products ?? [])
    .filter((product) => {
      if (
        filters.client &&
        !product.clientTasks?.some((t) => t.client === filters.client)
      )
        return false;
      if (
        filters.usefulWithoutAccount !== undefined &&
        product.unauthenticated.usefulWithoutAccount !==
          filters.usefulWithoutAccount
      ) {
        return false;
      }
      if (
        filters.publicApiWithoutCredentials !== undefined &&
        product.unauthenticated.publicApiWithoutCredentials !==
          filters.publicApiWithoutCredentials
      ) {
        return false;
      }
      return true;
    })
    .map((product) => ({
      product,
      score: relevance(query, product.title, [
        product.title,
        product.slug,
        ...product.aliases,
        ...(product.clientTasks ?? []).flatMap((task) => [
          task.client,
          task.question,
          task.answer,
        ]),
        product.category,
        product.vendor,
        ...product.integrations
          .filter((i) => i.status === "official" || i.status === "community")
          .map((i) => `${i.status} ${PRODUCT_INTERFACE_LABELS[i.kind]}`),
        product.summary,
        ...product.actions.map((action) => action.summary),
        product.unauthenticated.summary,
        product.unauthenticated.usefulWithoutAccount
          ? "useful without an account no account pre-auth"
          : "no pre-account route documented",
        product.unauthenticated.publicApiWithoutCredentials
          ? "public api without credentials unauthenticated api no key"
          : "",
        product.unauthenticated.authBoundary.firstAction,
        product.unauthenticated.authBoundary.detail,
        ...product.unauthenticated.actions.flatMap((action) => [
          action.name,
          action.summary,
          action.inputs,
          action.outputs,
          action.requirements ?? "",
        ]),
      ]),
    }))
    .filter((hit) => hit.score > 0)
    .toSorted((a, b) => b.score - a.score);
  const products = productScores.map((hit) => hit.product);
  const featuresBySlug = new Map(
    input.features.map((feature) => [feature.slug, feature] as const)
  );
  const harnessBySlug = new Map(
    input.harnesses.map((harness) => [harness.slug, harness] as const)
  );
  const relationTerms = (feature: FeatureData) => {
    const parent = feature.parent
      ? featuresBySlug.get(feature.parent)
      : undefined;
    const children = input.features.filter(
      (candidate) => candidate.parent === feature.slug
    );
    const siblings = feature.parent
      ? input.features.filter(
          (candidate) =>
            candidate.parent === feature.parent &&
            candidate.slug !== feature.slug
        )
      : [];
    const explicit = [
      ...(feature.related ?? []),
      ...(feature.relations ?? []).map((relation) => relation.feature),
    ]
      .map((slug) => featuresBySlug.get(slug))
      .filter((candidate): candidate is FeatureData => Boolean(candidate));
    return [parent, ...children, ...siblings, ...explicit]
      .filter((candidate): candidate is FeatureData => Boolean(candidate))
      .flatMap((candidate) => [
        candidate.title,
        candidate.slug,
        ...(candidate.aliases ?? []),
      ]);
  };
  const featureScores = new Map(
    input.features.map((feature) => [
      feature.slug,
      relevance(query, feature.title, [
        feature.title,
        feature.slug,
        feature.summary,
        feature.description,
        (feature.aliases ?? []).join(" "),
        feature.capabilityKind ?? "atomic",
        feature.parent ?? "",
        ...relationTerms(feature),
        feature.specification?.id ?? "",
        feature.specification?.role ?? "",
        (feature.tags ?? []).join(" "),
      ]),
    ])
  );
  const harnessScores = new Map(
    input.harnesses.map((harness) => [
      harness.slug,
      relevance(query, harness.title, [
        harness.title,
        harness.slug,
        harness.family,
        harness.vendor,
        harness.surface,
        harness.summary,
        harness.description,
        (harness.tags ?? []).join(" "),
      ]),
    ])
  );
  const specificationScores = new Map(
    specifications.map((specification) => [
      specification.slug,
      relevance(query, specification.title, [
        specification.title,
        specification.slug,
        specification.authority,
        specification.revision,
        specification.maturity,
        specification.summary,
        specification.description,
        (specification.aliases ?? []).join(" "),
        (specification.roles ?? []).join(" "),
        (specification.tags ?? []).join(" "),
      ]),
    ])
  );

  const isProductFilterActive =
    filters.client !== undefined ||
    filters.usefulWithoutAccount !== undefined ||
    filters.publicApiWithoutCredentials !== undefined;

  const features = isProductFilterActive
    ? []
    : input.features
        .filter((feature) => {
          if ((featureScores.get(feature.slug) ?? 0) <= 0) return false;
          if (
            filters.capabilityKind &&
            feature.capabilityKind !== filters.capabilityKind
          )
            return false;
          if (filters.category && feature.category !== filters.category)
            return false;
          if (
            filters.family &&
            feature.slug !== filters.family &&
            feature.parent !== filters.family
          )
            return false;
          if (filters.harness || filters.support || filters.stage) {
            if (feature.capabilityKind === "family") return false;
            if (!filters.harness) return false;
            const harness = harnessBySlug.get(filters.harness);
            if (!harness) return false;
            const track = filters.track ?? "current";
            const row = (feature.support ?? []).find(
              (candidate) => candidate.harness === harness.slug
            );
            const version = row?.versions?.find(
              (candidate) => candidate.track === track
            );
            if (
              filters.support &&
              supportStatusForFeature(feature, harness, track) !==
                filters.support
            )
              return false;
            if (filters.stage && version?.stage !== filters.stage) return false;
          }
          return true;
        })
        .toSorted(
          (left, right) =>
            (featureScores.get(right.slug) ?? 0) -
              (featureScores.get(left.slug) ?? 0) ||
            left.title.localeCompare(right.title)
        );
  const harnesses = isProductFilterActive
    ? []
    : input.harnesses
        .filter((harness) => (harnessScores.get(harness.slug) ?? 0) > 0)
        .toSorted(
          (left, right) =>
            (harnessScores.get(right.slug) ?? 0) -
              (harnessScores.get(left.slug) ?? 0) ||
            left.title.localeCompare(right.title)
        );
  const matchedSpecifications = isProductFilterActive
    ? []
    : specifications
        .filter(
          (specification) =>
            (specificationScores.get(specification.slug) ?? 0) > 0
        )
        .toSorted(
          (left, right) =>
            (specificationScores.get(right.slug) ?? 0) -
              (specificationScores.get(left.slug) ?? 0) ||
            left.title.localeCompare(right.title)
        );

  const hits: CatalogSearchHit[] = [
    ...productScores.map(({ product, score }) => ({
      kind: "product" as const,
      slug: product.slug,
      title: product.title,
      summary: product.summary,
      path: `/products/${product.slug}`,
      score,
      meta: product.category,
    })),
    ...features.map((feature) => ({
      kind: "feature" as const,
      slug: feature.slug,
      title: feature.title,
      summary: feature.summary,
      path: `/features/${feature.slug}`,
      score: featureScores.get(feature.slug) ?? 0,
      meta: `${feature.capabilityKind === "family" ? "Capability family" : feature.specLabel} · ${feature.category}${feature.parent ? ` · ${featuresBySlug.get(feature.parent)?.title ?? feature.parent}` : ""}`,
    })),
    ...harnesses.map((harness) => ({
      kind: "harness" as const,
      slug: harness.slug,
      title: searchAgentLabel(harness),
      summary: harness.summary,
      path: `/harnesses/${harness.slug}`,
      score: harnessScores.get(harness.slug) ?? 0,
      meta: `${harness.family} · ${harness.vendor}`,
    })),
    ...matchedSpecifications.map((specification) => ({
      kind: "specification" as const,
      slug: specification.slug,
      title: specification.title,
      summary: specification.summary,
      path: `/specs/${specification.slug}`,
      score: specificationScores.get(specification.slug) ?? 0,
      meta: `${specification.authority} · ${specification.revision}`,
    })),
  ].toSorted(
    (left, right) =>
      right.score - left.score ||
      { product: -1, specification: 0, feature: 1, harness: 2 }[left.kind] -
        { product: -1, specification: 0, feature: 1, harness: 2 }[right.kind] ||
      left.title.localeCompare(right.title)
  );

  return {
    products,
    features,
    harnesses,
    specifications: matchedSpecifications,
    hits,
  };
}
