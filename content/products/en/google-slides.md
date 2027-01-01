---
{
  "title": "Google Slides",
  "slug": "google-slides",
  "vendor": "Google",
  "category": "Presentations",
  "categorySlug": "presentations",
  "order": 36,
  "homepage": "https://slides.google.com/",
  "aliases": [
    "Slides",
    "presentations",
    "Google presentation",
    "Google Slides MCP",
    "presentations.get"
  ],
  "summary": "Read and update authorized Google Slides through the Slides API or Google’s first-party remote Slides MCP server in Developer Preview.",
  "scope": "Existing Google accounts with Slides enabled, the Google Slides API, and Google’s remote Slides MCP server. Finding files in Drive and Docs or Sheets MCP are separate products. Embedded Sheets charts can require Sheets scopes in addition to Slides scopes. OAuth consent, Drive file-sharing roles, Workspace administrator policy, and the selected MCP host govern access. Documentation reviewed on 2026-09-09; no account, OAuth, MCP, or presentation operation was live-tested.",
  "bestFor": "Reading one named presentation after a person grants scoped access, then considering a later human-approved batch update.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": false,
    "summary": "An owner can share a presentation as Public or Anyone with the link so people can open it without signing in. Searching private Slides, reading restricted presentations, and creating or updating through the API or MCP require an authorized route.",
    "actions": [
      {
        "name": "Open an explicitly public Google Slides presentation",
        "kind": "browse",
        "accessMethod": "public-web",
        "summary": "Read the presentation the owner has chosen to share without a Google Account sign-in.",
        "entrypoint": "Public or anyone-with-the-link URL supplied by the file owner",
        "inputs": "Shared Slides URL",
        "outputs": "Published presentation contents at the granted Viewer, Commenter, or Editor role",
        "requirements": "Owner must set Public or Anyone with the link access. Organization policy can restrict external sharing. This is public web access, not a credential-free Slides API claim.",
        "sourceIds": [
          "share-files"
        ]
      }
    ],
    "authBoundary": {
      "firstAction": "Reading a private presentation or creating, copying, or updating through the API or MCP",
      "detail": "Private Slides operations need the relevant OAuth grant. A public link does not grant API or MCP access to the rest of the owner's presentations. Drive MCP search does not establish Slides MCP reads.",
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
      "detail": "Google’s account help describes an interactive browser sign-in. The Slides API Python quickstart assumes a Google Cloud project and a Google Account, so autonomous account creation is not verified here.",
      "sourceIds": [
        "account",
        "quickstart"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "A person must select the account and approve OAuth access.",
      "detail": "The API route needs a Cloud project, enabled Slides API, OAuth client, consent configuration, and user authorization. The remote MCP route also needs the Slides MCP API enabled and an OAuth-capable MCP host. Google announced Slides MCP as Developer Preview on July 13, 2026 and still lists it on the Developer Preview Program page. Workspace administrators can restrict third-party OAuth clients. Domain-wide delegation is a Workspace administrator grant for service accounts; it does not apply to consumer Google Accounts. Claude custom connectors require an Enterprise, Pro, Max, or Team plan.",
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
      "detail": "Standard Slides API use is documented as available at no additional cost today, with overage billing planned later in 2026. Google Workspace pricing exists, but no reviewed page establishes that an external agent can complete billing or add users. Treat subscription decisions as human-owned.",
      "sourceIds": [
        "pricing",
        "quota"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Read an authorized presentation when the token and sharing role allow it; treat creates, copies, and batch updates as a later human-approved step.",
      "detail": "The Slides API documents presentations.get, presentations.create, and presentations.batchUpdate. Copying uses Drive files.copy, not the Slides API. The first-party Slides MCP preview lists read_presentation and update_presentation. update_presentation requires presentations, drive, or drive.file and is annotated as destructive. Drive MCP does not establish Slides MCP. This is documented capability, not a completed live agent run.",
      "sourceIds": [
        "presentations-get",
        "manage-presentations",
        "mcp",
        "mcp-read",
        "mcp-update"
      ]
    }
  ],
  "routes": [
    {
      "name": "Google Slides API with user OAuth",
      "description": "Build a Google Cloud project and OAuth client, request the smallest Slides scope, and call REST. A read-only first task can GET /v1/presentations/{presentationId} with presentations.readonly before any write scope is requested.",
      "feature": "connectors",
      "sourceIds": [
        "quickstart",
        "scopes",
        "presentations-get"
      ]
    },
    {
      "name": "Google remote Slides MCP — Developer Preview",
      "description": "Enable both Google Slides API and Slides MCP API in a Cloud project, configure the documented starter scopes, then connect an OAuth-capable MCP host to https://slidesmcp.googleapis.com/mcp/v1 over HTTP. Google announced this server as Developer Preview on July 13, 2026 and still lists it on the Developer Preview Program page.",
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
      "description": "The community-maintained gws repository dynamically exposes Google Discovery APIs, including Slides. It requires a local install and Google OAuth setup; its own README says it is not an officially supported Google product.",
      "feature": "terminal",
      "sourceIds": [
        "gws-cli",
        "gws-context"
      ]
    }
  ],
  "setup": [
    {
      "title": "Choose the presentation and task boundary",
      "actor": "You",
      "detail": "Name the intended Google account and one presentation ID from its URL (docs.google.com/presentation/d/presentationId). For the first task, ask the agent to retrieve that presentation and report its ID, title, and slide count. Do not include create, copy, duplicate, or batch updates yet. Finding the file in Drive is a separate Drive task."
    },
    {
      "title": "Prepare the selected route",
      "actor": "You + agent",
      "detail": "For the API, create or select a Cloud project, enable Google Slides API, configure the OAuth consent screen, and create a client of the right application type. For Google’s MCP preview, also enable Slides MCP API, add the documented starter scopes (drive.readonly, drive.file, presentations.readonly, and presentations), and use a host that supports remote HTTP MCP and OAuth. Claude custom connectors require an Enterprise, Pro, Max, or Team plan. Antigravity is a separately documented host."
    },
    {
      "title": "Treat Slides MCP as Pre-GA",
      "actor": "You",
      "detail": "The current Slides MCP setup page documents a Cloud project, APIs, OAuth, and a compatible host. It does not list a separate preview-application form. Google’s Developer Preview Program page still lists the Slides MCP server among Pre-GA features, and Pre-GA terms can restrict sharing an integration outside your domain or company. Do not treat this route as generally available."
    },
    {
      "title": "Check organization policy and file role",
      "actor": "Admin",
      "detail": "A Workspace security administrator may need to mark a client Trusted, Limited, Specific Google data, or Blocked. Separately check the file role: Viewer, Commenter, Editor, or Owner. Embedded Sheets charts can need Sheets scopes in addition to Slides scopes. Domain-wide delegation for a service account is a super-administrator grant and does not apply to consumer accounts."
    },
    {
      "title": "Review and grant the OAuth scopes",
      "actor": "You",
      "detail": "Select the intended account and inspect the consent screen. For a read-only first API task, the Python quickstart uses presentations.readonly. drive.file is a non-sensitive per-file create and modify scope, not a Slides-wide grant, and it is still write-capable. presentations is a sensitive Slides-wide write scope. Request write scopes only for an approved mutation, and check the host’s effective grant."
    },
    {
      "title": "Read one named presentation",
      "actor": "Agent",
      "detail": "Call presentations.get or read_presentation with the selected presentation ID. Report the presentation ID, title if present, and number of slides. Stop before create, copy, duplicateObject, deleteObject, or other batchUpdate requests. This is the proposed first task, not a live test."
    },
    {
      "title": "Review any create, copy, or update",
      "actor": "You + agent",
      "detail": "presentations.create lands in Drive root; placing the file in a folder requires Drive. Copying uses Drive files.copy. update_presentation / batchUpdate applies requests atomically and is annotated as destructive on the MCP tool page. Obtain an explicit human decision before the host executes the change, then get the presentation again to verify slide count or intended text."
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
      "id": "quickstart",
      "title": "Python quickstart",
      "href": "https://developers.google.com/workspace/slides/api/quickstart/python",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "scopes",
      "title": "Choose Google Slides API scopes",
      "href": "https://developers.google.com/workspace/slides/api/scopes",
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
      "title": "Configure the Slides MCP server",
      "href": "https://developers.google.com/workspace/slides/api/guides/configure-mcp-server",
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
      "title": "MCP Tools Reference: slidesmcp.googleapis.com — read_presentation",
      "href": "https://developers.google.com/workspace/slides/api/reference/mcp/tools_list/read_presentation",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "mcp-update",
      "title": "MCP Tools Reference: slidesmcp.googleapis.com — update_presentation",
      "href": "https://developers.google.com/workspace/slides/api/reference/mcp/tools_list/update_presentation",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "release-notes",
      "title": "Google Slides API release notes",
      "href": "https://developers.google.com/workspace/slides/release-notes",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "overview",
      "title": "Introduction to the Google Slides API",
      "href": "https://developers.google.com/workspace/slides/api/guides/overview",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "presentations-get",
      "title": "Presentations: get",
      "href": "https://developers.google.com/workspace/slides/api/reference/rest/v1/presentations/get",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "manage-presentations",
      "title": "Create and manage presentations",
      "href": "https://developers.google.com/workspace/slides/api/guides/presentations",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "quota",
      "title": "Usage limits",
      "href": "https://developers.google.com/workspace/slides/api/limits",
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
  "seoTitle": "Can my agent use Google Slides? MCP, OAuth and decks",
  "socialTitle": "Can my agent use Google Slides?",
  "socialDescription": "Read authorized Google Slides through the API or MCP preview after account authorization. Drive search is a separate product.",
  "description": "Read authorized Google Slides through the Slides API or first-party MCP preview, with human approval for creates and batch updates.",
  "llmSummary": "Google Slides has a documented REST API and a first-party remote Slides MCP server announced as Developer Preview on July 13, 2026. A user must authorize OAuth access. Workspace administrators and file-sharing roles can restrict it. Domain-wide delegation is a Workspace admin grant for service accounts, not a consumer-account route. Embedded Sheets charts can require Sheets scopes. The API supports get, create, and batchUpdate; copying uses Drive files.copy. Slides MCP tools are read_presentation and update_presentation; the update tool is annotated as destructive. Drive MCP does not establish Slides MCP. Google Workspace CLI (gws) is a community implementation. MCP Apps remain unverified. Reviewed 2026-09-09 from documentation; no live test.",
  "audience": "People and agents evaluating Slides setup, authorization, presentation reads, and batch updates.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "google-slides",
    "presentations",
    "products",
    "account-setup",
    "agent-access",
    "oauth",
    "mcp"
  ],
  "updated": "2026-09-09",
  "published": "2026-09-09",
  "canonicalPath": "/products/google-slides",
  "previewImageAlt": "Can My Agent Use guide to Google Slides MCP, OAuth, and presentation reads.",
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Google documents a remote Slides MCP server at slidesmcp.googleapis.com/mcp/v1. Release notes dated July 13, 2026 call it Developer Preview, and the Developer Preview Program page still lists it. Tools are read_presentation and update_presentation. The update tool is annotated as destructive. The host, OAuth client, Pre-GA terms, and Workspace policy still matter. Claude custom connectors require Enterprise, Pro, Max, or Team. Slides MCP does not establish Drive, Docs, or Sheets MCP.",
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
      "detail": "The reviewed Google pages establish remote MCP tools and compatible hosts, but do not establish an interactive MCP Apps interface or a Google Slides app-rendering contract. Do not infer MCP Apps support from MCP support.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "Google’s Slides API provides documented REST methods for presentations.get, presentations.create, and presentations.batchUpdate at slides.googleapis.com. Copying a presentation uses Drive files.copy. OAuth scopes and the authenticated user’s file role determine the effective boundary. Embedded Sheets charts can require Sheets scopes.",
      "sourceIds": [
        "scopes",
        "presentations-get",
        "manage-presentations",
        "overview"
      ]
    },
    {
      "kind": "cli",
      "status": "community",
      "detail": "The googleworkspace/cli repository documents a dynamically generated gws CLI for Google Workspace APIs, including Slides. Its README explicitly says it is not an officially supported Google product; its OAuth credentials and local execution remain the operator’s responsibility.",
      "sourceIds": [
        "gws-cli",
        "gws-context"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "Exporting a presentation through Drive files.export, or opening a synced Drive for desktop folder, is not established here as an agent local-file workspace for Google Slides. A CLI credential file is not evidence that an agent can operate arbitrary Slides offline.",
      "sourceIds": []
    }
  ]
}
---

Google Slides is a good fit for a bounded presentation read after a person has connected an existing account. The useful first handoff is simple: give the agent one presentation ID from the URL and ask it to report the ID, title, and slide count. Stop before create, copy, duplicate, or batch updates. Finding the file in Drive is a [Google Drive](/products/google-drive) task; reading slide structure is this product. Related guides: [Google Docs](/products/google-docs), [Google Sheets](/products/google-sheets), [Gmail](/products/gmail), and [Google Calendar](/products/google-calendar). This guide records documented routes, not a live test.

## Choose the route for the task

| Your task | Documented route | Setup or limit |
| --- | --- | --- |
| Open a file the owner published without sign-in | Public or anyone-with-the-link URL | Organization policy can block it; not API or MCP access |
| Find a deck by name | [Google Drive](/products/google-drive) API or Drive MCP | Drive search does not establish Slides MCP |
| Read one authorized presentation | Slides API `presentations.get` or Slides MCP `read_presentation` | OAuth; file role still applies |
| Create a blank presentation | Slides API `presentations.create` | Lands in Drive root |
| Copy an existing presentation | Drive `files.copy` | Not a Slides API method |
| Add slides, text, or charts | Slides API `presentations.batchUpdate` or Slides MCP `update_presentation` | Write scopes; atomic batch; MCP update is annotated as destructive |
| Embed or refresh a Sheets chart | Batch update plus Sheets scopes | Slides MCP does not establish Sheets MCP |

These routes are documented in Google’s [Slides MCP setup](https://developers.google.com/workspace/slides/api/guides/configure-mcp-server) and [create and manage presentations](https://developers.google.com/workspace/slides/api/guides/presentations) pages. They do not establish that every agent client can complete every task.

## Account to first useful task

The Slides API Python quickstart requires a Google Cloud project plus a Google Account. That is an account prerequisite, not proof that an agent can create an account. Treat signup, email or phone verification, recovery setup, and any Workspace domain purchase as human work. [Create a Google Account](https://support.google.com/accounts/answer/27441?hl=en); [Python quickstart](https://developers.google.com/workspace/slides/api/quickstart/python).

For an API integration, enable the Slides API in a Cloud project, configure the OAuth consent screen, create a client, and send the person through Google’s authorization screen. The quickstart uses `https://www.googleapis.com/auth/presentations.readonly` and prints the number of slides in a sample presentation. [Python quickstart](https://developers.google.com/workspace/slides/api/quickstart/python); [Using OAuth 2.0](https://developers.google.com/identity/protocols/oauth2).

The scope is the real data boundary:

| Scope | What it grants | Sensitivity |
| --- | --- | --- |
| `presentations.readonly` | See all Google Slides presentations | Sensitive |
| `presentations` | See, edit, create, and delete all Google Slides presentations | Sensitive |
| `spreadsheets.readonly` / `spreadsheets` | Sheets access for embedded charts | Sensitive |
| `drive.file` | Per-file Drive access for files this app uses | Recommended, non-sensitive, write-capable |
| `drive.readonly` / `drive` | Drive-wide access | Restricted |

Asking an agent to “look at one deck” does not turn a Slides-wide grant into a one-presentation token. [Choose Google Slides API scopes](https://developers.google.com/workspace/slides/api/scopes).

Consumer Google Accounts use user OAuth. A Workspace super administrator can grant a service account [domain-wide authority](https://developers.google.com/identity/protocols/oauth2/service-account) to impersonate users in that domain. That is an administrator grant, not a consumer-account shortcut.

An owner can share a file as Public or Anyone with the link so people can open it without signing in. That is a public web path for a specific URL, not API or MCP access to the rest of the account. [Share files from Google Drive](https://support.google.com/drive/answer/2494822?hl=en).

## Google’s first-party Slides MCP preview

Google documents a remote Slides MCP server at `https://slidesmcp.googleapis.com/mcp/v1`, using HTTP and OAuth 2.0. The setup requires a Cloud project, Google Slides API, Slides MCP API, and an MCP host. Its documented starter scopes are `drive.readonly`, `drive.file`, `presentations.readonly`, and `presentations`. For Claude.ai or Claude Desktop, Google’s setup page requires an Enterprise, Pro, Max, or Team plan. Google also documents Antigravity as a host. [Configure the Slides MCP server](https://developers.google.com/workspace/slides/api/guides/configure-mcp-server); [Configure the Google Workspace MCP servers](https://developers.google.com/workspace/guides/configure-mcp-servers).

Google announced the Slides MCP server as Developer Preview on **July 13, 2026**. The Developer Preview Program page still lists it. Treat the route as Pre-GA. [Google Slides API release notes](https://developers.google.com/workspace/slides/release-notes); [Developer Preview Program](https://developers.google.com/workspace/preview).

The documented tool list is two tools: `read_presentation` and `update_presentation`. `read_presentation` takes a `presentationId` and corresponds to `presentations.get`. `update_presentation` accepts a `presentations.batchUpdate` request list, requires `presentations`, `drive`, or `drive.file`, and is annotated with a destructive hint. Google’s example write prompt duplicates a slide. Tool existence does not grant write authority. Slides MCP does not establish Drive, Docs, or Sheets MCP. The reviewed sources establish MCP tools, not an interactive MCP Apps surface. [read_presentation](https://developers.google.com/workspace/slides/api/reference/mcp/tools_list/read_presentation); [update_presentation](https://developers.google.com/workspace/slides/api/reference/mcp/tools_list/update_presentation).

Presentation data can contain indirect prompt injection. Start with one named read. A write-capable tool should show the exact proposed mutation and wait for a human decision.

## API actions and human handoffs

The presentation ID comes from `https://docs.google.com/presentation/d/presentationId/edit` and matches the Drive file ID. A presentation contains pages (masters, layouts, slides, notes) and page elements (shapes, images, tables, Sheets charts). [Introduction](https://developers.google.com/workspace/slides/api/guides/overview).

`GET https://slides.googleapis.com/v1/presentations/{presentationId}` returns the latest version. Comments on `presentations.get` are a separate Developer Preview (`commentsViewMode`). [Presentations: get](https://developers.google.com/workspace/slides/api/reference/rest/v1/presentations/get).

Creating a presentation uses `presentations.create` with a title. The new file is saved to the user’s Drive root; placing it in a folder requires Drive `files.update` or creating the file through Drive with MIME type `application/vnd.google-apps.presentation`. Copying uses Drive `files.copy`. [Create and manage presentations](https://developers.google.com/workspace/slides/api/guides/presentations).

`presentations.batchUpdate` applies a list of requests atomically. Object IDs are unique within a presentation but can change after UI copy-paste, so Google recommends not storing them as long-term identifiers. Thumbnail reads use a separate, more expensive quota. [Introduction](https://developers.google.com/workspace/slides/api/guides/overview); [Usage limits](https://developers.google.com/workspace/slides/api/limits).

File-sharing roles add a second boundary after OAuth. A token with a write-capable scope cannot bypass a Viewer role or a Workspace policy. [Share files from Google Drive](https://support.google.com/drive/answer/2494822?hl=en).

## OAuth, admin, and operational limits

An OAuth app in Testing is limited to up to 100 listed test users. Sensitive Slides scopes face additional verification; restricted Drive scopes can require a security assessment if restricted-scope data is stored on servers. [Manage App Audience](https://support.google.com/cloud/answer/15549945?hl=en); [Control which apps access Google Workspace data](https://support.google.com/a/answer/7281227?hl=en).

As of the current Slides quota documentation, ordinary reads are **3,000 requests per minute per project** and **600 per user per project**. Expensive reads (`presentations.pages.getThumbnail`) are **300 per minute per project** and **60 per user per project**. Writes are **600 per minute per project** and **60 per user per project**. HTTP 429 should use truncated exponential backoff. Standard Slides API use is currently available at no additional cost; overage billing is planned later in 2026. Service-account calls count as a single user. The Slides MCP quota table was not listed on the reviewed Slides limits page; do not apply Docs or Sheets MCP unit costs unchanged. [Usage limits](https://developers.google.com/workspace/slides/api/limits).

A person can review or remove a linked app from Google Account settings. [Manage links between your Google Account & apps from other developers](https://support.google.com/accounts/answer/13533235?hl=en).

## CLI and local-file boundaries

The `gws` repository at reviewed commit `a3768d0e82ad83cca2da97724e46bea4ff0e6dbd` documents a dynamic Google Workspace CLI. Its own README says it is not an officially supported Google product. Attribute this route to the `googleworkspace/cli` maintainers, not to Google Slides as an official CLI. [Google Workspace CLI](https://github.com/googleworkspace/cli/tree/a3768d0e82ad83cca2da97724e46bea4ff0e6dbd).

Exporting a presentation through Drive, or relying on Drive for desktop sync, is not established here as an agent local-file workspace. Keep local-files unverified.

Google Workspace pricing shows paid plans. Those pages do not document an external agent completing checkout. [Compare Flexible Pricing Plan Options](https://workspace.google.com/pricing?hl=en).

## Review boundary

All sources in this record were reviewed on **2026-09-09**. These are documentation-review dates, not feature release dates. The Slides MCP announcement date in Google’s release notes is July 13, 2026. No Google account was created, no OAuth session was authorized, and no MCP, presentation read, or billing operation was executed for this review. The proposed workflows have not been live-tested.
