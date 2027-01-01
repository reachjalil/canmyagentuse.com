---
{
  "title": "Firecrawl",
  "slug": "firecrawl",
  "vendor": "Firecrawl",
  "category": "Web search & extraction",
  "categorySlug": "web-search-extraction",
  "order": 38,
  "homepage": "https://www.firecrawl.dev/",
  "aliases": [
    "Firecrawl MCP",
    "firecrawl-cli",
    "Firecrawl Interact",
    "Firecrawl Browser Sandbox"
  ],
  "summary": "Search and extract web content through official MCP, API and CLI routes, with a limited keyless tier and explicit checks for the target page’s result.",
  "scope": "Firecrawl Cloud MCP v2, CLI, scraping API, keyless access, and documented local-file handoffs. A self-hosted deployment has its own enabled services and is not assumed to match Cloud. Documentation reviewed September 11, 2026; no scrape, upload, browser session, account or payment was performed.",
  "bestFor": "Reading a known public page into Markdown or structured data, then checking its source URL and page status before using the result.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": true,
    "summary": "Hosted keyless MCP exposes Search, Scrape and Parse. The documented API and CLI keyless surface also includes Interact; availability differs by interface.",
    "actions": [
      {
        "name": "Search or scrape through keyless MCP",
        "kind": "browse",
        "accessMethod": "public-mcp",
        "summary": "Find a public page or extract content from a URL without supplying an account credential.",
        "entrypoint": "https://mcp.firecrawl.dev/v2/mcp",
        "inputs": "One focused query or a public URL and requested output format",
        "outputs": "Search results or page content; inspect source metadata when available",
        "requirements": "A compatible remote MCP host. Keyless usage has daily per-IP request and credit caps; the reviewed limits page does not publish their numeric values. Hosted keyless MCP does not expose the full authenticated tool set.",
        "sourceIds": [
          "keyless",
          "limits"
        ]
      }
    ],
    "authBoundary": {
      "firstAction": "Using hosted MCP tools beyond Search, Scrape and Parse, or needing higher allowances",
      "detail": "Use an API key on /v2/mcp or browser OAuth on /v2/mcp-oauth. OAuth requires a person to sign in and approve a team. Authenticated availability remains subject to the plan, deployment and team policy.",
      "sourceIds": [
        "mcp",
        "oauth",
        "tools"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "conditional",
      "summary": "Start with limited keyless work; create an account for broader access.",
      "detail": "The keyless MCP route needs no account or API key. Firecrawl advertises a free API-key account with 1,000 credits and higher allowances. This guide does not establish autonomous durable-account creation.",
      "sourceIds": [
        "keyless",
        "limits"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Approve the team in OAuth or provide an API key.",
      "detail": "The OAuth endpoint is https://mcp.firecrawl.dev/v2/mcp-oauth. API-key connections use https://mcp.firecrawl.dev/v2/mcp with Authorization: Bearer. Keep keys in the host’s secret storage, not in the server URL.",
      "sourceIds": [
        "mcp",
        "oauth"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Autonomous paid-plan checkout is not established.",
      "detail": "Firecrawl documents account plans, credits and pay-as-you-go usage. The reviewed sources do not establish a general agent checkout tool for a paid plan. Confirm the account’s billing settings before starting a larger job.",
      "sourceIds": [
        "billing"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Extract one public page and verify the page outcome.",
      "detail": "Scrape can produce Markdown or structured JSON. Confirm both the Firecrawl request result and data.metadata.statusCode: a successful API call can contain a target-page error. Larger crawls, research jobs and browser sessions need their own status and completion checks.",
      "sourceIds": [
        "scrape",
        "tools"
      ]
    }
  ],
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Hosted MCP uses /v2/mcp for keyless or API-key access and /v2/mcp-oauth for browser sign-in. Keyless tools are firecrawl_search, firecrawl_scrape and firecrawl_parse. Inspect the current connected tool list before planning additional operations.",
      "sourceIds": [
        "mcp",
        "keyless",
        "tools"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The reviewed MCP tools and connector pages do not establish an interactive MCP Apps interface.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "POST https://api.firecrawl.dev/v2/scrape extracts one URL. Keyless REST coverage differs from hosted MCP and includes Interact; authenticated endpoints are subject to plan and team limits.",
      "sourceIds": [
        "scrape",
        "limits"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "The official firecrawl-cli package exposes search, scrape and other documented commands. firecrawl login --browser starts authentication; supported commands can fall back to the keyless tier without a key. firecrawl --status checks setup.",
      "sourceIds": [
        "cli",
        "limits"
      ]
    },
    {
      "kind": "local-files",
      "status": "official",
      "detail": "The CLI can save output with --output / -o. Hosted MCP Parse uses an upload-command and uploadRef handoff for a local file; it cannot directly read a path on your computer. A machine with file access must perform the upload.",
      "sourceIds": [
        "cli",
        "tools"
      ]
    }
  ],
  "routes": [
    {
      "name": "Hosted MCP",
      "description": "Start at https://mcp.firecrawl.dev/v2/mcp for limited keyless work. Add a bearer API key or switch to /v2/mcp-oauth when the task needs an account.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp",
        "oauth"
      ]
    },
    {
      "name": "Scrape API",
      "description": "POST one URL to https://api.firecrawl.dev/v2/scrape. Preserve the returned content and page metadata rather than treating HTTP 200 as proof of a clean page load.",
      "feature": "connectors",
      "sourceIds": [
        "scrape"
      ]
    },
    {
      "name": "Official CLI",
      "description": "Use firecrawl scrape with the chosen URL and -o to save an inspectable result. Check firecrawl --status and current command help first.",
      "feature": "terminal",
      "sourceIds": [
        "cli"
      ]
    }
  ],
  "setup": [
    {
      "title": "Pick one public page",
      "actor": "You",
      "detail": "Choose a URL and the fields or Markdown content needed. Set a page and credit budget before expanding into a crawl."
    },
    {
      "title": "Confirm the connection mode",
      "actor": "You + agent",
      "detail": "Start keyless for a small task. For account-backed work, confirm the team and available tools after OAuth or secret-backed API-key setup."
    },
    {
      "title": "Extract and read back the result",
      "actor": "Agent",
      "detail": "Return the source URL, requested output, target-page status and any warning. If the source page was blocked or missing, label the result instead of presenting an error page as successful extraction."
    },
    {
      "title": "Approve a local-file upload separately",
      "actor": "You + agent",
      "detail": "Hosted Parse returns a signed upload target and uploadRef for a local path. Confirm the exact file and destination before the local machine uploads it, then resume Parse with that reference."
    },
    {
      "title": "Close work and retire credentials",
      "actor": "You + agent",
      "detail": "Keep job IDs for unfinished work. End an Interact session with firecrawl_interact_stop when done. A person can revoke OAuth connections in MCP settings; firecrawl logout clears CLI-stored credentials but is not proof that a server-side key was revoked."
    }
  ],
  "sources": [
    {
      "id": "mcp",
      "title": "Firecrawl MCP: Get Started",
      "href": "https://docs.firecrawl.dev/mcp-server",
      "publisher": "Firecrawl",
      "reviewedAt": "2026-09-11"
    },
    {
      "id": "keyless",
      "title": "MCP for agents: keyless access",
      "href": "https://docs.firecrawl.dev/mcp-server/keyless",
      "publisher": "Firecrawl",
      "reviewedAt": "2026-09-11"
    },
    {
      "id": "oauth",
      "title": "MCP for humans: browser sign-in",
      "href": "https://docs.firecrawl.dev/mcp-server/oauth",
      "publisher": "Firecrawl",
      "reviewedAt": "2026-09-11"
    },
    {
      "id": "tools",
      "title": "Firecrawl MCP tools",
      "href": "https://docs.firecrawl.dev/mcp-server/tools",
      "publisher": "Firecrawl",
      "reviewedAt": "2026-09-11"
    },
    {
      "id": "scrape",
      "title": "Scrape",
      "href": "https://docs.firecrawl.dev/features/scrape",
      "publisher": "Firecrawl",
      "reviewedAt": "2026-09-11"
    },
    {
      "id": "cli",
      "title": "Firecrawl CLI",
      "href": "https://docs.firecrawl.dev/sdks/cli",
      "publisher": "Firecrawl",
      "reviewedAt": "2026-09-11"
    },
    {
      "id": "limits",
      "title": "Rate Limits",
      "href": "https://docs.firecrawl.dev/rate-limits",
      "publisher": "Firecrawl",
      "reviewedAt": "2026-09-11"
    },
    {
      "id": "billing",
      "title": "Billing",
      "href": "https://docs.firecrawl.dev/billing",
      "publisher": "Firecrawl",
      "reviewedAt": "2026-09-11"
    },
    {
      "id": "key-restrictions",
      "title": "Key Restrictions",
      "href": "https://docs.firecrawl.dev/features/key-restrictions",
      "publisher": "Firecrawl",
      "reviewedAt": "2026-09-11"
    },
    {
      "id": "claude-code-task",
      "title": "Firecrawl for Claude Code",
      "href": "https://claude.com/marketplace/plugins/firecrawl",
      "publisher": "Anthropic",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Firecrawl? Keyless MCP, API, CLI and extraction",
  "socialTitle": "Can your agent tell whether a Firecrawl scrape really worked?",
  "socialDescription": "Keyless search and scraping, interface-specific limits, page-status checks and inspectable outputs.",
  "description": "Review Firecrawl’s keyless MCP, API, CLI, file uploads, billing and target-page status before handing your agent an extraction task.",
  "llmSummary": "Firecrawl documents keyless hosted MCP at https://mcp.firecrawl.dev/v2/mcp with Search, Scrape and Parse only. API/CLI keyless coverage also includes Interact. OAuth uses /v2/mcp-oauth and requires team approval. Scrape API success does not establish a clean target-page load; inspect data.metadata.statusCode. Hosted local-file Parse needs an upload handoff. MCP Apps and autonomous paid-plan checkout are unverified. Documentation reviewed September 11, 2026; no live test. See the sourced Claude Code example for setup and limits.",
  "audience": "People adding web extraction to an agent and developers verifying crawl or scrape results.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "firecrawl",
    "products",
    "web-search",
    "web-extraction",
    "mcp",
    "api",
    "cli",
    "agent-access",
    "claude-code"
  ],
  "updated": "2027-01-01",
  "published": "2026-09-11",
  "canonicalPath": "/products/firecrawl",
  "previewImageAlt": "Can My Agent Use guide to Firecrawl extraction, keyless access and result verification.",
  "clientTasks": [
    {
      "client": "claude-code",
      "question": "Can Claude Code read public documentation with Firecrawl?",
      "answer": "Yes. The Firecrawl plugin supports search and conversion of web content to Markdown or structured data.",
      "setup": "Install the Firecrawl plugin in Claude Code and complete its connection steps for the intended project.",
      "limit": "Check the page’s access rules and usage allowances. A single-page request can be enough.",
      "prompt": "Use Firecrawl to read [public documentation URL] only. Give the page title and section headings as Markdown. Do not follow links.",
      "sourceIds": [
        "claude-code-task"
      ]
    }
  ]
}
---

Firecrawl is useful when a task needs readable page content or specific fields from a URL. Start with one page and return an inspectable result before expanding to a site crawl. This is a documentation review, not a completed extraction test.

## A successful request can contain an unsuccessful page

Firecrawl distinguishes its API request status from the target website’s status. A request can return HTTP 200 and `success: true` while the captured page returned 403 or 404. Check `data.metadata.statusCode` and any page error before using the content as evidence. [Scrape documentation](https://docs.firecrawl.dev/features/scrape).

This also affects cost: the billing guide says a returned document can consume credits even when it represents an error page. A basic scrape costs one credit per page; JSON extraction adds four, and other options can add more. [Billing](https://docs.firecrawl.dev/billing).

> Read the public URL I provide. Return the requested fields, source URL, target-page status and any missing information. If the page is blocked or absent, say so. Keep the task to one page and save an inspectable output.

## Keyless access depends on the interface

Hosted MCP exposes three tools without an account credential: Search, Scrape and Parse. Its full authenticated set is broader. The API and CLI also document keyless Interact. Do not infer an MCP browser tool from an API capability. [Keyless setup](https://docs.firecrawl.dev/mcp-server/keyless), [Rate limits](https://docs.firecrawl.dev/rate-limits).

The keyless tier has **both daily request and credit caps per IP address**. The reviewed page describes these caps without giving numeric allowances. A team’s authenticated keys share rate counters; creating another key is not a separate team allowance. [Rate limits](https://docs.firecrawl.dev/rate-limits).

## Local files need a real handoff

An agent can save CLI results with `-o`. Hosted Parse handles an input file differently: it returns an upload command and reference, the machine holding the file performs the upload, and the agent resumes Parse with the reference. A remote server cannot read a laptop path just because a prompt names it. [CLI](https://docs.firecrawl.dev/sdks/cli), [MCP tools](https://docs.firecrawl.dev/mcp-server/tools).

For longer work, retain the crawl or Agent job ID and check the terminal state. Release an Interact session when the task ends. Review the connected schema rather than relying on old tool examples: the reviewed MCP documentation deprecates the former Extract tool in favor of Scrape JSON for known pages or Agent for source discovery. [MCP tools](https://docs.firecrawl.dev/mcp-server/tools).

## Account controls and remaining gaps

OAuth connections can be reviewed and revoked in Firecrawl’s MCP settings. Endpoint and output-format restrictions on an API key are documented as an **enterprise feature gated per organization**. Empty allowlists mean unrestricted access in that dimension, not deny-all. Do not assume a free-tier key has these controls. [OAuth setup](https://docs.firecrawl.dev/mcp-server/oauth), [Key Restrictions](https://docs.firecrawl.dev/features/key-restrictions).

This review does not establish region-specific eligibility, all data-retention terms, MCP Apps support, or autonomous paid checkout. Target-site account access and permission to operate a page remain separate from a Firecrawl connection.

Compare [Exa](/products/exa) for a search-led workflow with source discovery and longer research jobs. [Browserbase](/products/browserbase) is the next step when Fetch-style extraction cannot render or click the page. [What a missing API key actually allows](/news/what-a-missing-api-key-means) compares the keyless routes. Neither guide establishes a quality or speed ranking. The Firecrawl sources above were reviewed September 11, 2026; this paragraph only points at later guides.
