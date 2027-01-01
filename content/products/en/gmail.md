---
{
  "title": "Gmail",
  "slug": "gmail",
  "vendor": "Google",
  "category": "Email & productivity",
  "order": 2,
  "homepage": "https://mail.google.com/",
  "aliases": [
    "Google Mail",
    "email",
    "inbox",
    "gwscli gmail"
  ],
  "summary": "Search Gmail threads and draft replies with an agent. Sending is a separate action supported by Google’s MCP server and official CLI.",
  "scope": "Gmail access through Google’s generally available MCP server, the official gwscli and the REST API. Individual app connections can expose a smaller set of actions.",
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "Create the Google account first.",
      "detail": "Google documents an interactive account-creation flow. The Gmail API quickstart assumes you already have an account with Gmail enabled. Autonomous signup is not verified here.",
      "sourceIds": [
        "account",
        "quickstart"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Choose the Google account and approve access.",
      "detail": "Authorize the connection to the account holding the data. Managed accounts can require an administrator to allow the app and its scopes. For your own MCP connection, enable the Gmail API and its MCP service, configure OAuth and check support for Google’s approval prompts. For terminal use, Google provides gwscli.",
      "sourceIds": [
        "quickstart",
        "audience",
        "mcp",
        "service-account",
        "admin-controls",
        "workspace-mcp",
        "workspace-approvals",
        "workspace-cli"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Automated purchase of a Workspace plan is unverified.",
      "detail": "Have the billing owner review subscription access and Cloud usage separately. The CLI uses project quotas. Check the current limits and billing tier before running repeated requests.",
      "sourceIds": [
        "pricing",
        "quota",
        "workspace-tiers",
        "workspace-cli"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Search for a thread, fetch a chosen message and prepare a reply.",
      "detail": "Search for a thread, fetch a chosen message and prepare a reply. The current server can also send, forward, apply labels and change drafts or filters. Check the recipients, quoted thread and attachments before any send. A compose-capable grant can do more than save a draft.",
      "sourceIds": [
        "scopes",
        "mcp",
        "workspace-mcp",
        "workspace-approvals",
        "workspace-cli"
      ]
    }
  ],
  "routes": [
    {
      "name": "Gmail API with user OAuth",
      "description": "Expose only the mailbox operations needed for the task; begin with gmail.readonly for message summaries. Consent and the actual granted token scopes determine access. Check Google’s February 2027 access rules for external agents before choosing a direct REST integration.",
      "feature": "connectors",
      "sourceIds": [
        "quickstart",
        "scopes",
        "oauth",
        "workspace-tiers",
        "workspace-addendum"
      ]
    },
    {
      "name": "Gmail MCP",
      "description": "Connect an OAuth-capable MCP client to https://gmailmcp.googleapis.com/mcp/v1. Use a client that handles form elicitation for approval prompts. The limited /mcp/v1self fallback can still require approval.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp",
        "workspace-mcp",
        "workspace-approvals"
      ]
    },
    {
      "name": "Official Google Workspace CLI",
      "description": "Use gwscli from a configured terminal for gmail threads, replies and labels. Enable the required project services, authorize the intended account and inspect what is available before allowing changes.",
      "feature": "terminal",
      "sourceIds": [
        "workspace-cli",
        "workspace-approvals"
      ]
    },
    {
      "name": "Community CLI (gws)",
      "description": "The older gws tool is a separate community project. Its commands and configuration differ from Google’s supported gwscli.",
      "feature": "terminal",
      "sourceIds": [
        "workspace-cli",
        "gws-cli"
      ]
    }
  ],
  "setup": [
    {
      "title": "Select an existing mailbox",
      "actor": "You",
      "detail": "Confirm the intended Gmail-enabled account. For a managed Workspace account, check whether the organization allows the integration and its requested scopes. Consumer accounts use user OAuth; domain-wide delegation is not a consumer-account route."
    },
    {
      "title": "Choose one connection",
      "actor": "You + agent",
      "detail": "In a connected app, start with its own setup flow. For direct MCP or CLI access, configure a Cloud project, enable the listed Gmail services and set up OAuth."
    },
    {
      "title": "Check how approvals work",
      "actor": "You",
      "detail": "Use an MCP client that can display Google’s approval forms or the interactive gwscli. A saved approval or workspace rule can affect whether you get a prompt."
    },
    {
      "title": "Check organization policy",
      "actor": "Admin",
      "detail": "A Workspace security administrator may need to mark a client Trusted, Limited, Specific Google data, or Blocked. Restricting a service can revoke existing tokens."
    },
    {
      "title": "Review and grant access",
      "actor": "You",
      "detail": "Sign in with the intended account. Review the access requested for this task. A narrow example in chat does not narrow a broad permission grant."
    },
    {
      "title": "Check one result",
      "actor": "Agent",
      "detail": "Ask for the newest unread message from one named sender. Confirm the subject in Gmail and request a draft in chat. A draft in the mailbox is already a write. Sending it has a different effect."
    },
    {
      "title": "Review changes",
      "actor": "You + agent",
      "detail": "Check the recipients, quoted thread and attachments before any send. A compose-capable grant can do more than save a draft."
    },
    {
      "title": "Revoke unused access",
      "actor": "You + agent",
      "detail": "Remove the linked app from Google Account settings. In a Workspace domain, an administrator can revoke or block app access. Revocation prevents further access; it does not by itself prove that a third-party service deleted data it already copied."
    }
  ],
  "sources": [
    {
      "id": "account",
      "title": "Create a Google Account",
      "href": "https://support.google.com/accounts/answer/27441",
      "publisher": "Google",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "quickstart",
      "title": "Gmail API Python quickstart",
      "href": "https://developers.google.com/workspace/gmail/api/quickstart/python",
      "publisher": "Google",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "scopes",
      "title": "Gmail API authorization scopes",
      "href": "https://developers.google.com/workspace/gmail/api/auth/scopes",
      "publisher": "Google",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "mcp",
      "title": "Configure Google’s Gmail MCP server",
      "href": "https://developers.google.com/workspace/gmail/api/guides/configure-mcp-server",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "workspace-mcp",
      "title": "Configure the Google Workspace MCP servers",
      "href": "https://developers.google.com/workspace/guides/configure-mcp-servers",
      "publisher": "Google for Developers",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "service-account",
      "title": "Using OAuth 2.0 for Server to Server Applications",
      "href": "https://developers.google.com/identity/protocols/oauth2/service-account",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "admin-controls",
      "title": "Control which apps access Google Workspace data",
      "href": "https://support.google.com/a/answer/7281227?hl=en",
      "publisher": "Google Workspace Admin Help",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "pricing",
      "title": "Compare Flexible Pricing Plan Options",
      "href": "https://workspace.google.com/pricing?hl=en",
      "publisher": "Google Workspace",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "consent",
      "title": "Configure OAuth consent and choose scopes",
      "href": "https://developers.google.com/workspace/guides/configure-oauth-consent",
      "publisher": "Google",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "audience",
      "title": "Manage OAuth app audience and testing limits",
      "href": "https://support.google.com/cloud/answer/15549945",
      "publisher": "Google",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "oauth",
      "title": "Google OAuth 2.0 and refresh-token expiration",
      "href": "https://developers.google.com/identity/protocols/oauth2",
      "publisher": "Google",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "list",
      "title": "Gmail API: list messages",
      "href": "https://developers.google.com/workspace/gmail/api/reference/rest/v1/users.messages/list",
      "publisher": "Google",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "get",
      "title": "Gmail API: get a message",
      "href": "https://developers.google.com/workspace/gmail/api/reference/rest/v1/users.messages/get",
      "publisher": "Google",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "quota",
      "title": "Gmail API and MCP usage limits",
      "href": "https://developers.google.com/workspace/gmail/api/reference/quota",
      "publisher": "Google",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "revoke",
      "title": "Manage linked apps and remove Google Account access",
      "href": "https://support.google.com/accounts/answer/13533235?hl=en",
      "publisher": "Google",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "gws-cli",
      "title": "Google Workspace CLI",
      "href": "https://github.com/googleworkspace/cli/tree/a3768d0e82ad83cca2da97724e46bea4ff0e6dbd",
      "publisher": "googleworkspace/cli maintainers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "gws-context",
      "title": "Google Workspace CLI Context",
      "href": "https://github.com/googleworkspace/cli/blob/a3768d0e82ad83cca2da97724e46bea4ff0e6dbd/CONTEXT.md",
      "publisher": "googleworkspace/cli maintainers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "workspace-cli",
      "title": "Google Workspace CLI (gwscli)",
      "href": "https://developers.google.com/workspace/guides/workspace-cli",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "workspace-approvals",
      "title": "How Google handles tool approvals",
      "href": "https://developers.google.com/workspace/guides/mcp-elicitation",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "workspace-tiers",
      "title": "Workspace API and MCP usage tiers and rollout dates",
      "href": "https://developers.google.com/workspace/guides/quota-usage-tiers",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "workspace-addendum",
      "title": "Workspace AI Tools Addendum",
      "href": "https://workspace.google.com/terms/ai-tools/",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "chatgpt-task",
      "title": "Gmail plugin for ChatGPT",
      "href": "https://chatgpt.com/plugins/gmail",
      "publisher": "OpenAI",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "claude-task",
      "title": "Gmail tools and approval settings in Claude",
      "href": "https://claude.com/docs/connectors/google/gmail",
      "publisher": "Anthropic",
      "reviewedAt": "2027-01-01"
    },
    {
      "title": "Google Workspace in Gemini Apps",
      "href": "https://support.google.com/gemini/answer/15229592?hl=en",
      "id": "gemini-ws",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Gmail MCP and CLI setup for agents · Drafts and sending",
  "socialTitle": "Gmail MCP and CLI setup for agents · Drafts and sending",
  "socialDescription": "Search Gmail threads and draft replies with an agent. Sending is a separate action supported by Google’s MCP server and official CLI.",
  "description": "Search Gmail threads and draft replies with an agent. Sending is a separate action supported by Google’s MCP server and official CLI.",
  "llmSummary": "Search Gmail threads and draft replies with an agent. Sending is a separate action supported by Google’s MCP server and official CLI. Search for a thread, fetch a chosen message and prepare a reply. The current server can also send, forward, apply labels and change drafts or filters. Check the recipients, quoted thread and attachments before any send. A compose-capable grant can do more than save a draft. The Google Workspace CLI (gwscli) is official. The older gws is community maintained. Check the Workspace AI Tools Addendum for external agent access from February 1, 2027. Documentation review only. See the sourced ChatGPT, Claude and Codex examples for setup and limits.",
  "audience": "People and agents evaluating product setup and account access.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "gmail",
    "products",
    "account-setup",
    "agent-access",
    "gwscli",
    "mcp",
    "chatgpt",
    "claude",
    "codex"
  ],
  "updated": "2027-01-01",
  "published": "2026-09-04",
  "canonicalPath": "/products/gmail",
  "previewImageAlt": "Gmail agent access guide covering gmail threads, replies and labels.",
  "categorySlug": "email",
  "bestFor": "Summarizing an existing mailbox with scoped API access.",
  "unauthenticated": {
    "usefulWithoutAccount": false,
    "publicApiWithoutCredentials": false,
    "summary": "Gmail requires Google OAuth 2.0 user authorization with sensitive email scopes for all mailbox actions. This guide does not establish a useful workflow without account credentials for the covered route.",
    "actions": [],
    "authBoundary": {
      "firstAction": "Google Cloud project OAuth client setup and user approval on the Google consent screen.",
      "detail": "An agent cannot inspect headers, search messages, or draft emails until a human user signs into their Google Account and approves mailbox scopes.",
      "sourceIds": [
        "quickstart",
        "scopes"
      ]
    }
  },
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Google lists its Gmail MCP server as generally available at https://gmailmcp.googleapis.com/mcp/v1. Search for a thread, fetch a chosen message and prepare a reply. The current server can also send, forward, apply labels and change drafts or filters.",
      "sourceIds": [
        "mcp",
        "workspace-mcp",
        "workspace-approvals"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The reviewed Google MCP documentation establishes tools, not an interactive MCP Apps interface. Other implementations need their own review.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "Gmail REST API uses OAuth. Read, metadata, draft/send, and broader modification permissions are distinct; per-project and per-user quotas apply. Check the February 2027 requirements for external AI tools.",
      "sourceIds": [
        "scopes",
        "quota",
        "workspace-tiers",
        "workspace-addendum"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "Google’s official gwscli supports gmail threads, replies and labels. The similarly named gws is maintained separately by the community.",
      "sourceIds": [
        "workspace-cli",
        "gws-cli"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "No reviewed evidence establishes this interface for this product.",
      "sourceIds": []
    }
  ],
  "clientTasks": [
    {
      "client": "chatgpt",
      "question": "Can ChatGPT summarize Gmail and draft a reply?",
      "answer": "Yes. The Gmail plugin can summarize a thread and help with a reply.",
      "setup": "Connect the intended Google mailbox through Gmail in ChatGPT. Name the sender or provide the thread.",
      "limit": "A saved draft changes the mailbox. Ask for a draft in chat if you only want text to review.",
      "prompt": "Find the most recent Gmail thread with [sender] about [topic]. Summarize the open request and draft a reply here without saving or sending it.",
      "sourceIds": [
        "chatgpt-task"
      ]
    },
    {
      "client": "claude",
      "question": "Can Claude search Gmail and send a reply?",
      "answer": "Yes. Claude’s Gmail connector supports searching, drafting and sending messages.",
      "setup": "Connect Gmail in Claude. Review the Gmail tool permissions and choose manual approval where available if you want to review each change.",
      "limit": "The approval flow depends on permission mode, tool settings and any scheduled-task permissions. A saved permission may allow sending without another prompt.",
      "prompt": "Find the thread about [topic] from [sender] in Gmail. Draft a two-paragraph reply in this chat. Do not send it or change the mailbox.",
      "sourceIds": [
        "claude-task"
      ]
    },
    {
      "client": "codex",
      "question": "Can Codex use Gmail from the terminal?",
      "answer": "Yes. Google’s official Workspace CLI supports Codex and includes commands for gmail threads, replies and labels.",
      "setup": "Set up gwscli, authorize the intended Google account and install its agent skills where Codex runs.",
      "limit": "The terminal needs access to the configured CLI. Confirm the active account and allow for interactive prompts before any write.",
      "prompt": "Use gwscli to list the subject and date of my last three Gmail threads from [sender]. Do not fetch bodies or change mail.",
      "sourceIds": [
        "workspace-cli"
      ]
    },
    {
      "client": "gemini",
      "question": "Can Gemini find an earlier Gmail conversation?",
      "answer": "Yes. Connect Google Workspace to search Gmail and summarize matching email.",
      "setup": "Choose Gmail with @ in Gemini and describe the thread by sender, subject or date. Sign in to the account holding the mail and enable History.",
      "limit": "Gemini can miss a later reply or text inside an image. Open the cited messages to check the date before using a deadline.",
      "prompt": "Find Gmail messages from [sender] about [project] since [date]. Identify the newest decision and link the email you used. Do not send anything.",
      "sourceIds": [
        "gemini-ws"
      ]
    }
  ]
}
---

## A first check in Gmail

Ask for the newest unread message from one named sender. Confirm the subject in Gmail and request a draft in chat. A draft in the mailbox is already a write. Sending it has a different effect.

Check the recipients, quoted thread and attachments before any send. A compose-capable grant can do more than save a draft.

## Which connection should I choose?

For a chat, use the client instructions above. For an agent you configure yourself, Google’s [Gmail MCP server](https://developers.google.com/workspace/gmail/api/guides/configure-mcp-server) is generally available. Search for a thread, fetch a chosen message and prepare a reply. The current server can also send, forward, apply labels and change drafts or filters.

For a terminal, start with [Google’s official gwscli](https://developers.google.com/workspace/guides/workspace-cli). If a setup guide says `gws`, it refers to a different CLI. Check the account and enabled commands before relying on an unattended run.

### When will Google ask for approval?

With a personal Google account, authorized reads can run without another confirmation. Some private changes can also run immediately. Shared changes and sends can trigger prompts, and managed accounts follow organization policy. See [Google’s approval rules](https://developers.google.com/workspace/guides/mcp-elicitation).

### What changes on February 1, 2027?

Google’s [published timeline](https://developers.google.com/workspace/guides/quota-usage-tiers) calls for external AI tools accessing Workspace data to use Google’s MCP servers or its official CLI from that date. The [addendum](https://workspace.google.com/terms/ai-tools/) describes an exception for qualifying internal tools certified by a Workspace administrator. Review which route applies before building on REST.

## Start with one read-only task

Our suggested first task is to summarize one message you choose. With an API integration granted `gmail.readonly`, request at most five results using `users.messages.list`, `userId=me`, `maxResults=5`, and a search you specify. The list returns message and thread IDs; retrieve only the selected message with `users.messages.get`. This is a proposed evaluation, not a test we ran. [List messages](https://developers.google.com/workspace/gmail/api/reference/rest/v1/users.messages/list), [Get a message](https://developers.google.com/workspace/gmail/api/reference/rest/v1/users.messages/get).

The permission is mailbox-wide read access; limiting the prompt to one message is an application-level boundary, not an OAuth restriction to that message. To inspect headers only, `messages.get` supports `format=METADATA` with selected `metadataHeaders`. The narrower `gmail.metadata` scope cannot use the `q` search parameter. Choose the route based on the actual information needed. [Get formats and headers](https://developers.google.com/workspace/gmail/api/reference/rest/v1/users.messages/get), [Search parameter restriction](https://developers.google.com/workspace/gmail/api/reference/rest/v1/users.messages/list).

## Choose the smallest useful permission

These shorthand names use the prefix `https://www.googleapis.com/auth/`:

| Scope | What it grants | Practical boundary |
| --- | --- | --- |
| `gmail.metadata` | Message headers and labels | No message body; restricted scope |
| `gmail.readonly` | Read messages and settings | No mailbox changes; restricted scope |
| `gmail.send` | Send mail | Sensitive scope; not inbox-reading access |
| `gmail.compose` | Manage drafts **and send** | Not a draft-only permission; restricted scope |
| `gmail.modify` | Read and change mail, including sending | No immediate permanent deletion that bypasses Trash; restricted scope |

Google reserves the broad `https://mail.google.com/` scope for cases that need permanent deletion bypassing Trash. A product that offers “draft only” while holding compose permission must enforce that boundary in its tools. Public apps requesting sensitive or restricted scopes face verification requirements; storing or transmitting restricted-scope data on servers can require a security assessment. [Gmail scope definitions and verification requirements](https://developers.google.com/workspace/gmail/api/auth/scopes).

## When does consent expire?

For a custom API integration, enable Gmail in a Cloud project, configure OAuth branding/audience/data access, and create the client type appropriate to the application. A connector can supply that developer setup, but the mailbox owner still needs to authorize the right account. Google’s Python quickstart is a testing example, not a complete production authorization design. [API quickstart](https://developers.google.com/workspace/gmail/api/quickstart/python), [OAuth consent configuration](https://developers.google.com/workspace/guides/configure-oauth-consent).

**Internal** audience is for members of the project’s parent Cloud organization. An **External** app in **Testing** is limited to 100 listed test users. With Gmail scopes, those test authorizations expire seven days after consent; offline refresh tokens expire too. The exception for basic identity-only scopes does not cover mailbox access. Publishing an app and completing required verification are separate steps, and Workspace policy can still block authorization. [Audience, testing, and publication rules](https://support.google.com/cloud/answer/15549945).

## Disconnecting is part of the setup

You can inspect an app’s access and revoke it from your Google Account’s linked-app settings. Removing access stops the app from accessing the account; removing a sign-in link is a different control. [Review and remove account access](https://support.google.com/accounts/answer/13533235?hl=en).

A recurring agent must handle lost authorization. Google lists user revocation, six months of refresh-token inactivity, a password change affecting Gmail scopes, and administrator policy among reasons a refresh token can stop working. Renew consent through the account owner when required. [Refresh-token expiration](https://developers.google.com/identity/protocols/oauth2#expiration).

## Related Google Workspace guides

[Google Calendar](/products/google-calendar) · [Google Docs](/products/google-docs) · [Google Drive](/products/google-drive) · [Google Sheets](/products/google-sheets) · [Google Slides](/products/google-slides)
