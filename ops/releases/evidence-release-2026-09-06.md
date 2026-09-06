# Evidence release — September 6, 2026

## Scope and authorization

The owner authorized research, relevant site publication and deployment in the attached plan. This release publishes Field Note 03, “Can my agent send email?”, expands the existing Notion guide, and adds a practical integration-evaluation guide. A small mobile article-table overflow fix accompanies the content. No new schema or scoring system was introduced. No social post, message, provider account, email or purchase was performed.

Selected opportunity map: `ops/research/evidence-release-opportunity-map-2026-09-06.md`. Three GPT-5.6 Luna workers handled bounded discovery, email drafting and Notion drafting. The integrator independently checked primary sources, corrected claims, selected replies, integrated and verified the release. Primary checkout's unrelated draft edits and the older social-release checkout were preserved.

## Published destinations

- https://canmyagentuse.com/news/can-my-agent-send-email
- https://canmyagentuse.com/products/notion
- https://canmyagentuse.com/news/how-to-evaluate-an-agent-integration

Published content commit: `2ff9b31d644223ec5e6313ca54e38c8f34db84b6`. Cloudflare Worker `ef8289ce-b155-441e-b4d3-0fb885522b5d` at 100%, deployed `2026-09-06T23:53:27.251Z`. Previous Worker: `6513aa42-c01d-477f-8bd1-087406a44850`. Deployed the already validated `sites/web/dist/server/wrangler.json` with Wrangler; no duplicate deployment build.

## Evidence and editorial decisions

All provider capability findings are documentation review dated September 6, not an end-to-end provider test. The evaluation fixture is a proposed method; no token savings or task-success benchmark was run. Notion's current hosted MCP reference explicitly includes Custom Agent session tools; this was corrected during integration. Returned session events do not establish that every internal raw read reaches the outside host. MCP and REST event schemas are not assumed equivalent.

The email article adopts the previously unpublished draft as first published edition, review 03 version 1. An AgentMail payload-size/body-omission claim could not be substantiated in the current events reference and was removed. Attachment limits distinguish inline requests from attachments fetched by URL. Provider acceptance, delivery to a receiving server and human reading remain separate evidence. Source audit notes are in `ops/research/email-workflows-2026-09-06.md` and `ops/research/notion-permissions-2026-09-06.md`.

## Validation before deployment

- Narrow catalog validation passed: 125 features, 31 harnesses, 12 specifications, 1 report and 22 product guides.
- Uncached check and test: all five Turbo tasks passed; 136 tests (78 catalog and 58 web). Final uncached checks after content/CSS corrections passed with zero errors, warnings or hints.
- Final uncached build passed all three tasks after shortening the email sharing title to prevent overlap. Biome checked 183 files; `git diff --check` passed.
- Conversation validation passed 78 workflow records. Canonical conversations increased from 53 to 62 without padding the 100–200 research target.
- Local Worker preview: 21 routes matched the generated build byte for byte, including changed HTML and Markdown, JSON collections, indexes, sitemap, robots, three sharing images and existing plugin/signup/submission surfaces. Canonical, Open Graph, image alt, Twitter card and JSON-LD metadata checked. All 49 local link destinations from the changed rendered pages exist.
- MCP smoke test passed local search, complete-product retrieval, compatibility lookup and not-found behavior.
- Desktop article and sharing images visually inspected. Mobile at 390px: all three changed pages fit the viewport. Email table scrolls within its container; the initial document overflow was corrected.

## Research and contributions

Integrator batch: `ops/conversations/batches/2026-09-06__evidence-release__integrator-01.md`; scout batch: `ops/conversations/batches/2026-09-06__evidence-release__scout-01.md`. New canonical records preserve mirror/direct distinctions. Direct X observations came from signed-out public browser pages and cover rendered focal/parent/visible replies, not exhaustive thread coverage. A later independent mirror audit distinguishes authors' own continuations from owner participation.

Contribution list: `ops/conversations/replies/2026-09-06__both__evidence-release__integrator-01.md`. Six selected opportunities plus one meaningfully different account alternative passed production claim verification and are ready for human selection; three drafts remain blocked on a returned answer or release-specific research. Several share roots and should be treated as alternatives, not a posting sequence. Four standalone ideas are separate from thread replies. No posting outcome is inferred from publishing the site.

Concrete follow-ups: merchant checkout availability and receipt/cancellation evidence; current owner-response checks and the exact MCP send-tool schema implicated by Nicolas. See the named queued follow-up tasks in `ops/conversations/tasks/`.

## Production readback

Fresh requests to 21 production routes matched the built bytes: the three changed HTML pages and Markdown twins; `/api/v1/reviews.json`, `/api/v1/products.json`; `/news`, `/llms.txt`, `/llms-full.txt`, `/news/llms.txt`, `/sitemap.xml`, `/robots.txt`; `/plugin`, `/agent-signup`, `/submit-app`, `/news/how-to-submit-your-app`; and each changed page's sharing image. The public MCP smoke passed `search_catalog`, `get_record` (Notion), `check_compatibility` and not-found checks. The email article was also inspected in the live browser at 390px with document width 390px. Production has 22 product guides and 3 living reviews; the email review is version 1, evidence `documentation`, with one publication-history entry.

Machine readback summary: `ops/releases/evidence-release-2026-09-06.production.json`. Claim-by-claim draft verification is recorded in the reply file. Browser proof is website rendering only, not a test of the providers described by the articles.

## CI and retained workspace state

Exact-content-commit CI [34068124416](https://github.com/reachjalil/canmyagentuse.com/actions/runs/34068124416) completed successfully for `2ff9b31d644223ec5e6313ca54e38c8f34db84b6`, independently running formatting, checks, tests and build. Subsequent edits are operations evidence and readiness only; no second Worker deployment is required.

The temporary release checkout will be retired after this evidence commit is pushed, its exact HEAD is proven merged in origin/main, and preview/process/open-file checks pass. The dirty primary checkout stays at its existing local HEAD to preserve overlapping drafts; origin/main contains the release. The older social-release checkout is not part of this cleanup.
