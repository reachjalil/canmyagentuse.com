import {
  currentStatus,
  expandFeatureSupport,
  HARNESS_SURFACE_LABELS,
  HARNESS_SURFACES,
  SUPPORT_STATUSES,
  type FeatureData,
  type HarnessData,
  type SupportStatus,
} from "@canmyagentuse/catalog";
import { clientLabel } from "./comparison";
import { browseFeatures } from "./compare-data";
import { packSupport, type Directory, type DirectoryRow } from "./directory";
import { supportTerms, clientTerms } from "./support";

interface Entry extends DirectoryRow {
  slug: string;
  title: string;
  subtitle: string;
  description?: string;
  vendor?: string;
  aliases?: string;
  counts: Record<SupportStatus, number> | null;
}
function summary(statuses: SupportStatus[]) {
  const counts = Object.fromEntries(
    SUPPORT_STATUSES.map((s) => [s, statuses.filter((x) => x === s).length])
  ) as Record<SupportStatus, number>;
  return {
    packed: packSupport(statuses),
    counts,
    review: counts.unknown === statuses.length ? "pending" : "reviewed",
  };
}
const byTitle = (a: { title: string }, b: { title: string }) =>
  a.title.localeCompare(b.title, "en");

export function buildDirectory(
  page: Directory,
  all: readonly FeatureData[],
  clients: readonly HarnessData[],
  categories: readonly { slug: string; title: string }[]
) {
  const individuals = browseFeatures(
    all.filter((f) => f.capabilityKind === "atomic")
  );
  const groups = all
    .filter((f) => f.capabilityKind === "family")
    .toSorted(byTitle);
  const features = individuals.toSorted(byTitle);
  const agents = clients.toSorted((a, b) =>
    clientLabel(a).localeCompare(clientLabel(b), "en")
  );
  // The order of each picker matches its packed statuses, regardless of the display order of cards.
  const statuses = new Map(
    features.map((f) => [
      f.slug,
      expandFeatureSupport(f, agents).map((c) => currentStatus(c.versions)),
    ])
  );
  const agentIndex = new Map(agents.map((a, i) => [a.slug, i]));
  const topics = categories.filter((c) =>
    all.some((f) => f.category === c.slug)
  );
  const topic = new Map(topics.map((c) => [c.slug, c.title]));
  const surfaces = HARNESS_SURFACES.map((surface) => ({
    slug: surface,
    title: HARNESS_SURFACE_LABELS[surface],
  }));
  const entries: Entry[] =
    page === "features"
      ? [...individuals, ...groups].map((f) => {
          const subtitle = topic.get(f.category) ?? f.category;
          const support = statuses.get(f.slug);
          return {
            slug: f.slug,
            title: f.title,
            subtitle,
            description: f.summary,
            aliases: f.aliases.join(" ") || undefined,
            group: f.category,
            kind: f.capabilityKind,
            terms: supportTerms(
              [
                f.title,
                f.slug,
                ...f.aliases,
                f.specification?.id,
                f.category,
                subtitle,
                f.summary,
              ].join(" ")
            ),
            ...(support
              ? summary(support)
              : { packed: "", review: "", counts: null }),
          };
        })
      : clients.map((c) => {
          const index = agentIndex.get(c.slug);
          if (index === undefined) throw Error(`Missing agent ${c.slug}`);
          return {
            slug: c.slug,
            title: clientLabel(c),
            subtitle: [c.vendor, HARNESS_SURFACE_LABELS[c.surface]].join(" · "),
            vendor: c.vendor,
            group: c.surface,
            kind: "client",
            terms: [clientTerms(c), supportTerms(clientLabel(c))].join(" "),
            ...summary(
              features.map((f) => statuses.get(f.slug)?.[index] ?? "unknown")
            ),
          };
        });
  return {
    entries,
    individualCount: individuals.length,
    familyCount: groups.length,
    groups: page === "features" ? topics : surfaces,
    targets:
      page === "features"
        ? agents.map((c) => ({ slug: c.slug, title: clientLabel(c) }))
        : features,
  };
}
