import {
  expandFeatureSupport,
  currentStatus,
  type HarnessData,
  type FeatureData,
} from "@canmyagentuse/catalog";
import { clientLabel } from "./comparison";
import { browseFeatures } from "./compare-data";
import { supportTerms } from "./support";
import { packSupport } from "./directory";

export function buildGrid(
  features: readonly FeatureData[],
  clients: readonly HarnessData[]
) {
  const agents = clients.map((c) => ({
    slug: c.slug,
    title: clientLabel(c),
    surface: c.surface,
  }));
  const rows = browseFeatures(
    features.filter((f) => f.capabilityKind === "atomic")
  ).map((f) => ({
    slug: f.slug,
    title: f.title,
    terms: supportTerms(
      [f.slug, f.title, ...f.aliases, f.specification?.id].join(" ")
    ),
    packed: packSupport(
      expandFeatureSupport(f, clients).map((c) => currentStatus(c.versions))
    ),
  }));
  return { agents, rows };
}
