// Local queue only. Accepting a comparison never changes a public review date.
import { readFileSync, writeFileSync, renameSync, existsSync } from "node:fs";
import { parseArgs } from "node:util";
import {
  citationQueue,
  acknowledgeChange,
  type CitationCheck,
} from "../src/lib/citation-review.ts";

const file = new URL("../../../.tmp/sources.json", import.meta.url);
const temp = new URL("sources.review.tmp", file);
if (!existsSync(file)) throw new Error("Run pnpm sources:audit first.");
const { values } = parseArgs({
  options: {
    state: { type: "string" },
    host: { type: "string" },
    limit: { type: "string", default: "15" },
    accept: { type: "string" },
    signature: { type: "string" },
    json: { type: "boolean" },
  },
});
const raw = readFileSync(file, "utf8");
const report: {
  items: CitationCheck[];
  pendingChanges: number;
  counts: Record<string, number>;
} = JSON.parse(raw);
if (values.accept !== undefined || values.signature !== undefined) {
  const index = report.items.findIndex((item) => item.url === values.accept);
  const row = report.items[index];
  const accepted = row && acknowledgeChange(row, values.signature ?? "");
  if (!accepted)
    throw new Error(
      "Choose a pending changed URL and its exact current signature from the report. No change saved."
    );
  report.items[index] = accepted;
  report.pendingChanges = report.items.filter((r) => r.changedSince).length;
  report.counts.changed = (report.counts.changed ?? 1) - 1;
  report.counts.reachable = (report.counts.reachable ?? 0) + 1;
  if (readFileSync(file, "utf8") !== raw)
    throw new Error("The audit has changed, refresh the queue.");
  writeFileSync(temp, JSON.stringify(report));
  renameSync(temp, file);
  console.log("Acknowledged the local comparison for", accepted.url);
} else {
  const limit = Number(values.limit);
  if (!Number.isSafeInteger(limit) || limit < 1)
    throw new Error("--limit expects a positive integer.");
  const queue = citationQueue(report.items).filter(
    (row) =>
      (!values.state || row.state === values.state) &&
      (!values.host || new URL(row.url).hostname === values.host)
  );
  const items = queue.slice(0, limit);
  if (values.json) {
    console.log(JSON.stringify({ matching: queue.length, items }, null, 2));
  } else {
    console.log(
      `Showing ${items.length} of ${queue.length} citation checks. A response code alone cannot verify a claim.`
    );
    for (const row of items) {
      const references = [...new Set(row.references.map((r) => r.path))].sort();
      console.log(`\n${row.state} ${row.status || "—"}  ${row.url}`);
      if (row.location) console.log("  Redirect to", row.location);
      if (row.retryAt) console.log("  Retry after", row.retryAt);
      if (row.changedSince)
        console.log(
          "  Changed since",
          row.changedSince,
          "· signature",
          row.signature
        );
      console.log(" ", references.join(", "));
    }
  }
}
