// Offline crawl of the published site. Run after Astro, before deploying to Workers.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { resolve, relative } from "node:path";
import { fileURLToPath } from "node:url";
import {
  SITE,
  jsonPathForPagePath,
  markdownPathForPagePath,
} from "../../../packages/catalog/src/index.ts";

const client = fileURLToPath(new URL("../dist/client/", import.meta.url));
const file = (path: string) => resolve(client, `.${path}`);
const read = (path: string) => readFileSync(file(path), "utf8");
const all = new Set(
  readdirSync(client, { recursive: true, encoding: "utf8" }).map(
    (p) => `/${p.replaceAll("\\", "/")}`
  )
);
const dynamic = new Set([
  "/.well-known/agent-skills/index.json",
  "/.well-known/api-catalog",
  "/api/v1",
  "/api/health",
  "/mcp",
  "/compare.md",
  "/matrix.md",
  "/search",
  "/search.md",
]);
const html = (path: string) =>
  path === "/" ? "/index.html" : `${path}/index.html`;
const exists = (path: string) =>
  dynamic.has(path) || all.has(html(path)) || all.has(path);
const abs = (path: string) => new URL(path, SITE.url).href;
const sitemap = read("/sitemap.xml");
if (
  !sitemap.includes(
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
  )
) {
  throw Error(
    "Invalid sitemap namespace. Use the Sitemap Protocol 0.9 urlset declaration."
  );
}
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (m) => new URL(m[1] ?? "", SITE.url)
);
const paths = new Set(urls.map((u) => u.pathname));
const errors = new Set<string>();
const warnings = new Set<string>();
const titles = new Map<string, string>();
const summaries = new Map<string, string>();
const linked = new Set<string>();
const images = new Set<string>();
const pageIds = new Map<string, Set<string>>();
const anchors: { from: string; to: string; id: string }[] = [];
let markup = 0,
  links = 0,
  markdown = 0,
  json = 0;
if (!urls.length || paths.size !== urls.length)
  errors.add("Empty or duplicate URLs in sitemap");
if (!read("/robots.txt").includes(`Sitemap: ${SITE.url}/sitemap.xml`))
  errors.add("Missing sitemap directive");
for (const url of urls) {
  const path = url.pathname;
  if (
    url.origin !== SITE.url ||
    url.search ||
    url.hash ||
    !all.has(html(path)) ||
    (path !== "/" && path.endsWith("/"))
  ) {
    errors.add(`Noncanonical or missing sitemap document ${url.href}`);
    continue;
  }
  const content = read(html(path));
  const head = content.split("</head>")[0] ?? "";
  const title = head.match(/<title>([^<]+)<\/title>/)?.[1];
  const summary = head.match(/name="description" content="([^"]+)"/)?.[1];
  if (!title || !summary) errors.add(`Missing title or description ${path}`);
  for (const [value, map, kind] of [
    [title, titles, "title"],
    [summary, summaries, "description"],
  ] as const) {
    if (value && map.has(value))
      warnings.add(`Duplicate ${kind} on ${path} and ${map.get(value)}`);
    if (value) map.set(value, path);
  }
  if ((content.match(/<h1[ >]/g) ?? []).length !== 1)
    errors.add(`Expected one H1 on ${path}`);
  if (
    !head.includes(`rel="canonical" href="${url.href}"`) ||
    !head.includes(`property="og:url" content="${url.href}"`) ||
    head.includes("noindex")
  )
    errors.add(`Incorrect canonical, OG URL or noindex on ${path}`);
  const image = head.match(/property="og:image" content="([^"]+)"/)?.[1];
  if (
    !image?.startsWith(`${SITE.url}/`) ||
    !all.has(new URL(image).pathname) ||
    !head.includes('property="og:image:alt"')
  )
    errors.add(`Missing social card ${path}`);
  else images.add(image);
  const md = markdownPathForPagePath(path);
  const data = jsonPathForPagePath(path);
  if (
    !md ||
    !exists(md) ||
    !head.includes(`type="text/markdown" href="${abs(md)}"`)
  )
    errors.add(`Missing Markdown alternate ${path}`);
  else markdown++;
  if (data) {
    if (
      !exists(data) ||
      !head.includes(`type="application/json" href="${abs(data)}"`)
    )
      errors.add(`Missing JSON alternate ${path}`);
    else json++;
  }
  const blocks = [
    ...head.matchAll(
      /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g
    ),
  ];
  if (!blocks.length) errors.add(`No JSON-LD ${path}`);
  for (const block of blocks) {
    try {
      const node = JSON.parse(block[1] ?? "");
      if (!node["@context"] || !node["@type"]) throw Error();
      markup++;
    } catch {
      errors.add(`Invalid JSON-LD ${path}`);
    }
  }
  const visible = content.replace(
    /<(script|template)\b[^>]*>[\s\S]*?<\/\1>/gi,
    ""
  );
  const ids = new Set<string>();
  for (const match of visible.matchAll(/\sid="([^"]+)"/g)) {
    const id = match[1];
    if (!id) continue;
    if (ids.has(id)) errors.add(`Duplicate id #${id} on ${path}`);
    ids.add(id);
  }
  pageIds.set(path, ids);
  const hrefs = content
    .replace(/<script[\s\S]*?<\/script>/g, "")
    .matchAll(/<a\s[^>]*?href="([^"]+)"/g);
  for (const m of hrefs) {
    if (!m[1]) continue;
    const target = new URL(m[1].replaceAll("&amp;", "&"), url);
    if (target.origin !== SITE.url) continue;
    const to = target.pathname.replace(/\/+$/, "") || "/";
    // Hash parameters carry comparison and form state. Only check ordinary page anchors.
    if (target.hash && !target.hash.includes("=") && paths.has(to))
      anchors.push({
        from: path,
        to,
        id: decodeURIComponent(target.hash.slice(1)),
      });
    if (m[1].startsWith("#")) continue;
    if (!exists(to)) errors.add(`Broken link to ${to} (e.g. ${path})`);
    if (to === "/report" && target.search)
      errors.add(`Crawlable correction variant on ${path}`);
    if (to !== path) linked.add(to);
    links++;
  }
}
for (const { from, to, id } of anchors)
  if (!pageIds.get(to)?.has(id))
    errors.add(`Missing anchor ${to}#${id} linked from ${from}`);
for (const path of paths)
  if (!linked.has(path)) warnings.add(`No incoming links to ${path}`);
for (const item of all) {
  if (!item.endsWith("/index.html")) continue;
  const path = item.slice(0, -"/index.html".length) || "/";
  if (!paths.has(path) && !read(item).split("</head>")[0]?.includes("noindex"))
    warnings.add(`Indexable HTML missing from sitemap: ${path}`);
}
for (const href of images) {
  const asset = readFileSync(file(new URL(href).pathname));
  const image = new DataView(asset.buffer, asset.byteOffset, asset.byteLength);
  if (image.getUint32(16) !== 1200 || image.getUint32(20) !== 630)
    errors.add(`Invalid image size ${href}`);
}
for (const path of [
  "/llms.txt",
  "/llms-full.txt",
  "/sitemap.md",
  "/api/v1/openapi.json",
  "/plugins/can-my-agent-use.zip",
  "/api/v1/mcp-registry.json",
]) {
  if (!existsSync(file(path)))
    errors.add(`Missing ${relative(client, file(path))}`);
}
console.log(
  JSON.stringify({
    pages: paths.size,
    titles: titles.size,
    descriptions: summaries.size,
    links,
    anchors: anchors.length,
    markdown,
    json,
    jsonLd: markup,
    images: images.size,
    errors: errors.size,
    warnings: warnings.size,
  })
);
for (const error of [...errors].sort().slice(0, 16)) console.error(error);
for (const warning of [...warnings].slice(0, 14)) console.warn(warning);
if (errors.size) process.exitCode = 1;
