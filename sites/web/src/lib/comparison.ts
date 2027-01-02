import type { SupportStatus, HarnessData } from "@canmyagentuse/catalog";

import { supportTerms, preferredFeatures } from "./support";

export function clientLabel(
  client: Pick<HarnessData, "title" | "slug" | "surface">
): string {
  const aliases: Record<string, string> = {
    cursor: "Grok Build IDE",
    "grok-build-tui": "Grok Build TUI",
    "vscode-copilot": "VS Code Copilot",
    windsurf: "Devin Local (desktop)",
    "le-chat": "Vibe web",
    "devin-web": "Devin web",
  };
  if (client.slug in aliases) return aliases[client.slug];
  if (client.title === "Claude" || client.title === "ChatGPT")
    return `${client.title} ${client.surface}`;
  return client.title;
}

export const views = {
  all: "All capabilities",
  status: "Different support",
  both: "Both support",
  supported: "Either supports",
  "evidence-gaps": "Missing evidence",
  different: "All differences",
} as const;
export type ComparisonLens = keyof typeof views;
export interface ComparisonFilter {
  leftSlug: string;
  rightSlug: string;
  lens: ComparisonLens;
  query?: string;
  category?: string;
}
export const statusLabels: Record<SupportStatus, string> = {
  yes: "Yes",
  partial: "Partial",
  no: "No",
  unknown: "Unknown",
  na: "N/A",
};
export const symbols: Record<SupportStatus, string> = {
  yes: "✓",
  partial: "◐",
  no: "×",
  unknown: "?",
  na: "–",
};
export function compareClients(
  slugs: readonly string[],
  left?: string | null,
  right?: string | null
): [string, string] {
  if (new Set(slugs).size < 2)
    throw Error("Choose two distinct agent clients.");
  const a = left && slugs.includes(left) ? left : null;
  const b = right && slugs.includes(right) ? right : null;
  const pick = (preferred: string, except: string | null) =>
    [preferred, ...slugs].find(
      (s) => s !== except && slugs.includes(s)
    ) as string;
  const first = a ?? pick("codex-cli", b);
  return [first, b && b !== first ? b : pick("claude-cli", first)];
}
export function comparisonLink(state: ComparisonFilter, markdown = false) {
  const p = new URLSearchParams({ a: state.leftSlug, b: state.rightSlug });
  if (state.lens !== "all") p.set("view", state.lens);
  if (state.category) p.set("category", state.category);
  if (state.query?.trim()) p.set("q", state.query.trim());
  return `/compare${markdown ? ".md" : ""}?${p}`;
}
export function parseComparison(
  params: URLSearchParams,
  slugs: readonly string[],
  categories: readonly string[]
): ComparisonFilter {
  const [leftSlug, rightSlug] = compareClients(
    slugs,
    params.get("a"),
    params.get("b")
  );
  const view = params.get("view") ?? "all",
    category = params.get("category") ?? "";
  return {
    leftSlug,
    rightSlug,
    lens: Object.hasOwn(views, view) ? (view as ComparisonLens) : "all",
    category: categories.includes(category) ? category : "",
    query: params.get("q")?.trim() ?? "",
  };
}

export interface ComparisonCell {
  status: SupportStatus;
  evidenceCount: number;
  observedAt?: string;
  target?: string;
  environment?: string;
  qualifiers: string[];
  conditionGroup?: number;
  notes?: string[];
}

export interface ComparisonRow {
  slug: string;
  title: string;
  summary: string;
  aliases?: readonly string[];
  category: string;
  cells: Record<string, ComparisonCell>;
}

export interface ComparisonSummary {
  total: number;
  matched: number;
  different: number;
  evidenceGaps: number;
  leftSupported: number;
  rightSupported: number;
}

export function comparisonCell(
  row: ComparisonRow,
  slug: string
): ComparisonCell {
  return (
    row.cells[slug] ?? { status: "unknown", evidenceCount: 0, qualifiers: [] }
  );
}

export function cellsDiffer(
  left: ComparisonCell,
  right: ComparisonCell
): boolean {
  if (left.status !== right.status) return true;
  if (left.conditionGroup !== undefined || right.conditionGroup !== undefined)
    return left.conditionGroup !== right.conditionGroup;
  if (left.environment !== right.environment) return true;
  if (left.target !== right.target) return true;
  return left.qualifiers.join("|") !== right.qualifiers.join("|");
}

export function comparisonSummary(
  rows: readonly ComparisonRow[],
  leftSlug: string,
  rightSlug: string
): ComparisonSummary {
  let matched = 0;
  let different = 0;
  let evidenceGaps = 0;
  let leftSupported = 0;
  let rightSupported = 0;
  for (const row of rows) {
    const left = comparisonCell(row, leftSlug);
    const right = comparisonCell(row, rightSlug);
    if (cellsDiffer(left, right)) different += 1;
    else matched += 1;
    if (left.status === "unknown" || right.status === "unknown")
      evidenceGaps += 1;
    if (left.status === "yes") leftSupported += 1;
    if (right.status === "yes") rightSupported += 1;
  }
  return {
    total: rows.length,
    matched,
    different,
    evidenceGaps,
    leftSupported,
    rightSupported,
  };
}

export function filterComparisonRows(
  rows: readonly ComparisonRow[],
  options: ComparisonFilter
): ComparisonRow[] {
  const words = supportTerms(options.query ?? "")
    .split(" ")
    .filter(Boolean);
  const prefer = preferredFeatures(rows, options.query ?? "");
  return rows.filter((row) => {
    if (prefer && !prefer.has(row.slug)) return false;
    if (options.category && row.category !== options.category) return false;
    if (words.length) {
      const text = supportTerms(
        [
          row.title,
          row.slug,
          row.summary,
          row.category,
          ...(row.aliases ?? []),
        ].join(" ")
      );
      if (!words.every((w) => text.includes(w))) return false;
    }
    const left = comparisonCell(row, options.leftSlug);
    const right = comparisonCell(row, options.rightSlug);
    if (options.lens === "status")
      return (
        left.status !== "unknown" &&
        right.status !== "unknown" &&
        left.status !== right.status
      );
    if (options.lens === "both")
      return left.status === "yes" && right.status === "yes";
    if (options.lens === "different") return cellsDiffer(left, right);
    if (options.lens === "supported")
      return left.status === "yes" || right.status === "yes";
    if (options.lens === "evidence-gaps")
      return left.status === "unknown" || right.status === "unknown";
    return true;
  });
}

// The browser needs to know which conditions differ, while the complete text
// stays in the feature JSON and the downloadable Markdown comparison.
export function compactRows(rows: readonly ComparisonRow[]): ComparisonRow[] {
  return rows.map((row) => {
    const groups = new Map<string, number>();
    const cells: Record<string, ComparisonCell> = {};
    for (const [slug, c] of Object.entries(row.cells)) {
      if (
        c.status === "unknown" &&
        !c.target &&
        !c.environment &&
        !c.qualifiers.length &&
        !c.evidenceCount
      )
        continue;
      const key = JSON.stringify([c.target, c.environment, c.qualifiers]);
      if (!groups.has(key)) groups.set(key, groups.size);
      cells[slug] = {
        status: c.status,
        evidenceCount: c.evidenceCount,
        qualifiers: [],
        conditionGroup: groups.get(key),
      };
    }
    return { ...row, cells };
  });
}

export function comparisonCellUrl(feature: string, client: string) {
  return `/features/${feature}#cell-${client}-current`;
}
