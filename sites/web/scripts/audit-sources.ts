// Public editorial citations only. A retrieval result must never edit a claim or review date.
import { createHash } from "node:crypto";
import {
  readFileSync,
  readdirSync,
  writeFileSync,
  existsSync,
  mkdirSync,
  renameSync,
} from "node:fs";
import { setTimeout as pause } from "node:timers/promises";
import { parse } from "yaml";
import { collectSources, classify } from "../src/lib/source-review.ts";

const root = new URL("../../../", import.meta.url);
const folder = new URL(".tmp/", root);
mkdirSync(folder, { recursive: true });
const prior = new URL("sources.json", folder);
const partial = new URL("sources.partial.json", folder);
const entries = [];
for (const collection of ["products", "features", "specifications"]) {
  const dir = new URL(`content/${collection}/en/`, root);
  for (const file of readdirSync(dir)
    .sort()
    .filter((name) => name.endsWith(".md"))) {
    const data = parse(
      readFileSync(new URL(file, dir), "utf8").split(/^---\s*$/m)[1] ?? ""
    );
    if (data.status !== "published") continue;
    entries.push({
      path: `${collection}/${data.slug}`,
      sources: data.sources ?? data.resources ?? [],
    });
  }
}
const rows = collectSources(entries);
type Row = (typeof rows)[number];
interface Check extends Row {
  status: number;
  state: string;
  checkedAt: string;
  signature?: string;
  location?: string;
}
const before = new Map<string, Check>();
if (existsSync(prior))
  for (const check of JSON.parse(readFileSync(prior, "utf8")).items)
    before.set(check.url, check);
const checks: Check[] = [];
const queues = new Map<string, Row[]>();
for (const row of rows) {
  const old = before.get(row.url);
  if (
    old &&
    process.argv.includes("--incremental") &&
    Date.now() - Date.parse(old.checkedAt) < 86400000 &&
    old.state === "reachable"
  ) {
    checks.push({ ...old, ...row });
    continue;
  }
  const host = new URL(row.url).hostname;
  const queue = queues.get(host) ?? [];
  queue.push(row);
  queues.set(host, queue);
}
const started = Date.now();
function save() {
  const counts = Object.fromEntries(
    Object.entries(Object.groupBy(checks, (item) => item.state)).map(
      ([state, items]) => [state, items?.length]
    )
  );
  const meta = {
    total: rows.length,
    processed: checks.length,
    references: rows.reduce((sum, item) => sum + item.references.length, 0),
    elapsedSeconds: Math.round((Date.now() - started) / 1000),
    counts,
  };
  console.log(JSON.stringify(meta));
  writeFileSync(
    partial,
    JSON.stringify({
      ...meta,
      items: checks.toSorted((a, b) => a.url.localeCompare(b.url)),
    })
  );
}
async function check(row: Row): Promise<Check> {
  const checkedAt = new Date().toISOString();
  let status = 0;
  try {
    const response = await fetch(row.url, {
      redirect: "manual",
      signal: AbortSignal.timeout(14000),
      headers: {
        "User-Agent":
          "CanMyAgentUse/1.0 (documentation link review; +https://canmyagentuse.com/about)",
        Accept: "text/html,text/markdown,text/plain,*/*;q=0.1",
      },
    });
    status = response.status;
    let signature: string | undefined;
    let location: string | undefined;
    const to = response.headers.get("location");
    if (to && URL.canParse(to, row.url)) {
      const target = new URL(to, row.url);
      if (target.protocol === "https:")
        location = target.origin + target.pathname;
    }
    if (
      response.ok &&
      response.body &&
      response.headers.get("content-type")?.startsWith("text/")
    ) {
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let html = "";
      while (html.length < 524288) {
        const chunk = await reader.read();
        if (chunk.done) break;
        html += decoder.decode(chunk.value, { stream: true });
      }
      await reader.cancel();
      const visible = html
        .slice(0, 524288)
        .replace(/<(script|style|svg|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      if (visible)
        signature = createHash("sha256").update(visible).digest("hex");
    } else await response.body?.cancel();
    return {
      ...row,
      checkedAt,
      status,
      location,
      signature,
      state: classify(
        status,
        !!location,
        before.get(row.url)?.signature,
        signature
      ),
    };
  } catch {
    return { ...row, checkedAt, status, state: "unavailable" };
  }
}
const queue = [...queues.values()].sort((a, b) => b.length - a.length);
console.log(
  `${rows.length} unique citation URLs, ${queues.size} hosts to check`
);
async function worker() {
  for (let group = queue.shift(); group; group = queue.shift()) {
    let limited = false;
    for (const row of group) {
      if (limited)
        checks.push({
          ...row,
          status: 0,
          checkedAt: new Date().toISOString(),
          state: "skipped-after-limit",
        });
      else {
        const result = await check(row);
        checks.push(result);
        if (result.status === 429) limited = true;
      }
      if (checks.length % 100 === 0) save();
      if (!limited) await pause(750);
    }
  }
}
await Promise.all(Array.from({ length: 10 }, worker));
save();
renameSync(partial, prior);
