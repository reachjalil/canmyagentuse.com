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
import { collectSources } from "../src/lib/source-review.ts";
import {
  type CitationCheck as Check,
  articleLinks,
  canReuseCheck,
  conditionalHeaders,
  reviewState,
  retryAfter,
} from "../src/lib/citation-review.ts";

const root = new URL("../../../", import.meta.url);
const folder = new URL(".tmp/", root);
mkdirSync(folder, { recursive: true });
const prior = new URL("sources.json", folder);
const partial = new URL("sources.partial.json", folder);
const started = Date.now();
const entries = [];
let additional = 0;
for (const collection of [
  "products",
  "features",
  "specifications",
  "harnesses",
  "pages",
  "categories",
  "reports",
  "news",
]) {
  const dir = new URL(`content/${collection}/en/`, root);
  for (const file of readdirSync(dir)
    .sort()
    .filter((name) => name.endsWith(".md"))) {
    const [, front, ...body] = readFileSync(new URL(file, dir), "utf8").split(
      /^---\s*$/m
    );
    const data = parse(front ?? "");
    if (data.status !== "published") continue;
    const sources: { href: string; reviewedAt?: string }[] = [
      ...(data.sources ?? data.resources ?? []),
      ...(data.review?.sources ?? []).map((href: string) => ({
        href,
        reviewedAt: data.review.reviewedAt,
      })),
    ];
    const links = articleLinks(body.join("\n---\n"), sources);
    additional += links.length;
    entries.push({
      path: `${collection}/${data.slug}`,
      sources: [...sources, ...links.map((href) => ({ href }))],
    });
  }
}
const rows = collectSources(entries);
type Row = (typeof rows)[number];

const before = new Map<string, Check>();
if (existsSync(prior))
  for (const check of JSON.parse(readFileSync(prior, "utf8")).items)
    before.set(check.url, check);
const checks: Check[] = [];
const queues = new Map<string, Row[]>();
const incremental = process.argv.includes("--incremental");
const paused = new Map<string, string>();
for (const row of before.values())
  if (row.status === 429 && row.retryAt && Date.parse(row.retryAt) > started)
    paused.set(new URL(row.url).hostname, row.retryAt);
for (const row of rows) {
  const old = before.get(row.url);
  if (old && canReuseCheck(old, started, incremental)) {
    checks.push({ ...old, ...row });
    continue;
  }
  const host = new URL(row.url).hostname;
  const queue = queues.get(host) ?? [];
  queue.push(row);
  queues.set(host, queue);
}
const reused = checks.length;
let requests = 0;
function save() {
  const counts = Object.fromEntries(
    Object.entries(Object.groupBy(checks, (item) => item.state)).map(
      ([state, items]) => [state, items?.length]
    )
  );
  const meta = {
    total: rows.length,
    reused,
    requests,
    extraArticleReferences: additional,
    pendingChanges: checks.filter((r) => r.changedSince).length,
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
  const old = before.get(row.url);
  requests++;
  try {
    const response = await fetch(row.url, {
      redirect: "manual",
      signal: AbortSignal.timeout(14000),
      headers: {
        ...conditionalHeaders(old),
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
    return reviewState(row, old, {
      checkedAt,
      status,
      location,
      signature,
      etag: response.headers.get("etag") ?? undefined,
      lastModified: response.headers.get("last-modified") ?? undefined,
      retryAt:
        status === 429 || status === 503
          ? (retryAfter(response.headers.get("retry-after"), Date.now()) ??
            (status === 429
              ? new Date(Date.now() + 3600000).toISOString()
              : undefined))
          : undefined,
    });
  } catch {
    return reviewState(row, old, { checkedAt, status, failed: true });
  }
}
const queue = [...queues.values()].sort((a, b) => b.length - a.length);
console.log(
  `${rows.length} unique citation URLs, ${reused} reused, ${queues.size} hosts to check`
);
async function worker() {
  for (let group = queue.shift(); group; group = queue.shift()) {
    let limited = group[0]
      ? paused.get(new URL(group[0].url).hostname)
      : undefined;
    for (const row of group) {
      if (limited)
        checks.push(
          reviewState(row, before.get(row.url), {
            status: 0,
            skipped: true,
            retryAt: limited,
            checkedAt: new Date().toISOString(),
          })
        );
      else {
        const result = await check(row);
        checks.push(result);
        if (result.status === 429) limited = result.retryAt;
      }
      if (checks.length % 100 === 0) save();
      if (!limited && row !== group.at(-1)) await pause(750);
    }
  }
}
await Promise.all(Array.from({ length: 10 }, worker));
save();
renameSync(partial, prior);
