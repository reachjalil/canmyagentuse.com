---
{
  "title": "Zendesk",
  "slug": "zendesk",
  "vendor": "Zendesk",
  "category": "Customer support",
  "categorySlug": "customer-support",
  "order": 28,
  "homepage": "https://www.zendesk.com/",
  "aliases": [
    "Zendesk Support",
    "Zendesk Suite",
    "tickets",
    "Help Center",
    "Zendesk MCP"
  ],
  "summary": "Search authorized Zendesk tickets through the Support API after OAuth, and read public Help Center articles without an account when the help center is open.",
  "scope": "Existing Zendesk Support or Suite accounts, the Ticketing and Help Center REST APIs on {subdomain}.zendesk.com, public Help Center pages, and the official ZCLI app toolchain. Zendesk’s official MCP documentation covers Zendesk as an MCP client that calls external servers, plus a ChatGPT support-channel early access program. A first-party inbound MCP server that outside agents can use for tickets is not established in the reviewed Zendesk pages. This is a documentation review, not a live ticket or account test.",
  "bestFor": "Searching a small set of open tickets in an existing Zendesk account after a person creates an OAuth client, or listing public Help Center articles on an open help center.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": true,
    "summary": "An open Help Center can be browsed in a browser and listed through the Help Center API without credentials. Ticket search, ticket updates, and a closed Help Center require an authorized Zendesk user.",
    "actions": [
      {
        "name": "Browse a public Help Center",
        "kind": "browse",
        "accessMethod": "public-web",
        "summary": "Open the account’s public Help Center in a browser and read articles that do not require sign-in.",
        "entrypoint": "https://{subdomain}.zendesk.com/hc",
        "inputs": "Help Center URL for an open instance",
        "outputs": "Public article titles and bodies the anonymous visitor can view",
        "requirements": "The help center must allow access without signing in. A closed instance requires an end-user account.",
        "sourceIds": [
          "auth"
        ]
      },
      {
        "name": "List public Help Center articles",
        "kind": "search",
        "accessMethod": "public-api",
        "summary": "Call GET /api/v2/help_center/{locale}/articles without credentials on an open Help Center. The response includes only articles the anonymous user can view.",
        "entrypoint": "https://{subdomain}.zendesk.com/api/v2/help_center/{locale}/articles",
        "inputs": "Subdomain and locale, for example en-us",
        "outputs": "Article ids, titles, and metadata visible to anonymous users",
        "requirements": "Open Help Center. Locale is required for anonymous callers. This is not ticket access.",
        "sourceIds": [
          "articles",
          "auth"
        ]
      }
    ],
    "authBoundary": {
      "firstAction": "Listing, searching, or changing tickets through the Ticketing API",
      "detail": "Ticket endpoints are allowed for agents and need a Bearer OAuth token. API tokens are deprecated and new accounts created on or after July 28, 2026 cannot create or use them. A public Help Center listing does not grant ticket access.",
      "sourceIds": [
        "tickets",
        "search",
        "auth",
        "oauth-migration"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "Create the Zendesk trial in a browser first.",
      "detail": "Zendesk’s help describes an interactive Support trial: work email and password, company name and size, name and work phone, then agreement to the Main Services Agreement and Privacy Notice. Use a personal work email, not the customer support address. All Support trials start on the Professional plan. Autonomous signup is not verified here.",
      "sourceIds": [
        "trial"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "A person must create an OAuth client and grant a scoped access token.",
      "detail": "Zendesk documents OAuth Bearer tokens as the supported authentication method for API requests. Create an OAuth client and request the smallest scopes, such as tickets:read for a first search. API tokens are deprecated: unused tokens began auto-deactivating on July 28, 2026, new accounts from that date cannot create them, and all API tokens are scheduled to stop on April 30, 2027. OAuth is managed separately from the API token toggle in Admin Center.",
      "sourceIds": [
        "auth",
        "oauth-tokens",
        "oauth-migration",
        "api-access"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Agent checkout for Zendesk Suite or agent seats is not verified.",
      "detail": "Zendesk documents buying Suite from a trial wizard or a pricing page, with credit card, ACH, or PayPal, plus in-account upgrades by the account owner or billing admin. Self-service and sales-assisted accounts differ. No reviewed page establishes that an external agent can complete billing. Treat plan and seat changes as human-owned.",
      "sourceIds": [
        "buy-suite"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Search or list permitted tickets after OAuth; treat creates and updates as a later human-approved step.",
      "detail": "The Search API documents GET /api/v2/search.json with query type:ticket status:open and a Bearer token. List Tickets is GET /api/v2/tickets, allowed for agents, 100 records per page, and has its own per-minute limit. Restricted agents only see tickets they can access. This is documented capability, not a completed live agent run.",
      "sourceIds": [
        "search",
        "tickets",
        "auth"
      ]
    }
  ],
  "routes": [
    {
      "name": "Ticketing REST API with OAuth",
      "description": "Create an OAuth client, grant tickets:read, and call GET /api/v2/search.json?query=type:ticket status:open or GET /api/v2/tickets. Prefer OAuth over deprecated API tokens.",
      "feature": "connectors",
      "sourceIds": [
        "search",
        "tickets",
        "auth",
        "oauth-tokens"
      ]
    },
    {
      "name": "Public Help Center API",
      "description": "On an open Help Center, call GET /api/v2/help_center/{locale}/articles without credentials. Locale is required for anonymous callers. This lists public articles only.",
      "feature": "connectors",
      "sourceIds": [
        "articles",
        "auth"
      ]
    },
    {
      "name": "Zendesk CLI for apps",
      "description": "Install @zendesk/zcli (Node.js 20.17.0 or later) to build, preview, and package Zendesk apps. Authenticate with zcli login. This is an official app toolchain, not a ticket shell.",
      "feature": "terminal",
      "sourceIds": [
        "zcli"
      ]
    }
  ],
  "setup": [
    {
      "title": "Choose the Zendesk account and first ticket question",
      "actor": "You",
      "detail": "Name the subdomain, whether you are using a trial or production account, and a read-only goal. For the first task, ask the agent to search open tickets and report up to ten ticket ids, subjects, and statuses. Do not include create, update, or delete yet."
    },
    {
      "title": "Create a scoped OAuth client",
      "actor": "You",
      "detail": "In Admin Center, create an OAuth client and request tickets:read for the first search. Do not start a new integration on an API token. New accounts created on or after July 28, 2026 cannot create API tokens, and remaining tokens are scheduled to stop on April 30, 2027."
    },
    {
      "title": "Grant the token to the intended agent",
      "actor": "You",
      "detail": "Complete the authorization-code or client-credentials flow documented for your app type. Ticket list and search results follow that agent’s permissions. A restricted agent only receives tickets they can access."
    },
    {
      "title": "Read a small ticket result set",
      "actor": "Agent",
      "detail": "Search with query type:ticket status:open, or list the first page of GET /api/v2/tickets. Report ticket ids, subjects, and statuses. Stop after one page unless the person asked for more. This is the proposed first task, not a live test."
    },
    {
      "title": "Review any ticket write",
      "actor": "You + agent",
      "detail": "Creating, updating, commenting, merging, or deleting tickets needs write scopes and still follows the agent’s role. Update Ticket has a separate per-ticket rate limit. Obtain an explicit human decision before the host executes a write."
    },
    {
      "title": "Revoke unused clients and tokens",
      "actor": "You",
      "detail": "Revoke unused OAuth tokens and retire unused OAuth clients. Delete or deactivate leftover API tokens. Revocation stops future access; it does not prove that an agent deleted ticket data it already copied."
    }
  ],
  "sources": [
    {
      "id": "trial",
      "title": "How do I create a Support trial account?",
      "href": "https://support.zendesk.com/hc/en-us/articles/4408823799962-How-do-I-create-a-Support-trial-account",
      "publisher": "Zendesk Help",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "buy-suite",
      "title": "Buying Zendesk Suite",
      "href": "https://support.zendesk.com/hc/en-us/articles/4408828690074-Buying-Zendesk-Suite",
      "publisher": "Zendesk Help",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "auth",
      "title": "Security and authentication",
      "href": "https://developer.zendesk.com/api-reference/introduction/security-and-auth/",
      "publisher": "Zendesk Developer Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "oauth-tokens",
      "title": "Creating and using OAuth access tokens with the API",
      "href": "https://developer.zendesk.com/documentation/authentication/creating-and-using-oauth-tokens-with-the-api/",
      "publisher": "Zendesk Developer Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "oauth-migration",
      "title": "Migrating from API tokens to OAuth access tokens",
      "href": "https://developer.zendesk.com/documentation/authentication/oauth-migration/",
      "publisher": "Zendesk Developer Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "api-access",
      "title": "Turning on and off API access",
      "href": "https://support.zendesk.com/hc/en-us/articles/8662004958746-Turning-on-and-off-API-access",
      "publisher": "Zendesk Help",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "search",
      "title": "Using the Search API",
      "href": "https://developer.zendesk.com/documentation/api-basics/working-with-data/searching-with-the-zendesk-api/",
      "publisher": "Zendesk Developer Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "tickets",
      "title": "Tickets API",
      "href": "https://developer.zendesk.com/api-reference/ticketing/tickets/tickets/",
      "publisher": "Zendesk Developer Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "articles",
      "title": "Help Center articles API",
      "href": "https://developer.zendesk.com/api-reference/help_center/help-center-api/articles/",
      "publisher": "Zendesk Developer Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "help-center",
      "title": "Help Center API introduction",
      "href": "https://developer.zendesk.com/api-reference/help_center/help-center-api/introduction/",
      "publisher": "Zendesk Developer Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "rate-limits",
      "title": "Rate limits",
      "href": "https://developer.zendesk.com/api-reference/introduction/rate-limits/",
      "publisher": "Zendesk Developer Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "zcli",
      "title": "Using ZCLI",
      "href": "https://developer.zendesk.com/documentation/apps/getting-started/using-zcli/",
      "publisher": "Zendesk Developer Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "mcp-client",
      "title": "Connecting to MCP servers and using MCP tools in action flows",
      "href": "https://support.zendesk.com/hc/en-us/articles/10497779528730-Connecting-to-MCP-servers-and-using-MCP-tools-in-action-flows",
      "publisher": "Zendesk Help",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "mcp-client-ga",
      "title": "Announcing the general availability of the MCP client",
      "href": "https://support.zendesk.com/hc/en-us/articles/11105393853210-Announcing-the-general-availability-of-the-MCP-client",
      "publisher": "Zendesk Help",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "chatgpt-eap",
      "title": "Allowing businesses to provide customer support over OpenAI’s ChatGPT (EAP)",
      "href": "https://support.zendesk.com/hc/en-us/articles/10622210192154-Announcement-Allowing-businesses-to-provide-customer-support-over-OpenAI-s-ChatGPT-EAP",
      "publisher": "Zendesk Help",
      "reviewedAt": "2026-09-06"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Zendesk? Tickets, Help Center and OAuth",
  "socialTitle": "Can my agent use Zendesk?",
  "socialDescription": "Search authorized Zendesk tickets through the Support API after OAuth, or list public Help Center articles on an open help center.",
  "description": "Search authorized Zendesk tickets through the Support API after OAuth, and read public Help Center articles without an account when the help center is open.",
  "llmSummary": "Zendesk documents Ticketing and Help Center REST APIs on {subdomain}.zendesk.com. Ticket search and list need an OAuth Bearer token and an agent. Prefer OAuth; API tokens are deprecated and new accounts from July 28, 2026 cannot create them. An open Help Center can be listed without credentials via GET /api/v2/help_center/{locale}/articles. Official MCP docs cover Zendesk as an MCP client for action flows, plus a ChatGPT support-channel EAP. A first-party inbound MCP server for outside agents to read tickets is not established. ZCLI is an official Zendesk-app toolchain, not a ticket CLI. This is a documentation review, not a live test.",
  "audience": "People and agents evaluating Zendesk ticket search, Help Center access, and authorization.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "zendesk",
    "support",
    "tickets",
    "products",
    "account-setup",
    "agent-access",
    "oauth",
    "mcp"
  ],
  "updated": "2026-09-06",
  "published": "2026-09-06",
  "canonicalPath": "/products/zendesk",
  "previewImageAlt": "Can My Agent Use product guide for Zendesk: tickets, Help Center and OAuth.",
  "integrations": [
    {
      "kind": "mcp",
      "status": "unknown",
      "detail": "Official Zendesk pages document Zendesk as an MCP client that connects to external MCP servers in action flows (Suite Growth and above, or Support Team and above). They also describe a ChatGPT support-channel EAP that uses an MCP server for Help Center answers inside ChatGPT. Those pages mention that Zendesk can act as an MCP server in other scenarios, but they do not publish an inbound ticket MCP endpoint, tool list, or setup for Cursor, Claude, or similar hosts. Do not infer an official inbound MCP route from the MCP client or the ChatGPT EAP.",
      "sourceIds": [
        "mcp-client",
        "mcp-client-ga",
        "chatgpt-eap"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The ChatGPT support-channel EAP mentions OpenAI’s Apps SDK and an MCP server for Help Center answers inside ChatGPT. That does not establish a general MCP Apps interface for arbitrary hosts.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "Zendesk documents Ticketing and Help Center REST APIs on https://{subdomain}.zendesk.com. Search uses GET /api/v2/search.json. List Tickets uses GET /api/v2/tickets and is allowed for agents. Authenticate ticket calls with an OAuth Bearer token. Open Help Centers allow anonymous List Articles. Plan rate limits range from 200 to 2500 Support API requests per minute; List Tickets has a separate per-minute cap.",
      "sourceIds": [
        "search",
        "tickets",
        "articles",
        "auth",
        "rate-limits"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "Zendesk documents an official CLI installed as npm package @zendesk/zcli. It requires Node.js 20.17.0 or later. Commands create, preview, validate, and package Zendesk apps after zcli login. It is not a general ticket CLI.",
      "sourceIds": [
        "zcli"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "ZCLI stores app project files locally. That is not evidence of an agent local-file workspace for Zendesk tickets.",
      "sourceIds": []
    }
  ]
}
---

Zendesk is a good fit for a bounded ticket read after a person has connected an existing account, or for listing public Help Center articles when the help center is open. The useful first authenticated handoff is simple: ask the agent to search `type:ticket status:open` and report up to ten ticket ids, subjects, and statuses. Stop before creating or updating tickets. This guide records documented routes, not a live test.

## Account to first useful ticket

Zendesk’s help describes creating a Support trial with a work email and password, company details, name and phone, then agreement to Zendesk terms. Use your own email, not the address customers will write to. Trials start on the Professional plan. That is an account prerequisite, not proof that an agent can complete signup. [Create a Support trial account](https://support.zendesk.com/hc/en-us/articles/4408823799962-How-do-I-create-a-Support-trial-account).

Buying Suite is a separate in-browser payment flow from a trial wizard or pricing page, or an Admin Center upgrade by the account owner or billing admin. This guide does not establish that an external agent can complete that purchase. [Buying Zendesk Suite](https://support.zendesk.com/hc/en-us/articles/4408828690074-Buying-Zendesk-Suite).

## Tickets need OAuth

Ticket search and list are authenticated agent APIs. Zendesk documents `GET /api/v2/search.json` with `query=type:ticket status:open` and `Authorization: Bearer`. List Tickets is `GET /api/v2/tickets`, allowed for agents, 100 records per page. Restricted agents only receive tickets they can access. Archived tickets are omitted from several list endpoints. [Search API](https://developer.zendesk.com/documentation/api-basics/working-with-data/searching-with-the-zendesk-api/), [Tickets API](https://developer.zendesk.com/api-reference/ticketing/tickets/tickets/).

Prefer OAuth. API tokens are deprecated. Zendesk documents that new accounts created on or after July 28, 2026 cannot create or use API tokens, unused tokens auto-deactivate, and remaining tokens are scheduled to stop on April 30, 2027. OAuth is managed separately from the API token checkbox in Admin Center. [Security and authentication](https://developer.zendesk.com/api-reference/introduction/security-and-auth/), [OAuth migration](https://developer.zendesk.com/documentation/authentication/oauth-migration/), [API access](https://support.zendesk.com/hc/en-us/articles/8662004958746-Turning-on-and-off-API-access).

Support API plan limits in the reviewed table run from 200 requests per minute on Team to 2500 on Enterprise Plus, with a High Volume add-on on qualifying plans. List Tickets also has its own per-minute cap; trial and sandbox figures in that table are 100 requests per minute. Handle HTTP 429 and `Retry-After`. [Rate limits](https://developer.zendesk.com/api-reference/introduction/rate-limits/).

## Public Help Center is not ticket access

In an open instance, visitors can use the help center without signing in. Zendesk names List Articles as an example endpoint that allows anonymous callers. Locale is required for anonymous or end-user List Articles calls. The response includes only articles that visitor can view. A closed help center requires sign-in. This is knowledge-base access, not a ticket grant. [Security and authentication](https://developer.zendesk.com/api-reference/introduction/security-and-auth/), [Articles API](https://developer.zendesk.com/api-reference/help_center/help-center-api/articles/).

## Two MCP stories, neither is a general inbound ticket server

Zendesk’s official MCP documentation is mostly about Zendesk as an **MCP client**. Admins connect Zendesk to external MCP servers such as Asana, Stripe, or GitHub, then use those tools in action flows. The client became generally available on August 10, 2026, on Suite Growth and above and Support Team and above. OAuth is required; stdio is not supported. That lets Zendesk call other systems. It does not give Cursor or Claude a Zendesk ticket tool. [MCP client](https://support.zendesk.com/hc/en-us/articles/10497779528730-Connecting-to-MCP-servers-and-using-MCP-tools-in-action-flows), [MCP client GA](https://support.zendesk.com/hc/en-us/articles/11105393853210-Announcing-the-general-availability-of-the-MCP-client).

The same client article says Zendesk can also act as an MCP server in other scenarios. The reviewed Zendesk pages do not publish an inbound ticket MCP URL, tool list, or host setup. This guide does not treat third-party blogs or community wrappers as an official route.

A separate early access program, announced April 30, 2026, lets businesses offer support inside ChatGPT using OpenAI’s Apps SDK and an MCP server over Help Center content and action flows. Participation is form-gated. That is a ChatGPT support channel, not a general MCP ticket server for arbitrary agent hosts. [ChatGPT support channel EAP](https://support.zendesk.com/hc/en-us/articles/10622210192154-Announcement-Allowing-businesses-to-provide-customer-support-over-OpenAI-s-ChatGPT-EAP).

The reviewed sources do not establish MCP Apps for arbitrary hosts.

## ZCLI is for apps

`npm install @zendesk/zcli -g` installs the official Zendesk Command Line Interface. It requires Node.js 20.17.0 or later. Authenticate with `zcli login`. Commands create, preview, validate, and package Zendesk apps. That is not a ticket search shell. [Using ZCLI](https://developer.zendesk.com/documentation/apps/getting-started/using-zcli/).

## Source review notes

Every source in the structured record was opened or read on 2026-09-06. The dates below are editorial review dates; they are not claims that every page was published on that date. No Zendesk account was created and no ticket, Help Center, MCP, or billing operation was performed.
