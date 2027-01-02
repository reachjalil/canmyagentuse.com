---
{
  "title": "Box",
  "slug": "box",
  "vendor": "Box",
  "category": "Files & storage",
  "categorySlug": "files-storage",
  "order": 25,
  "homepage": "https://www.box.com/",
  "aliases": [
    "Box files",
    "Box Platform",
    "Box MCP",
    "enterprise content",
    "cloud storage",
    "Box CLI"
  ],
  "summary": "Search, list, and manage authorized Box files through the Box Platform API, official CLI, or hosted MCP server after OAuth.",
  "scope": "Existing Box accounts, the Box Platform API at api.box.com/2.0, the official Box CLI, and Box’s hosted MCP server at mcp.box.com. OAuth identity, app scopes, Admin Console MCP enablement, per-tool admin settings, and the selected MCP host govern access. Self-hosted community MCP is deprecated and is not a recommended new route. This is a documentation review, not a live account or file test.",
  "bestFor": "Finding and summarizing authorized Box files after a person grants scoped access in an isolated account.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": false,
    "summary": "A People with the link shared link can be opened without a Box account. Searching a private Box account, listing folders through the API or MCP, and creating or moving files require an authorized user.",
    "actions": [
      {
        "name": "Open a People with the link shared link",
        "kind": "browse",
        "accessMethod": "public-web",
        "summary": "Preview or, when the link allows it, download the file or folder the owner shared without creating a Box account.",
        "entrypoint": "Box shared link supplied by the file owner",
        "inputs": "Shared link URL",
        "outputs": "Preview and, when the link allows it, a download. Editable links can also allow copy or upload into the recipient’s Box account.",
        "requirements": "The owner must create a People with the link shared link. Enterprise or account sharing settings can disable that access level, require a password, set expiration, or limit preview and download. Invited people only and People in your company links still require a Box sign-in.",
        "sourceIds": [
          "shared-links"
        ]
      }
    ],
    "authBoundary": {
      "firstAction": "Listing, searching, or changing a private Box account through the API, CLI, or MCP",
      "detail": "Private Box operations need OAuth as a Box user, plus the integration’s scopes. A shared link does not grant API or MCP access to the rest of the owner’s Box. App Users cannot complete MCP OAuth.",
      "sourceIds": [
        "oauth",
        "folders-items",
        "agent-tutorial"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "Create the Box account in a browser first.",
      "detail": "Box’s free developer plan page describes an interactive signup: visit the developer signup page, enter name, email, and password, accept terms, and confirm the email. A free developer account includes Developer Console access, 10 GB storage, a 250 MB upload limit, and 1,000 AI units per month. Autonomous signup is not verified here.",
      "sourceIds": [
        "developer-plan"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "A person must approve Box OAuth for the selected app, CLI, or MCP client.",
      "detail": "API integrations need a Platform App in the Developer Console, redirect URIs, scopes, and user authorization. The hosted MCP server needs an admin to enable the integration; custom clients need Integration Credentials. Box documents that the MCP server does not support Dynamic Client Registration. The Box CLI uses box login with a browser grant, or box login --code on a headless host. App Users cannot complete MCP OAuth. Team admins can disable MCP tools enterprise-wide.",
      "sourceIds": [
        "oauth",
        "mcp-setup",
        "mcp-manage",
        "cli",
        "agent-tutorial",
        "tool-access"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Agent checkout for paid Box plans is not verified.",
      "detail": "Box documents a free developer plan and an Upgrade Plan checkout in the Box web app. Paid Business and Enterprise tiers change storage, upload limits, Admin Console features, and access to Box AI, Doc Gen, Hubs, and Sign. The MCP Server is documented as available on all Box plans, with API-call charging for unpublished or custom credentials. No reviewed page establishes that an external agent can complete billing. Treat subscription decisions as human-owned.",
      "sourceIds": [
        "developer-plan",
        "mcp-manage"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "List or search files when the token allows it; treat uploads, moves, shared links, and AI writes as a later human-approved step.",
      "detail": "The Box Platform API documents listing folder items, including root folder ID 0, and searching files. The official CLI documents the same operations after box login. The hosted MCP server lists search, folder listing, file details, Box AI question tools, and writes such as upload and create folder. Several write and shared-link tools are Off by default until an admin enables them. This is documented capability, not a completed live agent run.",
      "sourceIds": [
        "folders-items",
        "search",
        "mcp-tools",
        "cli",
        "agent-tutorial"
      ]
    }
  ],
  "routes": [
    {
      "name": "Box Platform API with user OAuth",
      "description": "Create a User Platform App, request the smallest scopes, and call https://api.box.com/2.0. A read-only first task can list root items with GET /folders/0/items or search with GET /search before any upload or collaboration scope is used.",
      "feature": "connectors",
      "sourceIds": [
        "oauth",
        "folders-items",
        "search"
      ]
    },
    {
      "name": "Box hosted MCP server",
      "description": "Connect an MCP host to https://mcp.box.com with MCP name box-remote-mcp after an admin enables the integration. Box documents that Dynamic Client Registration is not supported. Custom clients need Admin Console Integration Credentials, redirect URIs, and scopes such as root_readwrite and ai.readwrite.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp",
        "mcp-setup",
        "mcp-manage"
      ]
    },
    {
      "name": "Official Box CLI",
      "description": "Install @box/cli with Node.js 22 or later, run box login, then use commands such as box users:get me and box folders:items 0. Built-in user login is documented for files and folders, Box AI, and Box Sign; additional scopes need a platform app.",
      "feature": "terminal",
      "sourceIds": [
        "cli",
        "agent-tutorial"
      ]
    }
  ],
  "setup": [
    {
      "title": "Choose an isolated Box account and task boundary",
      "actor": "You",
      "detail": "Name the intended Box account and a read-only first goal. Box’s agent tutorial recommends a fresh developer account that contains only sample content, not a production enterprise or everyday account. For the first task, ask the agent to identify the authenticated user and list the root folder. Do not include upload, move, shared-link creation, or delete yet."
    },
    {
      "title": "Prepare the selected route",
      "actor": "You + agent",
      "detail": "For the API, create a User Platform App with OAuth 2.0, set redirect URIs, and enable only needed scopes. For the CLI, install @box/cli (Node.js 22+) and run box login, or box login --code on a headless host. For MCP, add https://mcp.box.com with name box-remote-mcp. Predefined hosts can be enabled in the Admin Console; other clients need Integration Credentials. Box documents that MCP does not support Dynamic Client Registration."
    },
    {
      "title": "Enable MCP and Box AI in the Admin Console",
      "actor": "Admin",
      "detail": "An admin enables the selected MCP integration under Integrations. For Box AI tools, Box documents enabling AI API and Official Box Integrations in Box AI Settings. Tool-category settings can disable all tools, allow read-only tools, allow read and write tools, or use a custom tool list. Settings in this release are enterprise-wide."
    },
    {
      "title": "Review OAuth identity and scopes",
      "actor": "You",
      "detail": "Complete Grant access to Box as the intended user. The agent receives that user’s content access, limited by app scopes and Box security policies. MCP setup documents scopes root_readwrite, ai.readwrite, and docgen.readwrite; docgen.readwrite requires an Enterprise Advanced license. App Users cannot sign in or complete MCP OAuth."
    },
    {
      "title": "List one useful folder",
      "actor": "Agent",
      "detail": "Identify the authenticated user, then list items in one named folder or the root (folder ID 0). Report IDs, types, and names. Stop before upload, copy, move, shared-link creation, collaboration invites, or Box AI extraction. This is the proposed first task, not a live test."
    },
    {
      "title": "Review any write, share, or AI action",
      "actor": "You + agent",
      "detail": "Before upload, copy, move, metadata writes, shared links, collaborations, Doc Gen, or Box AI extract tools, show the exact file or folder IDs and whether the tool is On by default. get_download_url, get_upload_url, move, metadata writes, shared-link, and several collaboration tools are documented as Off until an admin enables them. Box AI single-file Q&A processes at most the first 1 MB of text representation."
    },
    {
      "title": "Disconnect unused apps",
      "actor": "You + agent",
      "detail": "Revoke unused Platform Apps and MCP credentials from the Developer Console or Admin Console as documented for your account type. Disconnecting stops future access; it does not by itself prove that an app deleted data it already copied."
    }
  ],
  "sources": [
    {
      "id": "developer-plan",
      "title": "Free developer plan",
      "href": "https://developer.box.com/guides/getting-started/free-developer-plan",
      "publisher": "Box Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "oauth",
      "title": "OAuth 2.0 without SDKs",
      "href": "https://developer.box.com/guides/authentication/oauth2/without-sdk",
      "publisher": "Box Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "oauth-setup",
      "title": "Setup with OAuth 2.0",
      "href": "https://developer.box.com/guides/authentication/oauth2/oauth2-setup",
      "publisher": "Box Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "mcp",
      "title": "Box MCP server",
      "href": "https://developer.box.com/guides/box-mcp",
      "publisher": "Box Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "mcp-setup",
      "title": "Set up the MCP server",
      "href": "https://developer.box.com/guides/box-mcp/setup",
      "publisher": "Box Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "mcp-tools",
      "title": "Available tools",
      "href": "https://developer.box.com/guides/box-mcp/tools",
      "publisher": "Box Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "mcp-legacy",
      "title": "Self-hosted Box MCP server (legacy)",
      "href": "https://developer.box.com/guides/box-mcp/self-hosted",
      "publisher": "Box Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "mcp-manage",
      "title": "Managing Box MCP Servers",
      "href": "https://support.box.com/hc/en-us/articles/43847256139923-Managing-Box-MCP-Servers",
      "publisher": "Box Support",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "tool-access",
      "title": "Manage Box MCP Server Tool Access",
      "href": "https://support.box.com/hc/en-us/articles/50837641642643-Manage-Box-MCP-Server-Tool-Access",
      "publisher": "Box Support",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "ai-integrations",
      "title": "Connecting to Box from Third Party AI Apps",
      "href": "https://support.box.com/hc/en-us/articles/48273464323987-Connecting-to-Box-from-Third-Party-AI-Apps",
      "publisher": "Box Support",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "agent-tutorial",
      "title": "Connect an AI agent to Box",
      "href": "https://developer.box.com/tutorials/connect-an-agent-to-box",
      "publisher": "Box Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "cli",
      "title": "Box CLI",
      "href": "https://developer.box.com/guides/cli",
      "publisher": "Box Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "folders-items",
      "title": "List items in folder",
      "href": "https://developer.box.com/reference/get-folders-id-items",
      "publisher": "Box Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "search",
      "title": "Search for content",
      "href": "https://developer.box.com/reference/get-search",
      "publisher": "Box Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "rate-limits",
      "title": "Box API rate limits",
      "href": "https://developer.box.com/guides/api-calls/permissions-and-errors/rate-limits",
      "publisher": "Box Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "shared-links",
      "title": "Creating Shared Links",
      "href": "https://support.box.com/hc/en-us/articles/360043697094-Creating-Shared-Links",
      "publisher": "Box Support",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "chatgpt-task",
      "title": "Box setup in ChatGPT",
      "href": "https://help.openai.com/en/articles/12368225-box-app-and-setup-in-chatgpt",
      "publisher": "OpenAI",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Box? MCP, API, CLI and files",
  "socialTitle": "Can my agent use Box?",
  "socialDescription": "Search and manage authorized Box files through the official API, CLI, or hosted MCP server after account authorization.",
  "description": "Search, list, and manage authorized Box files through the Box Platform API, official CLI, or hosted MCP server, with human approval for writes.",
  "llmSummary": "Box documents a hosted MCP server at mcp.box.com, the Box Platform API, and an official CLI (@box/cli). A user must complete OAuth. Admins enable MCP integrations and can disable tools enterprise-wide. MCP does not support Dynamic Client Registration. Official MCP tools include search, folder listing, file details, Box AI Q&A, upload, and create folder; several move, shared-link, and metadata tools are Off by default. API listing uses folder ID 0 for the root. A People with the link shared link can be opened without an account. Self-hosted MCP is deprecated. MCP Apps are not established. See the sourced ChatGPT example for setup and limits.",
  "audience": "People and agents evaluating Box setup, authorization, file search, and file changes.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "box",
    "files",
    "storage",
    "products",
    "account-setup",
    "agent-access",
    "oauth",
    "mcp",
    "cli",
    "chatgpt"
  ],
  "updated": "2027-01-01",
  "published": "2026-09-06",
  "canonicalPath": "/products/box",
  "previewImageAlt": "Can My Agent Use product guide for Box: OAuth, hosted MCP and file actions.",
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Box documents a hosted MCP server at https://mcp.box.com. An admin enables the integration. Custom clients need Integration Credentials; Dynamic Client Registration is documented as unsupported. Tools include search, folder listing, file details, Box AI, and writes. Several write and shared-link tools are Off by default. This is not the deprecated self-hosted server.",
      "sourceIds": [
        "mcp",
        "mcp-setup",
        "mcp-tools",
        "mcp-manage"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The reviewed Box MCP pages establish remote MCP tools and compatible hosts, but do not establish an interactive MCP Apps interface. Do not infer MCP Apps support from MCP support.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "The Box Platform API at https://api.box.com/2.0 provides documented endpoints including GET /folders/{folder_id}/items (root folder ID 0) and GET /search. User OAuth 2.0, JWT, and Client Credentials Grant are documented authentication methods. General rate limiting is approximately 1,000 requests per minute per user, with a 429 Retry-After response.",
      "sourceIds": [
        "oauth",
        "folders-items",
        "search",
        "rate-limits",
        "developer-plan"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "Box documents an official CLI installed as npm package @box/cli (Node.js 22 or later). After box login, commands start with box. Built-in user login is documented for files and folders, Box AI, and Box Sign. Additional scopes require a platform app.",
      "sourceIds": [
        "cli"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "Box Drive can sync a local folder, but no reviewed first-party source establishes that sync folder as an agent local-file workspace. A CLI credential cache is not evidence of offline Box file operations.",
      "sourceIds": []
    }
  ],
  "clientTasks": [
    {
      "client": "chatgpt",
      "question": "Can ChatGPT compare two Box files?",
      "answer": "Yes. It can compare documents available to your Box connection without setting up individual sync.",
      "setup": "Connect Box in ChatGPT and give it the two file names or links.",
      "limit": "If one file is missing, open it in Box using the same account. Your existing file permissions still apply.",
      "prompt": "Compare [Box link A] and [Box link B]. List only changes to dates and commitments and cite the page for each.",
      "sourceIds": [
        "chatgpt-task"
      ]
    }
  ]
}
---

Box is a good fit for a bounded file task after a person has connected an existing account. The useful first handoff is simple: ask the agent to identify the authenticated Box user and list one named folder, or the root folder (`0`), then report IDs, types, and names. Stop before upload, move, shared-link creation, or delete. This guide records documented routes, not a live test. Compare with [Google Drive](/products/google-drive) and [Dropbox](/products/dropbox) when the files already live there. ChatGPT’s Box connector, including any content sync, is a different integration from Box’s hosted MCP server.

## Account to first useful task

Box’s free developer plan page describes creating a developer account on the developer signup page with name, email, password, accepted terms, and email confirmation. That account is documented with 10 GB storage, a 250 MB upload limit, one file version, Developer Console access, and 1,000 AI units per month. That is an account prerequisite, not proof that an agent can create an account. [Free developer plan](https://developer.box.com/guides/getting-started/free-developer-plan).

For an API integration, create a User Platform App with OAuth 2.0 in the Developer Console, configure redirect URIs, and send the person through Box’s authorization screen. The person logs in, reviews requested scopes, and selects Grant access to Box. The authorization code is documented as valid for 30 seconds and must be exchanged at `https://api.box.com/oauth2/token`. The resulting access token is tied to that user. [OAuth 2.0 without SDKs](https://developer.box.com/guides/authentication/oauth2/without-sdk); [Setup with OAuth 2.0](https://developer.box.com/guides/authentication/oauth2/oauth2-setup).

A People with the link shared link can be opened without a Box account. People in your company and Invited people only links still require a Box sign-in. Enterprise sharing settings can disable the open access level. A shared link is not API or MCP access to the rest of the owner’s Box. [Creating Shared Links](https://support.box.com/hc/en-us/articles/360043697094-Creating-Shared-Links).

Box’s agent tutorial recommends using an isolated developer account with only sample content. Do not treat that tutorial as a production identity design. App Users cannot sign in to Box or complete MCP OAuth. [Connect an AI agent to Box](https://developer.box.com/tutorials/connect-an-agent-to-box).

## Box’s hosted MCP server

Box documents a hosted MCP server at `https://mcp.box.com`. You connect a client to that URL; you do not run Box’s MCP server yourself for the standard integration. The documented MCP name is `box-remote-mcp`. An admin enables predefined integrations in the Admin Console under Integrations. Custom clients need Integration Credentials: client ID, client secret, redirect URI, and scopes. Setup documents OAuth URLs `https://account.box.com/api/oauth2/authorize` and `https://api.box.com/oauth2/token`, with scopes `root_readwrite`, `ai.readwrite`, and `docgen.readwrite`. The `docgen.readwrite` scope requires an Enterprise Advanced license. [Box MCP server](https://developer.box.com/guides/box-mcp); [Set up the MCP server](https://developer.box.com/guides/box-mcp/setup).

Box’s Managing Box MCP Servers article says the Box MCP Server currently does not support Dynamic Client Registration. API calls are documented as free when a published Integrations Center app is used with the user’s own Box OAuth login; unpublished apps, extra integration credentials, and service-account workflows are charged. Box AI, Doc Gen, and Sign remain subject to plan usage. The MCP Server is documented as available on all Box plans, but you can only use tools included in the current plan. [Managing Box MCP Servers](https://support.box.com/hc/en-us/articles/43847256139923-Managing-Box-MCP-Servers).

Default-on read tools include `who_am_i`, `get_file_content`, `get_file_details`, `get_folder_details`, `list_folder_content_by_folder_id` (folder ID `0` is the root), `search_files_keyword`, `search_files_metadata`, and `search_folders_by_name`. Default-on writes include `copy_file`, `copy_folder`, `create_folder`, and `upload_file`. Several tools are Off until an admin turns them on, including `get_download_url`, `get_upload_url`, `move_file`, `move_folder`, metadata writes, shared-link tools, and `create_collaboration`. Upload and download URL tools require a code-executing agent that can call Box transfer hosts; declarative agents cannot use them. Box AI `ai_qa_single_file` processes a text representation up to 1 MB. [Available tools](https://developer.box.com/guides/box-mcp/tools).

Admins can disable a category, allow only read-only tools, allow read and write tools, or configure individual tools. Settings in this release apply to the whole enterprise. Disabled tools are removed from the MCP tool list; some clients cache the list until the client is restarted. Hubs or AI categories may be unavailable depending on the subscription. [Manage Box MCP Server Tool Access](https://support.box.com/hc/en-us/articles/50837641642643-Manage-Box-MCP-Server-Tool-Access).

Box distinguishes MCP from partner search connectors and indexing connectors. An indexing integration copies Box content into the third-party environment. ChatGPT can expose both an on-demand or sync connector and a separate MCP configuration. Those are not the same route. [Connecting to Box from Third Party AI Apps](https://support.box.com/hc/en-us/articles/48273464323987-Connecting-to-Box-from-Third-Party-AI-Apps).

The self-hosted Box MCP server is deprecated. Box tells new integrations to use `https://mcp.box.com`. [Self-hosted Box MCP server (legacy)](https://developer.box.com/guides/box-mcp/self-hosted).

The reviewed sources establish MCP tools, not an interactive MCP Apps surface.

## API actions and human handoffs

`GET https://api.box.com/2.0/folders/{folder_id}/items` lists files, folders, and web links in a folder. The root folder ID is always `0`. [List items in folder](https://developer.box.com/reference/get-folders-id-items).

`GET https://api.box.com/2.0/search` searches files, folders, web links, and shared files across the user’s content or the enterprise, using a Bearer access token. [Search for content](https://developer.box.com/reference/get-search).

General API traffic is documented at about 1,000 requests per minute per user, with tighter search and upload limits. HTTP 429 includes a `retry-after` header. Business plans also have licensed monthly API allocations. [Box API rate limits](https://developer.box.com/guides/api-calls/permissions-and-errors/rate-limits).

## CLI and local-file boundaries

Box documents an official CLI installed with `npm install --global @box/cli` on Node.js 22 or later, on Linux, Windows, and macOS. `box login` opens a browser grant using a preconfigured app limited to files and folders, AI, and Sign. Additional scopes require a platform app. Headless hosts use `box login --code`. A first check is `box users:get me`, then `box folders:items 0`. [Box CLI](https://developer.box.com/guides/cli); [Connect an AI agent to Box](https://developer.box.com/tutorials/connect-an-agent-to-box).

Box Drive can sync a local folder. This review does not establish that folder as an agent local-file workspace. Keep the CLI row separate from MCP and keep local-files unverified.

## Source review notes

Every source in the structured record was opened or read on 2026-09-06. The dates below are editorial review dates; they are not claims that every page was published on that date. No Box account was created and no file operation was performed.
