import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";
const root = fileURLToPath(new URL("../", import.meta.url));
const manifest = JSON.parse(
  readFileSync(
    new URL("../../../plugins/can-my-agent-use/plugin.json", import.meta.url),
    "utf8"
  )
);
const recording = manifest.extensions["com.openai"].review.demo_recording_url;
const local = (path) => readFileSync(join(root, "dist", "client", path));
const site = "https://canmyagentuse.com";
const target = new URL(process.argv[2] ?? site).origin;
if (target !== site && !/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(target))
  throw Error("Use localhost preview or the catalog domain.");
async function download(path, accept = "*/*") {
  const r = await fetch(target + path, {
    headers: { Accept: accept },
    signal: AbortSignal.timeout(30000),
  });
  assert.equal(r.status, 200, `${path} responded ${r.status}`);
  return r;
}
if (recording) {
  const path = new URL(recording).pathname;
  const video = local(path);
  for (const [range, offset] of [
    ["bytes=0-63", 0],
    ["bytes=-64", video.length - 64],
  ]) {
    const r = await fetch(target + path, {
      headers: { Range: range },
      signal: AbortSignal.timeout(30000),
    });
    assert.equal(r.status, 206, `Video preview does not support ${range}`);
    assert.equal(
      r.headers.get("content-range"),
      `bytes ${offset}-${offset + 63}/${video.length}`
    );
    assert.ok(
      Buffer.from(await r.arrayBuffer()).equals(
        video.subarray(offset, offset + 64)
      ),
      `Seek mismatch at ${offset}`
    );
  }
  console.log("PASS video playback ranges", path);
}
const results = [];
const apps = JSON.parse(local("/api/v1/products.json").toString()).items;
const clients = [
  ...new Set(
    apps.flatMap((item) => item.clientTasks?.map((t) => t.client) ?? [])
  ),
].sort();
assert.ok(
  clients.length >= 5 && clients.includes("gemini"),
  "Missing agent guides"
);
const comparisons = readdirSync(join(root, "dist/client"))
  .filter(
    (name) =>
      name === "compare-apps.md" || /^[a-z0-9-]+-vs-[a-z0-9-]+\.md$/.test(name)
  )
  .map((name) => name.slice(0, -3));
assert.ok(
  comparisons.includes("compare-apps") && comparisons.length >= 9,
  "Missing comparison guides"
);
const profiles = [
  "cursor",
  "grok-build-tui",
  "windsurf",
  "devin-cli",
  "codex-cli",
  "claude-cli",
  "gemini-web",
  "gemini-cli",
].map((slug) => `/harnesses/${slug}`);
const shortcuts = new Map([
  ["/search?q=Can+ChatGPT+read+Gmail%3F", "/products/gmail#chatgpt"],
  ["/search?q=Notion+vs+Asana", "/compare-apps#apps=notion,asana"],
  ["/search?q=75+MB+PDF", "/features/upload-limits#file=pdf&size=75&unit=MB"],
  ["/search?q=Codex+vs+Claude+Code", "/compare?a=codex-cli&b=claude-cli"],
]);
const checks = [
  ...Array.from(shortcuts.keys(), (path) => [path, "text/html"]),
  ["/search?harness=chatgpt-web&support=yes", "text/html"],
  ...profiles.flatMap((path) => [
    [path, "text/html"],
    [path, "text/markdown"],
  ]),
  ["/api/v1/harnesses.json", "application/json"],
  ...(recording ? [[new URL(recording).pathname, "video/mp4"]] : []),
  ...comparisons.flatMap((slug) => [
    [`/${slug}`, "text/html"],
    [`/${slug}`, "text/markdown"],
  ]),
  ...clients.flatMap((client) => [
    [`/${client}-integrations`, "text/html"],
    [`/${client}-integrations`, "text/markdown"],
  ]),
  ...["harnesses", "features", "evidence"].flatMap((page) => [
    [`/${page}`, "text/html"],
    [`/${page}.md`, "text/markdown"],
  ]),
  ["/api/v1/evidence.json", "application/json"],
  ["/matrix", "text/html"],
  [
    "/matrix.md?q=server+role&pin=codex-cli&surface=cli&coverage=sourced&sort=alphabetical",
    "text/markdown",
  ],
  ["/compare", "text/html"],
  [
    "/compare.md?a=codex-cli&b=claude-cli&view=status&q=server+role",
    "text/markdown",
  ],
  ["/compare.md?a=chatgpt-web&b=chatgpt-desktop&q=MCP", "text/markdown"],
  ["/products/notion", "text/html"],
  ["/products/google-drive", "text/html"],
  ["/api/v1/products/github.json", "application/json"],
  ["/features/upload-limits", "text/html"],
  ["/features/upload-limits.md", "text/markdown"],
  ["/api/v1/features/upload-limits.json", "application/json"],
  ["/features/data-residency", "text/html"],
  ["/features/mcp-tools", "text/html"],
  ["/api/health", "application/json"],
  ["/", "text/html"],
  ["/products", "text/html"],
  ["/products/github", "text/html"],
  ["/products/github", "text/markdown"],
  ["/products/github.md", "text/markdown"],
  ["/plugin", "text/html"],
  ["/terms", "text/html"],
  ["/privacy", "text/html"],
  ["/mcp-registry", "text/html"],
  ["/search-index.json", "application/json"],
  ["/api/v1/products.json", "application/json"],
  ["/api/v1/openapi.json", "application/json"],
  ["/api/v1/", "application/json"],
  ["/.well-known/agent-skills/index.json", "application/json"],
  ["/.well-known/api-catalog", "application/linkset+json"],
  ["/sitemap.xml", "application/xml"],
  ["/llms.txt", "text/plain"],
  ["/robots.txt", "text/plain"],
  ["/search?q=Notion", "text/html"],
  ["/plugins/can-my-agent-use.zip", "application/zip"],
  ["/plugins/can-my-agent-use-codex.zip", "application/zip"],
];
for (const [path, type] of checks) {
  const r = await download(path, type === "text/markdown" ? type : "*/*");
  const returned = r.headers.get("content-type") ?? "";
  assert.ok(
    returned.includes(type),
    `${path} returned ${returned} for ${type}`
  );
  const raw = Buffer.from(await r.arrayBuffer());
  const text =
    type === "video/mp4" || type === "application/zip" ? "" : raw.toString();
  assert.ok(raw.length > 0);
  if (type.includes("json")) JSON.parse(text);
  if (path.includes("/features/upload-limits")) {
    const expected = JSON.parse(
      local("/api/v1/features/upload-limits.json").toString()
    ).uploadLimits;
    assert.ok(expected.length >= 24);
    if (type === "application/json")
      assert.deepEqual(JSON.parse(text).uploadLimits, expected);
    if (type === "text/html") {
      assert.match(text, /data-upload-checker/);
      assert.doesNotMatch(text, /type="file"/);
      assert.equal(
        text.match(/<details\b[^>]*\bdata-size-row\b/g)?.length,
        expected.length
      );
    }
    if (type === "text/markdown") {
      assert.ok(
        expected.every(
          (row) => text.includes(row.scope) && text.includes(row.detail)
        )
      );
    }
  }
  if (path === "/api/v1/harnesses.json") {
    const slugs = JSON.parse(text).items.map((client) => client.slug);
    assert.ok(!slugs.includes("chatgpt-cli"));
    assert.ok(
      profiles.every((profile) => slugs.includes(profile.split("/").pop()))
    );
  }
  if (type === "text/html" && profiles.includes(path)) {
    const atomic = JSON.parse(
      local("/api/v1/features.json").toString()
    ).items.filter((f) => f.capabilityKind === "atomic");
    assert.equal(
      text.match(/data-client-row/g)?.length,
      atomic.length,
      `${path} prerendered capabilities`
    );
    assert.match(
      text,
      /<noscript>[\s\S]*?\.cp-feature\[data-later\]\s*\{\s*display:\s*grid/
    );
    assert.ok(
      atomic.every((f) =>
        text.includes(
          `/features/${f.slug}#cell-${path.split("/").pop()}-current`
        )
      )
    );
  }
  if (type === "text/html" && path.startsWith("/features/")) {
    const harnesses = JSON.parse(
      local("/api/v1/harnesses.json").toString()
    ).items;
    assert.ok(
      harnesses.every((h) => text.includes(`id="cell-${h.slug}-current"`)),
      `${path} prerendered clients`
    );
    assert.match(
      text,
      /<noscript>[\s\S]*?\.cp-row\[data-track\]\s*\{\s*display:\s*block/
    );
  }
  if (type === "text/markdown" && path.startsWith("/compare.md?")) {
    const params = new URL(path, site).searchParams;
    const rows = text.split("\n").filter((line) => line.startsWith("| ["));
    assert.ok(rows.length > 0 && text.includes(`## Results (${rows.length})`));
    const href = text.match(/\[Open these results\]\(([^)]+)\)/)?.[1];
    assert.ok(href && new URL(href).pathname === "/compare");
    for (const [name, value] of params)
      assert.equal(
        new URL(href).searchParams.get(name),
        value,
        `${name} filter changed`
      );
    for (const key of ["a", "b"])
      assert.ok(
        rows.every((row) => row.includes(`#cell-${params.get(key)}-current`))
      );
  } else if (type === "text/markdown" && path.startsWith("/matrix.md?")) {
    const params = new URL(path, site).searchParams;
    const href = text.match(/\[View this matrix\]\(([^)]+)\)/)?.[1];
    assert.ok(href && new URL(href).pathname === "/matrix");
    for (const [k, v] of params)
      assert.equal(new URL(href).searchParams.get(k), v);
    const clients = JSON.parse(
      local("/api/v1/harnesses.json").toString()
    ).items.filter((c) => c.surface === "cli");
    assert.ok(
      text.includes(`## Matrix (1 feature × ${clients.length} agents)`)
    );
    assert.ok(text.includes("| Feature | [Codex CLI]("));
    assert.ok(
      clients.every((c) =>
        text.includes(`/features/mcp-server-role#cell-${c.slug}-current`)
      )
    );
    assert.ok(!text.includes("#cell-chatgpt-web-current"));
  } else if (type === "text/markdown")
    assert.ok(
      raw.equals(local(path.endsWith(".md") ? path : `${path}.md`)),
      `${path} Markdown differs from build`
    );
  if (type === "video/mp4")
    assert.ok(
      raw.equals(local(path)) && raw.toString("ascii", 4, 8) === "ftyp",
      "Missing or outdated walkthrough"
    );
  if (type === "text/html" && !path.includes("?"))
    assert.ok(
      text.includes(
        `rel="canonical" href="${site}${path === "/" ? "/" : path}"`
      ),
      `${path} canonical`
    );
  if (comparisons.includes(path.slice(1))) {
    const pair =
      path === "/compare-apps"
        ? ["notion", "obsidian"]
        : path.slice(1).split("-vs-");
    for (const slug of pair)
      assert.ok(
        text.includes(
          `/products/${slug}${type === "text/markdown" ? ".md" : ""}`
        ),
        `${path} missing ${slug}`
      );
    assert.ok(
      text.includes("Public API test") && text.includes("Agent examples"),
      `${path} table`
    );
  }
  if (path.endsWith("-integrations")) {
    const client = path.slice(1, -"-integrations".length);
    const tasks = apps.flatMap(
      (app) => app.clientTasks?.filter((t) => t.client === client) ?? []
    );
    if (type === "text/html")
      assert.equal(
        (text.match(/data-client-example(?![\\w-])/g) ?? []).filter(Boolean)
          .length >= tasks.length,
        true,
        `${path} task count`
      );
    else
      for (const task of tasks) {
        assert.ok(
          text.includes(task.question) && text.includes(task.prompt),
          `${path} missing ${task.question}`
        );
      }
  }
  if (path === "/harnesses" || path === "/features") {
    const entries = JSON.parse(local(`/api/v1${path}.json`).toString()).items;
    assert.ok(
      text.includes("data-dir-form") && text.includes("data-copy-link")
    );
    assert.equal(text.match(/data-dir-row="/g)?.length, entries.length);
    assert.ok(entries.every((e) => text.includes(`href="${path}/${e.slug}"`)));
  }
  if (path === "/matrix") {
    const cells = JSON.parse(local("/api/v1/matrix.json").toString()).cells;
    assert.equal(
      text.match(/#cell-[a-z0-9-]+-current"/g)?.length,
      cells.length
    );
    assert.equal(
      text.match(/data-matrix-row="/g)?.length,
      new Set(cells.map((c) => c.feature)).size
    );
    assert.ok(
      text.includes("ChatGPT web") &&
        text.includes("ChatGPT desktop") &&
        text.includes('name="pin"')
    );
  }
  if (path === "/evidence") {
    const rows = JSON.parse(local("/api/v1/evidence.json").toString()).items;
    const total = new Set(rows.map((row) => row.href)).size;
    assert.ok(text.includes(`data-total="${total}"`));
    assert.equal(text.match(/data-ref-link/g)?.length, Math.min(12, total));
    assert.ok(text.includes('href="/evidence.md"') && text.includes("#cell-"));
  }
  if (path === "/compare") {
    const features = JSON.parse(
      local("/api/v1/features.json").toString()
    ).items;
    assert.equal(
      (text.match(/data-comparison="/g) ?? []).length,
      features.filter((f) => f.capabilityKind === "atomic").length
    );
    assert.ok(
      text.includes("#cell-codex-cli-current") &&
        text.includes("#cell-claude-cli-current") &&
        text.includes("data-compare-form")
    );
  }
  if (path.startsWith("/compare.md?a=codex-cli")) {
    assert.ok(
      text.includes("#cell-codex-cli-current") &&
        text.includes("#cell-claude-cli-current") &&
        text.includes("mcp-server-role") &&
        text.includes("## Results (1)") &&
        text.includes("view=status"),
      "Comparison must preserve both cells and selected filters"
    );
  }
  if (path.startsWith("/compare.md?a=chatgpt-web")) {
    assert.ok(
      text.includes("ChatGPT web") && text.includes("ChatGPT desktop"),
      "Comparison must distinguish web and desktop"
    );
  }
  if (path === "/products/google-drive")
    assert.ok(
      text.includes("Google Drive") && text.includes('id="sources"'),
      "Drive metadata"
    );
  if (path === "/api/v1/products/github.json")
    assert.ok(
      raw.equals(local(path)) && JSON.parse(text).clientTasks?.length,
      "Missing GitHub example or old build"
    );
  if (path === "/plugin") {
    assert.ok(
      text.includes('id="support"') &&
        text.includes("can-my-agent-use.zip") &&
        text.includes(manifest.version)
    );
    assert.equal(
      (text.match(/data-example="/g) ?? []).length,
      9,
      "Nine runnable examples"
    );
    if (recording)
      assert.ok(text.includes(new URL(recording).pathname), "Walkthrough link");
  }
  if (path === "/sitemap.xml")
    assert.ok(
      text.includes('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"') &&
        text.includes(`<loc>${site}/compare-apps</loc>`),
      "Sitemap namespace or comparison URL"
    );
  if (path === "/products/github" && type === "text/markdown")
    assert.ok(text.includes("Observed public read"));
  if (path === "/.well-known/api-catalog")
    assert.ok(text.includes("/api/v1/mcp-registry.json"));
  if (
    path === "/api/v1/products.json" ||
    path === "/api/v1/evidence.json" ||
    type === "application/zip" ||
    path === "/sitemap.xml" ||
    path === "/search-index.json"
  )
    assert.ok(raw.equals(local(path)), `${path} differs from the release`);
  if (path === "/robots.txt")
    assert.ok(text.includes(`Sitemap: ${site}/sitemap.xml`));
  if (path === "/") {
    const menu = text.match(
      /<details[^>]*data-compare-menu[^>]*>[\s\S]*?<\/details>/
    )?.[0];
    for (const href of [
      "/compare-apps",
      "/compare",
      "/features/upload-limits",
      "/matrix",
    ])
      assert.ok(
        menu?.includes(`href="${href}"`),
        `Missing navigation to ${href}`
      );
  }
  if (path === "/search-index.json") {
    const index = JSON.parse(text);
    assert.ok(index.every((item) => item.slug && item.title));
    for (const app of apps.filter((a) => a.clientTasks?.length))
      assert.deepEqual(
        index.find((i) => i.kind === "product" && i.slug === app.slug)
          ?.clientTasks,
        app.clientTasks.map(({ client, question }) => ({ client, question }))
      );
  }
  if (shortcuts.has(path)) {
    const match = text.match(/<a\b[^>]*data-search-match[^>]*>/)?.[0];
    assert.ok(text.includes("noindex"));
    assert.ok(
      match?.replaceAll("&amp;", "&").includes(`href="${shortcuts.get(path)}"`),
      `Missing shortcut ${path}`
    );
  }
  if (path === "/search?harness=chatgpt-web&support=yes") {
    const matches = text.match(
      /<ol class="search-results[^>]*>[\s\S]*?<\/ol>/
    )?.[0];
    assert.ok(matches?.includes('href="/features/'));
    assert.doesNotMatch(matches, /href="\/(products|specs|harnesses)\//);
  }
  if (path === "/search?q=Notion")
    assert.ok(text.includes("noindex") && text.includes("/products/notion"));
  results.push([path, raw.length]);
  console.log("PASS", type, path, raw.length);
}
if (target === site) {
  for (const [from, to] of [
    ["http://canmyagentuse.com/products/notion", `${site}/products/notion`],
    [
      "https://www.canmyagentuse.com/features/mcp-tools",
      `${site}/features/mcp-tools`,
    ],
    [`${site}/report?feature=mcp-tools`, `${site}/report#feature=mcp-tools`],
  ]) {
    const redirect = await fetch(from, {
      redirect: "manual",
      signal: AbortSignal.timeout(10000),
    });
    assert.ok(
      [301, 308].includes(redirect.status),
      `${from} ${redirect.status}`
    );
    assert.equal(redirect.headers.get("location"), to);
    console.log("PASS redirect", from);
  }
}
const registry = await download("/api/v1/mcp-registry.json");
const bytes = Buffer.from(await registry.arrayBuffer());
assert.ok(
  bytes.equals(local("/api/v1/mcp-registry.json")),
  "Registry export mismatch"
);
console.log(
  "PASS registry",
  JSON.parse(bytes.toString()).items.length,
  "names"
);
console.log("Verified", results.length + 1, "representations on", target);
const smoke = spawnSync(
  process.execPath,
  [
    "--experimental-strip-types",
    join(root, "scripts/smoke-mcp.ts"),
    `${target}/mcp`,
  ],
  { stdio: "inherit" }
);
assert.equal(smoke.status, 0, "MCP verification failed");
