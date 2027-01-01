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
import { compareRows } from "../lib/compare-data";
import {
  clientLabel,
  comparisonCell,
  comparisonCellUrl,
  comparisonLink,
  filterComparisonRows,
  parseComparison,
  views,
  type ComparisonRow,
} from "../lib/comparison";

export const prerender = false;

function cellText(value: string) {
  return value
    .replaceAll("|", "\\|")
    .replace(/[\r\n]+/g, " ")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}
function describe(row: ComparisonRow, slug: string) {
  const cell = comparisonCell(row, slug);
  const sources = cell.evidenceCount
    ? `${cell.evidenceCount} source${cell.evidenceCount === 1 ? "" : "s"}`
    : "No attached evidence";
  const metadata = [
    ...(cell.notes ?? []),
    cell.target,
    cell.environment,
    ...cell.qualifiers,
    sources,
    cell.observedAt,
  ]
    .filter((s): s is string => Boolean(s))
    .map(cellText);
  const href = new URL(comparisonCellUrl(row.slug, slug), SITE.url).href;
  return `[${SUPPORT_STATUS_LABELS[cell.status]}](${href})<br><small>${metadata.join(" · ")}</small>`;
}
export const GET: APIRoute = async ({ url }) => {
  const [features, harnesses] = await Promise.all([
    publishedCollection("features"),
    publishedCollection("harnesses"),
  ]);
  const agents = harnesses.map((e) => e.data);
  if (agents.length < 2)
    return markdownResponse("# Comparison unavailable\n", 503);
  const state = parseComparison(
    url.searchParams,
    agents.map((h) => h.slug),
    features.map((f) => f.data.category)
  );
  const left = agents.find((h) => h.slug === state.leftSlug),
    right = agents.find((h) => h.slug === state.rightSlug);
  if (!left || !right)
    return markdownResponse("# Comparison unavailable\n", 503);
  const rows = filterComparisonRows(
    compareRows(
      features.map((f) => f.data),
      agents
    ),
    state
  );
  const adjusted = (
    [
      ["a", state.leftSlug],
      ["b", state.rightSlug],
      ["view", state.lens],
      ["category", state.category],
    ] as const
  )
    .filter(
      ([key, value]) =>
        url.searchParams.get(key) && url.searchParams.get(key) !== value
    )
    .map(([key]) => key);
  const body = [
    `Comparing [${clientLabel(left)}](${harnessMarkdownPath(left.slug)}) with [${clientLabel(right)}](${harnessMarkdownPath(right.slug)}) on the current track.`,
    "",
    `[Open these results](${new URL(comparisonLink(state), SITE.url).href}) · ${views[state.lens]}${state.category ? ` · ${state.category}` : ""}`,
    ...(adjusted.length
      ? [
          "",
          `The following settings were unavailable or duplicated and have been adjusted: ${adjusted.join(", ")}.`,
        ]
      : []),
    "",
    "Unknown means the catalog has insufficient evidence. Partial means the listed conditions affect support. Check the dates before relying on an entry.",
    "",
    `## Results (${rows.length})`,
    "",
    `| Capability | ${cellText(clientLabel(left))} | ${cellText(clientLabel(right))} |`,
    "| --- | --- | --- |",
    ...rows.map(
      (row) =>
        `| [${cellText(row.title)}](${featureMarkdownPath(row.slug)})<br><small>${cellText(row.summary)}</small> | ${describe(row, left.slug)} | ${describe(row, right.slug)} |`
    ),
    "",
    "Each status links to its client, version and review sources.",
  ];
  return markdownResponse(
    generatedPageMarkdown({
      title: `${clientLabel(left)} vs ${clientLabel(right)}`,
      path: "/compare",
      description:
        "Compare current agent support for individual capabilities and check the conditions for each result.",
      body: body.join("\n"),
      updatedAt: latestUpdatedAt([...features.map((e) => e.data), ...agents]),
    })
  );
};
