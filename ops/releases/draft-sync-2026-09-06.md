# Pending drafts integration — September 6, 2026

User request: commit useful remaining drafts, synchronize the remote and redeploy. The primary main checkout was temporarily stashed, fast-forwarded from aaeeabf to 6b283c6, and the complete tracked/untracked draft set reapplied cleanly, including the additive Notion changes. No previous published content was reverted. The user authorized this broader draft integration after the preceding evidence release.

## Included work

- Publish Evernote and Joplin, bringing the catalog to 24 product guides. First publication date is September 6; earlier source-review dates remain where not freshly reviewed.
- Add typed, source-linked before-account workflows and credential boundaries to all product records, their HTML/Markdown/JSON/OpenAPI representations, product cards and finder.
- Add two finder/MCP search filters: documented work without a pre-existing account, and API/MCP actions without private account credentials. Explicit false values work consistently in shared filtering and MCP search; false means no route established in the reviewed scope, not proof of impossibility.
- Require sources for positive action claims. Preserve the four lifecycle actions and five integration types.
- Integrate useful older app-selection and submission guidance while preserving the newer submission workflow. Exact prior drafts and their patch are archived in `ops/archive/social-drafts-2026-09-05/`, including the superseded unpublished email article and historical social working note. These are historical artifacts, not active posting instructions.

## Source corrections

Two bounded Luna read-only audits checked new note guides and positive before-account claims. The integrator also opened official material and corrected the following:

- [Evernote MCP](https://dev.evernote.com/mcp) uses OAuth; restricted developer tokens belong to the deprecated legacy route. [Legacy FAQ](https://dev.evernote.com/legacy/support/faq) documents support-reviewed key requests, not automatic new issuance. Supplied ENEX/HTML exports can be analyzed locally without connecting the agent to Evernote; creating an export needs account access.
- [Joplin MCP](https://joplinapp.org/help/apps/ai_mcp/) is local, off by default, and shares the Web Clipper token. Tool switches do not create token scopes or per-write confirmation. Local Terminal work does not require Joplin Cloud.
- [Google Calendar public links](https://support.google.com/calendar/answer/37083?hl=en) can be viewed without sign-in. Private calendar reads and edits remain authorized operations.
- [Postmark API overview](https://postmarkapp.com/developer/api/overview) documents public `POSTMARK_API_TEST` for non-delivering request validation. It is not a private account credential or evidence of delivery.
- [GitHub rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) and [search restrictions](https://docs.github.com/en/rest/search/search) are distinct; code search is not claimed as an anonymous API capability.
- [Temporary Cloudflare deployments](https://developers.cloudflare.com/workers/platform/claim-deployments/) create a temporary account and limited credentials. Claiming requires the owner to sign in or register; expiration and sensitive claim links remain explicit.
- Removed the blanket claim that `vercel build` is account-free. [Vercel build](https://vercel.com/docs/cli/build) may require project settings and environment setup; the separate Vercel Labs sandbox fallback stays experimental and host-specific.
- [Supabase local setup](https://supabase.com/docs/guides/local-development/cli/getting-started) downloads container images initially; no unconditional offline or permission-free promise remains.
- [Atom guest checkout](https://developers.atomtickets.com/) is distinct from partner API credentials. Guest purchase is not proof of approval to buy. Public retail/movie browsing is scoped to accessible web pages, with no live automation guarantee.

All provider findings are documentation review, not live account, email, purchase or note-write tests. No social action occurred.

## Validation

Narrow catalog checks and tests passed, followed by uncached repository checks and 139 tests (80 catalog, 59 web), zero Astro errors/warnings/hints, Biome, 78 conversation-workflow records and the final uncached build. Content validation found 24 product guides with valid source references and Markdown/JSON parity.

Local Worker preview: 88 routes matched the build bytes, including every product HTML/Markdown/individual JSON record, combined products JSON and OpenAPI, indexes, both new sharing images, and prior email/evaluation/plugin/signup/submission surfaces. MCP true/false combinations for both new filters matched the JSON catalog; complete Evernote/Joplin records passed. Results: 13 documented before-account options, two public API options (GitHub, Postmark). Browser review at 1280px and 390px confirmed working filters and no document overflow on the finder and new product pages. Cards wrap and long entrypoints remain within their containers.

## Publication proof

Published commit: `9026ef55385f13b13fecc24d058ef73361557ee9`. Exact-commit [CI 34071218330](https://github.com/reachjalil/canmyagentuse.com/actions/runs/34071218330) passed. Cloudflare Worker `814f93ed-69d8-4d24-9f9f-579857dc8416` deployed at `2026-09-07T00:53:54.058Z` (September 6, 17:53 PDT), serving 100% of traffic. Previous Worker: `ef8289ce-b155-441e-b4d3-0fb885522b5d`.

Production verification at `2026-09-07T00:54:26Z`: all 88 routes matched built bytes. All 24 product HTML/Markdown/JSON representations, OpenAPI, indexes and prior release pages passed. Both MCP filter flags were checked for true and false against the JSON catalog; Evernote and Joplin complete-record retrieval passed. Existing public MCP smoke also passed. The live mobile product finder returned GitHub and Postmark for the public API filter with document width 390px at a 390px viewport. See `draft-sync-2026-09-06.production.json`.

## Workspace reconciliation

Primary main is synchronized with the remote; all useful pending drafts are committed. The older social-release checkout was retired with `git worktree remove` without force after its exact HEAD `bb1c95870baece9c6504b63b6910445ee11de576` was proven merged, no task/open-file consumer was found, and every pending draft was matched byte for byte to the pushed archive. The two tracked edits are preserved as an exact patch, the two untracked drafts as exact files. Original branch/history retained. Its local preview SQLite state was retained in `/Users/jalillaaraichi/.codex/artifacts/draft-sync-2026-09-06/old-social-preview-state.tgz`.

Available space around old-checkout retirement increased from 3,484,248 to 3,662,160 KiB: an observed 177,912 KiB (173.7 MiB), subject to concurrent activity. The task's primary-checkout preview was stopped after production verification. Build/readback/deployment logs and verifier are retained under `/Users/jalillaaraichi/.codex/artifacts/draft-sync-2026-09-06/`. No social posting or provider operation occurred.
