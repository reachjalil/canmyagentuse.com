// This reads a local Search Console export and prints to stdout. No external requests.
import { readFileSync, statSync } from "node:fs";
import { parseArgs } from "node:util";
import { readTables, reviewSearch } from "../src/lib/search-review.ts";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    report: { type: "string", default: "web" },
    limit: { type: "string", default: "12" },
    "show-queries": { type: "boolean" },
    json: { type: "boolean" },
    help: { type: "boolean" },
  },
});
if (values.help || !positionals.length) {
  console.log(
    "pnpm search:review report.zip [--report web|ai] [--limit 12] [--json] [--show-queries]\nUse one English Search Console ZIP or CSV. Compare Last 28 days with Previous 28 days in Search Console before exporting. Queries are masked by default."
  );
  process.exit(values.help ? 0 : 1);
}
const path = positionals[0];
if (
  positionals.length !== 1 ||
  !statSync(path).isFile() ||
  statSync(path).size > 16 * 1024 * 1024
)
  throw new Error("Choose one CSV or ZIP of at most 16 MiB.");
const report = values.report;
if (report !== "web" && report !== "ai")
  throw new Error("Use web or ai as the report type.");
const limit = Number(values.limit);
if (!Number.isSafeInteger(limit) || limit < 1)
  throw new Error("Use a positive integer for --limit.");
const data = reviewSearch(readTables(readFileSync(path)), {
  report,
  showQueries: values["show-queries"],
});
if (values.json) {
  console.log(JSON.stringify(data, null, 2));
} else {
  type Metric = NonNullable<typeof data.totals>["current"];
  const format = (m: Metric) =>
    `${m.clicks} clicks · ${m.impressions} impressions · CTR ${m.ctr === null ? "—" : `${(m.ctr * 100).toFixed(2)}%`}` +
    (m.position === null ? "" : ` · position ${m.position.toFixed(1)}`);
  const pair = (row: { current: Metric; previous: Metric | null }) =>
    format(row.current) +
    (row.previous ? `\n    Previous  ${format(row.previous)}` : "");
  const clean = (text: string) => JSON.stringify(text).slice(1, -1);
  console.log(
    `Google ${report === "web" ? "web search" : "generative AI"} · ${data.periods.map(clean).join(" vs ")}`
  );
  if (data.totals)
    console.log(
      `\nReport totals by ${data.totalsFrom}\n    Current   ${pair(data.totals)}`
    );
  for (const d of data.devices)
    console.log(`\n${clean(d.label)}\n    Current   ${pair(d)}`);
  if (data.disclosed) {
    for (const [name, summary] of Object.entries(data.disclosed)) {
      if (!summary) continue;
      console.log(
        `\nVisible queries · ${name} · ${summary.rows} terms · ${summary.clicks} clicks · ${summary.impressions} impressions`
      );
      for (const group of summary.byIntent)
        console.log(
          `  ${group.group} · ${group.clicks} clicks · ${group.impressions} impressions`
        );
    }
  }
  for (const key of ["pages", "queries"] as const) {
    if (key === "queries" && report === "ai") continue;
    if (!data[key].length) {
      console.log("\nNo", key, "in this export.");
      continue;
    }
    console.log(
      `\nTop ${Math.min(data[key].length, limit)} of ${data[key].length} ${key} by current impressions`
    );
    for (const row of data[key].slice(0, limit)) {
      console.log(
        `\n${row.group} · ${clean(row.label)}\n    Current   ${pair(row)}\n    ${row.action}`
      );
    }
  }
  console.log("");
  for (const warning of data.warnings) console.log("•", warning);
}
