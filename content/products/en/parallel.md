---
{
  "title": "Parallel",
  "slug": "parallel",
  "vendor": "Parallel",
  "category": "Web search & extraction",
  "categorySlug": "web-search-extraction",
  "order": 41,
  "homepage": "https://parallel.ai/",
  "aliases": ["Parallel Search MCP", "Parallel Task MCP", "parallel-cli", "Parallel Web Systems"],
  "summary": "Search and fetch public sources through Parallel’s no-key Search MCP, then use an account only when the job needs a chosen search mode, deep research, or a higher limit.",
  "scope": "Parallel Search MCP, Task MCP, Search API modes, and the parallel-cli. FindAll and Monitor are noted as CLI capabilities outside the Task MCP tool list. Documentation reviewed on September 21, 2026; no query, research run, login, or payment was performed.",
  "bestFor": "A short public lookup with source URLs and excerpts, before paying for a deeper research run.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": true,
    "summary": "The default Search MCP answers web_search and web_fetch without an API key. Anonymous calls use fast mode, and connection-level search overrides are ignored until the client authenticates.",
    "actions": [{
      "name": "Search and fetch public pages",
      "kind": "search",
      "accessMethod": "public-mcp",
      "summary": "Connect the default Search MCP and ask for a few sources, then fetch the chosen URLs.",
      "entrypoint": "https://search.parallel.ai/mcp",
      "inputs": "One objective and one to three short queries, then up to 20 URLs",
      "outputs": "Search excerpts and token-efficient page markdown, capped around 25,000 excerpt characters per call",
      "requirements": "A remote MCP host. Reuse one session_id inside the conversation; it is part of free-tier rate accounting. The reviewed page does not state a numeric anonymous allowance. The OAuth endpoint rejects anonymous calls.",
      "sourceIds": ["search-mcp"]
    }],
    "authBoundary": {
      "firstAction": "Choosing a search mode, raising limits, or starting Task MCP research",
      "detail": "Authenticate https://search.parallel.ai/mcp with a Bearer key, or use https://search.parallel.ai/mcp-oauth, before search overrides apply. Task MCP at https://task-mcp.parallel.ai/mcp always requires a key or OAuth. Anonymous requests to the OAuth search endpoint return 401.",
      "sourceIds": ["search-mcp", "task-mcp"]
    }
  },
  "actions": [
    {"id": "sign-up", "status": "conditional", "summary": "Run a limited search before creating an account.", "detail": "The default Search MCP is documented as free without a key. An account at the Parallel platform is the documented route to an API key for higher limits, search overrides, the CLI, and Task MCP. Autonomous signup is not established.", "sourceIds": ["search-mcp", "cli"]},
    {"id": "connect-account", "status": "human-step", "summary": "Add a Bearer key or complete OAuth when the anonymous endpoint is no longer enough.", "detail": "CLI login opens a browser, login --device covers headless environments, or the client can use PARALLEL_API_KEY. Search MCP OAuth is a different URL from the anonymous server. Task MCP does not accept anonymous traffic.", "sourceIds": ["cli", "search-mcp", "task-mcp"]},
    {"id": "buy-subscribe", "status": "unknown", "summary": "Agent purchase of Parallel usage is not verified.", "detail": "Search modes publish per-thousand request prices. No reviewed page establishes dashboard checkout, auto-recharge, or an agent-completed purchase. Set the mode before assuming a call costs the cheapest rate.", "sourceIds": ["modes"]},
    {"id": "use-product", "status": "agent-ready", "summary": "Search, fetch the chosen URLs, and poll a research run only after it has an id.", "detail": "Anonymous Search MCP is enough for a bounded public lookup. Authenticated research is asynchronous: createDeepResearch starts it, getStatus checks it, and getResultMarkdown is for a finished run. The CLI can return a run id immediately with --no-wait.", "sourceIds": ["search-mcp", "task-mcp", "cli"]}
  ],
  "integrations": [
    {"kind": "mcp", "status": "official", "detail": "Search MCP and Task MCP are different servers. Search tools are web_search and web_fetch. Task tools are createDeepResearch, createTaskGroup, getStatus, and getResultMarkdown. FindAll and Monitor appear in the CLI, not in that Task MCP tool list.", "sourceIds": ["search-mcp", "task-mcp", "cli"]},
    {"kind": "mcp-apps", "status": "unknown", "detail": "The reviewed MCP pages describe tools, headers, and OAuth. They do not establish an interactive MCP App.", "sourceIds": ["search-mcp"]},
    {"kind": "api", "status": "official", "detail": "New Search and Extract integrations use /v1/search and /v1/extract. If mode is omitted, the Search API defaults to advanced. That default is not the anonymous MCP mode and not the CLI flag default.", "sourceIds": ["modes", "search-mcp"]},
    {"kind": "cli", "status": "official", "detail": "parallel-cli searches, extracts, and runs research with --json. Research status and poll commands read a run id. Exit codes distinguish success, bad input, auth failure, API failure, and timeout. The CLI --mode default is basic.", "sourceIds": ["cli"]},
    {"kind": "local-files", "status": "official", "detail": "Search and extract accept -o to save results. Research -o writes .json and .md files. Enrich can read a local CSV or JSON file. A path in the prompt is not itself a completed write.", "sourceIds": ["cli"]}
  ],
  "routes": [
    {"name": "Anonymous Search MCP", "description": "Connect https://search.parallel.ai/mcp with no Authorization header. Ask for sources, then fetch the URLs you will cite. Keep one session_id for the conversation.", "feature": "mcp-tools", "sourceIds": ["search-mcp"]},
    {"name": "Authenticated search mode", "description": "Pass a Bearer key and set mode explicitly. fast is the documented recommendation for most agents. Omitting mode on the API selects advanced.", "feature": "connectors", "sourceIds": ["modes", "search-mcp"]},
    {"name": "CLI research with a run id", "description": "parallel-cli research run --no-wait --json returns a run id. Check status, then poll. The default processor is pro and the default wait is 3600 seconds.", "feature": "terminal", "sourceIds": ["cli"]}
  ],
  "setup": [
    {"title": "Bound the lookup", "actor": "You", "detail": "Write one question, the domains you prefer, and a small result count. Public information only for the first call."},
    {"title": "Use the anonymous server on purpose", "actor": "You + agent", "detail": "Point the host at https://search.parallel.ai/mcp and do not add a key. Do not point it at /mcp-oauth unless a person is ready to sign in."},
    {"title": "Search, then fetch", "actor": "Agent", "detail": "Send an objective and two or three short queries. Fetch the strongest URLs. Return URLs, excerpts, and what is still missing. Leave full_content off unless the whole page is required."},
    {"title": "Pick a mode before a paid call", "actor": "You", "detail": "If you add a key, set fast, turbo, basic, or advanced on purpose. Confirm the price of that mode. Overrides do nothing on anonymous traffic."},
    {"title": "Poll research and retire the key", "actor": "You + agent", "detail": "Keep the run id. Use a status check before asking for the full markdown. Remove the MCP header and local CLI credentials when the job is over; that is not a billing receipt."}
  ],
  "sources": [
    {"id": "search-mcp", "title": "Search MCP", "href": "https://docs.parallel.ai/integrations/mcp/search-mcp", "publisher": "Parallel", "reviewedAt": "2026-09-21"},
    {"id": "task-mcp", "title": "Task MCP", "href": "https://docs.parallel.ai/integrations/mcp/task-mcp", "publisher": "Parallel", "reviewedAt": "2026-09-21"},
    {"id": "modes", "title": "Search Modes", "href": "https://docs.parallel.ai/search/modes", "publisher": "Parallel", "reviewedAt": "2026-09-21"},
    {"id": "limits", "title": "API Rate Limits", "href": "https://docs.parallel.ai/getting-started/rate-limits", "publisher": "Parallel", "reviewedAt": "2026-09-21"},
    {"id": "cli", "title": "Parallel CLI", "href": "https://docs.parallel.ai/integrations/cli", "publisher": "Parallel", "reviewedAt": "2026-09-21"}
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Parallel? Search MCP, modes, research and the CLI",
  "socialTitle": "Which Parallel search mode does your agent get by default?",
  "socialDescription": "Anonymous MCP, the API, and the CLI do not start in the same search mode.",
  "description": "Review Parallel’s keyless Search MCP, the three search-mode defaults, Task MCP readback, and the CLI before a research run.",
  "llmSummary": "Parallel’s default Search MCP at https://search.parallel.ai/mcp serves web_search and web_fetch without an API key, in fast mode, with excerpts capped around 25,000 characters. Search overrides are ignored until the client authenticates. https://search.parallel.ai/mcp-oauth returns 401 to anonymous requests. The Search API defaults to advanced when mode is omitted, at about 3 seconds and $5 per 1,000 requests. The CLI --mode default is basic, also $5 per 1,000, while fast is about 700 milliseconds and $1 per 1,000. turbo is also $1 per 1,000 and is documented for English and Japanese queries. Task MCP always requires auth and uses getStatus before getResultMarkdown. API Search quota is 600 POSTs per minute; GET status checks do not count. That quota is not the anonymous MCP allowance. Documentation reviewed September 21, 2026; no live query.",
  "audience": "People adding web search to an agent and developers choosing among Parallel’s MCP, API, and CLI.",
  "contentKind": "product",
  "status": "published",
  "tags": ["parallel", "products", "web-search", "research", "mcp", "cli", "agent-access"],
  "updated": "2026-09-21",
  "published": "2026-09-21",
  "canonicalPath": "/products/parallel",
  "previewImageAlt": "Can My Agent Use guide to Parallel search modes, MCP, and research readback."
}
---

Parallel can answer a small public question before anyone creates an account. The useful detail is which search mode that first call actually runs. This guide reviews documentation; it does not report a completed search.

## A first lookup you can check

> Find three public sources for the fact I name. Fetch those URLs and return the URLs, short excerpts, and any gap. Stay on the anonymous Search MCP. Do not start a research run.

`web_search` takes an objective and at least one query. Two or three queries of three to six words are the documented recommendation. `web_fetch` then accepts up to **20** URLs. Excerpt mode is the default; `full_content` can be tens of thousands of tokens. Total excerpts per tool call are capped to roughly **25,000 characters**. Reuse one `session_id` for the conversation. Changing it can split free-tier rate accounting. Paid keys ignore that id for rate limiting. The page does not publish a numeric anonymous cap. [Search MCP](https://docs.parallel.ai/integrations/mcp/search-mcp).

## “Default” is three different modes

These statements are all in the current docs, and they do not describe the same call:

| Interface | What happens when you do not choose | Documented price of that mode |
| --- | --- | --- |
| Anonymous Search MCP | `fast`, server-managed settings | Documented as free. The reviewed page does not publish a numeric cap. Authenticated `fast` is $1 per 1,000 |
| `parallel-cli search` | `--mode` default `basic` | $5 per 1,000 requests, about 1 second |
| Search API with `mode` omitted | `advanced` | $5 per 1,000 requests, about 3 seconds |

`fast` is the mode Parallel recommends for most agents: about **700 milliseconds** and **$1 per 1,000 requests**. `turbo` is about **200 milliseconds** at the same request price, and it currently supports English and Japanese queries. `basic` and `advanced` are **$5 per 1,000**. The CLI sends an excerpt budget of **60,000** characters unless you set one. The API, when that total is omitted, uses a dynamic budget. The MCP cap is the tighter of the three. [Search Modes](https://docs.parallel.ai/search/modes), [Parallel CLI](https://docs.parallel.ai/integrations/cli), [Search MCP](https://docs.parallel.ai/integrations/mcp/search-mcp).

Authenticated clients can pin mode and other Search API settings on the MCP connection. Anonymous requests ignore those overrides. If the same field is set in both the URL and the `x-parallel-search-config` header, the URL wins. Unknown fields fail the handshake with **400**. The OAuth server, `https://search.parallel.ai/mcp-oauth`, returns **401** when there is no key and no login. Use it when every call must belong to an account, including a zero-data-retention setup. Do not use it for the keyless trial. [Search MCP](https://docs.parallel.ai/integrations/mcp/search-mcp).

The API rate-limit page lists **600 Search POSTs per minute**. GET requests that read status do not count. That table is not the anonymous MCP allowance. [API Rate Limits](https://docs.parallel.ai/getting-started/rate-limits).

## Research is finished only after a second read

Task MCP is `https://task-mcp.parallel.ai/mcp`. It always requires a Bearer key or OAuth. `createDeepResearch` starts the job. `getStatus` is the cheap poll, described as about **50 tokens**. `getResultMarkdown` is for a completed task. Parallel says current MCP clients need another turn before the result tool is called. A running id is not the report. [Task MCP](https://docs.parallel.ai/integrations/mcp/task-mcp).

The CLI makes the same split explicit: `research run --no-wait` returns a run id, `research status` checks it, and `research poll` waits. The default processor is `pro`, and the default wait is **3600 seconds**. Exit code **0** is success, **3** is an auth error, **4** is an API error, and **5** is a timeout. [Parallel CLI](https://docs.parallel.ai/integrations/cli).

FindAll and Monitor are documented CLI commands. They are not in the four Task MCP tools. A Search MCP connection does not monitor the web, and a Task MCP connection does not replace the CLI’s entity search.

Cache behavior matters when a page looks current and is not. CLI values of `--max-age-seconds` below **600** are raised to 600 with a warning. `--disable-cache-fallback` returns an error instead of stale cached content when a live fetch fails. [Parallel CLI](https://docs.parallel.ai/integrations/cli).

Compare [Exa](/products/exa) and [Tavily](/products/tavily) for other keyless search routes. They do not share Parallel’s mode defaults. Compare [Browserbase](/products/browserbase) when the page has to be clicked rather than fetched.
