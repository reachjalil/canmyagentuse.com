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
  "scope": "Existing Gmail API mailboxes and Google’s remote Gmail MCP server. Google still lists Gmail MCP among Developer Preview Program features. OAuth consent and Workspace administrator controls apply; account provisioning and paid upgrades remain separate. Domain-wide delegation is a Workspace administrator grant for service accounts, not a consumer-account route. Drive, Docs, Sheets, Slides, and Calendar MCP are separate products. Documentation reviewed on 2026-09-09; no mailbox, OAuth, MCP, or send operation was live-tested.",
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
      "detail": "A custom integration needs a Cloud project, enabled API, OAuth client, and user consent. External testing requires listed test users. The official MCP route additionally needs the Gmail MCP API and an OAuth-capable host. Google still lists Gmail MCP among Developer Preview Program features. Domain-wide delegation is a Workspace super-administrator grant for service accounts; it does not apply to consumer Google Accounts. Claude custom connectors require an Enterprise, Pro, Max, or Team plan. Antigravity is a separately documented host.",
      "sourceIds": [
        "quickstart",
        "audience",
        "mcp",
        "preview",
        "service-account",
        "admin-controls"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Agent checkout for Google Workspace or extra storage is not verified.",
      "detail": "Standard Gmail API use is documented with quota units and a later-2026 overage billing notice. Google Workspace pricing exists, but no reviewed page establishes that an external agent can complete billing, add users, or buy storage. Treat subscription decisions as human-owned.",
      "sourceIds": [
        "pricing",
        "quota"
      ]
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
      "description": "Enable Gmail API and Gmail MCP API in a Cloud project, then connect an OAuth-capable MCP host to https://gmailmcp.googleapis.com/mcp/v1 over HTTP. Google still lists this server on the Developer Preview Program page. Claude custom connectors require Enterprise, Pro, Max, or Team. Antigravity is a separately documented host.",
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
      "detail": "Confirm the intended Gmail-enabled account. For a managed Workspace account, check whether the organization allows the integration and its requested scopes. Consumer accounts use user OAuth; domain-wide delegation is not a consumer-account route."
    },
    {
      "title": "Configure the chosen route",
      "actor": "You + agent",
      "detail": "For the API, enable Gmail and create an OAuth client matching the application. Set audience and consent scopes. The official MCP route also needs Gmail MCP API enablement and a host that supports remote HTTP MCP and OAuth. Claude custom connectors require an Enterprise, Pro, Max, or Team plan. Antigravity is a separately documented host. Google still lists Gmail MCP as a Developer Preview Program feature."
    },
    {
      "title": "Treat Gmail MCP as Pre-GA",
      "actor": "You",
      "detail": "The current Gmail MCP setup page documents a Cloud project, APIs, OAuth, and a compatible host. It does not list a separate preview-application form. Google’s Developer Preview Program page still lists the Gmail MCP server among Pre-GA features, and Pre-GA terms can restrict sharing an integration outside your domain or company. Do not treat this route as generally available."
    },
    {
      "title": "Check organization policy",
      "actor": "Admin",
      "detail": "A Workspace security administrator may need to mark a client Trusted, Limited, Specific Google data, or Blocked. Restricting a service can revoke existing tokens."
    },
    {
      "title": "Review and grant access",
      "actor": "You",
      "detail": "Select the right account and inspect the requested permissions. An External app in Testing needs your account in its test-user list; Gmail authorizations and offline refresh tokens expire after seven days in that mode. gmail.compose can draft and send even when the MCP tool list has no send tool."
    },
    {
      "title": "Try a read-only first task",
      "actor": "Agent",
      "detail": "With gmail.readonly, list at most five messages matching a user-chosen search, then retrieve only a selected message for a summary. Keep draft, label-change, and send tools out of this first task. This is the proposed first task, not a live test."
    },
    {
      "title": "Review any draft, label, or send",
      "actor": "You + agent",
      "detail": "Before creating a draft or changing labels, show the recipients, subject, and intended labels. Obtain an explicit human decision before send. Google’s MCP example leaves a draft for the person to send in Gmail."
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
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "preview",
      "title": "Google Workspace Developer Preview Program",
      "href": "https://developers.google.com/workspace/preview",
      "publisher": "Google",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "workspace-mcp",
      "title": "Configure the Google Workspace MCP servers",
      "href": "https://developers.google.com/workspace/guides/configure-mcp-servers",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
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
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Gmail? Setup, accounts and actions",
  "socialTitle": "Can my agent use Gmail?",
  "socialDescription": "Read an authorized mailbox through the Gmail API. Google’s official remote MCP server is available in Developer Preview.",
  "description": "Read an authorized mailbox through the Gmail API. Google’s official remote MCP server is available in Developer Preview.",
  "llmSummary": "Read an authorized mailbox through the Gmail API. Google’s official remote Gmail MCP server remains listed as Developer Preview. Current MCP tools cover search, threads, drafts and labels, with no send tool; the documented compose starter scope can still send through the API. Claude custom connectors require Enterprise, Pro, Max or Team; Antigravity is a separately documented host. Domain-wide delegation is a Workspace admin grant for service accounts, not a consumer-account route. Google Workspace CLI (gws) is a community implementation, not an officially supported Google product. MCP Apps remain unverified. Drive, Docs, Sheets, Slides, and Calendar MCP are separate products. Reviewed 2026-09-09 from documentation; no live test.",
  "audience": "People and agents evaluating product setup and account access.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "gmail",
    "products",
    "account-setup",
    "agent-access"
  ],
  "updated": "2026-09-09",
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
      "detail": "Google documents a remote Gmail MCP server at gmailmcp.googleapis.com/mcp/v1. The Developer Preview Program page still lists it. Current tools are create_draft, get_thread, label_message, label_thread, list_drafts, list_labels, search_threads, unlabel_message and unlabel_thread; no send tool is listed. Claude custom connectors require Enterprise, Pro, Max or Team. Antigravity is a separately documented host. Gmail MCP does not establish Drive, Docs, Sheets, Slides, or Calendar MCP.",
      "sourceIds": [
        "mcp",
        "preview",
        "workspace-mcp"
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

Related Google Workspace guides: [Google Drive](/products/google-drive), [Google Calendar](/products/google-calendar), [Google Docs](/products/google-docs), [Google Sheets](/products/google-sheets), and [Google Slides](/products/google-slides). Gmail MCP does not establish those servers.

## Choose the route for the task

| Your task | Documented route | Setup or limit |
| --- | --- | --- |
| Summarize one chosen message | Gmail API `users.messages.list` then `get`, or MCP `search_threads` / `get_thread` | `gmail.readonly`; mailbox-wide grant |
| Create a draft for a person to send | Gmail API drafts or MCP `create_draft` | MCP lists no send tool; `gmail.compose` can still send through the API |
| Send mail | Gmail API send with `gmail.send` or `gmail.compose` | Human approval; not in the current MCP tool list |
| Change labels | MCP `label_message` / `label_thread` or Gmail API | Write-capable scope |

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

Google documents a remote server at `https://gmailmcp.googleapis.com/mcp/v1`, using HTTP and OAuth. Its setup enables both Gmail API and Gmail MCP API and lists `gmail.readonly` plus `gmail.compose` consent scopes. The current tool list is `create_draft`, `get_thread`, `label_message`, `label_thread`, `list_drafts`, `list_labels`, `search_threads`, `unlabel_message`, and `unlabel_thread`. There is still no send tool; Google’s example leaves a draft for the user to send in Gmail. The underlying compose scope still permits sending through the API. For Claude.ai or Claude Desktop, Google’s setup page requires an Enterprise, Pro, Max, or Team plan to add a custom connector. Google also documents Antigravity as a host, with a separate OAuth redirect. [Gmail MCP setup and tool list](https://developers.google.com/workspace/gmail/api/guides/configure-mcp-server); [Configure the Google Workspace MCP servers](https://developers.google.com/workspace/guides/configure-mcp-servers).

The current Gmail MCP setup page does not list a separate Developer Preview application form. Google still lists the Gmail MCP server on the Developer Preview Program page, so treat the route as Pre-GA. Program terms restrict making pre-GA applications available outside the domain or company without the specified permission. An “official” label here identifies Google’s implementation; it does not mean general availability or automatic access for every personal Gmail account. [Developer Preview Program](https://developers.google.com/workspace/preview).

Check [MCP tool support](/features/mcp-tools) in your exact agent, its OAuth configuration, and the Gmail tools it actually exposes. This preview establishes MCP tools; it does not establish an interactive MCP Apps interface or the availability of every third-party Gmail connector.

The community-maintained `gws` CLI can call Gmail Discovery APIs after a local install and OAuth setup. Its README says it is not an officially supported Google product. [Google Workspace CLI](https://github.com/googleworkspace/cli/tree/a3768d0e82ad83cca2da97724e46bea4ff0e6dbd).

## Plan for limits before running a recurring agent

Google changed Gmail quotas on May 1, 2026. The published limits for the new regime are **1,200,000 quota units per project per minute** and **6,000 per user per project per minute**. Projects that used the API during November 2025–April 2026 retain their prior quotas, so inspect your project’s actual limits. Requests consume different amounts: listing messages costs 5 units, retrieving a message 20, and sending 100. MCP has a separately documented query-cost table. [Current API and MCP limits](https://developers.google.com/workspace/gmail/api/reference/quota).

For a recurring summary, keep the query small and use bounded retries with backoff when rate-limited. Google also documents an 80-million-unit daily project threshold and future billing changes; this guide does not treat quota access as proof of autonomous purchasing or a storage upgrade. Check the current quota page before estimating costs. [Quota errors and billing notice](https://developers.google.com/workspace/gmail/api/reference/quota).

## Disconnecting is part of the setup

You can inspect an app’s access and revoke it from your Google Account’s linked-app settings. Removing access stops the app from accessing the account; removing a sign-in link is a different control. [Review and remove account access](https://support.google.com/accounts/answer/13533235?hl=en).

A recurring agent must handle lost authorization. Google lists user revocation, six months of refresh-token inactivity, a password change affecting Gmail scopes, and administrator policy among reasons a refresh token can stop working. Renew consent through the account owner when required. [Refresh-token expiration](https://developers.google.com/identity/protocols/oauth2#expiration).

Consumer Google Accounts use user OAuth. A Workspace super administrator can grant a service account [domain-wide authority](https://developers.google.com/identity/protocols/oauth2/service-account) to impersonate users in that domain. That is an administrator grant, not a consumer-account shortcut, and it does not establish that Gmail MCP uses service-account OAuth. Workspace pricing shows paid plans; those pages do not document an external agent completing checkout. [Compare Flexible Pricing Plan Options](https://workspace.google.com/pricing?hl=en).

## Review boundary

All sources in this record were opened or read on the `reviewedAt` date shown for that source. Editorial updates on **2026-09-09** add related Docs, Sheets, and Slides guides, Antigravity as a documented host, domain-wide delegation as a Workspace-only grant, and a purchase row sourced to quota and pricing pages. No Gmail account was created, no OAuth session was authorized, and no MCP, mailbox, or send operation was executed for this review. The proposed workflows have not been live-tested.
