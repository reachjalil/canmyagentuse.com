// Private operational analysis only. This module is never imported by a public route.
import { unzipSync } from "fflate";

type Dimension = "pages" | "devices" | "queries" | "dates";
type Metric = {
  clicks: number;
  impressions: number;
  ctr: number | null;
  position: number | null;
};
type Window = { current: Metric; previous: Metric | null };
type Entry = Window & { label: string; group: string; action: string };
type Table = {
  kind: Dimension;
  periods: string[];
  rows: Array<Window & { key: string }>;
};
const dimensions: Record<string, Dimension> = {
  "top pages": "pages",
  page: "pages",
  pages: "pages",
  "top queries": "queries",
  queries: "queries",
  query: "queries",
  device: "devices",
  devices: "devices",
  date: "dates",
  day: "dates",
};
const maxBytes = 16 * 1024 * 1024;
const issue = (message: string): never => {
  throw new Error(message);
};

// Search Console quotes fields that include commas, quotes or line breaks.
function records(text: string) {
  const rows: string[][] = [];
  let row: string[] = [],
    cell = "",
    quoted = false,
    closed = false;
  for (let i = 0; i <= text.length; i++) {
    const c = text[i] ?? "\n";
    if (quoted) {
      if (c !== '"') cell += c;
      else if (text[i + 1] === '"') {
        cell += '"';
        i++;
      } else {
        quoted = false;
        closed = true;
      }
    } else if (c === "," || c === "\n" || c === "\r") {
      row.push(cell.trim());
      cell = "";
      closed = false;
      if (c !== ",") {
        if (row.some(Boolean)) rows.push(row);
        row = [];
        if (c === "\r" && text[i + 1] === "\n") i++;
      }
    } else if (c === '"' && !cell && !closed) quoted = true;
    else if (closed || c === '"') issue("Malformed CSV quoting.");
    else cell += c;
  }
  if (quoted) issue("Unclosed CSV quotation.");
  return rows;
}
function numeric(value: string | undefined, rank = false) {
  if (
    !value ||
    !(rank ? /^\d+(?:\.\d+)?$/ : /^(?:\d+|\d{1,3}(?:,\d{3})+)$/).test(value)
  )
    return issue(
      "Expected numeric Search Console metrics. Check the language and selected columns."
    );
  const n = Number(value.replaceAll(",", ""));
  if (!Number.isFinite(n) || (!rank && !Number.isSafeInteger(n)))
    return issue("Metric out of range.");
  return n;
}
function metric(
  clicks: number,
  impressions: number,
  position: number | null
): Metric {
  return {
    clicks,
    impressions,
    ctr: impressions ? clicks / impressions : null,
    position: impressions && position ? position : null,
  };
}
function parseTable(bytes: Uint8Array): Table | undefined {
  const [headers, ...values] = records(
    new TextDecoder("utf-8", { fatal: true }).decode(bytes)
  );
  const kind = dimensions[headers?.[0]?.toLowerCase() ?? ""];
  if (
    !kind ||
    !headers ||
    !Object.hasOwn(dimensions, headers[0]?.toLowerCase() ?? "")
  )
    return;
  const columns = new Map<string, Map<string, number>>();
  for (const [index, header] of headers.entries()) {
    if (!index || /difference|delta|change|diff\b/i.test(header)) continue;
    const m = /\b(clicks|impressions|position)\b/i.exec(header);
    if (!m) continue;
    const period = header
      .replace(m[0], "")
      .replace(/^[\s:–—-]+|[\s:–—-]+$/g, "")
      .toLowerCase();
    const name = m[0].toLowerCase();
    const group = columns.get(period) ?? new Map<string, number>();
    if (group.has(name)) issue("Duplicate metric in CSV header.");
    group.set(name, index);
    columns.set(period, group);
  }
  const periods = [...columns.keys()];
  if (
    periods.length < 1 ||
    periods.length > 2 ||
    [...columns.values()].some(
      (group) => !group.has("clicks") || !group.has("impressions")
    )
  )
    issue("Export both clicks and impressions for the same periods.");
  if (periods.length === 2) {
    const [a] = periods;
    const dates = periods.map((p) => p.match(/\d{4}-\d\d-\d\d/g));
    if (dates[0]?.length === 2 && dates[1]?.length === 2) {
      periods.sort((l, r) => r.localeCompare(l));
      const [current, prior] = periods.map((p) =>
        (p.match(/\d{4}-\d\d-\d\d/g) ?? []).map((d) => Date.parse(d))
      );
      if (
        !(
          current[1] >= current[0] &&
          current[0] > prior[1] &&
          prior[1] - prior[0] === current[1] - current[0]
        )
      )
        issue("Choose two equal, non-overlapping periods.");
    } else {
      if (/^previous\b/.test(a)) periods.reverse();
      const [now, prior] = periods;
      if (!/^last\b/.test(now) || prior !== now.replace(/^last/, "previous"))
        issue(
          "Choose Last 28 days compared with Previous 28 days, or two equal ISO date ranges."
        );
    }
  }
  const read = (row: string[], period: string) => {
    const group = columns.get(period) ?? issue("Expected a metric group.");
    const clicks = numeric(row[group.get("clicks") ?? -1]),
      impressions = numeric(row[group.get("impressions") ?? -1]);
    const rank = row[group.get("position") ?? -1];
    return metric(
      clicks,
      impressions,
      rank && !/^(?:-|–|—|N\/A)$/i.test(rank) ? numeric(rank, true) : null
    );
  };
  const seen = new Set<string>();
  return {
    kind,
    periods,
    rows: values.map((row) => {
      const key = row[0];
      if (!key || row.length !== headers.length || seen.has(key))
        issue("Missing, duplicate or misaligned CSV row.");
      seen.add(key);
      return {
        key,
        current: read(row, periods[0]),
        previous: periods.length === 2 ? read(row, periods[1]) : null,
      };
    }),
  };
}

// Read only the report tables in memory. Never extract paths or copy filter values.
export function readTables(bytes: Uint8Array): Table[] {
  if (bytes.length > maxBytes) issue("Choose a smaller Search Console export.");
  let size = 0;
  const files =
    bytes[0] === 80 && bytes[1] === 75
      ? Object.values(
          unzipSync(bytes, {
            filter: ({ name, originalSize }) => {
              if (
                !/(^|\/)(Pages|Queries|Devices|Chart|Dates|Days)\.csv$/i.test(
                  name
                )
              )
                return false;
              size += originalSize;
              if (size > maxBytes) issue("Report tables exceed 16 MiB.");
              return true;
            },
          })
        )
      : [bytes];
  const tables = files
    .map(parseTable)
    .filter((table): table is Table => !!table);
  if (!tables.length)
    issue(
      "Choose an English Search Console CSV or ZIP with Pages, Queries, Devices or daily dates."
    );
  return tables;
}
function total(rows: Table["rows"], period: "current" | "previous") {
  const items = rows.map((r) => r[period]).filter((m): m is Metric => !!m);
  if (!items.length) return null;
  let clicks = 0,
    impressions = 0,
    weighted = 0,
    known = true;
  for (const m of items) {
    clicks += m.clicks;
    impressions += m.impressions;
    if (m.impressions && m.position === null) known = false;
    weighted += m.impressions * (m.position ?? 0);
  }
  return metric(
    clicks,
    impressions,
    known && impressions ? weighted / impressions : null
  );
}
function intents(queries: Entry[], period: "current" | "previous") {
  const byIntent = new Map<
    string,
    { group: string; clicks: number; impressions: number; rows: number }
  >();
  let rows = 0,
    clicks = 0,
    impressions = 0;
  for (const q of queries) {
    const m = q[period];
    if (!m?.impressions) continue;
    const bucket = byIntent.get(q.group) ?? {
      group: q.group,
      rows: 0,
      clicks: 0,
      impressions: 0,
    };
    bucket.rows++;
    bucket.clicks += m.clicks;
    bucket.impressions += m.impressions;
    byIntent.set(q.group, bucket);
    rows++;
    clicks += m.clicks;
    impressions += m.impressions;
  }
  return {
    rows,
    clicks,
    impressions,
    byIntent: [...byIntent.values()].sort(
      (a, b) => b.impressions - a.impressions
    ),
  };
}
function queryGroup(q: string) {
  if (/^can\s*my\s*agent\s*use(?:\.com)?\??$/i.test(q)) return "Possible brand";
  if (/\b(versus|vs|compare|comparison|alternatives?)\b/i.test(q))
    return "Comparison";
  if (
    /\b(mcp|webmcp|stdio|oauth|agents? skills?|streamable http|subagents?)\b/i.test(
      q
    )
  )
    return "Agent technology";
  if (
    /\b(can my agent use|chatgpt|claude|codex|gemini|copilot|ai agents?|ai assistant|connectors?|integrations?|upload limits?)\b/i.test(
      q
    )
  )
    return "App or agent task";
  return "Review intent";
}
function pageGroup(path: string) {
  if (path === "/") return "Homepage";
  if (/^\/products\//.test(path)) return "App guides";
  if (/-integrations$/.test(path)) return "Agent integrations";
  if (/-vs-|^\/(compare|matrix)/.test(path)) return "Comparison";
  if (/^\/features\//.test(path)) return "Capabilities";
  if (/^\/harnesses\//.test(path)) return "Agent guides";
  if (/^\/news\//.test(path)) return "Field notes";
  return "Other pages";
}
function recommendation(row: Window, oldUrl: boolean) {
  const { current: c, previous: p } = row;
  if (oldUrl)
    return "Verify the permanent redirect and canonical URL. Keep URL variants separate.";
  if (!c.impressions)
    return "No current impressions reported. Check discovery, indexing and links.";
  if (!p?.impressions)
    return "Establish a baseline. Check the question and answer on this landing page.";
  if (
    c.position !== null &&
    p.position !== null &&
    Math.abs(c.position - p.position) >= 2
  )
    return "Position shifted. Compare the same query, device and rank before attributing a CTR change.";
  if (c.clicks === 0)
    return "Check search intent, the title and the first visible answer with the query report.";
  return "Check which queries led to useful tasks and compare similar devices.";
}
export function reviewSearch(
  tables: Table[],
  options: { report?: "web" | "ai"; showQueries?: boolean } = {}
) {
  const byKind = new Map(tables.map((t) => [t.kind, t]));
  if (!tables.length || tables.length !== byKind.size)
    issue("Use one export at a time. Duplicate dimensions are not additive.");
  const periods = tables[0].periods;
  if (tables.some((t) => t.periods.join("|") !== periods.join("|")))
    issue("Different date ranges in this export.");
  const dates = byKind.get("dates")?.rows ?? [];
  const devices = byKind.get("devices")?.rows ?? [];
  const from = dates.length ? "dates" : devices.length ? "devices" : null;
  const rows = dates.length ? dates : devices;
  const current = total(rows, "current");
  const totals = current
    ? { current, previous: total(rows, "previous") }
    : null;
  const rank = (a: Entry, b: Entry) =>
    b.current.impressions - a.current.impressions ||
    (b.previous?.impressions ?? 0) - (a.previous?.impressions ?? 0) ||
    a.label.localeCompare(b.label);
  const pages = (byKind.get("pages")?.rows ?? [])
    .map(({ key, ...data }) => {
      const url = URL.canParse(key) ? new URL(key) : null;
      if (
        !url ||
        !["canmyagentuse.com", "www.canmyagentuse.com"].includes(
          url.hostname
        ) ||
        !["http:", "https:"].includes(url.protocol) ||
        url.port ||
        url.username ||
        url.password
      )
        return issue("This report contains a URL outside canmyagentuse.com.");
      const label = url.origin + url.pathname;
      return {
        ...data,
        label,
        group: pageGroup(url.pathname),
        action: recommendation(
          data,
          url.origin !== "https://canmyagentuse.com"
        ),
      };
    })
    .sort(rank);
  const queries = (byKind.get("queries")?.rows ?? [])
    .map(({ key, ...data }, i) => ({
      ...data,
      label: options.showQueries ? key : `Query ${i + 1}`,
      group: queryGroup(key),
      action: recommendation(data, false),
    }))
    .sort(rank);
  const warnings = [
    "Page impressions can overlap. Never add them to property totals, queries or devices.",
    "Treat small samples as leads. Compare similar ranks, queries and devices before attributing any change.",
  ];
  if (!totals)
    warnings.push(
      "No daily or device totals. Only the supplied rows can be compared."
    );
  if (
    dates.length &&
    devices.length &&
    (["current", "previous"] as const).some((k) => {
      const d = total(devices, k);
      return (
        d?.impressions !== totals?.[k]?.impressions ||
        d?.clicks !== totals?.[k]?.clicks
      );
    })
  )
    warnings.push(
      "Day and device totals differ. Check grouping and export filters."
    );
  if (options.report === "ai" && queries.length)
    issue("An export with queries belongs in the web report.");
  if (options.report !== "ai")
    warnings.push(
      "Rare queries can be hidden or omitted. Intent labels are suggestions for manual review."
    );
  if (tables.some((t) => t.rows.length >= 1000))
    warnings.push("The 1,000-row export cap may omit additional rows.");
  return {
    report: options.report ?? "web",
    periods: periods.map((p) => p || "selected dates"),
    totalsFrom: from,
    totals,
    devices: devices.map(({ key, ...data }) => ({ ...data, label: key })),
    pages,
    queries,
    disclosed: queries.length
      ? {
          current: intents(queries, "current"),
          previous: periods.length === 2 ? intents(queries, "previous") : null,
        }
      : null,
    warnings,
  };
}
