---
{
  "title": "HubSpot",
  "slug": "hubspot",
  "vendor": "HubSpot",
  "category": "CRM & sales",
  "categorySlug": "crm",
  "order": 27,
  "homepage": "https://www.hubspot.com/",
  "aliases": [
    "HubSpot CRM",
    "contacts",
    "deals",
    "tickets",
    "HubSpot MCP"
  ],
  "summary": "Read and update authorized HubSpot CRM records through HubSpot’s REST APIs or the generally available remote MCP server after a person creates an MCP auth app and completes OAuth.",
  "scope": "Existing HubSpot accounts, the CRM APIs at api.hubapi.com, the remote CRM MCP server at mcp.hubspot.com, and the official HubSpot CLI. The local Developer MCP server is a separate app-and-CMS development tool, not a CRM data route. A standard account, a developer test account, and a CRM contact or company record are different things. This is a documentation review, not a live account or CRM test.",
  "bestFor": "Confirming the connected HubSpot user, then searching a small set of permitted CRM records after a person completes OAuth.",
  "unauthenticated": {
    "usefulWithoutAccount": false,
    "publicApiWithoutCredentials": false,
    "summary": "HubSpot CRM, API, and MCP operations need an authorized HubSpot user or app credential. A public HubSpot marketing site is not CRM access.",
    "actions": [],
    "authBoundary": {
      "firstAction": "Reading contacts, companies, deals, or other CRM records through the API or MCP",
      "detail": "CRM search, object reads, MCP tools, and CLI authentication all require a HubSpot account and a granted credential. There is no reviewed public CRM API or public MCP grant without credentials.",
      "sourceIds": [
        "search",
        "auth",
        "mcp"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "Create the first HubSpot account in a browser.",
      "detail": "HubSpot’s help describes interactive signup with name and email, Google login, or Apple ID. Standard accounts can be free or paid. After a standard account exists, the official CLI can create a developer test account with hs test-account create. That provisions an isolated test portal; it is not autonomous new-customer signup and is not a production CRM.",
      "sourceIds": [
        "setup-account",
        "account-types",
        "test-accounts"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "A person must create an MCP auth app or another API credential and approve OAuth.",
      "detail": "The remote CRM MCP server requires an MCP auth app under Development → MCP Auth Apps, then OAuth 2.1 with PKCE to https://mcp.hubspot.com. The app author does not pick scopes; available scopes come from the current MCP tools and the permissions the installing user grants. REST API access uses a Bearer token from an OAuth app, a static-auth app token, or another documented account credential. The CLI authenticates with hs account auth and a personal access key, which HubSpot documents for local development tools rather than as a substitute for MCP OAuth.",
      "sourceIds": [
        "mcp",
        "mcp-ga",
        "auth",
        "pak"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Agent checkout for paid HubSpot hubs or seats is not verified.",
      "detail": "HubSpot documents Account & Billing for viewing subscriptions, seats, credits, and invoices. Billing admin permissions are required to change billing. Trials are documented as returning to the previous plan without an automatic charge when they end. No reviewed page establishes that an external agent can complete a paid subscription purchase. Treat plan and seat changes as human-owned.",
      "sourceIds": [
        "billing",
        "setup-account"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Search permitted CRM records after authorization; treat creates and updates as a later human-approved step.",
      "detail": "The CRM Search API documents POST /crm/objects/2026-03/{object}/search with a Bearer token. The remote MCP server, generally available as of April 13, 2026, can read CRM records, activities, marketing content, and conversations, and can write selected CRM records, activities, landing pages, blog posts, campaigns, and marketing email drafts. All MCP actions follow the authenticated user’s HubSpot permissions. If Sensitive Data is on, activity objects and conversation data are blocked on MCP only. This is documented capability, not a completed live agent run.",
      "sourceIds": [
        "search",
        "mcp",
        "mcp-ga"
      ]
    }
  ],
  "routes": [
    {
      "name": "Remote HubSpot MCP server",
      "description": "Create an MCP auth app, then connect an OAuth-with-PKCE client to https://mcp.hubspot.com over Streamable HTTP. Call get_user_details first. This is the generally available CRM MCP server, not the local Developer MCP server.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp",
        "mcp-ga"
      ]
    },
    {
      "name": "CRM REST APIs",
      "description": "Call https://api.hubapi.com with a Bearer token. A first read can POST /crm/objects/2026-03/contacts/search or GET /crm/objects/2026-03/contacts. Search is rate limited to five requests per second per account and returns at most 200 records per page.",
      "feature": "connectors",
      "sourceIds": [
        "search",
        "auth"
      ]
    },
    {
      "name": "HubSpot CLI and Developer MCP",
      "description": "Install @hubspot/cli (Node.js 20+; latest documented version 8.14.0), run hs account auth with a personal access key, and optionally hs mcp setup for the local HubSpotDev server. hs test-account create can provision a developer test account from an already authenticated standard account. Developer MCP is for apps and CMS local work, not CRM data.",
      "feature": "terminal",
      "sourceIds": [
        "cli-install",
        "pak",
        "developer-mcp",
        "test-accounts"
      ]
    }
  ],
  "setup": [
    {
      "title": "Choose the HubSpot account and first CRM question",
      "actor": "You",
      "detail": "Name the standard account or developer test account, the intended user, and a read-only goal. For the first task, ask the agent to identify the authenticated user and list up to ten contacts or open deals the user can already see. Do not include create or update yet."
    },
    {
      "title": "Create the MCP auth app or API credential",
      "actor": "You",
      "detail": "For remote MCP, go to Development → MCP Auth Apps, create an app, and copy the client ID, client secret, and redirect URL. For the REST API, create an OAuth or static-auth app, or another documented account credential, with only the CRM scopes needed for the first read. Do not reuse a personal access key as the MCP or production API credential."
    },
    {
      "title": "Connect the MCP client or API host",
      "actor": "You + agent",
      "detail": "Point the MCP client at https://mcp.hubspot.com with Streamable HTTP and complete OAuth 2.1 with PKCE. The client must implement PKCE; HubSpot documents that some clients, including MCP Inspector, handle it automatically. Select the intended HubSpot account and inspect the grant. If an existing install shows REQUIRES_REAUTHORIZATION after a tool update, disconnect and reconnect."
    },
    {
      "title": "Confirm the user, account, and object access",
      "actor": "Agent",
      "detail": "Call get_user_details and report the authenticated user, account, and which objects are readable or writable. HubSpot documents this as the way to see which objects and tools are available for the session."
    },
    {
      "title": "Read a small CRM result set",
      "actor": "Agent",
      "detail": "Search one object type with a bounded filter, or fetch a handful of known IDs. Report record IDs, names or emails, and omitted fields. MCP search follows the CRM search API and does not include vector search. Stop before creating or updating records, logging activities, publishing pages, or sending marketing email. This is the proposed first task, not a live test."
    },
    {
      "title": "Review any write, publish, or campaign change",
      "actor": "You + agent",
      "detail": "Remote MCP can create or update contacts, companies, deals, tickets, line items, products, and activities, and can create or edit landing pages, blog posts, campaigns, and marketing email drafts. Campaign creation and new blog posts are documented as requiring user confirmation. Obtain an explicit human decision before the host executes a write."
    },
    {
      "title": "Revoke unused apps and keys",
      "actor": "You",
      "detail": "Disconnect unused MCP clients, rotate or retire the MCP auth app client secret, and deactivate unused personal access keys or uninstall the HubSpot Local Development Tools app. Revocation stops future access; it does not prove that an agent deleted CRM data it already copied."
    }
  ],
  "sources": [
    {
      "id": "setup-account",
      "title": "Set up your HubSpot account",
      "href": "https://knowledge.hubspot.com/get-started/set-up-your-account",
      "publisher": "HubSpot Knowledge Base",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "account-types",
      "title": "HubSpot account types",
      "href": "https://developers.hubspot.com/docs/getting-started/account-types",
      "publisher": "HubSpot Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "test-accounts",
      "title": "Test your HubSpot apps with configurable test accounts",
      "href": "https://developers.hubspot.com/docs/developer-tooling/local-development/configurable-test-accounts",
      "publisher": "HubSpot Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "cli-install",
      "title": "Install the HubSpot CLI",
      "href": "https://developers.hubspot.com/docs/developer-tooling/local-development/hubspot-cli/install-the-cli",
      "publisher": "HubSpot Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "pak",
      "title": "Authenticate the CLI with personal access keys",
      "href": "https://developers.hubspot.com/docs/developer-tooling/local-development/hubspot-cli/personal-access-key",
      "publisher": "HubSpot Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "quickstart",
      "title": "HubSpot developer quickstart",
      "href": "https://developers.hubspot.com/docs/getting-started/quickstart",
      "publisher": "HubSpot Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "auth",
      "title": "Authentication overview",
      "href": "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/overview",
      "publisher": "HubSpot Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "search",
      "title": "CRM Search API",
      "href": "https://developers.hubspot.com/docs/api-reference/latest/crm/search-the-crm",
      "publisher": "HubSpot Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "mcp",
      "title": "Integrate AI tools with the HubSpot MCP server",
      "href": "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/integrate-with-the-remote-hubspot-mcp-server",
      "publisher": "HubSpot Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "mcp-ga",
      "title": "Remote HubSpot MCP server is now generally available",
      "href": "https://developers.hubspot.com/changelog/remote-hubspot-mcp-server-is-now-generally-available",
      "publisher": "HubSpot Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "mcp-faq",
      "title": "HubSpot MCP server overview",
      "href": "https://developers.hubspot.com/ai-tools/mcp",
      "publisher": "HubSpot Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "developer-mcp",
      "title": "Set up the developer MCP server",
      "href": "https://developers.hubspot.com/docs/developer-tooling/local-development/developer-mcp/setup",
      "publisher": "HubSpot Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "billing",
      "title": "Manage your HubSpot subscription",
      "href": "https://knowledge.hubspot.com/account/manage-your-hubspot-subscription",
      "publisher": "HubSpot Knowledge Base",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "chatgpt-task",
      "title": "HubSpot in the ChatGPT plugin directory",
      "href": "https://chatgpt.com/plugins/hubspot",
      "publisher": "OpenAI",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "claude-task",
      "title": "HubSpot in Claude Marketplace",
      "href": "https://claude.com/marketplace/plugins/hubspot",
      "publisher": "Anthropic",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use HubSpot? MCP, API, CLI and CRM access",
  "socialTitle": "Can my agent use HubSpot?",
  "socialDescription": "Read authorized HubSpot CRM records through the official API or generally available remote MCP server after OAuth.",
  "description": "Read and update authorized HubSpot CRM records through HubSpot’s REST APIs or the generally available remote MCP server, after a person completes OAuth.",
  "llmSummary": "HubSpot documents CRM REST APIs at api.hubapi.com and a generally available remote MCP server at mcp.hubspot.com as of April 13, 2026. A person must create an MCP auth app and complete OAuth 2.1 with PKCE. Call get_user_details first, then a small CRM search. Writes exist for selected CRM records, activities, and some marketing content. Sensitive Data blocks activities and conversations on MCP only. The local Developer MCP server and official @hubspot/cli are for app and CMS work, not a substitute for the CRM MCP route. MCP Apps are not established. This is a documentation review, not a live test. See the sourced ChatGPT and Claude examples for setup and limits.",
  "audience": "People and agents evaluating HubSpot CRM setup, authorization, search, and writes.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "hubspot",
    "crm",
    "products",
    "account-setup",
    "agent-access",
    "oauth",
    "mcp",
    "chatgpt",
    "claude"
  ],
  "updated": "2027-01-01",
  "published": "2026-09-06",
  "canonicalPath": "/products/hubspot",
  "previewImageAlt": "Can My Agent Use product guide for HubSpot: MCP, API and CRM actions.",
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "HubSpot documents a generally available remote CRM MCP server at https://mcp.hubspot.com. Connection uses an MCP auth app and OAuth 2.1 with PKCE. The local Developer MCP server installed with hs mcp setup is a separate official server for app and CMS development, not CRM data.",
      "sourceIds": [
        "mcp",
        "mcp-ga",
        "developer-mcp"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The remote MCP guide documents preview cards for selected clients (Claude, ChatGPT, and Gemini). That does not establish an interactive MCP Apps interface. Do not infer MCP Apps support from MCP support.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "HubSpot documents authenticated REST APIs at https://api.hubapi.com, including POST /crm/objects/2026-03/{object}/search and GET /crm/objects/2026-03/contacts. Use a Bearer token from an OAuth app or static-auth app. Search is limited to five requests per second per account and 200 records per page.",
      "sourceIds": [
        "search",
        "auth"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "HubSpot documents an official CLI installed as npm package @hubspot/cli. The install guide recommends version 8.14.0 and Node.js 20 or later. Authenticate with hs account auth and a personal access key. The CLI can create developer test accounts and install the local Developer MCP server.",
      "sourceIds": [
        "cli-install",
        "pak",
        "test-accounts"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "The CLI stores account configuration in ~/.hscli/config.yml. That file is a credential store, not evidence of an agent local-file workspace for HubSpot CRM records.",
      "sourceIds": []
    }
  ],
  "clientTasks": [
    {
      "client": "chatgpt",
      "question": "Can ChatGPT summarize HubSpot deals?",
      "answer": "Yes. The HubSpot plugin can read deal stages and other CRM records the connected user can access.",
      "setup": "Open the HubSpot plugin in ChatGPT and connect the account you want to use.",
      "limit": "Available records and writes depend on HubSpot permissions. A pipeline review does not require updating deals.",
      "prompt": "Group open deals in [pipeline] by stage. Flag missing next steps and link each relevant deal. Make no edits.",
      "sourceIds": [
        "chatgpt-task"
      ]
    },
    {
      "client": "claude",
      "question": "Can Claude search HubSpot contacts and deals?",
      "answer": "Yes. The HubSpot connector supports searching and updating CRM data, including contacts and deals.",
      "setup": "Add HubSpot in Claude and authorize the account for the work you want to review.",
      "limit": "Name the account when several companies have similar names. Confirm the record before approving any update.",
      "prompt": "Find [company] in HubSpot. List open deals by stage with links and note any missing follow-up. Make no edits.",
      "sourceIds": [
        "claude-task"
      ]
    }
  ]
}
---

HubSpot is a good fit for a bounded CRM read after a person has connected an existing account. The useful first handoff is simple: ask the agent to run `get_user_details`, then search up to ten contacts or open deals the authenticated user can already see. Stop before creating records, logging activities, or publishing content. This guide records documented routes, not a live test. Compare with [Salesforce](/products/salesforce) when the CRM already lives there.

## Account to first useful task

HubSpot’s help describes creating an account with name and email, Google login, or Apple ID. Standard accounts can be free or paid and are the production environment. That is an account prerequisite, not proof that an agent can complete signup. [Set up your HubSpot account](https://knowledge.hubspot.com/get-started/set-up-your-account), [HubSpot account types](https://developers.hubspot.com/docs/getting-started/account-types).

After a standard account exists, you can create up to ten developer test accounts. They include a 90-day trial of many enterprise features and expire after 90 days if no API calls are made. The official CLI can create them with `hs test-account create`, including `hs test-account create --config-path` for a saved JSON config. That provisions an isolated test portal. It does not create a new customer’s production account or buy a paid hub. CLI creation is documented for projects on developer platform version 2025.2 or later and CLI 8.3.0 or later. [Configurable test accounts](https://developers.hubspot.com/docs/developer-tooling/local-development/configurable-test-accounts), [Account types](https://developers.hubspot.com/docs/getting-started/account-types).

As of March 9, 2026, HubSpot documents that legacy developer accounts were migrated to standard accounts. Development navigation now lives on standard accounts. [Account types](https://developers.hubspot.com/docs/getting-started/account-types).

## Two official MCP servers

Do not treat these as one product.

The **remote HubSpot MCP server** at `https://mcp.hubspot.com` is the CRM data route. HubSpot announced it generally available to all HubSpot accounts on April 13, 2026, with a correction on April 15, 2026. Transport is Streamable HTTP. Authentication is OAuth 2.1 with PKCE. You create an MCP auth app under Development → MCP Auth Apps; HubSpot generates the client ID and secret. You do not define the app’s scopes yourself. Available scopes come from the tools present at install time and the permissions the user grants. After HubSpot adds tools, an existing install can show `REQUIRES_REAUTHORIZATION`; disconnect and reconnect to grant new scopes. [Integrate with the remote HubSpot MCP server](https://developers.hubspot.com/docs/apps/developer-platform/build-apps/integrate-with-the-remote-hubspot-mcp-server), [Remote MCP generally available](https://developers.hubspot.com/changelog/remote-hubspot-mcp-server-is-now-generally-available).

The integrate guide names `get_user_details`, `search_conversations`, and `manage_landing_page`. It also describes, without repeating every tool id here, search and fetch for CRM records, create or update for selected CRM records and activities, campaign and marketing-email draft tools, landing-page and blog-post tools, and organization-context tools. MCP search is based on the CRM search API and does not include vector search. Maximum 200 results per page. Fetch-by-ID is documented at a maximum of 100 IDs per request. [Remote MCP tools](https://developers.hubspot.com/docs/apps/developer-platform/build-apps/integrate-with-the-remote-hubspot-mcp-server).

If the account has Sensitive Data turned on, activity objects (calls, emails, meetings, notes, and tasks) and conversation data are blocked on the MCP server. HubSpot says that restriction is MCP-specific and does not apply to the standard CRM APIs. Inbox configuration also limits conversation queries: help-desk conversations are visible to all users, while a restricted conversations inbox is visible only to the allowed users or teams. [Remote MCP](https://developers.hubspot.com/docs/apps/developer-platform/build-apps/integrate-with-the-remote-hubspot-mcp-server), [GA changelog](https://developers.hubspot.com/changelog/remote-hubspot-mcp-server-is-now-generally-available).

The overview page at [developers.hubspot.com/ai-tools/mcp](https://developers.hubspot.com/ai-tools/mcp) still describes OAuth 2.0, a later-in-2025 OAuth 2.1 migration, user-level apps with read scopes, and an admin-must-connect-first FAQ. Prefer the April 2026 changelog and the integrate guide for current authentication and write access. This guide does not treat the admin-first FAQ as a hard requirement.

The remote guide documents preview cards for selected clients (Claude, ChatGPT, and Gemini). That is not evidence of MCP Apps.

The **Developer MCP server** is installed locally with `hs mcp setup` (CLI 8.2.0 or later). HubSpot lists it in the client as HubSpotDev. Supported clients in the setup guide are Claude Code, Codex CLI, Cursor, Gemini CLI, VS Code, and Windsurf. It is for building apps and CMS content locally. It is not a replacement for `https://mcp.hubspot.com`. [Developer MCP setup](https://developers.hubspot.com/docs/developer-tooling/local-development/developer-mcp/setup).

## REST API and official CLI

CRM search uses `POST https://api.hubapi.com/crm/objects/2026-03/{object}/search` with `Authorization: Bearer`. A contacts list example in the authentication overview uses `GET https://api.hubapi.com/crm/objects/2026-03/contacts?limit=10&archived=false`. Search is rate limited to five requests per second per account, 200 objects per page, 10,000 total results per query, and a 3,000-character request body. Newly created or updated objects can take a few moments to appear; archived objects do not appear. [CRM Search API](https://developers.hubspot.com/docs/api-reference/latest/crm/search-the-crm), [Authentication overview](https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/overview).

App authentication is OAuth when the app is distributed to multiple accounts, or a static auth access token for a single authorized account. The CLI is a different credential path: `npm install -g @hubspot/cli`, then `hs account auth` with a personal access key stored in `~/.hscli/config.yml`. HubSpot documents personal access keys for the CLI and local development tools. One personal access key is allowed per user per account, and its scopes cannot exceed that user’s HubSpot permissions. [Authentication overview](https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/overview), [Install the HubSpot CLI](https://developers.hubspot.com/docs/developer-tooling/local-development/hubspot-cli/install-the-cli), [Personal access keys](https://developers.hubspot.com/docs/developer-tooling/local-development/hubspot-cli/personal-access-key).

The install guide’s recommended CLI version on review was `8.14.0`, with Node.js 20 or later.

## Billing

Account & Billing is an in-app surface for subscriptions, seats, credits, invoices, and auto-renewal. Billing admin permissions are required to change billing. HubSpot documents that a 14-day tool trial does not automatically charge when it ends. No reviewed page establishes that an external agent can complete a paid hub or seat purchase. [Manage your HubSpot subscription](https://knowledge.hubspot.com/account/manage-your-hubspot-subscription).

## Source review notes

Every source in the structured record was opened or read on 2026-09-06 except the HubSpot MCP FAQ page, which was re-opened on **2026-09-09** and still describes an older OAuth 2.0 / later-in-2025 OAuth 2.1 timeline. Prefer the April 2026 changelog and integrate guide already cited above. The dates below are editorial review dates; they are not claims that every page was published on that date. No HubSpot account was created and no CRM, MCP, or billing operation was performed.
