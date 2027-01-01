---
{
  "title": "Notion",
  "slug": "notion",
  "vendor": "Notion",
  "order": 4,
  "homepage": "https://www.notion.com/",
  "aliases": [
    "notes",
    "note-taking",
    "wiki",
    "knowledge base"
  ],
  "summary": "Use a hosted MCP connection to search and edit workspace content after OAuth authorization.",
  "scope": "Notion workspace access through its hosted MCP server, public API, and official ntn CLI. Authorization type, workspace policy, page permissions, and tool availability govern access.",
  "bestFor": "Shared notes and knowledge bases when you want an official hosted MCP route.",
  "unauthenticated": {
    "usefulWithoutAccount": false,
    "publicApiWithoutCredentials": false,
    "summary": "The covered workspace MCP and API routes require authorization. Publicly published pages are a separate web surface; this guide does not assess them as an unauthenticated workspace integration.",
    "actions": [],
    "authBoundary": {
      "firstAction": "Reading or changing workspace content through the selected MCP or API connection",
      "detail": "Hosted MCP uses user OAuth access. Page-scoped API connections need access to shared resources; user-scoped tokens follow their owner. Custom Agent sessions add the agent’s own granted resources. Choose the intended route before configuring access.",
      "sourceIds": [
        "authorization",
        "mcp-controls",
        "custom-agent-permissions"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "Create a Notion account in the browser, then create or join a workspace.",
      "detail": "Notion documents login with email verification code or password, Google, Apple, Microsoft, passkeys, or SAML SSO on Business or Enterprise. Hide My Email with Apple creates a new Notion-only address. Workspaces are created from the workspace switcher via Join or create workspace, then Create workspace. Joining someone else’s workspace needs an admin invite unless allowed email domains are enabled. Autonomous signup is not verified.",
      "sourceIds": [
        "login",
        "workspaces"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Authorize your workspace with OAuth.",
      "detail": "For the standard hosted MCP route, complete OAuth in a compatible client. The connection acts with your Notion permissions in the selected workspace; Enterprise policies may require an approved client or an administrator-managed connection. A Notion Custom Agent is a separate Notion-hosted session: its Tools & Access permissions and the credentials on each connected MCP server determine what it can use.",
      "sourceIds": [
        "connect",
        "mcp-controls",
        "managed-connections",
        "custom-agent-permissions",
        "custom-agent-mcp"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Agent checkout is not assessed.",
      "detail": "This guide covers access to existing workspace content, not subscription purchase or upgrades.",
      "sourceIds": []
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Search, create, and edit workspace content.",
      "detail": "Notion publishes tools to read and change accessible workspace content. Check the connected workspace and current tool access before relying on a listed tool; some capabilities depend on plan or Notion AI access. Custom Agent MCP connections are available on Business and Enterprise plans and have their own tool toggles and confirmation settings.",
      "sourceIds": [
        "tools",
        "mcp-overview",
        "custom-agents",
        "custom-agent-mcp"
      ]
    }
  ],
  "routes": [
    {
      "name": "Hosted Notion MCP",
      "description": "Connect to https://mcp.notion.com/mcp using a compatible OAuth-capable client.",
      "feature": "mcp-tools",
      "sourceIds": [
        "connect"
      ]
    },
    {
      "name": "Notion API",
      "description": "Choose a page-scoped internal or public connection, or a user-scoped personal access token, according to who owns the automation and what it should reach. The public-beta Notion Agent APIs add external-host sessions for accessible Custom Agents.",
      "feature": "connectors",
      "sourceIds": [
        "api",
        "authorization",
        "personal-tokens",
        "agent-api-overview"
      ]
    },
    {
      "name": "Official Notion CLI",
      "description": "Use ntn for terminal API requests after browser login, or with a permitted personal access token for unattended jobs.",
      "feature": "connectors",
      "sourceIds": [
        "cli",
        "cli-auth"
      ]
    }
  ],
  "setup": [
    {
      "title": "Select the workspace",
      "actor": "You",
      "detail": "Choose the workspace and a specific existing page for the first read. Check whether your organization requires an approved MCP client."
    },
    {
      "title": "Add the MCP connection",
      "actor": "You + agent",
      "detail": "Use Notion’s hosted endpoint in a supported MCP client."
    },
    {
      "title": "Complete OAuth",
      "actor": "You",
      "detail": "Complete the normal OAuth flow, or use an administrator-configured connection where your Enterprise deployment supports it. Treat this as access with your workspace permissions."
    },
    {
      "title": "Read first, then approve a write",
      "actor": "You + agent",
      "detail": "Have the agent identify the connected workspace and summarize the selected page. Review a proposed draft and destination before approving one page write, then fetch the saved result."
    }
  ],
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Notion hosts an OAuth-based MCP server. Standard connections require interactive authorization and inherit the connected user’s accessible content; this is distinct from a page-scoped API connection. A Custom Agent can also call an MCP server from inside Notion, but its connection is unique to that agent and uses the authenticator’s credentials; it does not inherit the permissions of the person who triggers a run.",
      "sourceIds": [
        "connect",
        "mcp-overview",
        "authorization",
        "custom-agent-mcp",
        "custom-agent-permissions"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "No reviewed evidence establishes this interface for this product.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "Official REST API supports internal connection tokens, public-connection OAuth, and user-scoped personal access tokens. Their permission models differ.",
      "sourceIds": [
        "api",
        "authorization",
        "personal-tokens"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "Notion documents the ntn CLI for authenticated API requests, data sources, uploads, and Notion Workers. Interactive login requires full workspace membership; unattended use can use a permitted personal access token.",
      "sourceIds": [
        "cli",
        "cli-auth"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "No reviewed evidence establishes this interface for this product.",
      "sourceIds": []
    }
  ],
  "sources": [
    {
      "id": "connect",
      "title": "Connect to Notion MCP",
      "href": "https://developers.notion.com/guides/mcp/get-started-with-mcp",
      "publisher": "Notion",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "tools",
      "title": "Supported MCP tools",
      "href": "https://developers.notion.com/guides/mcp/mcp-supported-tools",
      "publisher": "Notion",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "api",
      "title": "Notion API overview",
      "href": "https://developers.notion.com/guides/get-started/overview",
      "publisher": "Notion",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "mcp-overview",
      "title": "Notion MCP overview",
      "href": "https://developers.notion.com/guides/mcp/overview",
      "publisher": "Notion",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "login",
      "title": "Log in and out of Notion",
      "href": "https://www.notion.com/help/log-in-and-out",
      "publisher": "Notion Help Center",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "workspaces",
      "title": "Create, join and leave Notion workspaces",
      "href": "https://www.notion.com/help/create-delete-and-switch-workspaces",
      "publisher": "Notion Help Center",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "mcp-security",
      "title": "Security best practices for Notion MCP",
      "href": "https://developers.notion.com/guides/mcp/mcp-security-best-practices",
      "publisher": "Notion",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "mcp-controls",
      "title": "Notion MCP permissions and admin controls",
      "href": "https://www.notion.com/help/notion-mcp",
      "publisher": "Notion",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "managed-connections",
      "title": "Enterprise-managed connections for Notion MCP",
      "href": "https://www.notion.com/help/set-up-enterprise-managed-connections-for-notion-mcp",
      "publisher": "Notion",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "authorization",
      "title": "Authorization for Notion connections and tokens",
      "href": "https://developers.notion.com/guides/get-started/authorization",
      "publisher": "Notion",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "capabilities",
      "title": "Notion connection capabilities",
      "href": "https://developers.notion.com/reference/capabilities",
      "publisher": "Notion",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "personal-tokens",
      "title": "Personal access tokens and workspace policies",
      "href": "https://developers.notion.com/guides/get-started/personal-access-tokens",
      "publisher": "Notion",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "cli",
      "title": "Official Notion CLI overview",
      "href": "https://developers.notion.com/cli/get-started/overview",
      "publisher": "Notion",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "cli-auth",
      "title": "Notion CLI authentication",
      "href": "https://developers.notion.com/cli/get-started/authentication",
      "publisher": "Notion",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "request-limits",
      "title": "Notion API request limits",
      "href": "https://developers.notion.com/reference/request-limits",
      "publisher": "Notion",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "custom-agents",
      "title": "What are Custom Agents?",
      "href": "https://www.notion.com/help/custom-agents",
      "publisher": "Notion",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "custom-agent-permissions",
      "title": "Custom Agents sharing and permissions",
      "href": "https://www.notion.com/help/custom-agents-sharing-and-permissions",
      "publisher": "Notion",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "custom-agent-mcp",
      "title": "MCP connections for Notion Custom Agents",
      "href": "https://www.notion.com/help/mcp-connections-for-custom-agents",
      "publisher": "Notion",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "custom-agent-pricing",
      "title": "Understand pricing for Custom Agents",
      "href": "https://www.notion.com/help/buy-and-track-notion-credits-for-custom-agents",
      "publisher": "Notion",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "agent-api-overview",
      "title": "Notion Agent APIs overview",
      "href": "https://developers.notion.com/guides/notion-agent-apis/overview",
      "publisher": "Notion",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "chatgpt-task",
      "title": "Notion access and sync in ChatGPT",
      "href": "https://help.openai.com/en/articles/12532955-notion-app-and-setup-in-chatgpt",
      "publisher": "OpenAI",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "claude-task",
      "title": "Notion in Claude Marketplace",
      "href": "https://claude.com/marketplace/plugins/notion-connector",
      "publisher": "Anthropic",
      "reviewedAt": "2027-01-01"
    }
  ],
  "category": "Notes & knowledge",
  "categorySlug": "note-taking",
  "locale": "en",
  "seoTitle": "Notion with ChatGPT and Claude · Page access, sync and MCP",
  "socialTitle": "Notion with ChatGPT and Claude · Page access, sync and MCP",
  "socialDescription": "Search authorized Notion pages in ChatGPT or Claude. Check which workspace to connect, what replaced individual sync and when an agent can edit.",
  "description": "Search authorized Notion pages in ChatGPT or Claude. Check which workspace to connect, what replaced individual sync and when an agent can edit.",
  "llmSummary": "Notion account creation is a browser login (email code, password, Google, Apple, Microsoft, passkey, or SAML). Workspaces are created or joined separately. Hosted MCP reads and writes after OAuth. Custom Agent session tools are a separate Notion-hosted route needing Notion AI. Official ntn CLI exists. Billing checkout unverified. MCP overview and signup sources reviewed 2026-09-09; other sources retain earlier dates. Documentation only; no live test. See the sourced ChatGPT and Claude examples for setup and limits.",
  "audience": "People and agents choosing a note-taking service with suitable agent access.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "notion",
    "note-taking",
    "products",
    "agent-access",
    "chatgpt",
    "claude",
    "codex",
    "claude-code"
  ],
  "updated": "2027-01-01",
  "published": "2026-09-04",
  "canonicalPath": "/products/notion",
  "previewImageAlt": "Can My Agent Use guide to Notion account setup and agent access.",
  "clientTasks": [
    {
      "client": "chatgpt",
      "question": "Can ChatGPT search my Notion pages?",
      "answer": "Yes. ChatGPT can find and summarize pages that your connected Notion account has authorized.",
      "setup": "Connect Notion in ChatGPT and choose the workspace containing the page. Confirm which content you’re sharing.",
      "limit": "Individual sync has ended. A workspace admin enabling the app does not grant access to a private page.",
      "prompt": "Find the latest Notion page titled “Launch plan”. Link to it and list three unresolved decisions. If you find several pages, ask me which to use.",
      "sourceIds": [
        "chatgpt-task"
      ]
    },
    {
      "client": "claude",
      "question": "Can Claude find and update a Notion page?",
      "answer": "Yes. The Notion connector supports searching workspace content and making updates.",
      "setup": "Add Notion in Claude and authorize the account for the work you want to review.",
      "limit": "A title can match more than one page. Verify the workspace and the page link before writing.",
      "prompt": "Search Notion for [project]. Give the links to the three most relevant pages and summarize what changed across them without editing.",
      "sourceIds": [
        "claude-task"
      ]
    },
    {
      "client": "codex",
      "question": "Can Codex read a project brief from Notion?",
      "answer": "Yes. Codex CLI can use Notion’s hosted MCP server after you authorize the relevant workspace.",
      "setup": "Add https://mcp.notion.com/mcp as the Notion server in Codex CLI and complete the Notion OAuth sign-in.",
      "limit": "A shared project configuration can point to the server. Each person still needs access to the content.",
      "prompt": "Read [Notion page link] and compare its acceptance criteria with this checkout. Identify gaps with file references. Make no edits.",
      "sourceIds": [
        "connect",
        "tools"
      ]
    },
    {
      "client": "claude-code",
      "question": "Can Claude Code use a Notion specification?",
      "answer": "Yes. Claude Code can connect to Notion MCP and use an authorized page while working on your repository.",
      "setup": "Add the hosted Notion HTTP server in Claude Code and complete OAuth through its MCP menu.",
      "limit": "A successful connection does not make every workspace page available. Check the page permissions first.",
      "prompt": "Use [Notion spec link] to propose three tests for the feature in this repository. Cite the relevant section and leave the page and code unchanged.",
      "sourceIds": [
        "connect",
        "tools"
      ]
    }
  ]
}
---

## Choosing the right connection

Create or join a Notion workspace in the browser first. Login can use an email code or password, Google, Apple, Microsoft, a passkey, or SAML SSO on Business or Enterprise. Hide My Email with Apple creates a new Notion-only address. Workspaces are created from the switcher (`Join or create workspace` → `Create workspace`); joining another workspace needs an admin invite unless allowed email domains apply. [Log in](https://www.notion.com/help/log-in-and-out); [Workspaces](https://www.notion.com/help/create-delete-and-switch-workspaces).

Notion is a strong fit for shared notes when an external agent should find existing knowledge and turn it into editable workspace pages. The hosted MCP route avoids operating your own server: Notion runs the service, and your client calls its tools after authorization. That is an editorial fit assessment based on the documented architecture. [Notion MCP overview](https://developers.notion.com/guides/mcp/overview).

This guide assesses external agent access, separately from Notion’s own assistant. **MCP tools are verified; MCP Apps remain unverified.** A working tool connection does not establish an interactive app rendered inside a chat. The public API and official CLI are additional routes, with different credentials and controls.

## What authorization grants—and how to remove it

The standard hosted endpoint is `https://mcp.notion.com/mcp`. Its normal setup requires an interactive OAuth flow; the connection guide does not currently offer arbitrary unattended MCP authorization. Notion’s old open-source MCP server is no longer actively maintained, so it should not be mistaken for the hosted service. [Connection guide](https://developers.notion.com/guides/mcp/get-started-with-mcp).

Hosted MCP acts with **your Notion permissions**, including content you can access in the connected workspace. Naming one page in a prompt narrows the task, but is not a technical page-only credential. Enterprise administrators can allow specific clients and block others. A previously connected client can still appear in the settings after removal from the approved list, while its requests are blocked. The documented workspace-wide `Disconnect All Users` control requires users to authenticate again. [MCP permissions and administration](https://www.notion.com/help/notion-mcp).

Enterprise-managed connections are a separate configured route: an identity-provider administrator can arrange access for supported apps so each member need not individually approve the connection. That does not establish general headless signup or unrestricted access. [Enterprise-managed connections](https://www.notion.com/help/set-up-enterprise-managed-connections-for-notion-mcp).

For ordinary client troubleshooting, disconnect or clear authentication in that client’s MCP settings. Workspace owners can manage access in Notion’s `Settings → Connections`; organization owners also have Admin API connection-revocation controls. Content returned to the agent may leave Notion through that client, so include the client in the access decision. [Connection troubleshooting](https://developers.notion.com/guides/mcp/get-started-with-mcp), [MCP security guidance](https://developers.notion.com/guides/mcp/mcp-security-best-practices).

## Ordinary MCP and Custom Agent sessions are different

Ordinary Notion MCP operations use the authorizing user's workspace access. Invoking a Custom Agent introduces another boundary: the agent acts on the resources granted to it. Someone allowed to use that agent can receive information from pages they cannot open directly. Review both the agent's resources and who can interact with it. [MCP connection](https://developers.notion.com/guides/mcp/get-started-with-mcp), [Custom Agent permissions](https://www.notion.com/help/custom-agents-sharing-and-permissions).

For an external host, Notion's MCP reference documents agent discovery, `notion-spawn-session`, status/wait, follow-up messages, stopping a session and listing/reading session events. Calling them requires Notion AI and Custom Agent access. A connection missing **View threads and interact with agents** does not advertise these tools; enable the capability and re-authorize, or reconnect. Tool discovery and plan eligibility are separate checks. [Supported MCP session tools](https://developers.notion.com/guides/mcp/mcp-supported-tools).

Those event-reading tools let a client retrieve session information. The reviewed MCP reference does not establish that every raw internal read is passed to the outside host model, nor that only a final answer ever leaves Notion. An answer can itself disclose source information. Inspect the actual returned events and the host's handling before making either assurance; host retention and logging are separate questions. This guide contains no observed session or data-flow test.

The public-beta **Notion Agent APIs** provide a separate REST route. A PAT uses its owner's access; a connection token needs **Interact with agents** and access to agents shared with it. Read access covers the agent and its sessions. The API supports starting/continuing sessions, streaming replies, reading events and cancellation. Do not assume its event schema is identical to an MCP tool result. [Agent APIs overview](https://developers.notion.com/guides/notion-agent-apis/overview).

## Sharing, stopping, and revoking are separate controls

Agent interaction permits running tasks and seeing answers; edit access also permits viewing chats and changing instructions. Full access includes sharing and deletion. Removing an agent from a page's share menu removes that resource access. Review those settings before sharing an agent with broader access than its audience. [Custom Agent sharing and permissions](https://www.notion.com/help/custom-agents-sharing-and-permissions).

When the Custom Agent calls an **external MCP server**, that outbound connection uses the authenticator's credentials. Its tool toggles and confirmation settings are distinct from the outside host's approval of a session invocation. Disconnecting that connection stops the agent using that service and can break scheduled runs. It does not revoke a separate agent's connection. [MCP connections for Custom Agents](https://www.notion.com/help/mcp-connections-for-custom-agents).

Stopping a run, removing resource access and revoking a connection solve different problems. None establishes that already returned data has been erased from another host. For a future authorized trial, record the agent, session ID, configured resources, approvals, reported result and a separate readback of any changed page. The Activity view provides a place to inspect runs and errors; the MCP session tools provide their own read path. [Custom Agents](https://www.notion.com/help/custom-agents), [MCP session reference](https://developers.notion.com/guides/mcp/mcp-supported-tools).

## Custom Agent plan and usage requirements

Custom Agents require Business or Enterprise. Runs consume shared workspace Notion credits; the work performed and model affect usage. Notion's examples use $10 per 1,000 credits, but they are estimates rather than a guaranteed per-task price. The credits dashboard shows actual usage, and agents pause when the workspace has insufficient credits. Check the external host's costs separately. This is not evidence that an agent can buy credits or upgrade its own plan. [Custom Agents](https://www.notion.com/help/custom-agents), [Credit pricing](https://www.notion.com/help/buy-and-track-notion-credits-for-custom-agents), [Usage dashboard](https://www.notion.com/help/track-usage-in-the-notion-credits-dashboard).

## API permissions are not all the same

| API route | What grants access | Suitable ownership |
| --- | --- | --- |
| Internal connection | A workspace owner creates the connection; pages must be explicitly shared with its bot. | A team-owned automation. |
| Public connection | Each user authorizes OAuth and selects pages they have full access to share. Sharing a parent also grants access to its children. | An app installed by multiple users. |
| Personal access token | A token acts with its creator’s permissions in one workspace; it does not use the connection page picker. | An individual’s script or trusted tool. |

These are separate authorization models, not interchangeable setup instructions. [Authorization guide](https://developers.notion.com/guides/get-started/authorization), [Personal access tokens](https://developers.notion.com/guides/get-started/personal-access-tokens).

For a narrowly scoped reader, an internal connection can have only **Read content** enabled and access to a designated page tree. Adding write capabilities and sharing pages are separate requirements. Access to a parent includes its children, which matters before sharing a broad team home page. [Connection capabilities](https://developers.notion.com/reference/capabilities).

PAT creation also depends on membership and plan policy: guests and restricted members cannot create them; Free defaults to owners, Plus to all full members, and Business or Enterprise have administrator controls. A PAT loses page access when its creator does. Creators can revoke their own tokens in the Developer portal, while workspace administrators can revoke tokens through Connections; revocation immediately stops their use. [PAT administration](https://developers.notion.com/guides/get-started/personal-access-tokens).

## Plan gates and limits that change the result

A tool appearing in the tool list does not guarantee that the workspace can use it. Fetch `self` and inspect `current_tool_access`. AI search requires Notion AI; some richer queries require Business or Enterprise. The documented MCP average is 180 requests per minute per user, with an additional shared workspace limit; keyword search has a separate 30-per-minute limit. [Supported tools and MCP limits](https://developers.notion.com/guides/mcp/mcp-supported-tools).

For direct API jobs, Notion documents an average of three requests per second per connection plus a shared workspace limit. Handle `429` and temporary-overload `529` responses using `Retry-After`, with bounded retries. Request payloads are also capped at 1,000 block elements and 500 KB overall. These are operational limits, not a promise that a paid plan makes every request succeed. [API request limits](https://developers.notion.com/reference/request-limits).

This review does not verify autonomous plan purchase. If the connected workspace requires an upgrade or administrator action, expose that condition before attempting the dependent task.

## The official CLI is another route

Notion now documents **`ntn`**, its official CLI, for API requests, data sources, uploads, and Workers. An agent with terminal access can use this documented route; this guide does not report an installation test. [CLI overview](https://developers.notion.com/cli/get-started/overview).

`ntn login` opens a browser and requires full workspace membership. Its `--no-browser` option still requires someone to open a URL and approve a code elsewhere. For unattended jobs, the CLI documents a PAT supplied through `NOTION_API_TOKEN`. This is a token-based API route, not proof that hosted MCP has a non-interactive login. [CLI authentication](https://developers.notion.com/cli/get-started/authentication).

## A useful first task, with a reviewable write

Try this after connecting: “Confirm which Notion workspace this connection uses, read this page URL, and summarize its decisions with links. Do not change the workspace.” A `self` fetch can identify the connection, and a page fetch supplies the actual content. Starting from a chosen URL avoids guessing between similarly named pages. [Supported tools](https://developers.notion.com/guides/mcp/mcp-supported-tools).

Then ask for a draft in the conversation: “Propose a short follow-up note and show its exact destination.” Once you explicitly approve the text and destination, the agent can create that one page and fetch it again to report the saved link and content. If the service returns an asynchronous job, wait for completion before treating the note as saved. This proposed workflow applies the documented read/write tools and Notion’s recommendation to review content-changing actions; **it has not been executed for this guide**. [Tool behavior](https://developers.notion.com/guides/mcp/mcp-supported-tools), [Action confirmation guidance](https://developers.notion.com/guides/mcp/mcp-security-best-practices).

## Review boundary

Login, workspace, and MCP overview sources were opened on **2026-09-09**. Other Notion sources retain their earlier `reviewedAt` dates and were not re-fetched for this refresh. No Notion account was created, and no MCP or API operation was executed for this review.
