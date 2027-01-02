---
{
  "title": "Slack",
  "slug": "slack",
  "vendor": "Slack",
  "order": 8,
  "category": "Team communication",
  "categorySlug": "communication",
  "homepage": "https://slack.com/",
  "aliases": [
    "messages",
    "channels",
    "team chat",
    "Slack MCP",
    "Slack Web API",
    "Slack CLI"
  ],
  "summary": "Read authorized channels and threads through Slack’s official remote MCP server or the Web API after a person creates a workspace, installs an eligible app, and consents to user OAuth scopes.",
  "scope": "Slack workspace data accessed through Slack’s hosted MCP server, a supported agent plugin or the Web API. Slackbot connecting to another MCP server is a separate direction of access. Reviewed from documentation without signing in to a workspace.",
  "bestFor": "Summarizing one named channel or thread after a person installs an eligible app and grants history scopes, then considering later sends only with explicit approval.",
  "unauthenticated": {
    "usefulWithoutAccount": false,
    "publicApiWithoutCredentials": false,
    "summary": "Slack MCP and Web API methods require an authorized workspace app and token. A public marketing page is not workspace access.",
    "actions": [],
    "authBoundary": {
      "firstAction": "Reading channel history, searching messages, or sending through MCP or the Web API",
      "detail": "All covered routes need a registered Slack app, workspace installation, and a bot or user token with the relevant scopes. MCP additionally requires a directory-published or internal app; unlisted apps are ineligible. Workspace administrators can approve or block MCP client apps.",
      "sourceIds": [
        "mcp",
        "api",
        "oauth",
        "harnesses"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "Create a workspace in a browser and confirm the email code.",
      "detail": "Slack’s help sends people to slack.com/get-started#/createnew, then an email confirmation code, then Create a Workspace. The creator becomes Workspace Primary Owner. Continue with Apple or Google is documented. Autonomous workspace creation is not verified. Salesforce-linked workspace creation is a separate Salesforce-owned flow.",
      "sourceIds": [
        "signup"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Install an eligible Slack app and authorize the required workspace access.",
      "detail": "For MCP, use a Marketplace or internal app approved by the workspace. Codex CLI can connect through a preconfigured Slack app. Claude Code also has a Slack Skills Plugin option. Custom apps need their own OAuth client and the exact redirect URL for the client. Access to conversations follows the user and the scopes the app requests.",
      "sourceIds": [
        "mcp",
        "oauth",
        "partner",
        "harnesses"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Agent checkout for Slack Pro, Business+, or Enterprise is not verified.",
      "detail": "Slack documents a Free plan with 90 days of searchable message history and paid plans with unlimited history. Free workspaces can hit an is_limited flag on conversations.history. No reviewed page establishes that an external agent can complete plan checkout. Treat billing as human-owned.",
      "sourceIds": [
        "pricing",
        "history"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Read a named channel or thread when history scopes are granted; treat sends, channel creation, and file uploads as later human-approved steps.",
      "detail": "Official MCP documents search, channel and thread reads, send and draft, reactions, canvases, lists, user lookup, and a two-step file upload. Each tool lists required user scopes; search:read.public does not grant chat:write. Web API conversations.history is a bounded first read: channel ID, optional limit, cursor pagination. Marketplace and internal apps have Tier 3 limits on that method (50+ per minute); commercially distributed non-Marketplace apps created after 29 May 2025 are limited to 1 request per minute with a default and maximum limit of 15. This is documented capability, not a completed live agent run.",
      "sourceIds": [
        "mcp",
        "history",
        "api"
      ]
    }
  ],
  "routes": [
    {
      "name": "Official Slack MCP server",
      "description": "Point an eligible host at https://mcp.slack.com/mcp over Streamable HTTP. Authenticate with user OAuth. Restrict the first task to history scopes before adding chat:write.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp",
        "partner"
      ]
    },
    {
      "name": "Connect a coding agent",
      "description": "Claude Code can use the Slack Skills Plugin or a custom Slack app. Codex CLI uses a configured OAuth client. Match the callback address and scopes to the client you choose.",
      "feature": "mcp-tools",
      "sourceIds": [
        "harnesses",
        "partner"
      ]
    },
    {
      "name": "Slack Web API",
      "description": "Call https://slack.com/api/METHOD with a Bearer token. First read: conversations.history with a channel ID. TLS 1.2 or above and SNI are required.",
      "feature": "connectors",
      "sourceIds": [
        "api",
        "history",
        "oauth"
      ]
    },
    {
      "name": "Slack CLI",
      "description": "Official Slack CLI creates and manages Slack apps and can invoke Web API methods such as slack api conversations.history after an app is authorized. It is an app toolchain, not a substitute for MCP OAuth in an arbitrary chat host.",
      "feature": "terminal",
      "sourceIds": [
        "cli",
        "history"
      ]
    }
  ],
  "setup": [
    {
      "title": "Name the workspace and first conversation",
      "actor": "You",
      "detail": "Give the workspace, a public or private channel ID or thread, and the finish line: a short summary with permalinks. Do not ask the agent to post, react, create a channel, or upload a file yet."
    },
    {
      "title": "Confirm app eligibility and admin policy",
      "actor": "Admin",
      "detail": "Use a Marketplace or internal app. Check the workspace admin policy and verify that a custom app has the correct OAuth redirect URL for the client."
    },
    {
      "title": "Authorize user scopes for a read",
      "actor": "You",
      "detail": "For MCP channel or thread reads, grant channels:history, groups:history, mpim:history, and/or im:history as needed. Search needs search:read.public and related search scopes. Do not add chat:write until a write is approved. Partner clients still run OAuth in the browser."
    },
    {
      "title": "Read one channel or thread",
      "actor": "Agent",
      "detail": "Retrieve recent messages and report timestamps, authors, text, and permalinks if available. Expected output is a summary of that conversation, not a posted reply. This is the proposed first task, not a live test."
    },
    {
      "title": "Review any send or destructive action",
      "actor": "You + agent",
      "detail": "Before chat:write, channel creation, reactions, canvas writes, list writes, or file upload, show the exact channel, draft, and intended change. Obtain an explicit human decision."
    },
    {
      "title": "Revoke unused tokens and apps",
      "actor": "You",
      "detail": "Call auth.revoke when a token is no longer needed, or uninstall the app in Slack. Org-wide apps may require an org admin to remove them. Previously copied message text is a separate cleanup task."
    }
  ],
  "sources": [
    {
      "id": "mcp",
      "title": "Slack MCP server overview",
      "href": "https://docs.slack.dev/ai/slack-mcp-server/",
      "publisher": "Slack",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "partner",
      "title": "Connect Slack MCP to Claude",
      "href": "https://docs.slack.dev/ai/slack-mcp-server/connect-to-claude/",
      "publisher": "Slack",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "api",
      "title": "Slack Web API",
      "href": "https://docs.slack.dev/apis/web-api/",
      "publisher": "Slack",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "oauth",
      "title": "Installing via OAuth authorization code flow",
      "href": "https://docs.slack.dev/authentication/installing-with-oauth/",
      "publisher": "Slack",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "history",
      "title": "conversations.history method",
      "href": "https://docs.slack.dev/reference/methods/conversations.history/",
      "publisher": "Slack",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "cli",
      "title": "Slack CLI",
      "href": "https://docs.slack.dev/tools/slack-cli/",
      "publisher": "Slack",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "signup",
      "title": "Create a Slack workspace",
      "href": "https://slack.com/help/articles/206845317-Create-a-Slack-workspace",
      "publisher": "Slack Help Center",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "pricing",
      "title": "Slack pricing",
      "href": "https://slack.com/pricing",
      "publisher": "Slack",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "revoke",
      "title": "auth.revoke method",
      "href": "https://docs.slack.dev/reference/methods/auth.revoke/",
      "publisher": "Slack",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "chatgpt-task",
      "title": "Using Slack in ChatGPT",
      "href": "https://help.openai.com/en/articles/12525822-using-slack-in-chatgpt",
      "publisher": "OpenAI",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "claude-task",
      "title": "Slack in Claude Marketplace",
      "href": "https://claude.com/marketplace/plugins/slack-connector",
      "publisher": "Anthropic",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "harnesses",
      "title": "Connect the Slack MCP server to agent harnesses",
      "href": "https://docs.slack.dev/ai/slack-mcp-server/connect-to-harnesses/",
      "publisher": "Slack",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Slack with ChatGPT and Claude · Search, threads and actions",
  "socialTitle": "Slack with ChatGPT and Claude · Search, threads and actions",
  "socialDescription": "Find a Slack thread with ChatGPT, Claude, Codex or Claude Code. Check workspace approval, history permissions and what changes when you need to post.",
  "description": "Find a Slack thread with ChatGPT, Claude, Codex or Claude Code. Check workspace approval, history permissions and what changes when you need to post.",
  "llmSummary": "Slack’s hosted MCP server uses Streamable HTTP and workspace-approved OAuth access. A Marketplace or internal Slack app can connect. Slack documents setup for Codex CLI and Claude Code. Ask for one thread with history scopes first. Sending a message has its own scope. Public pages give no access to workspace history.",
  "audience": "People and agents evaluating Slack channel, thread, and search access through MCP or the Web API.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "slack",
    "communication",
    "saas",
    "mcp",
    "oauth",
    "account-setup",
    "chatgpt",
    "claude",
    "codex",
    "claude-code"
  ],
  "updated": "2027-01-01",
  "published": "2026-09-04",
  "canonicalPath": "/products/slack",
  "previewImageAlt": "Can My Agent Use guide to Slack MCP, Web API, CLI, and account setup.",
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Slack hosts https://mcp.slack.com/mcp (JSON-RPC 2.0 over Streamable HTTP). Tools cover search, channel and thread reads, send and draft, reactions, canvases, lists, users, and a two-step file upload. Each tool has listed user scopes. Rate limits match the corresponding Web API methods. Partner clients are a separate, named list, not universal MCP support.",
      "sourceIds": [
        "mcp",
        "partner",
        "harnesses"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "Reviewed Slack MCP documentation establishes tools and OAuth, not an interactive MCP Apps rendering contract. Ordinary Slack interactive messages are not MCP Apps evidence.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "Slack Web API at https://slack.com/api/METHOD. Authenticate with a Bearer token. HTTPS, TLS 1.2+, and SNI are required. conversations.history returns messages with cursor pagination; default limit 100, maximum 999 for Marketplace and internal apps.",
      "sourceIds": [
        "api",
        "history"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "Official Slack CLI scaffolds and manages Slack apps (with Bolt or the Deno Slack SDK) and documents slack api conversations.history. It does not replace MCP OAuth in an arbitrary agent host.",
      "sourceIds": [
        "cli",
        "history"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "No reviewed Slack source establishes a first-party local-file sync route that an agent can use instead of MCP or the Web API. Compliance exports and workspace exports are administrator products, not assessed here as an agent file workflow.",
      "sourceIds": []
    }
  ],
  "clientTasks": [
    {
      "client": "chatgpt",
      "question": "Can ChatGPT catch me up on a Slack thread?",
      "answer": "Yes. It can find messages in channels and conversations the connected Slack account can read.",
      "setup": "Connect the right Slack workspace in ChatGPT. Give it a channel, a link or a date range.",
      "limit": "Actions such as uploading files may need extra app permissions or admin approval. Adding ChatGPT inside Slack is a separate setup.",
      "prompt": "Read [Slack thread link]. Which decisions were made and which questions still need an answer? Link each item to its message.",
      "sourceIds": [
        "chatgpt-task"
      ]
    },
    {
      "client": "claude",
      "question": "Can Claude summarize a Slack channel?",
      "answer": "Yes. The Slack connector can retrieve messages and threads, and also supports posting messages.",
      "setup": "Add Slack in Claude and authorize the account for the work you want to review.",
      "limit": "A channel summary can be incomplete if the account cannot see every thread. Check the audience before sharing a summary.",
      "prompt": "Find discussions about [topic] in [channel] from this week. List decisions and open questions with message links, without posting.",
      "sourceIds": [
        "claude-task"
      ]
    },
    {
      "client": "codex",
      "question": "Can Codex search Slack for a project decision?",
      "answer": "Yes. Slack documents a Codex CLI connection to its MCP server using a configured Slack app.",
      "setup": "Have the app owner configure the required Slack permissions and OAuth redirect for Codex, then authorize your workspace.",
      "limit": "The server exposes only tools allowed by the app’s scopes and your workspace access. Keep credentials out of prompts.",
      "prompt": "In [Slack channel], find the decision about [topic] that led to this change. Link the message and list relevant files without posting.",
      "sourceIds": [
        "harnesses",
        "mcp"
      ]
    },
    {
      "client": "claude-code",
      "question": "Can Claude Code use a Slack thread as implementation context?",
      "answer": "Yes. Slack documents both its Skills Plugin and a route through your own Slack app.",
      "setup": "Use the Slack plugin in Claude Code or ask the app owner to configure OAuth for the Slack MCP server.",
      "limit": "Channel and message permissions still apply. Reading a thread is separate from posting a response.",
      "prompt": "Summarize the expected behavior in [Slack thread link]. Draft a test plan for this checkout. Do not post or change files.",
      "sourceIds": [
        "harnesses",
        "mcp"
      ]
    }
  ]
}
---

Slack is a good fit when you already have a workspace and can install an **eligible** app. The useful first handoff is: name one channel or thread and ask for a summary with timestamps and permalinks. Stop before posting, reacting, creating channels, or uploading files. This guide asks whether an **outside** agent can use Slack. Slackbot calling someone else’s MCP server is a different question. Documentation review only; no live test.

## Choose the route for the task

| Your task | Documented route | Setup or limit |
| --- | --- | --- |
| Summarize one authorized channel | MCP read-a-channel, or `conversations.history` | History scopes; Free plan may cap searchable history at 90 days |
| Search messages or files | MCP search tools | `search:read.public` and related search scopes; special rate limits |
| Connect without writing a Slack app | Partner clients listed by Slack | Claude.ai, Claude Code, Perplexity, Cursor; admin approval still applies |
| Send a message | MCP send, or `chat.postMessage` | `chat:write`; human approval |
| Scaffold a Slack app | Official Slack CLI | App toolchain; still needs OAuth to touch workspace data |

Remote MCP is `https://mcp.slack.com/mcp`. Slack does not support SSE or Dynamic Client Registration. [Slack MCP server overview](https://docs.slack.dev/ai/slack-mcp-server/).

## Before signing in

There is no reviewed public MCP or Web API grant without a workspace token. Public Slack marketing pages are not channel history.

## Account, connection, and billing

Create a workspace at `https://slack.com/get-started#/createnew`, confirm the email code, then follow Create a Workspace. The creator is Workspace Primary Owner. [Create a Slack workspace](https://slack.com/help/articles/206845317-Create-a-Slack-workspace).

Use an approved Marketplace or internal Slack app. Unlisted apps are ineligible. For a custom connection, set the Slack app’s OAuth redirect to the exact address your client expects. Grant only the scopes you need for the first read. [Slack OAuth guide](https://docs.slack.dev/authentication/installing-with-oauth/).

For [Codex CLI](https://docs.slack.dev/ai/slack-mcp-server/connect-to-harnesses/), ask the app owner to configure the pre-registered OAuth client and keep its secret outside the conversation. [Claude Code](https://docs.slack.dev/ai/slack-mcp-server/connect-to-claude/) can use Slack’s plugin or your own app. Check the connected user and channel before asking for a thread.

The Free plan documents 90 days of searchable message history. `conversations.history` can return `is_limited` on free teams that have reached that limit. Agent checkout of Pro or higher is not verified. [Slack pricing](https://slack.com/pricing).

## MCP, Web API, and CLI after setup

MCP channel and thread reads need the matching `*:history` scopes. Send needs `chat:write`. Canvas, list, file, and user tools have their own listed scopes. MCP rate limits follow the corresponding Web API methods (for example, read a channel or thread is Tier 3, 50+ per minute). [Slack MCP server overview](https://docs.slack.dev/ai/slack-mcp-server/).

A first Web API read:

```http
GET https://slack.com/api/conversations.history?channel=C123ABC456&limit=20
Authorization: Bearer xoxp-...
```

Default `limit` is 100 (maximum 999) for Marketplace and internal apps. As of 29 May 2025, new commercially distributed non-Marketplace apps are limited to 1 request per minute and a `limit` of 15. [conversations.history](https://docs.slack.dev/reference/methods/conversations.history/).

The official Slack CLI can run `slack api conversations.history` after an app is authorized. Its primary job is creating and managing Slack apps. [Slack CLI](https://docs.slack.dev/tools/slack-cli/).

Revoke a token with `auth.revoke`. Uninstalling an org-wide app can require an org admin. [auth.revoke](https://docs.slack.dev/reference/methods/auth.revoke/).

The reviewed sources establish MCP **tools**, not MCP Apps.

## Review boundary

All sources in this record were reviewed on **2026-09-09**. These are documentation-review dates, not feature release dates. The 29 May 2025 `conversations.history` limit change is a Slack-published effective date, not this review date. No Slack workspace was created, no OAuth grant was completed, and no MCP or Web API call was executed for this review.
