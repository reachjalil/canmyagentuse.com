---
{
  "title": "Tavily",
  "slug": "tavily",
  "vendor": "Tavily",
  "category": "Web search & extraction",
  "categorySlug": "web-search-extraction",
  "order": 42,
  "homepage": "https://tavily.com/",
  "aliases": ["Tavily Search", "Tavily Extract", "Tavily MCP", "tavily-cli", "tvly"],
  "summary": "Search and extract public pages through Tavily’s keyless header, then add an API key only for crawl, map, research, or a higher limit.",
  "scope": "Tavily keyless Search and Extract, remote MCP, CLI login, credit prices, Research credit bounds, and the separate x402 search endpoint. Documentation reviewed on September 21, 2026; no search, extract, research task, or payment was run.",
  "bestFor": "Finding a few current sources and extracting one known URL before starting a billed research report.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": true,
    "summary": "Search and Extract accept the header X-Tavily-Access-Mode: keyless. The same header on the remote MCP exposes tavily-search and tavily-extract. Crawl, Map, and Research require an API key.",
    "actions": [{
      "name": "Search and extract without a key",
      "kind": "search",
      "accessMethod": "public-api",
      "summary": "Send a small search, then extract the URLs you will cite, using the keyless header.",
      "entrypoint": "https://api.tavily.com/search",
      "inputs": "One query and a small max_results value, then the chosen URLs",
      "outputs": "The same success schema as a keyed Search or Extract response",
      "requirements": "The keyless header is required. A client that can only store a URL cannot send it and will be asked to sign in. The reviewed page does not publish a numeric keyless allowance. Crawl, Map, and Research are outside this tier.",
      "sourceIds": ["keyless"]
    }],
    "authBoundary": {
      "firstAction": "Crawl, Map, Research, or a higher limit than the keyless tier",
      "detail": "A free API key is documented at 1,000 credits per month with no credit card. If a request sends both the keyless header and Authorization: Bearer, the API key wins and the account limit applies. x402 is a separate paid Advanced Search route, not the keyless tier.",
      "sourceIds": ["keyless", "credits", "x402", "agents"]
    }
  },
  "actions": [
    {"id": "sign-up", "status": "conditional", "summary": "Search and extract before creating an account, if the client can send the keyless header.", "detail": "Keyless access is the documented zero-setup path. A free key adds 1,000 credits per month. Autonomous account creation is not established. URL-only MCP clients cannot use the header and need a key or a sign-in instead.", "sourceIds": ["keyless", "credits"]},
    {"id": "connect-account", "status": "human-step", "summary": "Add a Bearer key, complete OAuth, or run tvly login when the work leaves the keyless tier.", "detail": "Remote MCP can take a key in the URL or Authorization header, or OAuth where the client supports it. The CLI path in the agents guide is pip install tavily-cli and tvly login. The docs server at https://docs.tavily.com/mcp is a documentation index and is not the web-search server.", "sourceIds": ["agents", "keyless"]},
    {"id": "buy-subscribe", "status": "conditional", "summary": "A wallet can pay for one Advanced Search. Plan checkout is separate and not verified as an agent action.", "detail": "x402 charges $0.01 in USDC on Base for POST /search in advanced depth only. It does not include Extract, Crawl, Map, or Research. Dashboard plans from the free 1,000 credits through paid monthly bundles are documented, without an agent checkout flow in this review.", "sourceIds": ["x402", "credits"]},
    {"id": "use-product", "status": "conditional", "summary": "Search, extract the chosen URLs, and start Research only with a key and a credit ceiling.", "detail": "Keyless success responses use the keyed schema. Basic Search is 1 credit and advanced Search is 2 once a key is in use. Extract bills successful URLs in groups of five and does not bill a failed extraction. Research credit use floats between a minimum and a maximum that depends on the model.", "sourceIds": ["keyless", "credits", "agents"]}
  ],
  "integrations": [
    {"kind": "mcp", "status": "official", "detail": "The web MCP is https://mcp.tavily.com/mcp/. Keyless use adds X-Tavily-Access-Mode: keyless and is documented to expose tavily-search and tavily-extract. Without that header the server asks the client to sign in. https://docs.tavily.com/mcp searches Tavily’s documentation and does not require a Tavily key.", "sourceIds": ["keyless", "agents"]},
    {"kind": "mcp-apps", "status": "unknown", "detail": "The reviewed setup pages do not establish an interactive MCP App for approving a search or a research report.", "sourceIds": ["agents"]},
    {"kind": "api", "status": "official", "detail": "POST https://api.tavily.com/search and POST https://api.tavily.com/extract accept the keyless header. Crawl, Map, and Research require a key. https://x402.tavily.com/search is a paid Advanced Search endpoint on a different host.", "sourceIds": ["keyless", "x402", "agents"]},
    {"kind": "cli", "status": "official", "detail": "The agents guide documents pip install tavily-cli and tvly login for a local terminal session that can search, extract, and research. This review did not inventory every subcommand.", "sourceIds": ["agents"]},
    {"kind": "local-files", "status": "unknown", "detail": "The reviewed pages do not establish a provider file-import or file-export workflow for search results.", "sourceIds": ["agents"]}
  ],
  "routes": [
    {"name": "Keyless search and extract", "description": "POST /search and /extract with X-Tavily-Access-Mode: keyless. Keep the result URLs and extract only those pages.", "feature": "connectors", "sourceIds": ["keyless"]},
    {"name": "Remote MCP with an explicit header", "description": "Connect https://mcp.tavily.com/mcp/ and send the keyless header. If the host cannot send headers, use a key or OAuth instead of expecting the URL alone to be free.", "feature": "mcp-tools", "sourceIds": ["keyless", "agents"]},
    {"name": "CLI for a local session", "description": "Install tavily-cli and run tvly login before research. This is the documented path for one developer’s terminal, not the keyless header.", "feature": "terminal", "sourceIds": ["agents"]}
  ],
  "setup": [
    {"title": "Choose search or a finished report", "actor": "You", "detail": "Search returns sources you can read. Research returns a cited synthesis and spends a variable number of credits. Start with search unless the deliverable is the report itself."},
    {"title": "Send the keyless header on purpose", "actor": "You + agent", "detail": "Add X-Tavily-Access-Mode: keyless to the API or the remote MCP. Do not confuse that server with https://docs.tavily.com/mcp, which only reads Tavily’s docs."},
    {"title": "Extract the pages you will cite", "actor": "Agent", "detail": "Search first, then extract the selected URLs. Record the URLs and enough of the extracted text to check the answer. A failed extraction is documented as not billed once a key is in use."},
    {"title": "Put a ceiling on Research", "actor": "You", "detail": "Research needs a key. mini is bounded at 4 to 110 credits and pro at 15 to 250. Pick the model before the run. A key sent together with the keyless header uses the account, not the keyless budget."},
    {"title": "Keep wallet search separate", "actor": "You", "detail": "x402 pays $0.01 for one advanced search and returns a receipt header. It does not extract pages. Do not point a keyless workflow at https://x402.tavily.com unless a funded wallet and spending authority exist."}
  ],
  "sources": [
    {"id": "keyless", "title": "Try Tavily Without an API Key", "href": "https://docs.tavily.com/documentation/keyless", "publisher": "Tavily", "reviewedAt": "2026-09-21"},
    {"id": "agents", "title": "Agents", "href": "https://docs.tavily.com/agents", "publisher": "Tavily", "reviewedAt": "2026-09-21"},
    {"id": "credits", "title": "Credits and Pricing", "href": "https://docs.tavily.com/documentation/api-credits", "publisher": "Tavily", "reviewedAt": "2026-09-21"},
    {"id": "x402", "title": "Tavily x402", "href": "https://docs.tavily.com/documentation/machine-payments/x402", "publisher": "Tavily", "reviewedAt": "2026-09-21"}
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Tavily? Keyless search, credits, research and x402",
  "socialTitle": "Can your agent search Tavily before it has an API key?",
  "socialDescription": "The keyless header, the docs server, research credit bounds, and a separate paid search.",
  "description": "Review Tavily keyless Search and Extract, remote MCP, research credit limits, and the x402 search route before connecting an agent.",
  "llmSummary": "Tavily Search and Extract accept X-Tavily-Access-Mode: keyless with no account. The remote MCP at https://mcp.tavily.com/mcp/ needs that header for keyless tavily-search and tavily-extract; without it the server asks the client to sign in. Crawl, Map, and Research require an API key. A free key includes 1,000 credits per month. Basic Search costs 1 credit and advanced Search costs 2. Basic Extract bills 1 credit per 5 successful URLs and does not bill failures. Research mini costs 4 to 110 credits and pro costs 15 to 250. If the keyless header and a Bearer key are both sent, the key wins. x402 is POST https://x402.tavily.com/search at $0.01 for advanced search only. https://docs.tavily.com/mcp is a documentation server, not web search. Documentation reviewed September 21, 2026; no live call.",
  "audience": "People adding web search to an agent and developers choosing Tavily’s keyless, keyed, and paid routes.",
  "contentKind": "product",
  "status": "published",
  "tags": ["tavily", "products", "web-search", "research", "mcp", "api", "agent-access"],
  "updated": "2026-09-21",
  "published": "2026-09-21",
  "canonicalPath": "/products/tavily",
  "previewImageAlt": "Can My Agent Use guide to Tavily keyless search, research credits, and paid requests."
}
---

Tavily can search and extract before an account exists, but only on the calls that send a specific header. Crawl, site maps, and a finished research report are outside that door. This guide reviews documentation; it does not report a completed search.

## Search first, then read the page you will cite

> Using the keyless header, find five sources for the question I ask. Extract the two you would cite. Return their URLs and the passages that support the answer. Do not start Research and do not call the paid search host.

Keyless `POST https://api.tavily.com/search` and `POST https://api.tavily.com/extract` use `X-Tavily-Access-Mode: keyless`. Tavily says a success response matches the keyed schema, so the parser does not have to change when you add a key later. The remote MCP gets `tavily-search` and `tavily-extract` with that same header. Without the header, the server asks the client to sign in. A client that can only store a URL cannot send the header. [Try Tavily Without an API Key](https://docs.tavily.com/documentation/keyless).

The keyless page describes a rate limit and does not give the number. When the limit is hit, Tavily says the response includes natural-language instructions for how to continue. That message is not a free-tier quota you can budget against.

There is a second server that also needs no Tavily key: `https://docs.tavily.com/mcp`. It searches Tavily’s documentation. It does not search the web. The agents guide’s short MCP install command points at `https://mcp.tavily.com/mcp/` without the keyless header, so that snippet is a sign-in setup, not the keyless one. [Agents](https://docs.tavily.com/agents).

## A key changes the meter, including by accident

If a request sends both the keyless header and a valid `Authorization: Bearer` key, the key wins. The call uses the account limit, not the keyless budget. A free key includes **1,000 credits per month**, with no credit card. Credits reset on the first day of the month. [Keyless](https://docs.tavily.com/documentation/keyless), [Credits and Pricing](https://docs.tavily.com/documentation/api-credits).

On a keyed account, basic Search costs **1 credit** and advanced Search costs **2**. Basic Extract costs **1 credit per 5 successful URLs**. Advanced Extract costs **2 credits per 5 successful URLs**. A failed extraction is not charged. Crawl cost is mapping plus extraction. Those prices are account credits. They are not a quote for the keyless tier, whose numeric cap this review did not find. [Credits and Pricing](https://docs.tavily.com/documentation/api-credits).

## Research spends a range, not a single stamp

Research is the cited report. Search is the source list you process yourself. The agents guide draws that line, and Research is one of the endpoints that require a key. Credit use is dynamic. For `model=mini` the documented bounds are **4 to 110 credits**. For `model=pro` they are **15 to 250**. Pick the model before the run, because the ceiling is the budget that matters. This review did not establish every status field on an in-flight research task. [Agents](https://docs.tavily.com/agents), [Credits and Pricing](https://docs.tavily.com/documentation/api-credits).

The local alternative in the same guide is `pip install tavily-cli` and `tvly login`. That login is an account connection. It is not the keyless header.

## Paying without a key is still a payment

`https://x402.tavily.com/search` is Advanced Search only, at **$0.01** per call. The `402` envelope’s amount `10000` is USDC atomic units on Base. The call can include the usual search parameters, and `search_depth` is forced to advanced. Extract, Crawl, Map, and Research are not on this endpoint. A settled payment returns `PAYMENT-RESPONSE` with the transaction hash. If the upstream search fails after settlement, Tavily says the refund returns to the wallet that signed, without an extra agent step. A custodial wallet receives that refund. This review sent no payment. [Tavily x402](https://docs.tavily.com/documentation/machine-payments/x402).

Compare [Exa](/products/exa), which also separates a limited free MCP from a wallet-paid request, and [Parallel](/products/parallel), whose anonymous server does not use this header. Compare [Firecrawl](/products/firecrawl) when the next question is the target page’s own status code.
