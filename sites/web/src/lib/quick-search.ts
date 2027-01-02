import { comparisonHash } from "@canmyagentuse/catalog/app-comparison";
import {
  PRODUCT_CLIENTS,
  PRODUCT_CLIENT_LABELS,
  type ProductClient,
} from "@canmyagentuse/catalog/product-filters";
import {
  FILE_LABELS,
  FILE_TYPES,
  fileCheckHash,
} from "@canmyagentuse/catalog/upload-limits";

export interface QuickRecord {
  slug: string;
  kind: "harness" | "product" | "feature" | "specification";
  title: string;
  aliases?: readonly string[];
  clientTasks?: readonly { client: ProductClient; question: string }[];
}
interface Shortcut {
  title: string;
  path: string;
  label: string;
  detail: string;
  direct: boolean;
}
function words(text: string) {
  return text
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{Letter}\p{Number}]+/gu, " ")
    .trim();
}
const contains = (query: string, phrase: string) =>
  ` ${query} `.includes(` ${phrase} `);

export function uniqueRecord<T extends QuickRecord>(
  query: string,
  records: readonly T[]
): T | undefined {
  const term = words(query);
  if (!term) return;
  const exact = records.filter(
    (r) => words(r.title) === term || words(r.slug) === term
  );
  if (exact.length) return exact.length === 1 ? exact[0] : undefined;
  const aliases = records.filter((r) =>
    r.aliases?.some((name) => words(name) === term)
  );
  return aliases.length === 1 ? aliases[0] : undefined;
}

// Short names in comparisons choose the web app explicitly. General searches still
// show each matching client. Exact desktop and CLI names keep their own scope.
const clients: Record<string, string> = {
  chatgpt: "chatgpt-web",
  claude: "claude-web",
  "claude code": "claude-cli",
  codex: "codex-cli",
  gemini: "gemini-web",
  "github copilot cli": "copilot-cli",
  devin: "devin-web",
  "devin desktop": "windsurf",
  "devin local": "windsurf",
  grok: "grok-web",
  perplexity: "perplexity-web",
};
function comparison(
  parts: string[],
  entries: readonly QuickRecord[],
  scope: string
): Shortcut | undefined {
  const [a, b] = parts;
  if (!a || !b || parts.length !== 2) return;
  if (scope === "all" || scope === "product") {
    const apps = entries.filter((r) => r.kind === "product");
    const left = uniqueRecord(a, apps),
      right = uniqueRecord(b, apps);
    if (left && right && left.slug !== right.slug)
      return {
        title: `${left.title} vs ${right.title}`,
        label: "Compare apps",
        detail: "Compare setup, access and example tasks.",
        path: `/compare-apps${comparisonHash([left.slug, right.slug])}`,
        direct: true,
      };
  }
  if (scope === "all" || scope === "harness") {
    const agents = entries.filter((r) => r.kind === "harness");
    const pick = (term: string) =>
      agents.find((r) => r.slug === clients[term]) ??
      uniqueRecord(term, agents);
    const left = pick(a),
      right = pick(b);
    if (!left || !right || left.slug === right.slug) return;
    return {
      title: `${left.title} vs ${right.title}`,
      label: "Compare agents",
      detail: "See tool support and permissions side by side.",
      path: `/compare?a=${left.slug}&b=${right.slug}`,
      direct: true,
    };
  }
}
function sizeCheck(query: string, raw: string): Shortcut | undefined {
  const found = Array.from(
    raw.matchAll(/(?:^|\s)(\d+(?:\.\d+)?|\.\d+)\s*(kb|mb|gb)\b/gi)
  );
  const types = FILE_TYPES.filter(
    (file) =>
      contains(query, file) ||
      (file === "xlsx" && contains(query, "excel")) ||
      (file === "image" && /\b(png|jpe?g|photo)\b/.test(query))
  );
  const file = types[0],
    size = found[0]?.[1],
    unit = found[0]?.[2]?.toUpperCase();
  if (file && size && unit && found.length === 1 && types.length === 1) {
    const hash = fileCheckHash(file, size, unit);
    if (hash)
      return {
        title: `Check a ${size} ${unit} ${FILE_LABELS[file]}`,
        path: `/features/upload-limits${hash}`,
        label: "Size check",
        detail: "Compare published limits without uploading a file.",
        direct: true,
      };
  }
  if (
    /\b(?:upload|file|attachment|pdf|spreadsheet|video|image|csv) (?:file )?(?:size|limits?|quota)\b/.test(
      query
    )
  )
    return {
      title: "File upload limits",
      path: "/features/upload-limits",
      label: "Size check",
      detail: "Check a size or compare per-file limits.",
      direct: true,
    };
}
const byLength = [...PRODUCT_CLIENTS].sort((a, b) => b.length - a.length);
export function quickSearch(
  raw: string,
  entries: readonly QuickRecord[],
  scope = "all"
): Shortcut | undefined {
  if (raw.length > 220) return;
  const query = words(raw);
  if (!query) return;
  const pair = query
    .replace(/^compare /, "")
    .split(
      /^compare /.test(query)
        ? / (?:and|to|with|vs|versus) /
        : / (?:vs|versus) /
    );
  if (pair.length > 1) return comparison(pair, entries, scope);
  if (scope === "all" || scope === "feature") {
    const file = sizeCheck(query, raw);
    if (file) return file;
  }
  if (scope !== "all" && scope !== "product") return;
  const name = (client: ProductClient) => words(PRODUCT_CLIENT_LABELS[client]);
  const client = byLength.find((c) => contains(query, name(c)));
  if (!client) return;
  const remaining = query
    .replace(name(client), " ")
    .replace(/\s+/g, " ")
    .trim();
  if (byLength.some((c) => contains(remaining, name(c)))) return;
  // A generic app task cannot answer a client-specific or negated question.
  if (
    /\b(desktop|cli|mobile|ios|android|copilot|not|without)\b/.test(remaining)
  )
    return;
  const label = PRODUCT_CLIENT_LABELS[client];
  const matches = entries.filter(
    (r) => r.kind === "product" && contains(remaining, words(r.title))
  );
  if (matches.length === 1 && matches[0]) {
    const item = matches[0],
      task = item.clientTasks?.find((t) => t.client === client);
    if (task)
      return {
        title: `${item.title} with ${label}`,
        detail: task.question,
        path: `/products/${item.slug}#${client}`,
        direct: true,
        label: "Setup guide",
      };
  }
  if (
    !matches.length &&
    (!remaining ||
      /^(?:apps|tools|plugins|connectors|integrations)(?: for| with)?$/.test(
        remaining
      )) &&
    entries.some((r) => r.clientTasks?.some((t) => t.client === client))
  ) {
    return {
      title: `Apps for ${label}`,
      detail: "Choose an app and try a documented task.",
      path: `/${client}-integrations`,
      direct: !!remaining,
      label: "App guide",
    };
  }
}
