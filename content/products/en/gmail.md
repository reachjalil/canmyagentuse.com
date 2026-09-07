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
    "inbox"
  ],
  "summary": "Read an authorized mailbox through the Gmail API. Google’s official remote MCP server is available in Developer Preview.",
  "scope": "Existing Gmail API mailboxes and Google’s remote Gmail MCP server. Google still lists Gmail MCP among Developer Preview Program features. OAuth consent and Workspace administrator controls apply; account provisioning and paid upgrades remain separate.",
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
      "summary": "Choose the account and grant access.",
      "detail": "A custom integration needs a Cloud project, enabled API, OAuth client, and user consent. External testing requires listed test users. The official MCP route additionally needs the Gmail MCP API and an OAuth-capable host. Google still lists Gmail MCP among Developer Preview Program features. Claude custom connectors require an Enterprise, Pro, Max, or Team plan.",
      "sourceIds": [
        "quickstart",
        "audience",
        "mcp",
        "preview"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Paid account upgrades are not assessed.",
      "detail": "This entry covers mailbox access. It does not establish an agent checkout route for Google Workspace or storage upgrades.",
      "sourceIds": []
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Read first; add write access deliberately.",
      "detail": "The API supports mailbox operations under OAuth scopes. gmail.readonly excludes writes; gmail.compose can draft AND send. Google’s current Gmail MCP tool list is create_draft, get_thread, label_message, label_thread, list_drafts, list_labels, search_threads, unlabel_message, and unlabel_thread. No send tool is listed.",
      "sourceIds": [
        "scopes",
        "mcp"
      ]
    }
  ],
  "routes": [
    {
      "name": "Gmail API with user OAuth",
      "description": "Expose only the mailbox operations needed for the task; begin with gmail.readonly for message summaries. Consent and the actual granted token scopes determine access.",
      "feature": "connectors",
      "sourceIds": [
        "quickstart",
        "scopes",
        "oauth"
      ]
    },
    {
      "name": "Google’s remote Gmail MCP — Developer Preview",
      "description": "Enable Gmail API and Gmail MCP API in a Cloud project, then connect an OAuth-capable MCP host to https://gmailmcp.googleapis.com/mcp/v1 over HTTP. Google still lists this server on the Developer Preview Program page. Claude custom connectors require Enterprise, Pro, Max, or Team.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp",
        "preview"
      ]
    },
    {
      "name": "Google Workspace CLI (gws)",
      "description": "The community-maintained gws repository dynamically exposes Google Discovery APIs and documents Gmail helpers. It requires a local install and Google OAuth setup; its own README says it is not an officially supported Google product.",
      "feature": "terminal",
      "sourceIds": [
        "gws-cli",
        "gws-context"
      ]
    }
  ],
  "setup": [
    {
      "title": "Select an existing mailbox",
      "actor": "You",
      "detail": "Confirm the intended Gmail-enabled account. For a managed Workspace account, check whether the organization allows the integration and its requested scopes."
    },
    {
      "title": "Configure the chosen route",
      "actor": "You + agent",
      "detail": "For the API, enable Gmail and create an OAuth client matching the application. Set audience and consent scopes. The official MCP route also needs Gmail MCP API enablement and a host that supports remote HTTP MCP and OAuth. Claude custom connectors require an Enterprise, Pro, Max, or Team plan. Google still lists Gmail MCP as a Developer Preview Program feature."
    },
    {
      "title": "Review and grant access",
      "actor": "You",
      "detail": "Select the right account and inspect the requested permissions. An External app in Testing needs your account in its test-user list; Gmail authorizations and offline refresh tokens expire after seven days in that mode."
    },
    {
      "title": "Try a read-only first task",
      "actor": "Agent",
      "detail": "With gmail.readonly, list at most five messages matching a user-chosen search, then retrieve only a selected message for a summary. Keep draft, label-change, and send tools out of this first task."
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
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "preview",
      "title": "Google Workspace Developer Preview Program",
      "href": "https://developers.google.com/workspace/preview",
      "publisher": "Google",
      "reviewedAt": "2026-09-06"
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
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Gmail? Setup, accounts and actions",
  "socialTitle": "Can my agent use Gmail?",
  "socialDescription": "Read an authorized mailbox through the Gmail API. Google’s official remote MCP server is available in Developer Preview.",
  "description": "Read an authorized mailbox through the Gmail API. Google’s official remote MCP server is available in Developer Preview.",
  "llmSummary": "Read an authorized mailbox through the Gmail API. Google’s official remote Gmail MCP server remains listed as Developer Preview. Current MCP tools cover search, threads, drafts and labels, with no send tool. Claude custom connectors require Enterprise, Pro, Max or Team. Google Workspace CLI (gws) is a community implementation, not an officially supported Google product.",
  "audience": "People and agents evaluating product setup and account access.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "gmail",
    "products",
    "account-setup",
    "agent-access"
  ],
  "updated": "2026-09-06",
  "published": "2026-09-04",
  "canonicalPath": "/products/gmail",
  "previewImageAlt": "Can My Agent Use product guide for Gmail: accounts, setup and actions.",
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
      "detail": "Google documents a remote Gmail MCP server at gmailmcp.googleapis.com/mcp/v1. The Developer Preview Program page still lists it. Current tools are create_draft, get_thread, label_message, label_thread, list_drafts, list_labels, search_threads, unlabel_message and unlabel_thread; no send tool is listed. Claude custom connectors require Enterprise, Pro, Max or Team.",
      "sourceIds": [
        "mcp",
        "preview"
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
      "detail": "Gmail REST API uses OAuth. Read, metadata, draft/send, and broader modification permissions are distinct; per-project and per-user quotas apply.",
      "sourceIds": [
        "scopes",
        "quota"
      ]
    },
    {
      "kind": "cli",
      "status": "community",
      "detail": "The googleworkspace/cli repository documents a dynamically generated gws CLI for Google Workspace APIs, including Gmail helpers. Its README explicitly says it is not an officially supported Google product; its OAuth credentials and local execution remain the operator’s responsibility.",
      "sourceIds": [
        "gws-cli",
        "gws-context"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "No reviewed evidence establishes this interface for this product.",
      "sourceIds": []
    }
  ]
}
---

Related Google Workspace guides: [Google Drive](/products/google-drive) and [Google Calendar](/products/google-calendar).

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

## Connect once; understand when consent expires

For a custom API integration, enable Gmail in a Cloud project, configure OAuth branding/audience/data access, and create the client type appropriate to the application. A connector can supply that developer setup, but the mailbox owner still needs to authorize the right account. Google’s Python quickstart is a testing example, not a complete production authorization design. [API quickstart](https://developers.google.com/workspace/gmail/api/quickstart/python), [OAuth consent configuration](https://developers.google.com/workspace/guides/configure-oauth-consent).

**Internal** audience is for members of the project’s parent Cloud organization. An **External** app in **Testing** is limited to 100 listed test users. With Gmail scopes, those test authorizations expire seven days after consent; offline refresh tokens expire too. The exception for basic identity-only scopes does not cover mailbox access. Publishing an app and completing required verification are separate steps, and Workspace policy can still block authorization. [Audience, testing, and publication rules](https://support.google.com/cloud/answer/15549945).

## Google’s official MCP route is a preview

Google documents a remote server at `https://gmailmcp.googleapis.com/mcp/v1`, using HTTP and OAuth. Its setup enables both Gmail API and Gmail MCP API and lists `gmail.readonly` plus `gmail.compose` consent scopes. The current tool list is `create_draft`, `get_thread`, `label_message`, `label_thread`, `list_drafts`, `list_labels`, `search_threads`, `unlabel_message`, and `unlabel_thread`. There is still no send tool; Google’s example leaves a draft for the user to send in Gmail. The underlying compose scope still permits sending through the API. For Claude.ai or Claude Desktop, Google’s setup page requires an Enterprise, Pro, Max, or Team plan to add a custom connector. [Gmail MCP setup and tool list](https://developers.google.com/workspace/gmail/api/guides/configure-mcp-server).

The current Gmail MCP setup page does not list a separate Developer Preview application form. Google still lists the Gmail MCP server on the Developer Preview Program page, so treat the route as Pre-GA. Program terms restrict making pre-GA applications available outside the domain or company without the specified permission. An “official” label here identifies Google’s implementation; it does not mean general availability or automatic access for every personal Gmail account. [Developer Preview Program](https://developers.google.com/workspace/preview).

Check [MCP tool support](/features/mcp-tools) in your exact agent, its OAuth configuration, and the Gmail tools it actually exposes. This preview establishes MCP tools; it does not establish an interactive MCP Apps interface or the availability of every third-party Gmail connector.

The community-maintained `gws` CLI can call Gmail Discovery APIs after a local install and OAuth setup. Its README says it is not an officially supported Google product. [Google Workspace CLI](https://github.com/googleworkspace/cli/tree/a3768d0e82ad83cca2da97724e46bea4ff0e6dbd).

## Plan for limits before running a recurring agent

Google changed Gmail quotas on May 1, 2026. The published limits for the new regime are **1,200,000 quota units per project per minute** and **6,000 per user per project per minute**. Projects that used the API during November 2025–April 2026 retain their prior quotas, so inspect your project’s actual limits. Requests consume different amounts: listing messages costs 5 units, retrieving a message 20, and sending 100. MCP has a separately documented query-cost table. [Current API and MCP limits](https://developers.google.com/workspace/gmail/api/reference/quota).

For a recurring summary, keep the query small and use bounded retries with backoff when rate-limited. Google also documents an 80-million-unit daily project threshold and future billing changes; this guide does not treat quota access as proof of autonomous purchasing or a storage upgrade. Check the current quota page before estimating costs. [Quota errors and billing notice](https://developers.google.com/workspace/gmail/api/reference/quota).

## Disconnecting is part of the setup

You can inspect an app’s access and revoke it from your Google Account’s linked-app settings. Removing access stops the app from accessing the account; removing a sign-in link is a different control. [Review and remove account access](https://support.google.com/accounts/answer/13533235?hl=en).

A recurring agent must handle lost authorization. Google lists user revocation, six months of refresh-token inactivity, a password change affecting Gmail scopes, and administrator policy among reasons a refresh token can stop working. Renew consent through the account owner when required. [Refresh-token expiration](https://developers.google.com/identity/protocols/oauth2#expiration).
