---
{
  "title": "Exa",
  "slug": "exa",
  "vendor": "Exa",
  "category": "Web search & extraction",
  "categorySlug": "web-search-extraction",
  "order": 37,
  "homepage": "https://exa.ai/",
  "aliases": ["Exa Search", "Exa MCP", "Exa Agent", "exa-mcp-server"],
  "summary": "Find and read web sources through Exa’s hosted MCP or API, with limited keyless search and an authenticated route for longer research jobs.",
  "scope": "Exa hosted search MCP, Search and Contents APIs, Exa Agent, and the documented x402 request-payment route. Exa Connect data partners and Websets need separate workflow reviews. Documentation reviewed on September 11, 2026; no query, account, payment, or research job was run.",
  "bestFor": "Finding a few relevant public sources, reading the chosen pages, and returning citations before starting a larger research job.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": true,
    "summary": "The hosted search MCP has a free tier for casual use without supplying your own API key. The regular API-key route and usage-based Exa Agent have separate authentication requirements.",
    "actions": [{
      "name": "Search and read public web sources",
      "kind": "search",
      "accessMethod": "public-mcp",
      "summary": "Use the hosted search and page-fetch tools for a small research question.",
      "entrypoint": "https://mcp.exa.ai/mcp",
      "inputs": "One focused public query, followed by selected source URLs",
      "outputs": "Search results and retrieved page content for a cited answer",
      "requirements": "A host that supports the remote MCP connection. Free-tier rate limits apply; the reviewed MCP guide does not specify a numeric anonymous allowance. Do not apply authenticated API quotas to this tier.",
      "sourceIds": ["mcp"]
    }],
    "authBoundary": {
      "firstAction": "Using Exa Agent, account-backed API usage, or higher hosted MCP limits",
      "detail": "Agent needs OAuth or an API key. The standard Search API uses an API key. x402 is a separate paid route using a wallet signature; it is not anonymous free API usage.",
      "sourceIds": ["mcp", "search", "x402"]
    }
  },
  "actions": [
    {"id": "sign-up", "status": "conditional", "summary": "Try hosted search before creating an account.", "detail": "Limited hosted MCP search can start without your own key. Account-backed use starts in Exa’s dashboard; the reviewed billing page documents free account credits but does not establish autonomous account creation.", "sourceIds": ["mcp", "billing"]},
    {"id": "connect-account", "status": "human-step", "summary": "Choose an account and provide a key or complete OAuth.", "detail": "For authenticated hosted MCP, use the x-api-key header in the client’s secret configuration. Local exa-mcp-server uses EXA_API_KEY. Confirm which team pays for the work before enabling Agent or increasing limits.", "sourceIds": ["mcp", "billing"]},
    {"id": "buy-subscribe", "status": "conditional", "summary": "Fund account credits, or separately authorize a supported x402 request.", "detail": "Dashboard credit purchases are managed by the team owner. Exa also documents x402 payment for Search and Contents using a funded USDC wallet on a supported network. That route needs a payment-capable client and explicit spending authority. It does not establish autonomous dashboard checkout or a general subscription-purchase tool.", "sourceIds": ["billing", "x402"]},
    {"id": "use-product", "status": "agent-ready", "summary": "Search, read chosen URLs, and return a cited result.", "detail": "Use Search for discovery and Contents for known URLs. Exa Agent can run longer research and return structured output with grounding citations. Keep a returned run ID and inspect completion before treating a running job as a finished answer.", "sourceIds": ["search", "agent", "mcp"]}
  ],
  "integrations": [
    {"kind": "mcp", "status": "official", "detail": "Exa’s hosted endpoint is https://mcp.exa.ai/mcp. web_search_exa and web_fetch_exa are enabled by default. Additional tools such as agent_run and web_search_advanced_exa are selected through the tools URL parameter. Discover the connected server’s current schemas.", "sourceIds": ["mcp"]},
    {"kind": "mcp-apps", "status": "unknown", "detail": "The reviewed tools documentation does not establish an interactive MCP Apps interface. A connector or plugin listing alone does not establish that capability.", "sourceIds": []},
    {"kind": "api", "status": "official", "detail": "Search uses POST https://api.exa.ai/search. Exa also documents Contents and asynchronous Agent APIs. The normal API-key flow and x402 payment flow are separate access methods.", "sourceIds": ["search", "agent", "x402"]},
    {"kind": "cli", "status": "unknown", "detail": "The reviewed Exa Search skill invokes cURL or raw HTTP. The local MCP npm package starts a server. Neither establishes a dedicated Exa search CLI in this review.", "sourceIds": ["search-skill", "mcp"]},
    {"kind": "local-files", "status": "unknown", "detail": "An agent can save returned text locally, but the reviewed sources do not establish a provider-supported local-file import/export workflow for this guide’s search scope.", "sourceIds": []}
  ],
  "routes": [
    {"name": "Hosted search MCP", "description": "Connect https://mcp.exa.ai/mcp in a compatible remote MCP host. Start with search and fetch; add authentication before Agent or higher usage.", "feature": "mcp-tools", "sourceIds": ["mcp"]},
    {"name": "Search API", "description": "POST a bounded query to https://api.exa.ai/search with an API key. Inspect result URLs and content before citing them.", "feature": "connectors", "sourceIds": ["search"]},
    {"name": "Search through an agent skill", "description": "Exa’s exa-search skill documents direct HTTP requests using EXA_API_KEY. The host needs a shell or another HTTP execution route.", "feature": "terminal", "sourceIds": ["search-skill"]}
  ],
  "setup": [
    {"title": "Define one public research question", "actor": "You", "detail": "Choose the question, source preferences, freshness needs, and a small result count. Keep the first task to public information."},
    {"title": "Select keyless or account-backed access", "actor": "You + agent", "detail": "Use hosted MCP for a limited first search. For an API key or OAuth connection, confirm the team and budget and store credentials through the host’s secret configuration."},
    {"title": "Search and inspect the sources", "actor": "Agent", "detail": "Find a small candidate set, fetch the strongest pages, and return source URLs, supporting passages in brief, and unresolved questions. Distinguish a retrieved page from an inferred conclusion."},
    {"title": "Bound a longer research job", "actor": "You + agent", "detail": "Before enabling Agent, choose an effort and inspect its current price. Retain the run ID, completion state, final grounding citations, and reported usage. A running response needs follow-up readback."},
    {"title": "Retire access and reconcile spending", "actor": "You", "detail": "Remove an unused MCP connection and have an authorized team administrator delete unused API keys. Check account billing and any active Agent runs separately; removing a local configuration is not cancellation evidence."}
  ],
  "sources": [
    {"id": "mcp", "title": "Web Search MCP", "href": "https://exa.ai/docs/reference/exa-mcp", "publisher": "Exa", "reviewedAt": "2026-09-11"},
    {"id": "search", "title": "Search API reference", "href": "https://exa.ai/docs/reference/search", "publisher": "Exa", "reviewedAt": "2026-09-11"},
    {"id": "agent", "title": "Exa Agent", "href": "https://exa.ai/docs/reference/agent-api-guide", "publisher": "Exa", "reviewedAt": "2026-09-11"},
    {"id": "pricing", "title": "Pricing", "href": "https://exa.ai/docs/reference/pricing", "publisher": "Exa", "reviewedAt": "2026-09-11"},
    {"id": "billing", "title": "Billing", "href": "https://exa.ai/docs/reference/billing", "publisher": "Exa", "reviewedAt": "2026-09-11"},
    {"id": "limits", "title": "Rate Limits", "href": "https://exa.ai/docs/reference/rate-limits", "publisher": "Exa", "reviewedAt": "2026-09-11"},
    {"id": "x402", "title": "Pay with x402", "href": "https://exa.ai/docs/reference/x402-guide", "publisher": "Exa", "reviewedAt": "2026-09-11"},
    {"id": "search-skill", "title": "Exa Search agent skill", "href": "https://exa.ai/docs/reference/agent-skills/exa-search", "publisher": "Exa", "reviewedAt": "2026-09-11"},
    {"id": "delete-key", "title": "Delete API Key", "href": "https://exa.ai/docs/reference/team-management/delete-api-key", "publisher": "Exa", "reviewedAt": "2026-09-11"}
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Exa? Search MCP, API, research and access limits",
  "socialTitle": "Can your agent research with Exa before getting an API key?",
  "socialDescription": "Limited hosted search, authenticated research jobs, payment routes and the source evidence to check.",
  "description": "Review Exa’s hosted MCP, Search API, Agent research, keyless limits, billing and source readback before connecting your agent.",
  "llmSummary": "Exa documents limited free hosted MCP search at https://mcp.exa.ai/mcp with default web_search_exa and web_fetch_exa tools. Exa Agent requires authentication and returns run state, output and grounding citations. Standard API-key usage, keyless MCP and paid x402 requests are distinct. Dedicated CLI and MCP Apps are not established in this review. Documentation reviewed September 11, 2026; no live provider test.",
  "audience": "People adding public web research to an agent and developers choosing a search interface.",
  "contentKind": "product",
  "status": "published",
  "tags": ["exa", "products", "web-search", "research", "mcp", "api", "agent-access"],
  "updated": "2026-09-21",
  "published": "2026-09-11",
  "canonicalPath": "/products/exa",
  "previewImageAlt": "Can My Agent Use guide to Exa search, research and access requirements."
}
---

Exa fits a useful first task: find several public sources, read the strongest ones, and explain what they support. Start with a small question and a clear finish line. This guide reviews documentation; it does not report a completed search or a quality benchmark.

## A first task you can inspect

> Find three official sources about the feature I name. Read the selected pages, return their URLs and any visible update dates, and explain where the sources agree or leave a gap. Stop if the available connection cannot retrieve enough evidence.

Search discovery and reading a known page are distinct steps. Exa’s Search API accepts a query and can return page contents. An API result can help locate evidence, but the conclusion still needs to match the retrieved source. [Search reference](https://exa.ai/docs/reference/search).

## Free search and paid research have different boundaries

Hosted MCP is the lightest documented starting point. For a larger job, `agent_run` requires authentication. A long-running call can return a run ID while work continues; keep that ID and resume readback instead of launching a duplicate job. The final research response includes grounding citations. [MCP guide](https://exa.ai/docs/reference/exa-mcp), [Agent guide](https://exa.ai/docs/reference/agent-api-guide).

The reviewed API limits list **10 queries per second for Search** and **100 for Contents**. These are API defaults, not a promise about the anonymous MCP allowance. [Rate limits](https://exa.ai/docs/reference/rate-limits).

Exa lists pay-as-you-go account credits and different prices for search, extra results, summaries and Agent effort levels. Set a budget for the actual operation. Its billing page says an auto-recharge monthly maximum of **zero or blank means unlimited**; do not treat zero as a spending lock. [Pricing](https://exa.ai/docs/reference/pricing), [Billing](https://exa.ai/docs/reference/billing).

## No API key can still mean a paid request

Exa also documents x402 for Search and Contents: a payment challenge is answered by a wallet signature, and successful settlement produces a receipt. This requires a funded wallet and spending authority. Keep it separate from the free hosted MCP route. This review performed no wallet setup or payment. [x402 guide](https://exa.ai/docs/reference/x402-guide).

For credential retirement, Exa documents a team-management operation for deleting an API key. That API is enabled per team through support; an ordinary search credential should not be assumed to have that administrative authority or access. Region-specific eligibility and data-residency commitments were not established by this bounded review. [Delete API Key](https://exa.ai/docs/reference/team-management/delete-api-key).

Compare [Firecrawl](/products/firecrawl) when the task centers on extracting a known page, parsing a document, or moving into browser interaction. [Parallel](/products/parallel) and [Tavily](/products/tavily) are separate keyless search routes with different defaults. [What a missing API key actually allows](/news/what-a-missing-api-key-means) compares those routes. These guides do not rank retrieval quality. The Exa sources above were reviewed September 11, 2026; this paragraph only points at later guides.
