import {
  expandFeatureSupport,
  type FeatureData,
  type HarnessData,
} from "@canmyagentuse/catalog";
import type { ComparisonCell, ComparisonRow } from "./comparison";
import { evidenceText } from "./support";

// Keep widely used setup questions close together. This order is editorial
// and does not imply popularity or assign a score to an agent.
const first = [
  "mcp-tools",
  "mcp-server-role",
  "skills",
  "browser-automation",
  "mcp-apps",
  "subagent-delegation",
  "mcp-streamable-http",
  "connectors",
  "upload-limits",
  "skill-user-scope",
  "data-residency",
  "terminal",
  "workspace-files",
  "subagent-mcp-access",
  "mcp-oauth",
  "mcp-stdio",
  "scheduled-runs",
];
function rank(slug: string) {
  const index = first.indexOf(slug);
  return index < 0 ? first.length : index;
}
export function browseFeatures(features: readonly FeatureData[]) {
  return features.toSorted(
    (a, b) =>
      rank(a.slug) - rank(b.slug) ||
      Number(b.highlight) - Number(a.highlight) ||
      a.title.localeCompare(b.title, "en")
  );
}
export function compareRows(
  features: readonly FeatureData[],
  harnesses: readonly HarnessData[]
): ComparisonRow[] {
  return browseFeatures(
    features.filter((f) => f.capabilityKind === "atomic")
  ).map((feature) => {
    const cells: Record<string, ComparisonCell> = {};
    for (const column of expandFeatureSupport(feature, harnesses)) {
      const version = column.versions.find((v) => v.track === "current");
      if (!version) continue;
      const evidence = version.evidence ?? [];
      cells[column.harness.slug] = {
        status: version.status,
        evidenceCount: evidence.length,
        observedAt: evidence
          .map((e) => e.observedAt)
          .toSorted()
          .at(-1),
        target: version.target?.revision,
        environment: version.environmentProfile,
        qualifiers: (version.qualifiers ?? []).map(
          (q) => `${q.type}: ${q.value}`
        ),
        notes: version.noteIds.length
          ? feature.notes
              .filter((n) => version.noteIds.includes(n.id))
              .map((n) => evidenceText(n.text))
          : [],
      };
    }
    return {
      slug: feature.slug,
      title: feature.title,
      summary: feature.summary,
      aliases: feature.aliases,
      category: feature.category,
      cells,
    };
  });
}
