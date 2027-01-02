import type { APIRoute } from "astro";
import {
  SITE,
  SUPPORT_STATUS_LABELS,
  featureMarkdownPath,
  harnessMarkdownPath,
} from "@canmyagentuse/catalog";
import { publishedCollection } from "../lib/collections";
import { generatedPageMarkdown, latestUpdatedAt } from "../lib/markdown";
import { markdownResponse } from "../lib/security";
import { buildGrid } from "../lib/build-grid";
import { gridState, gridView, gridLink } from "../lib/grid";
import { selectedSupport } from "../lib/directory";
import { comparisonCellUrl } from "../lib/comparison";

export const prerender = false;
function name(value: string) {
  return value.replaceAll("|", "\\|").replace(/[\n\r]+/g, " ");
}
export const GET: APIRoute = async ({ url }) => {
  const [features, harnesses] = await Promise.all([
    publishedCollection("features"),
    publishedCollection("harnesses"),
  ]);
  const { agents, rows } = buildGrid(
    features.map((f) => f.data),
    harnesses.map((h) => h.data)
  );
  const state = gridState(url.searchParams, agents);
  const result = gridView(state, agents, rows);
  const adjusted = (["surface", "coverage", "pin", "sort"] as const).filter(
    (key) =>
      url.searchParams.has(key) && url.searchParams.get(key) !== state[key]
  );
  const header = [
    "Feature",
    ...result.indexes.map(
      (i) =>
        `[${name(agents[i].title)}](${harnessMarkdownPath(agents[i].slug)})`
    ),
  ];
  const body = [
    "Current support for individual features. Open each status for its exact agent, conditions and sources. Unknown means insufficient evidence.",
    "",
    `[View this matrix](${new URL(gridLink(state), SITE.url).href})`,
    ...(adjusted.length
      ? ["", `Unavailable filters were reset for ${adjusted.join(", ")}.`]
      : []),
    "",
    `## Matrix (${result.items.length} ${result.items.length === 1 ? "feature" : "features"} × ${result.indexes.length} ${result.indexes.length === 1 ? "agent" : "agents"})`,
    "",
    `| ${header.join(" | ")} |`,
    `| ${header.map(() => "---").join(" | ")} |`,
    ...result.items.map((row) => {
      const cells = result.indexes.map((i) => {
        const label = SUPPORT_STATUS_LABELS[selectedSupport(row.packed, i)];
        return `[${label}](${new URL(comparisonCellUrl(row.slug, agents[i].slug), SITE.url).href})`;
      });
      return `| [${name(row.title)}](${featureMarkdownPath(row.slug)}) | ${cells.join(" | ")} |`;
    }),
    ...(result.items.length
      ? []
      : ["", "No matching features. Try fewer filters."]),
  ];
  return markdownResponse(
    generatedPageMarkdown({
      title: "AI agent compatibility matrix",
      path: "/matrix",
      jsonPath: "/api/v1/matrix.json",
      description:
        "Current feature support and exact review links for web, desktop and CLI agents.",
      body: body.join("\n"),
      updatedAt: latestUpdatedAt([
        ...features.map((f) => f.data),
        ...harnesses.map((h) => h.data),
      ]),
    })
  );
};
