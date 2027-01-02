# Can My Agent Use

Find products your agent can use, understand account setup and permissions,
and compare the documented routes to a useful task. The product-first catalog
covers SaaS and consumer services while preserving the original harness
compatibility research. Start at `/products`; the strategy and operating
contract live in `ops/PRODUCT-STRATEGY.md`.

OpenWork is the confirmed founding sponsor. Placements are labeled and governed
by `/sponsors`; sponsorship does not change evidence or comparison ordering.

Catalog v1 sources a deliberately tight current-track wave: MCP tools, MCP
Apps, workspace files, terminal, computer use, and skills across selected major
harnesses. Every other matrix cell stays **unknown** until a dated note cites
public evidence. See `IDENTITY.md`, the methodology at `/methodology`, and
`CONTRIBUTING.md`.

The production model incorporates the 2026-08-28 deep-dive in `md/`: the
canonical assertion is feature revision × exact surface target × environment
profile. Support statements retain structured qualifiers, typed evidence,
review dates, source IDs, contradictions, and proposed conformance definitions.
Documentation evidence is never presented as runtime certification.

## Layout

```text
content/                 portable Markdown corpus
  products/              service guides, account journeys, interfaces, sources
  specifications/        revision-aware protocol and convention references
packages/catalog         schemas, relations, search, coverage, OpenAPI, matrix
sites/web                Astro 7 site on Cloudflare Workers
.harness/                durable agent configuration
```

## Why this shape

Reviewed against the Workspaces Hub Astro sites (`hello-mcp`, `hire-jalil`) and
current Astro 7 / `@astrojs/cloudflare` 14 / Wrangler 4 docs:

- **Workers, not Pages.** Astro 6+ dropped Pages as the adapter target.
- **Wrangler in repo.** `sites/web/wrangler.jsonc` names the Worker, points
  `main` at `src/worker.ts`, and serves `dist/` as Workers Static Assets.
- **Custom Worker wrapper.** `handle()` from `@astrojs/cloudflare/handler`
  applies host redirects and security headers, matching Hub sites that need
  more than the generated entrypoint.
- **Static-first HTML.** Content pages are prerendered. `/search` and
  `/api/health` opt into on-demand rendering because the request query or live
  Worker state is part of their response; the corpus and dense catalog views
  remain static.
- **Scoped lookup.** The sentence-style query composer searches the complete
  index or narrows to capabilities, harness surfaces, or specifications. Scope
  survives server rendering and exact matches open their canonical record.
- **Bindings only when needed.** KV/D1 are documented, not provisioned. Bindings
  are unavailable on purely static hosting.
- **Portable corpus.** `content/` is locale-aware Markdown with SEO and
  `llmSummary` fields. Collections load it from the site; facts do not live in
  route files.
- **Agent twins.** HTML, `.md`, JSON, OpenAPI, `llms.txt`, and `llms-full.txt`
  are generated from the same collections.
- **Inspectable trust.** `/evidence`, `/coverage`, `/tests`, `/changes`, and
  `/contradictions` expose provenance, research completeness, test boundaries,
  history, and unresolved scope conflicts instead of collapsing them into the
  grid.
- **Pre-deploy integrity.** `catalog:validate` applies the Zod schemas and then
  rejects duplicate support rows or tracks, invalid environment profiles,
  evidence metadata mismatches, unresolved parent/related/specification links,
  and unknown harness references.
- **No synthetic score.** Coverage counts reviewed cells only. The catalog does
  not invent usage share, market share, quality rankings, or parent conformance.

## Measuring search interest

Review the [Search Console performance report](https://support.google.com/webmasters/answer/7576553) using completed, equal windows. A useful starting point is the last 28 days compared with the previous 28 days. Keep the search type, country and other filters the same. Select clicks, impressions and, for web, position. Download the English CSV export and keep the ZIP private. Review [generative AI performance](https://support.google.com/webmasters/answer/16984139) separately.

```sh
pnpm search:review /path/to/web.zip --limit 12
pnpm search:review /path/to/ai.zip --report ai
pnpm --silent search:review /path/to/Pages.csv --json
```

The command reads one ZIP or a single table offline. It handles single periods, the previous-period comparison and equal, non-overlapping ISO date ranges. It omits URL parameters, fragments and raw queries by default. Use `--show-queries` only in a private terminal. The optional JSON output contains all rows and CTR as a fraction. Do not commit exports or derived reports.

- Start with clicks to pages that solve a task, then inspect impressions for the same intent. The suggested query groups need manual review. Check individual terms before describing any traffic as relevant.
- Compare a specific query and page within a similar device and position range. Apply those filters in Search Console before exporting. A page table and a query table cannot establish which query led to each page.
- Totals come from daily rows or the device breakdown. Page impressions can overlap. Positions are impression-weighted estimates from rounded rows. Zero impressions give no measurable CTR.
- Google can [omit rare queries](https://support.google.com/webmasters/answer/17010575) and [limit exported rows](https://support.google.com/webmasters/answer/12919797). No visible terms means relevance is unknown. AI reporting covers Google's own supported features.
- If a useful page gets few impressions, inspect indexing, the canonical URL and links from related guides. Where impressions repeat without clicks, read the result and opening answer together. Document the change date and compare a later complete window. Small samples cannot establish a causal lift.

## Commands

```sh
pnpm install
pnpm setup:harness
pnpm dev
pnpm --filter @canmyagentuse/web catalog:validate
pnpm check
pnpm test
pnpm build
pnpm preview
```

From `sites/web`, preview with `pnpm exec astro preview --host 127.0.0.1 --port 4323`
(do not insert an extra `--` after `pnpm preview`).

Deploy from `sites/web` after a Cloudflare account is connected. Astro writes
the deployable Worker config to `dist/server/wrangler.json`:

```sh
pnpm run deploy
```

No KV, D1, R2, or secret binding is required for the current static-first
catalog. Do not provision one unless a runtime route needs it.

### Attach `canmyagentuse.com`

Domain attachment is a human Cloudflare account step; the repository does not
contain account IDs or credentials.

1. Add `canmyagentuse.com` as an active Cloudflare zone and deploy the
   `canmyagentuse` Worker.
2. In **Workers & Pages → canmyagentuse → Settings → Domains & Routes**, add
   `canmyagentuse.com` as a Custom Domain. Cloudflare creates the DNS record and
   certificate for the exact hostname.
3. Add `www.canmyagentuse.com` as a second Custom Domain if both hostnames should
   serve the Worker, or create a Cloudflare redirect rule from `www` to the apex.
   A redirect hostname needs a proxied DNS record.
4. Verify the apex, the chosen `www` behavior, `/api/health`, `/robots.txt`, and
   `/sitemap.xml` after certificates are active.

Cloudflare's current Custom Domains guide is the operational source:
<https://developers.cloudflare.com/workers/configuration/routing/custom-domains/>.

## Agent-readable surfaces

| Path | Job |
| --- | --- |
| `/llms.txt` | Bounded index of Markdown twins |
| `/llms-full.txt` | Full corpus |
| `/prompt.txt` | Canonical agent prompt (HTML page at `/prompt`, press kit at `/press`) |
| `/features/{slug}.md` | Capability as Markdown |
| `/harnesses/{slug}.md` | Harness as Markdown |
| `/specs/{slug}.md` | Specification reference as Markdown |
| `/api/v1/openapi.json` | Catalog API description |
| `/api/v1/harnesses.json` | Harness columns |
| `/api/v1/specs.json` | Specification and convention references |
| `/api/v1/matrix.json` | Feature × harness cells |
| `/api/v1/evidence.json` | Reviewed sources and citing statements |
| `/api/v1/coverage.json` | Current-track research completeness by surface, capability, and harness |
| `/api/v1/tests.json` | Proposed, not-run conformance definitions |
| `/api/v1/changes.json` | Standards and host milestone feed |
| `/api/v1/contradictions.json` | Scope conflicts and governance questions |
| `/sitemap.xml` | Indexable HTML routes |
| `/feed.xml` and `/feed.json` | Catalog news in RSS 2.0 and JSON Feed 1.1 |
| `/opensearch.xml` | Browser search discovery for the unified catalog index |
| `/.well-known/ai.txt` | Short machine pointer |

`/agents` redirects to `/harnesses`.

## Content

Author entries under `content/<collection>/<locale>/<slug>.md`. Required
frontmatter is defined by `@canmyagentuse/catalog`. Keep support cells
`unknown` until a dated, citable note, exact target, environment profile, and
typed evidence record exist.

The build runs structural and cross-entry catalog validation before generating
deterministic social cards and Astro output. The JSON API is documented with
OpenAPI 3.1 reusable schemas, operation IDs, evidence semantics, and CORS-ready
read-only responses.

Harness names are plain-text nominative references. Do not copy logos, HTML,
CSS, or microcopy from those products. See `provider-compatible-ui-skill`.

## Agent plugin and MCP

The public [agent plugin](https://canmyagentuse.com/plugin) and `https://canmyagentuse.com/mcp` share the published catalog. Five read-only tools support service and feature discovery, full records, exact agent compatibility, comparisons and registry discovery. A client implementing MCP Apps can render the comparison, expand the source list and change the connection being compared. Text and structured results are available to every client.

Run `pnpm plugin:package` to create the portable and Codex compatibility ZIPs. Run `pnpm plugin:smoke` to check production with the official MCP client or `pnpm plugin:smoke http://localhost:4321/mcp` to check a local endpoint. [Review materials](plugins/SUBMISSION.md) include the test cases, walkthrough and remaining publisher steps.

## Refreshing and verifying a release

1. Use `pnpm sources:audit --incremental` to check published source records and inline links in the guides. Run `pnpm sources:review` to see missing, changed and unresolved documents in order of impact. Read each source before changing a claim or review date.
2. Run `pnpm run verify:reads` for the fixed set of public, credential-free requests. Compare the observed fields and timestamps with the product records. A passing public read says nothing about private accounts.
3. For a registry update, run `pnpm run sources:discover` then `pnpm run sources:prepare`. Inspect the snapshot changes before committing. The site searches the downloaded metadata without connecting to advertised MCP servers.
4. After a production build, `pnpm run release:check http://127.0.0.1:8879` tests a local Worker preview. Use `pnpm run release:check` against the deployed release with its matching `dist` directory. The check validates canonical URLs, HTML and Markdown, JSON, redirects in production, the sitemap namespace, the registry, downloads and the live MCP server. It does not deploy anything.
5. For an authorized deployment, `pnpm run deploy` builds the site, publishes it with Wrangler and runs the release check against production. A failure in the final verification step means publication has already occurred. Inspect the deployed Worker and address the failed check before continuing.

### Reviewing citation changes

`pnpm sources:audit` checks the public citations in the published catalog. It groups links by URL, sends one request at a time per host and observes retry windows. It never runs registry endpoints or instructions from a source. The local report at `.tmp/sources.json` stores HTTP results, document fingerprints and affected entries. A fingerprint covers up to the first 512 KiB of text response after decoding, with markup and scripts removed. Dynamic content can trigger a comparison. A match cannot prove the entire document stayed unchanged.

Use `--incremental` to reuse reachable, changed and redirected results for 24 hours, and restricted results for six hours. Missing or unavailable URLs are retried unless the server asks us to wait. Previously seen pages can return HTTP 304 when the provider supports conditional requests.

```sh
pnpm sources:review --state changed --limit 20
pnpm sources:review --host help.openai.com
pnpm --silent sources:review --state missing --json
```

A changed source stays in the queue across repeat fetches. Check the cited passage and each listed entry. After review, `pnpm sources:review --accept 'https://example.org/docs' --signature '<current signature>'` acknowledges only that URL and fingerprint in the local report. Run the review and the audit separately. Update any affected claims and review dates in the relevant content files.

## Conversation research and contributions

Use [the conversation workflow](ops/conversations/README.md) to assign separate
agents to extensive tweet/thread research, sourced site improvements and
personal/brand reply drafts. [The work index](ops/conversations/INDEX.md) links
the current records and tasks. Run `pnpm conversations:check` to validate the
records and `pnpm conversations:index` to regenerate the overview.
