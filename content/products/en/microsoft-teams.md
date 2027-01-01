---
{
  "title": "Microsoft Teams",
  "slug": "microsoft-teams",
  "vendor": "Microsoft",
  "category": "Team communication",
  "categorySlug": "communication",
  "order": 29,
  "homepage": "https://www.microsoft.com/en-us/microsoft-teams/",
  "aliases": [
    "Teams",
    "MS Teams",
    "chats",
    "channels",
    "Microsoft Graph Teams"
  ],
  "summary": "Read work or school Teams chats through Microsoft Graph after a person consents to Chat.Read. Personal Microsoft accounts are not supported for these chat APIs.",
  "scope": "Existing Microsoft 365 work or school tenants, Microsoft Graph chat and channel APIs, the preview Teams MCP server documented for Copilot Studio / Agent 365, and the official Microsoft 365 Agents Toolkit CLI. Personal Microsoft account chat APIs are out of scope because Graph marks them unsupported. Building your own Teams bot that exposes /mcp is a developer pattern, not a first-party hosted Teams data server. This is a documentation review, not a live chat or tenant test.",
  "bestFor": "Listing the signed-in user’s chats, then reading a small page of messages from one chat id, after delegated Graph consent on a work or school account.",
  "unauthenticated": {
    "usefulWithoutAccount": false,
    "publicApiWithoutCredentials": false,
    "summary": "Teams chat and channel Graph APIs require a work or school account and an authorized token. This guide does not establish a useful ticket-style workflow without those credentials.",
    "actions": [],
    "authBoundary": {
      "firstAction": "Listing chats or reading chat messages through Microsoft Graph",
      "detail": "Delegated Chat.Read and Chat.ReadBasic are documented for work or school accounts only. Personal Microsoft accounts are not supported on these chat endpoints. There is no reviewed public chat API without credentials.",
      "sourceIds": [
        "list-chats",
        "list-messages",
        "auth"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "Create or join a Microsoft 365 work or school tenant in a browser.",
      "detail": "Graph chat APIs and Teams app development require a work or school Microsoft 365 account. A personal Microsoft account can sign up for the Microsoft 365 Developer Program, but it cannot be used directly to build Teams apps or call these chat APIs. Qualifying developers can request an E5 instant sandbox after joining the program. Autonomous tenant creation is not verified here.",
      "sourceIds": [
        "prereqs",
        "dev-program",
        "sandbox"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "A person must register an Entra app and consent to Graph chat permissions.",
      "detail": "Call Microsoft Graph with a Bearer token from the Microsoft identity platform. For a first read, use delegated Chat.ReadBasic or Chat.Read on behalf of the signed-in user. Admin consent can still be required. The preview Teams MCP server is documented for Copilot Studio / Agent 365 with scope McpServers.Teams.All, not as a paste-in remote MCP URL for arbitrary hosts.",
      "sourceIds": [
        "auth",
        "list-chats",
        "mcp-teams"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Agent checkout for Microsoft 365 or Teams seats is not verified.",
      "detail": "Microsoft documents 1-month trials, purchased Microsoft 365 plans, and add-on purchases from a developer sandbox, including Copilot. No reviewed page establishes that an external agent can complete billing. Treat license and seat changes as human-owned.",
      "sourceIds": [
        "prereqs",
        "sandbox"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "List chats and read a small page of messages when the token allows it; treat sends and deletes as a later human-approved step.",
      "detail": "Graph documents GET /me/chats and GET /chats/{chat-id}/messages. List messages supports $top up to 50. Compliance can hide content. Personal Microsoft accounts are not supported. The Copilot Studio Teams MCP preview lists matching tools such as mcp_graph_chat_listChats and mcp_graph_chat_listChatMessages. This is documented capability, not a completed live agent run.",
      "sourceIds": [
        "list-chats",
        "list-messages",
        "mcp-teams"
      ]
    }
  ],
  "routes": [
    {
      "name": "Microsoft Graph chat APIs",
      "description": "Register an Entra app, grant delegated Chat.Read or Chat.ReadBasic, and call GET https://graph.microsoft.com/v1.0/me/chats, then GET /chats/{chat-id}/messages. Work or school accounts only.",
      "feature": "connectors",
      "sourceIds": [
        "auth",
        "list-chats",
        "list-messages"
      ]
    },
    {
      "name": "Teams MCP server in Copilot Studio (preview)",
      "description": "Microsoft documents mcp_TeamsServer at https://agent365.svc.cloud.microsoft/agents/tenants/{tenantId}/servers/mcp_TeamsServer for Copilot Studio / Agent 365 agents. The page is preview: not for production, and tool names may change. This is not established as a general remote MCP endpoint for Cursor or Claude.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp-teams",
        "mcp-add"
      ]
    },
    {
      "name": "Microsoft 365 Agents Toolkit CLI",
      "description": "Install @microsoft/m365agentstoolkit-cli and use atk to scaffold, validate, and deploy Microsoft 365 and Teams apps. This is an official app toolchain, not a chat search shell.",
      "feature": "terminal",
      "sourceIds": [
        "toolkit-cli"
      ]
    }
  ],
  "setup": [
    {
      "title": "Choose the work or school account and first chat",
      "actor": "You",
      "detail": "Name the Microsoft 365 tenant and the signed-in user. Personal Microsoft accounts cannot use these Graph chat APIs. For the first task, ask the agent to list the user’s chats, pick one chat id, and return up to ten recent messages. Do not include send, edit, or delete yet."
    },
    {
      "title": "Register an Entra app and request read scopes",
      "actor": "You",
      "detail": "Create an app registration and request delegated Chat.ReadBasic to list chats or Chat.Read to read message bodies. Complete the authorization-code flow so the token represents the intended user. Request Chat.ReadWrite or application Chat.Read.All only for a later approved task."
    },
    {
      "title": "Confirm tenant and user, not a personal account",
      "actor": "Agent",
      "detail": "Call GET /me if useful, then GET /me/chats. If Graph returns that personal Microsoft accounts are unsupported, stop. Report chat ids and topics only for chats the user can see."
    },
    {
      "title": "Read one chat’s recent messages",
      "actor": "Agent",
      "detail": "Call GET /chats/{chat-id}/messages with a small $top, at most 50. Report message ids, timestamps, and text. Compliance might hide content. Handle HTTP 429. This is the proposed first task, not a live test."
    },
    {
      "title": "Review any send, edit, or delete",
      "actor": "You + agent",
      "detail": "Posting a chat message needs write permission and is not idempotent. Soft-delete and member-add tools exist on the preview MCP server and matching Graph APIs. Obtain an explicit human decision before the host executes a write."
    },
    {
      "title": "Revoke unused apps and MCP connections",
      "actor": "You",
      "detail": "Remove unused Entra app permissions and user grants. In Copilot Studio, remove an unused Teams MCP tool from the agent. Revocation stops future access; it does not prove that an agent deleted chat content it already copied."
    }
  ],
  "sources": [
    {
      "id": "prereqs",
      "title": "Prerequisites to create a Teams agent or app",
      "href": "https://learn.microsoft.com/en-us/microsoftteams/platform/toolkit/tools-prerequisites",
      "publisher": "Microsoft Learn",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "dev-program",
      "title": "Microsoft 365 Developer Program",
      "href": "https://learn.microsoft.com/en-us/office/developer-program/microsoft-365-developer-program",
      "publisher": "Microsoft Learn",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "sandbox",
      "title": "Set up a Microsoft 365 developer sandbox subscription",
      "href": "https://learn.microsoft.com/en-us/office/developer-program/microsoft-365-developer-program-get-started",
      "publisher": "Microsoft Learn",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "auth",
      "title": "Get access on behalf of a user",
      "href": "https://learn.microsoft.com/en-us/graph/auth-v2-user",
      "publisher": "Microsoft Learn",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "list-chats",
      "title": "List chats",
      "href": "https://learn.microsoft.com/en-us/graph/api/chat-list?view=graph-rest-1.0",
      "publisher": "Microsoft Learn",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "list-messages",
      "title": "List messages in a chat",
      "href": "https://learn.microsoft.com/en-us/graph/api/chat-list-messages?view=graph-rest-1.0",
      "publisher": "Microsoft Learn",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "mcp-teams",
      "title": "Teams MCP reference (preview)",
      "href": "https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-teams-tools",
      "publisher": "Microsoft Learn",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "mcp-add",
      "title": "Add tools from an MCP server to your agent",
      "href": "https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-add-components-to-agent",
      "publisher": "Microsoft Learn",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "toolkit-cli",
      "title": "Microsoft 365 Agents Toolkit CLI",
      "href": "https://learn.microsoft.com/en-us/microsoftteams/platform/toolkit/teams-toolkit-cli",
      "publisher": "Microsoft Learn",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "teams-mcp-pattern",
      "title": "Exposing Teams to AI agents (MCP)",
      "href": "https://learn.microsoft.com/en-us/microsoftteams/platform/teams-sdk/in-depth-guides/ai-integrations/mcp-server",
      "publisher": "Microsoft Learn",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "chatgpt-task",
      "title": "Microsoft Teams access in ChatGPT",
      "href": "https://help.openai.com/en/articles/12552368-microsoft-teams-app-and-setup-in-chatgpt",
      "publisher": "OpenAI",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "claude-task",
      "title": "Microsoft 365 in Claude Marketplace",
      "href": "https://claude.com/marketplace/plugins/microsoft-365",
      "publisher": "Anthropic",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Microsoft Teams? Graph, chat read and MCP",
  "socialTitle": "Can my agent use Microsoft Teams?",
  "socialDescription": "Read work or school Teams chats through Microsoft Graph after Chat.Read consent. Personal Microsoft accounts are not supported.",
  "description": "Read work or school Teams chats through Microsoft Graph after a person consents to Chat.Read. Personal Microsoft accounts are not supported for these chat APIs.",
  "llmSummary": "Microsoft Graph documents GET /me/chats and GET /chats/{chat-id}/messages for work or school accounts with delegated Chat.Read or Chat.ReadBasic. Personal Microsoft accounts are not supported. The official Teams MCP server mcp_TeamsServer is a Copilot Studio / Agent 365 preview at agent365.svc.cloud.microsoft, not a general Cursor or Claude remote MCP. Microsoft 365 Agents Toolkit CLI (atk) scaffolds Teams apps; it is not a chat CLI. A work or school tenant is required. This is a documentation review, not a live test. See the sourced ChatGPT and Claude examples for setup and limits.",
  "audience": "People and agents evaluating Microsoft Teams chat access, Graph authorization, and MCP host limits.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "microsoft-teams",
    "teams",
    "communication",
    "products",
    "account-setup",
    "agent-access",
    "oauth",
    "mcp",
    "graph",
    "chatgpt",
    "claude"
  ],
  "updated": "2027-01-01",
  "published": "2026-09-06",
  "canonicalPath": "/products/microsoft-teams",
  "previewImageAlt": "Can My Agent Use product guide for Microsoft Teams: Graph chat read and MCP preview.",
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Microsoft documents a preview Teams MCP server, mcp_TeamsServer, for Copilot Studio / Agent 365 agents at a tenant URL under agent365.svc.cloud.microsoft. Scope McpServers.Teams.All. Preview: not for production, and tool names may change. Adding it uses Copilot Studio’s MCP connector list. This is not established as a general remote MCP URL for Cursor, Claude, or similar hosts. A separate Teams SDK guide shows how to mount /mcp on your own bot.",
      "sourceIds": [
        "mcp-teams",
        "mcp-add",
        "teams-mcp-pattern"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The reviewed Teams and Copilot Studio MCP pages establish tools for Microsoft-hosted agents. They do not establish an interactive MCP Apps interface for arbitrary hosts.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "Microsoft Graph documents GET /me/chats and GET /chats/{chat-id}/messages at graph.microsoft.com. Delegated Chat.ReadBasic or Chat.Read is the least-privileged documented read path for work or school accounts. Personal Microsoft accounts are not supported. List messages allows $top up to 50. Throttling can return HTTP 429.",
      "sourceIds": [
        "list-chats",
        "list-messages",
        "auth"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "Microsoft documents Microsoft 365 Agents Toolkit CLI, installed as npm package @microsoft/m365agentstoolkit-cli, invoked as atk. It scaffolds, validates, and deploys Microsoft 365 and Teams apps. It is not a CLI for listing or sending Teams chat messages.",
      "sourceIds": [
        "toolkit-cli"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "Agents Toolkit stores app project files locally. That is not evidence of an agent local-file workspace for Teams chats.",
      "sourceIds": []
    }
  ],
  "clientTasks": [
    {
      "client": "chatgpt",
      "question": "Can ChatGPT find decisions in Teams messages?",
      "answer": "Yes. It can search available Teams conversations from a connected Microsoft work or school account.",
      "setup": "Connect Microsoft Teams in ChatGPT with the account for the right organization. Request admin consent if prompted.",
      "limit": "The live app’s available actions depend on Microsoft permissions and ChatGPT workspace settings. A search result alone does not establish posting access.",
      "prompt": "Search Teams for [project] in the last seven days. List the decisions and link the messages that confirm them.",
      "sourceIds": [
        "chatgpt-task"
      ]
    },
    {
      "client": "claude",
      "question": "Can Claude find a Teams discussion?",
      "answer": "Yes. The Microsoft 365 connector can use Teams conversations available to the connected account.",
      "setup": "Add Microsoft 365 in Claude and authorize the account for the work you want to review.",
      "limit": "The same connector also covers other Microsoft 365 content. Specify Teams when you want evidence from chat alone.",
      "prompt": "Find the latest Teams discussion of [project] and link the messages that confirm the deadline. Leave out Outlook results.",
      "sourceIds": [
        "claude-task"
      ]
    }
  ]
}
---

Microsoft Teams is a good fit for a bounded chat read after a person has connected a **work or school** Microsoft 365 account. The useful first handoff is simple: ask the agent to list the signed-in user’s chats, pick one chat id, and return up to ten recent messages. Stop before sending, editing, or deleting. Personal Microsoft accounts are not supported on these Graph chat APIs. This guide records documented routes, not a live test. Compare with [Slack](/products/slack) when the workspace already lives there.

## Account to first useful chat

Graph chat APIs and Teams app development need a Microsoft 365 work or school account. A personal Microsoft account can join the Microsoft 365 Developer Program, but Microsoft says it cannot be used directly to build Teams apps. Qualifying members can request an E5 instant sandbox with Teams sample data. That is still an interactive program join, not autonomous tenant signup. [Prerequisites](https://learn.microsoft.com/en-us/microsoftteams/platform/toolkit/tools-prerequisites), [Developer Program](https://learn.microsoft.com/en-us/office/developer-program/microsoft-365-developer-program), [Sandbox setup](https://learn.microsoft.com/en-us/office/developer-program/microsoft-365-developer-program-get-started).

## Graph is the general agent route

Call `GET https://graph.microsoft.com/v1.0/me/chats` or `GET /chats` with a Bearer token. Least-privileged delegated permissions on the list-chats page include `Chat.ReadBasic` and `Chat.Read`. Then call `GET /chats/{chat-id}/messages`. Least-privileged delegated permission for message bodies is `Chat.Read`. `$top` has a documented maximum of 50. `$orderby` currently supports descending `lastModifiedDateTime` or `createdDateTime`. Compliance can hide content. Personal Microsoft accounts are listed as not supported on both endpoints. [List chats](https://learn.microsoft.com/en-us/graph/api/chat-list?view=graph-rest-1.0), [List messages](https://learn.microsoft.com/en-us/graph/api/chat-list-messages?view=graph-rest-1.0), [Delegated Graph access](https://learn.microsoft.com/en-us/graph/auth-v2-user).

Application permissions such as `Chat.Read.All` exist. They are broader than a first user-delegated read and still require admin consent. Do not start there.

## The official Teams MCP server is preview and Microsoft-hosted

Microsoft documents `mcp_TeamsServer` for Copilot Studio agents powered by the standard harness. The tenant URL is `https://agent365.svc.cloud.microsoft/agents/tenants/{tenantId}/servers/mcp_TeamsServer`. Scope: `McpServers.Teams.All`. The page is preview: restricted functionality, not meant for production, and tool names may change. Named read tools include `mcp_graph_chat_listChats` and `mcp_graph_chat_listChatMessages`, mapped to the same Graph endpoints. Write tools include posting messages, creating chats, and soft-deletes. Adding the server is done from Copilot Studio’s MCP connector list and is subject to Power Platform data policies. [Teams MCP reference](https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-teams-tools), [Add MCP tools](https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-add-components-to-agent).

That is not evidence that Cursor, Claude, or another arbitrary MCP host can paste the Agent 365 URL and complete OAuth.

A separate Teams SDK guide shows how to mount an MCP server at `/mcp` on **your** Teams bot so outside agents can find users and send messages. That is an app you build, not a first-party hosted Teams data MCP. [Exposing Teams to AI agents](https://learn.microsoft.com/en-us/microsoftteams/platform/teams-sdk/in-depth-guides/ai-integrations/mcp-server).

The reviewed sources do not establish MCP Apps for arbitrary hosts.

## Agents Toolkit CLI is for apps

`npm install -g @microsoft/m365agentstoolkit-cli` installs the official CLI. The command is `atk`. It scaffolds, validates, packages, and deploys Microsoft 365 and Teams apps. It is not a chat search CLI. Microsoft also notes that the older TeamsFx SDK is in deprecation. [Agents Toolkit CLI](https://learn.microsoft.com/en-us/microsoftteams/platform/toolkit/teams-toolkit-cli).

## Sources

Every source in the structured record was opened or read on 2026-09-06 except the Teams MCP reference, which was re-opened on **2026-09-09** and remains a Copilot Studio / Agent 365 preview. The dates below are editorial review dates; they are not claims that every page was published on that date. No Microsoft 365 tenant was created and no Graph, Teams, MCP, or billing operation was performed.
