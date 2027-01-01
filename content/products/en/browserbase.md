---
{
  "title": "Browserbase",
  "slug": "browserbase",
  "vendor": "Browserbase",
  "category": "Browser automation",
  "categorySlug": "browser-automation",
  "order": 40,
  "homepage": "https://www.browserbase.com/",
  "aliases": ["Browserbase Search", "Browserbase Fetch", "Stagehand", "Browserbase MCP"],
  "summary": "Find public pages, fetch the ones that do not need a browser, and open a Browserbase session only when the page must render or be clicked.",
  "scope": "Browserbase documents the browse CLI, reviewed January 1, 2027. Browserbase Search, Fetch, session lifecycle, plan allocations, and the Stagehand MCP server. Hosted agents, proxies, and Verified identity are noted only where they change cost or eligibility. Original documentation reviewed on September 21, 2026; no search, fetch, session, or payment was run.",
  "bestFor": "Reading one public page that a plain fetch cannot render, after a cheap search has already named the URL.",
  "unauthenticated": {
    "usefulWithoutAccount": false,
    "publicApiWithoutCredentials": false,
    "summary": "Search, Fetch, and the hosted MCP all use a Browserbase API key from the dashboard. This review does not establish a keyless browser, search, or fetch route.",
    "actions": [],
    "authBoundary": {
      "firstAction": "Creating a Browserbase project and placing its API key in the client",
      "detail": "The free plan is documented as starting without a credit card. The key still has to exist before Search, Fetch, or MCP tool calls. A custom Stagehand model also needs that model’s own key.",
      "sourceIds": ["plans", "mcp-setup", "search"]
    }
  },
  "actions": [
    {"id": "sign-up", "status": "human-step", "summary": "Create the project in the Browserbase dashboard before the first call.", "detail": "Plans documentation says the free plan needs no credit card and includes one project. Getting the API key is a dashboard step. Autonomous signup is not established.", "sourceIds": ["plans", "mcp-setup"]},
    {"id": "connect-account", "status": "human-step", "summary": "Put the project API key in the API header or the MCP client.", "detail": "Search and Fetch use the project API key. The hosted MCP accepts Authorization: Bearer or x-bb-api-key. A browserbaseApiKey query parameter remains as a deprecated fallback. The default Stagehand model is google/gemini-2.5-flash-lite; a different modelName requires modelApiKey.", "sourceIds": ["search", "fetch", "mcp-setup"]},
    {"id": "buy-subscribe", "status": "unknown", "summary": "Agent purchase of a Browserbase plan is not verified.", "detail": "Developer is listed at $20 and Startup at $99, with different concurrency, session length, and overage rates. No reviewed page establishes that an agent can change the plan or enter payment details.", "sourceIds": ["plans"]},
    {"id": "use-product", "status": "conditional", "summary": "Search, then Fetch, and open a browser only for the page that needs one.", "detail": "Search returns URLs and a request id. Fetch returns the target status code without running JavaScript. The MCP tools are start, navigate, act, observe, extract, and end. They drive a browser session; they are not the Search or Fetch APIs. A project can receive 403 when Search is not enabled.", "sourceIds": ["search", "fetch", "mcp-setup", "deepagents"]}
  ],
  "integrations": [
    {"kind": "mcp", "status": "official", "detail": "Hosted Streamable HTTP is https://mcp.browserbase.com/mcp. Local STDIO uses npx @browserbasehq/mcp. The documented tools operate on a browser session. Search and Fetch remain separate HTTP APIs.", "sourceIds": ["mcp-setup"]},
    {"kind": "mcp-apps", "status": "unknown", "detail": "The reviewed MCP setup describes browser tools and dashboard inspection. It does not establish an interactive MCP App.", "sourceIds": ["mcp-setup"]},
    {"kind": "api", "status": "official", "detail": "POST https://api.browserbase.com/v1/search and POST https://api.browserbase.com/v1/fetch. Sessions are a further API used when Fetch cannot render the page. Search and Fetch do not create a browser session.", "sourceIds": ["search", "fetch", "deepagents"]},
    {"kind": "cli", "status": "official", "detail": "Browserbase documents the browse CLI for local Chromium, a CDP connection or a cloud browser. Its Managed Agents guide includes Search and Fetch. A working local command does not prove hosted access.", "sourceIds": ["browse"]},
    {"kind": "local-files", "status": "unknown", "detail": "The MCP setup says to watch the browser in the dashboard. This review does not establish a provider workflow that writes the page or a recording to a local path.", "sourceIds": ["mcp-setup"]}
  ],
  "routes": [
    {"name": "Search for URLs", "description": "POST a query of 1 to 200 characters to /v1/search. Keep requestId and the result URLs. numResults defaults to 10 and cannot exceed 25.", "feature": "connectors", "sourceIds": ["search"]},
    {"name": "Fetch a static page", "description": "POST /v1/fetch for a known URL. Read statusCode before using content. Leave format raw unless you intend to pay for markdown or JSON extraction.", "feature": "connectors", "sourceIds": ["fetch"]},
    {"name": "Open a browser session", "description": "Use MCP start, or the sessions API, only after Fetch is the wrong tool. Call end when the task is finished. On the free plan a session duration is listed as 15 minutes.", "feature": "mcp-tools", "sourceIds": ["mcp-setup", "plans"]}
  ],
  "setup": [
    {"title": "Name the page and the proof", "actor": "You", "detail": "Decide the question, the URL if you already have one, and what must come back: the URL, the target status code, and the fields you need. Say whether clicking is allowed."},
    {"title": "Create a project and store the key", "actor": "You", "detail": "Use the dashboard key. Confirm Search is enabled for that project before asking an agent to discover URLs. A 403 from Search means the API is not enabled; it is not a page error."},
    {"title": "Search, then fetch the best URL", "actor": "Agent", "detail": "Keep the result count small. Fetch one URL. If the body is the raw page, record statusCode, content type, and whether the needed text is actually present."},
    {"title": "Escalate only when the page requires it", "actor": "You + agent", "detail": "Open a session for JavaScript, a file larger than 5 MB, a PDF that Fetch cannot convert, or a click. Approve the URL and the action before the browser types or submits."},
    {"title": "Close the session and check the plan meters", "actor": "You", "detail": "End the browser session. Browser hours, Fetch calls, and agent calls are separate allocations. Removing a local MCP config does not close a remote session or cancel a plan."}
  ],
  "sources": [
    {"id": "browse", "title": "Browserbase browse CLI in Managed Agents", "href": "https://docs.browserbase.com/integrations/anthropic/managed-agents/quickstart", "publisher": "Browserbase", "reviewedAt": "2027-01-01"},
    {"id": "search", "title": "Search", "href": "https://docs.browserbase.com/platform/search/overview", "publisher": "Browserbase", "reviewedAt": "2026-09-21"},
    {"id": "fetch", "title": "Fetch", "href": "https://docs.browserbase.com/platform/fetch/overview", "publisher": "Browserbase", "reviewedAt": "2026-09-21"},
    {"id": "plans", "title": "Plans", "href": "https://docs.browserbase.com/account/billing/plans", "publisher": "Browserbase", "reviewedAt": "2026-09-21"},
    {"id": "mcp-setup", "title": "Browserbase MCP Server Setup", "href": "https://docs.stagehand.dev/v3/integrations/mcp/setup", "publisher": "Browserbase", "reviewedAt": "2026-09-21"},
    {"id": "deepagents", "title": "LangChain Deep Agents with Browserbase", "href": "https://docs.browserbase.com/integrations/langchain/deepagents", "publisher": "Browserbase", "reviewedAt": "2026-09-21"}
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Browserbase? Search, Fetch, sessions and plan limits",
  "socialTitle": "Can your agent browse, or should it fetch the page first?",
  "socialDescription": "Search, Fetch, and a real browser are different Browserbase tools with different prices and failure codes.",
  "description": "Review Browserbase Search, Fetch, browser sessions, MCP tools, and free-plan limits before an agent opens a page.",
  "llmSummary": "Browserbase documents the browse CLI, reviewed January 1, 2027. Browserbase Search is POST /v1/search and Fetch is POST /v1/fetch. Neither creates a browser session. Fetch does not run JavaScript, defaults to not following redirects, limits the body to 5 MB, and times out at 60 seconds. A completed Fetch envelope includes the target statusCode; 502 and 504 are Browserbase errors for size and timeout. Markdown and JSON formats are Fetch Extract and are priced apart from raw Fetch. Proxy Fetch is listed at $4 per 1,000 calls. The hosted MCP at https://mcp.browserbase.com/mcp exposes start, navigate, act, observe, extract, and end, not Search or Fetch. Free plan tables list 1 browser hour, 15-minute sessions, 3 concurrent browsers, 1,000 Search calls, 1,000 Fetch calls, and 3 agent calls, with those overage cells marked N/A. Documentation reviewed September 21, 2026; no live call.",
  "audience": "People deciding when an agent needs a real browser, and developers wiring Browserbase into a host.",
  "contentKind": "product",
  "status": "published",
  "tags": ["browserbase", "products", "browser", "search", "fetch", "mcp", "agent-access"],
  "updated": "2027-01-01",
  "published": "2026-09-21",
  "canonicalPath": "/products/browserbase",
  "previewImageAlt": "Can My Agent Use guide to Browserbase search, fetch, and browser sessions."
}
---

Browserbase is the escalation path after a URL is known. Search finds pages. Fetch reads the ones that do not need a browser. A session is the expensive step. This guide reviews documentation; it does not report a completed browse.

## Start with the cheap call

> Find up to five official pages for the feature I name. Fetch the single best URL. Return its URL, target status code, and whether the answer is in the body. Open a browser only if the page is scripted, too large, or requires a click I have approved.

Search accepts a query of **1 to 200 characters** and returns **1 to 25** results, default 10, plus a `requestId`. It does not open a browser. The Search overview documents **120 requests per minute per project**. The plans table lists a Search rate of **2 per second** on Free, Developer, and Startup. A **403** on Search means the Search API is not enabled for the project. That is different from a page that returns 403. [Search](https://docs.browserbase.com/platform/search/overview), [Plans](https://docs.browserbase.com/account/billing/plans).

## A finished Fetch can still describe a blocked page

Fetch posts one URL to `/v1/fetch`. The success envelope includes `statusCode` from the target. Read that field before trusting `content`. Browserbase’s own failures look different: a body over **5 MB** returns **502**, and a page that takes longer than **60 seconds** returns **504**. Both messages point at a browser session as the fallback. [Fetch](https://docs.browserbase.com/platform/fetch/overview).

Fetch never runs JavaScript, and it cannot turn a PDF response into markdown or JSON. Redirects are off unless `allowRedirects` is true. Raw output is the cheapest form. Setting `format` to `markdown` or `json` is Fetch Extract, which Browserbase prices separately. `json` also requires a schema; a schema sent with raw or markdown is rejected. Proxies are another price: the plans page lists Fetch with proxies at **$4 per 1,000 calls** and Extract with proxies at **$7 per 1,000 calls**. [Fetch](https://docs.browserbase.com/platform/fetch/overview), [Plans](https://docs.browserbase.com/account/billing/plans).

## The MCP server is the browser, not the search box

The hosted MCP endpoint is `https://mcp.browserbase.com/mcp`. Its documented tools are `start`, `navigate`, `act`, `observe`, `extract`, and `end`. `start` creates a session or attaches to one and returns the session id. `end` closes the active session for that MCP transport. None of those tools is Search or Fetch. Connecting the MCP server does not give the agent the cheap discovery path. [MCP setup](https://docs.stagehand.dev/v3/integrations/mcp/setup).

The default model name is `google/gemini-2.5-flash-lite`. Choosing another `modelName` requires `modelApiKey`. The Browserbase API key remains a separate header. Local flags for Verified identity are documented as Scale plan only. [MCP setup](https://docs.stagehand.dev/v3/integrations/mcp/setup).

## Free-plan meters are not one bucket

The free column lists **1 browser hour**, **15-minute** session duration, **3** concurrent browsers, **5** session creations per minute, **1,000** Search calls, **1,000** Fetch calls, and **3** agent calls. Overage cells for hours, Search, Fetch, and Extract on that column say **N/A**. Developer and Startup list dollar overages instead. This review does not treat N/A as a documented hard stop or as permission to keep going. Data retention on Free and Developer is listed as **7 days**. Proxy bandwidth on Free is **0 GB**. [Plans](https://docs.browserbase.com/account/billing/plans).

Browserbase’s own integration guide says to front-load Search and Fetch, then use a rendered extract or an interactive task. Put a person on the interactive step: the arguments include the URL and the action that will click, type, or submit. [Deep Agents](https://docs.browserbase.com/integrations/langchain/deepagents).

Compare [Firecrawl](/products/firecrawl) when the job is to extract a known page and check its status, and [Exa](/products/exa) or [Parallel](/products/parallel) when the job is still discovery. Open a Browserbase session when those tools cannot see the page.


## Which browser ran the command?

The [browse CLI guide](https://docs.browserbase.com/integrations/anthropic/managed-agents/quickstart) documents local Chromium as well as remote sessions. Ask for the selected backend first. If your proof needs a cloud session, keep the Browserbase session ID and the final address with the snapshot. A local screenshot by itself cannot tell you whether Browserbase hosted the browser.
