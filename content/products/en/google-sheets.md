---
{
  "title": "Google Sheets",
  "slug": "google-sheets",
  "vendor": "Google",
  "category": "Spreadsheets",
  "categorySlug": "spreadsheets",
  "order": 35,
  "homepage": "https://sheets.google.com/",
  "aliases": [
    "Sheets",
    "spreadsheets",
    "Google spreadsheet",
    "Google Sheets MCP",
    "spreadsheets.values.get"
  ],
  "summary": "Read and update authorized Google Sheets through the Sheets API or Google’s first-party remote Sheets MCP server in Developer Preview.",
  "scope": "Existing Google accounts with Sheets enabled, the Google Sheets API, and Google’s remote Sheets MCP server. Finding files in Drive and Docs or Slides MCP are separate products. Sheets API scopes apply to a whole spreadsheet file, not a single tab. OAuth consent, Drive file-sharing roles, protected ranges, Workspace administrator policy, and the selected MCP host govern access. Documentation reviewed on 2026-09-09; no account, OAuth, MCP, or spreadsheet operation was live-tested.",
  "bestFor": "Reading a named range from one authorized spreadsheet after a person grants scoped access.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": false,
    "summary": "An owner can share a spreadsheet as Public or Anyone with the link so people can open it without signing in. Searching private Sheets, reading restricted spreadsheets, and writing cells through the API or MCP require an authorized route.",
    "actions": [
      {
        "name": "Open an explicitly public Google Sheet",
        "kind": "browse",
        "accessMethod": "public-web",
        "summary": "Read the spreadsheet the owner has chosen to share without a Google Account sign-in.",
        "entrypoint": "Public or anyone-with-the-link URL supplied by the file owner",
        "inputs": "Shared Sheets URL",
        "outputs": "Published spreadsheet contents at the granted Viewer, Commenter, or Editor role",
        "requirements": "Owner must set Public or Anyone with the link access. Organization policy can restrict external sharing. This is public web access, not a credential-free Sheets API claim.",
        "sourceIds": [
          "share-files"
        ]
      }
    ],
    "authBoundary": {
      "firstAction": "Reading a private spreadsheet or creating, updating values, or inserting dimensions through the API or MCP",
      "detail": "Private Sheets operations need the relevant OAuth grant. A public link does not grant API or MCP access to the rest of the owner's spreadsheets. Drive MCP search does not establish Sheets MCP reads.",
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
      "detail": "Google’s account help describes an interactive browser sign-in. The Sheets API Python quickstart assumes a Google Cloud project and a Google Account, so autonomous account creation is not verified here.",
      "sourceIds": [
        "account",
        "quickstart"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "A person must select the account and approve OAuth access.",
      "detail": "The API route needs a Cloud project, enabled Sheets API, OAuth client, consent configuration, and user authorization. The remote MCP route also needs the Sheets MCP API enabled and an OAuth-capable MCP host. Google announced Sheets MCP as Developer Preview on July 13, 2026 and still lists it on the Developer Preview Program page. Workspace administrators can restrict third-party OAuth clients. Domain-wide delegation is a Workspace administrator grant for service accounts; it does not apply to consumer Google Accounts. Claude custom connectors require an Enterprise, Pro, Max, or Team plan.",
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
      "detail": "Standard Sheets API use is documented as available at no additional cost today, with overage billing planned later in 2026. Google Workspace pricing exists, but no reviewed page establishes that an external agent can complete billing or add users. Treat subscription decisions as human-owned.",
      "sourceIds": [
        "pricing",
        "quota"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Read an authorized range when the token and sharing role allow it; treat value writes and structural changes as a later human-approved step.",
      "detail": "The Sheets API documents spreadsheets.values.get, spreadsheets.get, spreadsheets.create, and value or batch updates. The first-party Sheets MCP preview lists get_values, get_spreadsheet, update_spreadsheet, update_values, update_formulas, and insert_dimension. Write tools require spreadsheets, drive, or drive.file; they do not list spreadsheets.readonly. Drive MCP does not establish Sheets MCP. This is documented capability, not a completed live agent run.",
      "sourceIds": [
        "values-get",
        "spreadsheets-create",
        "concepts",
        "mcp",
        "mcp-get-values",
        "mcp-update-values"
      ]
    }
  ],
  "routes": [
    {
      "name": "Google Sheets API with user OAuth",
      "description": "Build a Google Cloud project and OAuth client, request the smallest Sheets scope, and call REST. A read-only first task can GET /v4/spreadsheets/{spreadsheetId}/values/{range} with spreadsheets.readonly before any write scope is requested.",
      "feature": "connectors",
      "sourceIds": [
        "quickstart",
        "scopes",
        "values-get"
      ]
    },
    {
      "name": "Google remote Sheets MCP — Developer Preview",
      "description": "Enable both Google Sheets API and Sheets MCP API in a Cloud project, configure the documented starter scopes, then connect an OAuth-capable MCP host to https://sheetsmcp.googleapis.com/mcp/v1 over HTTP. Google announced this server as Developer Preview on July 13, 2026 and still lists it on the Developer Preview Program page.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp",
        "mcp-get-values",
        "mcp-update-values",
        "release-notes",
        "preview"
      ]
    },
    {
      "name": "Google Workspace CLI (gws)",
      "description": "The community-maintained gws repository dynamically exposes Google Discovery APIs, including Sheets. It requires a local install and Google OAuth setup; its own README says it is not an officially supported Google product.",
      "feature": "terminal",
      "sourceIds": [
        "gws-cli",
        "gws-context"
      ]
    }
  ],
  "setup": [
    {
      "title": "Choose the spreadsheet, range, and task boundary",
      "actor": "You",
      "detail": "Name the intended Google account, spreadsheet ID from its URL (docs.google.com/spreadsheets/d/SPREADSHEET_ID), and a bounded A1 range such as Sheet1!A1:D20. For the first task, ask the agent to return that range and report spreadsheet ID, range, and row count. Do not include value writes, formula updates, or inserted rows or columns yet. Finding the file in Drive is a separate Drive task."
    },
    {
      "title": "Prepare the selected route",
      "actor": "You + agent",
      "detail": "For the API, create or select a Cloud project, enable Google Sheets API, configure the OAuth consent screen, and create a client of the right application type. For Google’s MCP preview, also enable Sheets MCP API, add the documented starter scopes (drive.readonly, drive.file, spreadsheets.readonly, and spreadsheets), and use a host that supports remote HTTP MCP and OAuth. Claude custom connectors require an Enterprise, Pro, Max, or Team plan. Antigravity is a separately documented host."
    },
    {
      "title": "Treat Sheets MCP as Pre-GA",
      "actor": "You",
      "detail": "The current Sheets MCP setup page documents a Cloud project, APIs, OAuth, and a compatible host. It does not list a separate preview-application form. Google’s Developer Preview Program page still lists the Sheets MCP server among Pre-GA features, and Pre-GA terms can restrict sharing an integration outside your domain or company. Do not treat this route as generally available."
    },
    {
      "title": "Check organization policy, file role, and protected ranges",
      "actor": "Admin",
      "detail": "A Workspace security administrator may need to mark a client Trusted, Limited, Specific Google data, or Blocked. Sheets API scopes apply to the whole spreadsheet file, not one tab. Use protected ranges when a tab or cell range must stay uneditable. Domain-wide delegation for a service account is a super-administrator grant and does not apply to consumer accounts."
    },
    {
      "title": "Review and grant the OAuth scopes",
      "actor": "You",
      "detail": "Select the intended account and inspect the consent screen. For a read-only first API task, the Python quickstart uses spreadsheets.readonly. drive.file is a non-sensitive per-file create and modify scope, not a Sheets-wide grant, and it is still write-capable. spreadsheets is a sensitive Sheets-wide write scope. Request write scopes only for an approved mutation, and check the host’s effective grant."
    },
    {
      "title": "Read one named range",
      "actor": "Agent",
      "detail": "Call spreadsheets.values.get or get_values with the selected spreadsheet ID and A1 range. Report the spreadsheet ID, the returned range, and how many rows came back. Empty trailing rows and columns are omitted. Stop before update_values, update_formulas, insert_dimension, or spreadsheet create. This is the proposed first task, not a live test."
    },
    {
      "title": "Review any create or write",
      "actor": "You + agent",
      "detail": "Before creating a spreadsheet or writing cells, show the exact spreadsheet ID, range, and proposed values or formulas. Sheets batch requests apply atomically. Google recommends a 2 MB maximum payload and notes a 180-second processing timeout. Obtain an explicit human decision before the host executes the change, then read the same range back to verify."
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
      "href": "https://developers.google.com/workspace/sheets/api/quickstart/python",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "scopes",
      "title": "Choose Google Sheets API scopes",
      "href": "https://developers.google.com/workspace/sheets/api/scopes",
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
      "title": "Configure the Sheets MCP server",
      "href": "https://developers.google.com/workspace/sheets/api/guides/configure-mcp-server",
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
      "id": "mcp-get-values",
      "title": "MCP Tools Reference: sheetsmcp.googleapis.com — get_values",
      "href": "https://developers.google.com/workspace/sheets/api/reference/mcp/tools_list/get_values",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "mcp-update-values",
      "title": "MCP Tools Reference: sheetsmcp.googleapis.com — update_values",
      "href": "https://developers.google.com/workspace/sheets/api/reference/mcp/tools_list/update_values",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "release-notes",
      "title": "Google Sheets API release notes",
      "href": "https://developers.google.com/workspace/sheets/release-notes",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "concepts",
      "title": "Google Sheets API Overview",
      "href": "https://developers.google.com/workspace/sheets/api/guides/concepts",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "values-get",
      "title": "Spreadsheets.values: get",
      "href": "https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets.values/get",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "spreadsheets-create",
      "title": "Spreadsheets: create",
      "href": "https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets/create",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "quota",
      "title": "Usage limits",
      "href": "https://developers.google.com/workspace/sheets/api/limits",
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
  "seoTitle": "Can my agent use Google Sheets? MCP, OAuth and ranges",
  "socialTitle": "Can my agent use Google Sheets?",
  "socialDescription": "Read authorized Google Sheets ranges through the API or MCP preview after account authorization. Drive search is a separate product.",
  "description": "Read authorized Google Sheets ranges through the Sheets API or first-party MCP preview, with human approval for value writes and structural changes.",
  "llmSummary": "Google Sheets has a documented REST API and a first-party remote Sheets MCP server announced as Developer Preview on July 13, 2026. A user must authorize OAuth access. Workspace administrators, file-sharing roles, and protected ranges can restrict it. Domain-wide delegation is a Workspace admin grant for service accounts, not a consumer-account route. Sheets API scopes apply to a whole spreadsheet, not one tab. The API supports values.get, create, and updates. Sheets MCP tools are get_values, get_spreadsheet, update_spreadsheet, update_values, update_formulas, and insert_dimension. Drive MCP does not establish Sheets MCP. Google Workspace CLI (gws) is a community implementation. MCP Apps remain unverified. Reviewed 2026-09-09 from documentation; no live test.",
  "audience": "People and agents evaluating Sheets setup, authorization, range reads, and cell updates.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "google-sheets",
    "spreadsheets",
    "products",
    "account-setup",
    "agent-access",
    "oauth",
    "mcp"
  ],
  "updated": "2026-09-09",
  "published": "2026-09-09",
  "canonicalPath": "/products/google-sheets",
  "previewImageAlt": "Can My Agent Use guide to Google Sheets MCP, OAuth, and range reads.",
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Google documents a remote Sheets MCP server at sheetsmcp.googleapis.com/mcp/v1. Release notes dated July 13, 2026 call it Developer Preview, and the Developer Preview Program page still lists it. Tools are get_values, get_spreadsheet, update_spreadsheet, update_values, update_formulas, and insert_dimension. The host, OAuth client, Pre-GA terms, and Workspace policy still matter. Claude custom connectors require Enterprise, Pro, Max, or Team. Sheets MCP does not establish Drive, Docs, or Slides MCP.",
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
      "detail": "The reviewed Google pages establish remote MCP tools and compatible hosts, but do not establish an interactive MCP Apps interface or a Google Sheets app-rendering contract. Do not infer MCP Apps support from MCP support.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "Google’s Sheets API v4 provides documented REST methods for reading and writing values, creating spreadsheets, and batch structural updates at sheets.googleapis.com. OAuth scopes apply to the whole spreadsheet file. Protected ranges and the authenticated user’s file role still bound writes.",
      "sourceIds": [
        "scopes",
        "values-get",
        "spreadsheets-create",
        "concepts"
      ]
    },
    {
      "kind": "cli",
      "status": "community",
      "detail": "The googleworkspace/cli repository documents a dynamically generated gws CLI for Google Workspace APIs, including Sheets. Its README explicitly says it is not an officially supported Google product; its OAuth credentials and local execution remain the operator’s responsibility.",
      "sourceIds": [
        "gws-cli",
        "gws-context"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "Exporting a Sheet through Drive files.export, or opening a synced Drive for desktop folder, is not established here as an agent local-file workspace for Google Sheets. CSV download by a person is not evidence that an agent can operate arbitrary Sheets offline.",
      "sourceIds": []
    }
  ]
}
---

Google Sheets is a good fit for a bounded range read after a person has connected an existing account. The useful first handoff is simple: give the agent one spreadsheet ID and an A1 range such as `Sheet1!A1:D20`, and ask it to report the ID, range, and row count. Stop before writing cells, formulas, or inserting rows. Finding the file in Drive is a [Google Drive](/products/google-drive) task; reading grid values is this product. Related guides: [Google Docs](/products/google-docs), [Google Slides](/products/google-slides), [Gmail](/products/gmail), and [Google Calendar](/products/google-calendar). This guide records documented routes, not a live test.

## Choose the route for the task

| Your task | Documented route | Setup or limit |
| --- | --- | --- |
| Open a file the owner published without sign-in | Public or anyone-with-the-link URL | Organization policy can block it; not API or MCP access |
| Find a Sheet by name | [Google Drive](/products/google-drive) API or Drive MCP | Drive search does not establish Sheets MCP |
| Read a named range | Sheets API `spreadsheets.values.get` or Sheets MCP `get_values` | OAuth; scopes apply to the whole spreadsheet, not one tab |
| Inspect spreadsheet structure | Sheets API `spreadsheets.get` or Sheets MCP `get_spreadsheet` | Separate from cell values |
| Create a spreadsheet | Sheets API `spreadsheets.create` | Write scopes |
| Write cells or formulas | `values.update` / MCP `update_values` or `update_formulas` | Human approval first; protected ranges still apply |
| Insert rows or columns | MCP `insert_dimension` or Sheets batchUpdate | Structural write; not a values read |

These routes are documented in Google’s [Sheets MCP setup](https://developers.google.com/workspace/sheets/api/guides/configure-mcp-server) and [Sheets API overview](https://developers.google.com/workspace/sheets/api/guides/concepts). They do not establish that every agent client can complete every task.

## Account to first useful task

The Sheets API Python quickstart requires a Google Cloud project plus a Google Account. That is an account prerequisite, not proof that an agent can create an account. Treat signup, email or phone verification, recovery setup, and any Workspace domain purchase as human work. [Create a Google Account](https://support.google.com/accounts/answer/27441?hl=en); [Python quickstart](https://developers.google.com/workspace/sheets/api/quickstart/python).

For an API integration, enable the Sheets API in a Cloud project, configure the OAuth consent screen, create a client, and send the person through Google’s authorization screen. The quickstart uses `https://www.googleapis.com/auth/spreadsheets.readonly` and reads `Class Data!A2:E` from a sample spreadsheet. [Python quickstart](https://developers.google.com/workspace/sheets/api/quickstart/python); [Using OAuth 2.0](https://developers.google.com/identity/protocols/oauth2).

The scope is the real data boundary. Google notes that Sheets API scopes apply to a spreadsheet file and cannot be limited to a specific sheet. Use a protected range when a tab must stay uneditable.

| Scope | What it grants | Sensitivity |
| --- | --- | --- |
| `spreadsheets.readonly` | See all Google Sheets spreadsheets | Sensitive |
| `spreadsheets` | See, edit, create, and delete all Google Sheets spreadsheets | Sensitive |
| `drive.file` | Per-file Drive access for files this app uses | Recommended, non-sensitive, write-capable |
| `drive.readonly` | See and download all Drive files | Restricted |
| `drive` | See, edit, create, and delete all Drive files | Restricted |

Asking an agent to “look at one tab” does not turn a spreadsheet-wide grant into a one-tab token. [Choose Google Sheets API scopes](https://developers.google.com/workspace/sheets/api/scopes).

Consumer Google Accounts use user OAuth. A Workspace super administrator can grant a service account [domain-wide authority](https://developers.google.com/identity/protocols/oauth2/service-account) to impersonate users in that domain. That is an administrator grant, not a consumer-account shortcut.

An owner can share a file as Public or Anyone with the link so people can open it without signing in. That is a public web path for a specific URL, not API or MCP access to the rest of the account. [Share files from Google Drive](https://support.google.com/drive/answer/2494822?hl=en).

## Google’s first-party Sheets MCP preview

Google documents a remote Sheets MCP server at `https://sheetsmcp.googleapis.com/mcp/v1`, using HTTP and OAuth 2.0. The setup requires a Cloud project, Google Sheets API, Sheets MCP API, and an MCP host. Its documented starter scopes are `drive.readonly`, `drive.file`, `spreadsheets.readonly`, and `spreadsheets`. For Claude.ai or Claude Desktop, Google’s setup page requires an Enterprise, Pro, Max, or Team plan. Google also documents Antigravity as a host. [Configure the Sheets MCP server](https://developers.google.com/workspace/sheets/api/guides/configure-mcp-server); [Configure the Google Workspace MCP servers](https://developers.google.com/workspace/guides/configure-mcp-servers).

Google announced the Sheets MCP server as Developer Preview on **July 13, 2026**. The Developer Preview Program page still lists it. Treat the route as Pre-GA. [Google Sheets API release notes](https://developers.google.com/workspace/sheets/release-notes); [Developer Preview Program](https://developers.google.com/workspace/preview).

The documented tool list is `get_values`, `get_spreadsheet`, `update_spreadsheet`, `update_values`, `update_formulas`, and `insert_dimension`. `get_values` takes a `spreadsheetId` and A1 or R1C1 `range` and corresponds to `spreadsheets.values.get`. `update_values` requires `spreadsheets`, `drive`, or `drive.file`. Google’s example write prompt inserts a column with `insert_dimension`. Tool existence does not grant write authority. Sheets MCP does not establish Drive, Docs, or Slides MCP. The reviewed sources establish MCP tools, not an interactive MCP Apps surface. [get_values](https://developers.google.com/workspace/sheets/api/reference/mcp/tools_list/get_values); [update_values](https://developers.google.com/workspace/sheets/api/reference/mcp/tools_list/update_values).

Spreadsheet data can contain indirect prompt injection. Start with a bounded range read. A write-capable tool should show the exact proposed mutation and wait for a human decision.

## API actions and human handoffs

The spreadsheet ID comes from the URL `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`. A1 notation names a sheet and cells, for example `Sheet1!A1:B2`. Sheet names with spaces need single quotes. [Google Sheets API Overview](https://developers.google.com/workspace/sheets/api/guides/concepts).

`GET https://sheets.googleapis.com/v4/spreadsheets/{spreadsheetId}/values/{range}` returns a `ValueRange`. Empty trailing rows and columns are omitted. The default render option is `FORMATTED_VALUE`. [Spreadsheets.values: get](https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets.values/get).

`POST https://sheets.googleapis.com/v4/spreadsheets` creates a spreadsheet. Write scopes required: `spreadsheets`, `drive`, or `drive.file`. [Spreadsheets: create](https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets/create).

Each batch request counts as one API request regardless of subrequest count. Requests apply atomically. Google recommends a **2 MB** maximum payload and notes a **180-second** processing timeout. [Usage limits](https://developers.google.com/workspace/sheets/api/limits).

File-sharing roles and protected ranges add boundaries after OAuth. A token with a write-capable scope cannot bypass a Viewer role, a protected range, or a Workspace policy.

## OAuth, admin, and operational limits

An OAuth app in Testing is limited to up to 100 listed test users. Sensitive Sheets scopes face additional verification; restricted Drive scopes can require a security assessment if restricted-scope data is stored on servers. [Manage App Audience](https://support.google.com/cloud/answer/15549945?hl=en); [Control which apps access Google Workspace data](https://support.google.com/a/answer/7281227?hl=en).

As of the current Sheets quota documentation, reads and writes are each **300 requests per minute per project** and **60 per user per project**. HTTP 429 should use truncated exponential backoff. There is no separate daily request cap if those per-minute limits are respected. Standard Sheets API use is currently available at no additional cost; overage billing is planned later in 2026. Sheets MCP counts each listed tool as one read or one write request against those ceilings. Service-account calls count as a single user. [Usage limits](https://developers.google.com/workspace/sheets/api/limits).

A person can review or remove a linked app from Google Account settings. [Manage links between your Google Account & apps from other developers](https://support.google.com/accounts/answer/13533235?hl=en).

## CLI and local-file boundaries

The `gws` repository at reviewed commit `a3768d0e82ad83cca2da97724e46bea4ff0e6dbd` documents a dynamic Google Workspace CLI. Its own README says it is not an officially supported Google product. Attribute this route to the `googleworkspace/cli` maintainers, not to Google Sheets as an official CLI. [Google Workspace CLI](https://github.com/googleworkspace/cli/tree/a3768d0e82ad83cca2da97724e46bea4ff0e6dbd).

CSV export or Drive for desktop sync is not established here as an agent local-file workspace. Keep local-files unverified.

Google Workspace pricing shows paid plans. Those pages do not document an external agent completing checkout. [Compare Flexible Pricing Plan Options](https://workspace.google.com/pricing?hl=en).

## Review boundary

All sources in this record were reviewed on **2026-09-09**. These are documentation-review dates, not feature release dates. The Sheets MCP announcement date in Google’s release notes is July 13, 2026. No Google account was created, no OAuth session was authorized, and no MCP, spreadsheet read, or billing operation was executed for this review. The proposed workflows have not been live-tested.
