---
{
  "title": "Google Docs",
  "slug": "google-docs",
  "vendor": "Google",
  "category": "Documents",
  "categorySlug": "documents",
  "order": 34,
  "homepage": "https://docs.google.com/",
  "aliases": [
    "Docs",
    "Google documents",
    "word processor",
    "Google Docs MCP",
    "documents.get"
  ],
  "summary": "Read and update authorized Google Docs through the Docs API or Google’s first-party remote Docs MCP server in Developer Preview.",
  "scope": "Existing Google accounts with Docs enabled, the Google Docs API, and Google’s remote Docs MCP server. Finding files in Drive, exporting Office formats, and Sheets or Slides MCP are separate products. OAuth consent, Drive file-sharing roles, Workspace administrator policy, and the selected MCP host govern access. Documentation reviewed on 2026-09-09; no account, OAuth, MCP, or document operation was live-tested.",
  "bestFor": "Reading one named document after a person grants scoped access, then considering a later human-approved batch update.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": false,
    "summary": "An owner can share a document as Public or Anyone with the link so people can open it without signing in. Searching private Docs, reading restricted documents, and creating or updating through the API or MCP require an authorized route.",
    "actions": [
      {
        "name": "Open an explicitly public Google Doc",
        "kind": "browse",
        "accessMethod": "public-web",
        "summary": "Read the document the owner has chosen to share without a Google Account sign-in.",
        "entrypoint": "Public or anyone-with-the-link URL supplied by the file owner",
        "inputs": "Shared Docs URL",
        "outputs": "Published document contents at the granted Viewer, Commenter, or Editor role",
        "requirements": "Owner must set Public or Anyone with the link access. Organization policy can restrict external sharing. This is public web access, not a credential-free Docs API claim.",
        "sourceIds": [
          "share-files"
        ]
      }
    ],
    "authBoundary": {
      "firstAction": "Reading a private document or creating, copying, or updating through the API or MCP",
      "detail": "Private Docs operations need the relevant OAuth grant. A public link does not grant API or MCP access to the rest of the owner's documents. Drive MCP search does not establish Docs MCP reads.",
      "sourceIds": [
        "oauth",
        "quickstart",
        "share-files",
        "mcp"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "Create or select the Google account first.",
      "detail": "Google’s account help and Docs getting-started page describe an interactive browser sign-in at docs.google.com. The Docs API Python quickstart assumes a Google Cloud project and a Google Account, so autonomous account creation is not verified here.",
      "sourceIds": [
        "account",
        "docs-start",
        "quickstart"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "A person must select the account and approve OAuth access.",
      "detail": "The API route needs a Cloud project, enabled Docs API, OAuth client, consent configuration, and user authorization. The remote MCP route also needs the Docs MCP API enabled and an OAuth-capable MCP host. Google announced Docs MCP as Developer Preview on July 13, 2026 and still lists it on the Developer Preview Program page. Workspace administrators can restrict third-party OAuth clients. Domain-wide delegation is a Workspace administrator grant for service accounts; it does not apply to consumer Google Accounts. Claude custom connectors require an Enterprise, Pro, Max, or Team plan.",
      "sourceIds": [
        "quickstart",
        "oauth",
        "admin-controls",
        "service-account",
        "mcp",
        "preview",
        "audience"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Agent checkout for Google Workspace is not verified.",
      "detail": "Standard Docs API use is documented as available at no additional cost today, with overage billing planned later in 2026. Google Workspace pricing exists, but no reviewed page establishes that an external agent can complete billing or add users. Treat subscription decisions as human-owned.",
      "sourceIds": [
        "pricing",
        "quota"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Read an authorized document when the token and sharing role allow it; treat creates and batch updates as a later human-approved step.",
      "detail": "The Docs API documents documents.get, documents.create, and documents.batchUpdate. Copying uses Drive files.copy, not the Docs API. The first-party Docs MCP preview lists read_doc and update_doc. update_doc requires documents, drive, or drive.file; it does not list documents.readonly. Drive MCP does not establish Docs MCP. This is documented capability, not a completed live agent run.",
      "sourceIds": [
        "documents-get",
        "documents-create",
        "manage-documents",
        "mcp",
        "mcp-read",
        "mcp-update"
      ]
    }
  ],
  "routes": [
    {
      "name": "Google Docs API with user OAuth",
      "description": "Build a Google Cloud project and OAuth client, request the smallest Docs scope, and call REST. A read-only first task can GET /v1/documents/{documentId} with documents.readonly before any write scope is requested.",
      "feature": "connectors",
      "sourceIds": [
        "quickstart",
        "scopes",
        "documents-get"
      ]
    },
    {
      "name": "Google remote Docs MCP — Developer Preview",
      "description": "Enable both Google Docs API and Docs MCP API in a Cloud project, configure the documented starter scopes, then connect an OAuth-capable MCP host to https://docsmcp.googleapis.com/mcp/v1 over HTTP. Google announced this server as Developer Preview on July 13, 2026 and still lists it on the Developer Preview Program page.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp",
        "mcp-read",
        "mcp-update",
        "release-notes",
        "preview"
      ]
    },
    {
      "name": "Google Workspace CLI (gws)",
      "description": "The community-maintained gws repository dynamically exposes Google Discovery APIs, including Docs. It requires a local install and Google OAuth setup; its own README says it is not an officially supported Google product.",
      "feature": "terminal",
      "sourceIds": [
        "gws-cli",
        "gws-context"
      ]
    }
  ],
  "setup": [
    {
      "title": "Choose the document and task boundary",
      "actor": "You",
      "detail": "Name the intended Google account and one document ID from its URL (docs.google.com/document/d/DOCUMENT_ID). For the first task, ask the agent to retrieve that document and report its ID and title. Do not include create, copy, or batch updates yet. Finding the file in Drive is a separate Drive task."
    },
    {
      "title": "Prepare the selected route",
      "actor": "You + agent",
      "detail": "For the API, create or select a Cloud project, enable Google Docs API, configure the OAuth consent screen, and create a client of the right application type. For Google’s MCP preview, also enable Docs MCP API, add the documented starter scopes (drive.readonly, drive.file, documents.readonly, and documents), and use a host that supports remote HTTP MCP and OAuth. Claude custom connectors require an Enterprise, Pro, Max, or Team plan. Antigravity is a separately documented host."
    },
    {
      "title": "Treat Docs MCP as Pre-GA",
      "actor": "You",
      "detail": "The current Docs MCP setup page documents a Cloud project, APIs, OAuth, and a compatible host. It does not list a separate preview-application form. Google’s Developer Preview Program page still lists the Docs MCP server among Pre-GA features, and Pre-GA terms can restrict sharing an integration outside your domain or company. Do not treat this route as generally available."
    },
    {
      "title": "Check organization policy and file role",
      "actor": "Admin",
      "detail": "A Workspace security administrator may need to mark a client Trusted, Limited, Specific Google data, or Blocked. Separately check the file role: Viewer, Commenter, Editor, or Owner. Domain-wide delegation for a service account is a super-administrator grant and does not apply to consumer accounts."
    },
    {
      "title": "Review and grant the OAuth scopes",
      "actor": "You",
      "detail": "Select the intended account and inspect the consent screen. For a read-only first API task, the Python quickstart uses documents.readonly. drive.file is a non-sensitive per-file create and modify scope, not a Docs-wide grant, and it is still write-capable. documents is a sensitive Docs-wide write scope. Request write scopes only for an approved mutation, and check the host’s effective grant."
    },
    {
      "title": "Read one named document",
      "actor": "Agent",
      "detail": "Call documents.get or read_doc with the selected document ID. Report the document ID and title. If includeTabsContent is unset, the body fields describe the first tab. Stop before create, copy, or batchUpdate. This is the proposed first task, not a live test."
    },
    {
      "title": "Review any create, copy, or update",
      "actor": "You + agent",
      "detail": "documents.create ignores supplied body content and creates a blank document in the user’s Drive root. Copying uses Drive files.copy and does not copy published documents. update_doc / batchUpdate applies requests atomically; if any request is invalid, none apply. Obtain an explicit human decision before the host executes the change, then get the document again to verify the title or intended text."
    },
    {
      "title": "Revoke unused access",
      "actor": "You + agent",
      "detail": "Remove the linked app from Google Account settings or revoke the OAuth grant. In a Workspace domain, an administrator can revoke or block app access. Revocation prevents further access; it does not by itself prove that a third-party service deleted data it already copied."
    }
  ],
  "sources": [
    {
      "id": "account",
      "title": "Create a Google Account",
      "href": "https://support.google.com/accounts/answer/27441?hl=en",
      "publisher": "Google Account Help",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "docs-start",
      "title": "How to use Google Docs",
      "href": "https://support.google.com/docs/answer/7068618?hl=en",
      "publisher": "Google Docs Editors Help",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "quickstart",
      "title": "Python quickstart",
      "href": "https://developers.google.com/workspace/docs/api/quickstart/python",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "scopes",
      "title": "Choose Google Docs API scopes",
      "href": "https://developers.google.com/workspace/docs/api/auth",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "oauth",
      "title": "Using OAuth 2.0 to Access Google APIs",
      "href": "https://developers.google.com/identity/protocols/oauth2",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "consent",
      "title": "Configure OAuth consent and choose scopes",
      "href": "https://developers.google.com/workspace/guides/configure-oauth-consent",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "preview",
      "title": "Google Workspace Developer Preview Program",
      "href": "https://developers.google.com/workspace/preview",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "audience",
      "title": "Manage App Audience",
      "href": "https://support.google.com/cloud/answer/15549945?hl=en",
      "publisher": "Google Cloud Platform Help",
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
      "id": "service-account",
      "title": "Using OAuth 2.0 for Server to Server Applications",
      "href": "https://developers.google.com/identity/protocols/oauth2/service-account",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "share-files",
      "title": "Share files from Google Drive",
      "href": "https://support.google.com/drive/answer/2494822?hl=en",
      "publisher": "Google Drive Help",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "mcp",
      "title": "Configure the Docs MCP server",
      "href": "https://developers.google.com/workspace/docs/api/guides/configure-mcp-server",
      "publisher": "Google for Developers",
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
      "id": "mcp-read",
      "title": "MCP Tools Reference: docsmcp.googleapis.com — read_doc",
      "href": "https://developers.google.com/workspace/docs/api/reference/mcp/tools_list/read_doc",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "mcp-update",
      "title": "MCP Tools Reference: docsmcp.googleapis.com — update_doc",
      "href": "https://developers.google.com/workspace/docs/api/reference/mcp/tools_list/update_doc",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "release-notes",
      "title": "Google Docs API release notes",
      "href": "https://developers.google.com/workspace/docs/release-notes",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "documents-get",
      "title": "Documents: get",
      "href": "https://developers.google.com/workspace/docs/api/reference/rest/v1/documents/get",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "documents-create",
      "title": "Documents: create",
      "href": "https://developers.google.com/workspace/docs/api/reference/rest/v1/documents/create",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "manage-documents",
      "title": "Create and manage documents",
      "href": "https://developers.google.com/workspace/docs/api/how-tos/documents",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "quota",
      "title": "Usage limits",
      "href": "https://developers.google.com/workspace/docs/api/limits",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "revoke",
      "title": "Manage links between your Google Account & apps from other developers",
      "href": "https://support.google.com/accounts/answer/13533235?hl=en",
      "publisher": "Google Account Help",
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
      "id": "gws-cli",
      "title": "Google Workspace CLI",
      "href": "https://github.com/googleworkspace/cli/tree/a3768d0e82ad83cca2da97724e46bea4ff0e6dbd",
      "publisher": "googleworkspace/cli maintainers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "gws-context",
      "title": "Google Workspace CLI Context",
      "href": "https://github.com/googleworkspace/cli/blob/a3768d0e82ad83cca2da97724e46bea4ff0e6dbd/CONTEXT.md",
      "publisher": "googleworkspace/cli maintainers",
      "reviewedAt": "2026-09-09"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Google Docs? MCP, OAuth and documents",
  "socialTitle": "Can my agent use Google Docs?",
  "socialDescription": "Read authorized Google Docs through the API or MCP preview after account authorization. Drive search is a separate product.",
  "description": "Read authorized Google Docs through the Docs API or first-party MCP preview, with human approval for creates and batch updates.",
  "llmSummary": "Google Docs has a documented REST API and a first-party remote Docs MCP server announced as Developer Preview on July 13, 2026. A user must authorize OAuth access. Workspace administrators and file-sharing roles can restrict it. Domain-wide delegation is a Workspace admin grant for service accounts, not a consumer-account route. The API supports get, create, and batchUpdate; copying uses Drive files.copy. Docs MCP tools are read_doc and update_doc. Drive MCP does not establish Docs MCP. Google Workspace CLI (gws) is a community implementation and not an officially supported Google product. MCP Apps remain unverified. Reviewed 2026-09-09 from documentation; no live test.",
  "audience": "People and agents evaluating Docs setup, authorization, document reads, and batch updates.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "google-docs",
    "documents",
    "products",
    "account-setup",
    "agent-access",
    "oauth",
    "mcp"
  ],
  "updated": "2026-09-09",
  "published": "2026-09-09",
  "canonicalPath": "/products/google-docs",
  "previewImageAlt": "Can My Agent Use guide to Google Docs MCP, OAuth, and document reads.",
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Google documents a remote Docs MCP server at docsmcp.googleapis.com/mcp/v1. Release notes dated July 13, 2026 call it Developer Preview, and the Developer Preview Program page still lists it. Tools are read_doc and update_doc. The host, OAuth client, Pre-GA terms, and Workspace policy still matter. Claude custom connectors require Enterprise, Pro, Max, or Team. Docs MCP does not establish Drive, Sheets, or Slides MCP.",
      "sourceIds": [
        "mcp",
        "release-notes",
        "preview",
        "workspace-mcp"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The reviewed Google pages establish remote MCP tools and compatible hosts, but do not establish an interactive MCP Apps interface or a Google Docs app-rendering contract. Do not infer MCP Apps support from MCP support.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "Google’s Docs API provides documented REST methods for documents.get, documents.create, and documents.batchUpdate at docs.googleapis.com. Copying a document uses Drive files.copy. OAuth scopes and the authenticated user’s file role determine the effective boundary.",
      "sourceIds": [
        "scopes",
        "documents-get",
        "documents-create",
        "manage-documents"
      ]
    },
    {
      "kind": "cli",
      "status": "community",
      "detail": "The googleworkspace/cli repository documents a dynamically generated gws CLI for Google Workspace APIs, including Docs. Its README explicitly says it is not an officially supported Google product; its OAuth credentials and local execution remain the operator’s responsibility.",
      "sourceIds": [
        "gws-cli",
        "gws-context"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "Exporting a Doc through Drive files.export, or opening a synced Drive for desktop folder, is not established here as an agent local-file workspace for Google Docs. A CLI credential file is not evidence that an agent can operate arbitrary Docs offline.",
      "sourceIds": []
    }
  ]
}
---

Google Docs is a good fit for a bounded document read after a person has connected an existing account. The useful first handoff is simple: give the agent one document ID from the URL and ask it to report the ID and title. Stop before create, copy, or batch updates. Finding the file in Drive is a [Google Drive](/products/google-drive) task; reading document structure is this product. Related guides: [Google Sheets](/products/google-sheets), [Google Slides](/products/google-slides), [Gmail](/products/gmail), and [Google Calendar](/products/google-calendar). This guide records documented routes, not a live test.

## Choose the route for the task

| Your task | Documented route | Setup or limit |
| --- | --- | --- |
| Open a file the owner published without sign-in | Public or anyone-with-the-link URL | Organization policy can block it; not API or MCP access |
| Find a Doc by name | [Google Drive](/products/google-drive) API or Drive MCP | Drive search does not establish Docs MCP |
| Read one authorized document | Docs API `documents.get` or Docs MCP `read_doc` | OAuth; file role still applies |
| Create a blank Doc | Docs API `documents.create` | Lands in Drive root; content in the create body is ignored |
| Copy an existing Doc | Drive `files.copy` | Not a Docs API method; published documents cannot be copied this way |
| Insert text or change structure | Docs API `documents.batchUpdate` or Docs MCP `update_doc` | Write scopes; atomic batch; human approval first |

These routes are documented in Google’s [Docs MCP setup](https://developers.google.com/workspace/docs/api/guides/configure-mcp-server) and [create and manage documents](https://developers.google.com/workspace/docs/api/how-tos/documents) pages. They do not establish that every agent client can complete every task.

## Account to first useful task

Google’s Docs help describes creating a document in a browser at docs.google.com. The Docs API Python quickstart requires a Google Cloud project plus a Google Account. That is an account prerequisite, not proof that an agent can create an account. Treat signup, email or phone verification, recovery setup, and any Workspace domain purchase as human work. [Create a Google Account](https://support.google.com/accounts/answer/27441?hl=en); [How to use Google Docs](https://support.google.com/docs/answer/7068618?hl=en); [Python quickstart](https://developers.google.com/workspace/docs/api/quickstart/python).

For an API integration, enable the Docs API in a Cloud project, configure the OAuth consent screen, create a client, and send the person through Google’s authorization screen. Google’s quickstart calls its simplified flow appropriate for testing. OAuth provides the access token and, when the application asks for offline access, a refresh token; the person chooses the account and accepts the requested scopes. [Python quickstart](https://developers.google.com/workspace/docs/api/quickstart/python); [Using OAuth 2.0](https://developers.google.com/identity/protocols/oauth2).

The scope is the real data boundary:

| Scope | What it grants | Sensitivity |
| --- | --- | --- |
| `documents.readonly` | See all Google Docs documents | Sensitive |
| `documents` | See, edit, create, and delete all Google Docs documents | Sensitive |
| `drive.file` | Per-file Drive access for files this app uses | Recommended, non-sensitive, write-capable |
| `drive.readonly` | See and download all Drive files | Restricted |
| `drive` | See, edit, create, and delete all Drive files | Restricted |

The Python quickstart uses `https://www.googleapis.com/auth/documents.readonly` to print a sample document title. Asking an agent to “look at one Doc” does not turn a Docs-wide grant into a one-document token. A host should enforce the smaller task in its tool arguments and display the actual granted scopes. [Choose Google Docs API scopes](https://developers.google.com/workspace/docs/api/auth).

Consumer Google Accounts use user OAuth. A Workspace super administrator can grant a service account [domain-wide authority](https://developers.google.com/identity/protocols/oauth2/service-account) to impersonate users in that domain. That is an administrator grant, not a consumer-account shortcut, and it does not establish that Docs MCP uses service-account OAuth.

An owner can share a file as Public or Anyone with the link so people can open it without signing in. That is a public web path for a specific URL, not API or MCP access to the rest of the account. [Share files from Google Drive](https://support.google.com/drive/answer/2494822?hl=en).

## Google’s first-party Docs MCP preview

Google documents a remote Docs MCP server at `https://docsmcp.googleapis.com/mcp/v1`, using HTTP and OAuth 2.0. The setup requires a Cloud project, Google Docs API, Docs MCP API, and an MCP host. Its documented starter scopes are `drive.readonly`, `drive.file`, `documents.readonly`, and `documents`. The last two include a write-capable Docs-wide scope. For Claude.ai or Claude Desktop, Google’s setup page requires an Enterprise, Pro, Max, or Team plan to add a custom connector. Google also documents Antigravity as a host, with a separate OAuth redirect. [Configure the Docs MCP server](https://developers.google.com/workspace/docs/api/guides/configure-mcp-server); [Configure the Google Workspace MCP servers](https://developers.google.com/workspace/guides/configure-mcp-servers).

Google announced the Docs MCP server as Developer Preview on **July 13, 2026**. The Developer Preview Program page still lists it. Treat the route as Pre-GA. Program terms can restrict sharing a Pre-GA integration outside the domain or company. [Google Docs API release notes](https://developers.google.com/workspace/docs/release-notes); [Developer Preview Program](https://developers.google.com/workspace/preview).

The documented tool list is two tools: `read_doc` and `update_doc`. `read_doc` takes a `documentId` (the same ID as a Drive file ID) and corresponds to `documents.get`. `update_doc` accepts a `documents.batchUpdate` request list and requires `documents`, `drive`, or `drive.file`. Tool existence does not grant write authority if the host only received a read-only token. Docs MCP does not establish Drive, Sheets, or Slides MCP. The reviewed sources establish MCP tools, not an interactive MCP Apps surface. [read_doc](https://developers.google.com/workspace/docs/api/reference/mcp/tools_list/read_doc); [update_doc](https://developers.google.com/workspace/docs/api/reference/mcp/tools_list/update_doc).

Google warns that document data can contain indirect prompt injection. The setup guidance recommends trusted tools, caution with untrusted documents, screening prompts and responses, and reviewing every action. For this reason, the first task should read one named document. A write-capable tool should show the exact proposed mutation and wait for a human decision.

## API actions and human handoffs

`GET https://docs.googleapis.com/v1/documents/{documentId}` returns the latest version of the document. If `includeTabsContent` is false or unset, the `body` fields describe the first tab and `tabs` is empty. Comments on `documents.get` are a separate Developer Preview (`commentsViewMode`). [Documents: get](https://developers.google.com/workspace/docs/api/reference/rest/v1/documents/get).

`POST https://docs.googleapis.com/v1/documents` creates a blank document using the requested title. Other fields in the create body, including supplied content, are ignored. The new file is saved to the user’s Drive root; placing it in a folder requires a later Drive `files.update` or creating the file through Drive with MIME type `application/vnd.google-apps.document`. [Documents: create](https://developers.google.com/workspace/docs/api/reference/rest/v1/documents/create); [Create and manage documents](https://developers.google.com/workspace/docs/api/how-tos/documents).

Copying uses Drive `files.copy`. Google says you cannot use that method to copy a published document. [Create and manage documents](https://developers.google.com/workspace/docs/api/how-tos/documents).

`documents.batchUpdate` applies a list of requests atomically: if any request is invalid, none apply. `update_doc` documents the same contract and lists operations such as `insertText`, `replaceAllText`, `deleteContentRange`, table edits, and comment or suggestion requests. Treat deletion and suggestion acceptance as later, explicitly approved writes.

File-sharing roles add a second boundary after OAuth. A token with a write-capable scope cannot bypass a Viewer role or a Workspace policy. [Share files from Google Drive](https://support.google.com/drive/answer/2494822?hl=en).

## OAuth, admin, and operational limits

An OAuth app in Testing is limited to up to 100 listed test users. Sensitive Docs scopes face additional verification; restricted Drive scopes can require a security assessment if restricted-scope data is stored on servers. In a Workspace domain, administrators can set app access to Trusted, Limited, Specific Google data, or Blocked. [Manage App Audience](https://support.google.com/cloud/answer/15549945?hl=en); [Control which apps access Google Workspace data](https://support.google.com/a/answer/7281227?hl=en); [Configure OAuth consent](https://developers.google.com/workspace/guides/configure-oauth-consent).

As of the current Docs quota documentation, API reads are **3,000 requests per minute per project** and **300 per user per project**. Writes are **600 per minute per project** and **60 per user per project**. HTTP 429 should use truncated exponential backoff. Standard Docs API use is currently available at no additional cost; overage billing is planned later in 2026. Docs MCP counts `read_doc` as one read request and `update_doc` as one write request against the same ceilings. Service-account calls count as a single user. [Usage limits](https://developers.google.com/workspace/docs/api/limits).

A person can review or remove a linked app from Google Account settings. Removal stops future access; data already copied by the app may require a separate deletion request. [Manage links between your Google Account & apps from other developers](https://support.google.com/accounts/answer/13533235?hl=en).

## CLI and local-file boundaries

The `gws` repository at reviewed commit `a3768d0e82ad83cca2da97724e46bea4ff0e6dbd` documents a dynamic Google Workspace CLI that reads Google Discovery documents at runtime. Its own README says it is not an officially supported Google product. Attribute this route to the `googleworkspace/cli` maintainers, not to Google Docs as an official CLI. [Google Workspace CLI](https://github.com/googleworkspace/cli/tree/a3768d0e82ad83cca2da97724e46bea4ff0e6dbd).

Exporting a Google Doc through Drive, or relying on Drive for desktop sync, is not established here as an agent local-file workspace. Keep local-files unverified.

Google Workspace pricing shows paid plans. Those pages do not document an external agent completing checkout. Record “not verified” for subscribe/billing. [Compare Flexible Pricing Plan Options](https://workspace.google.com/pricing?hl=en).

## Review boundary

All sources in this record were reviewed on **2026-09-09**. These are documentation-review dates, not feature release dates. The Docs MCP announcement date in Google’s release notes is July 13, 2026. No Google account was created, no OAuth session was authorized, and no MCP, document read, or billing operation was executed for this review. The proposed workflows have not been live-tested.
