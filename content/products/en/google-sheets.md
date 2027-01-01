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
    "spreadsheets.values.get",
    "gwscli sheets"
  ],
  "summary": "Read one Google Sheets range with an agent, then review a proposed update. Google offers an MCP server and CLI for cells, formulas and rows.",
  "scope": "Google Sheets access through Google’s generally available MCP server, the official gwscli and the REST API. Individual app connections can expose a smaller set of actions.",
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
      "summary": "Choose the Google account and approve access.",
      "detail": "Authorize the connection to the account holding the data. Managed accounts can require an administrator to allow the app and its scopes. For your own MCP connection, enable the Sheets API and its MCP service, configure OAuth and check support for Google’s approval prompts. For terminal use, Google provides gwscli.",
      "sourceIds": [
        "quickstart",
        "oauth",
        "admin-controls",
        "service-account",
        "mcp",
        "audience",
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
      "summary": "Read cell values and sheet details.",
      "detail": "Read cell values and sheet details. Write tools can append or clear cells, change formulas, insert rows and apply several updates at once. Ask for the proposed cell addresses, old values and replacements. A range in a prompt does not restrict an OAuth grant to those cells.",
      "sourceIds": [
        "values-get",
        "spreadsheets-create",
        "concepts",
        "mcp",
        "mcp-get-values",
        "mcp-update-values",
        "workspace-mcp",
        "workspace-approvals",
        "workspace-cli"
      ]
    }
  ],
  "routes": [
    {
      "name": "Google Sheets API with user OAuth",
      "description": "Build a Google Cloud project and OAuth client, request the smallest Sheets scope, and call REST. A read-only first task can GET /v4/spreadsheets/{spreadsheetId}/values/{range} with spreadsheets.readonly before any write scope is requested. Check Google’s February 2027 access rules for external agents before choosing a direct REST integration.",
      "feature": "connectors",
      "sourceIds": [
        "quickstart",
        "scopes",
        "values-get",
        "workspace-tiers",
        "workspace-addendum"
      ]
    },
    {
      "name": "Google Sheets MCP",
      "description": "Connect an OAuth-capable MCP client to https://sheetsmcp.googleapis.com/mcp/v1. Use a client that handles form elicitation for approval prompts. The limited /mcp/v1self fallback can still require approval.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp",
        "workspace-mcp",
        "workspace-approvals"
      ]
    },
    {
      "name": "Official Google Workspace CLI",
      "description": "Use gwscli from a configured terminal for cell ranges, formulas and sheet structure. Enable the required project services, authorize the intended account and inspect what is available before allowing changes.",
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
      "title": "Choose the spreadsheet, range, and task boundary",
      "actor": "You",
      "detail": "Name the intended Google account, spreadsheet ID from its URL (docs.google.com/spreadsheets/d/SPREADSHEET_ID), and a bounded A1 range such as Sheet1!A1:D20. For the first task, ask the agent to return that range and report spreadsheet ID, range, and row count. Do not include value writes, formula updates, or inserted rows or columns yet. Finding the file in Drive is a separate Drive task."
    },
    {
      "title": "Choose one connection",
      "actor": "You + agent",
      "detail": "In a connected app, start with its own setup flow. For direct MCP or CLI access, configure a Cloud project, enable the listed Sheets services and set up OAuth."
    },
    {
      "title": "Check how approvals work",
      "actor": "You",
      "detail": "Use an MCP client that can display Google’s approval forms or the interactive gwscli. A saved approval or workspace rule can affect whether you get a prompt."
    },
    {
      "title": "Check organization policy, file role, and protected ranges",
      "actor": "Admin",
      "detail": "A Workspace security administrator may need to mark a client Trusted, Limited, Specific Google data, or Blocked. Sheets API scopes apply to the whole spreadsheet file, not one tab. Use protected ranges when a tab or cell range must stay uneditable. Domain-wide delegation for a service account is a super-administrator grant and does not apply to consumer accounts."
    },
    {
      "title": "Review and grant the OAuth scopes",
      "actor": "You",
      "detail": "Sign in with the intended account. Review the access requested for this task. A narrow example in chat does not narrow a broad permission grant."
    },
    {
      "title": "Check one result",
      "actor": "Agent",
      "detail": "Give the spreadsheet link, tab and range, for example Budget!B2:B8. Ask for the values and their total without writing. Check how blank cells and currencies were handled."
    },
    {
      "title": "Review changes",
      "actor": "You + agent",
      "detail": "Ask for the proposed cell addresses, old values and replacements. A range in a prompt does not restrict an OAuth grant to those cells."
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
      "title": "Google Drive, Docs, Sheets and Slides in ChatGPT",
      "href": "https://help.openai.com/en/articles/10929079-google-drive-app-and-setup-in-chatgpt",
      "publisher": "OpenAI",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "claude-task",
      "title": "Google Workspace connectors in Claude",
      "href": "https://support.claude.com/en/articles/10166901-use-google-workspace-connectors",
      "publisher": "Anthropic",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Google Sheets MCP and CLI · Read cells and update formulas",
  "socialTitle": "Google Sheets MCP and CLI · Read cells and update formulas",
  "socialDescription": "Read one Google Sheets range with an agent, then review a proposed update. Google offers an MCP server and CLI for cells, formulas and rows.",
  "description": "Read one Google Sheets range with an agent, then review a proposed update. Google offers an MCP server and CLI for cells, formulas and rows.",
  "llmSummary": "Read one Google Sheets range with an agent, then review a proposed update. Google offers an MCP server and CLI for cells, formulas and rows. Read cell values and sheet details. Write tools can append or clear cells, change formulas, insert rows and apply several updates at once. Ask for the proposed cell addresses, old values and replacements. A range in a prompt does not restrict an OAuth grant to those cells. The Google Workspace CLI (gwscli) is official. The older gws is community maintained. Check the Workspace AI Tools Addendum for external agent access from February 1, 2027. Documentation review only. See the sourced ChatGPT, Claude and Codex examples for setup and limits.",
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
    "mcp",
    "gwscli",
    "chatgpt",
    "claude",
    "codex"
  ],
  "updated": "2027-01-01",
  "published": "2026-09-09",
  "canonicalPath": "/products/google-sheets",
  "previewImageAlt": "Google Sheets agent access guide covering cell ranges, formulas and sheet structure.",
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Google lists its Sheets MCP server as generally available at https://sheetsmcp.googleapis.com/mcp/v1. Read cell values and sheet details. Write tools can append or clear cells, change formulas, insert rows and apply several updates at once.",
      "sourceIds": [
        "mcp",
        "workspace-mcp",
        "workspace-approvals"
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
      "detail": "Google’s Sheets API v4 provides documented REST methods for reading and writing values, creating spreadsheets, and batch structural updates at sheets.googleapis.com. OAuth scopes apply to the whole spreadsheet file. Protected ranges and the authenticated user’s file role still bound writes. Check the February 2027 requirements for external AI tools.",
      "sourceIds": [
        "scopes",
        "values-get",
        "spreadsheets-create",
        "concepts",
        "workspace-tiers",
        "workspace-addendum"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "Google’s official gwscli supports cell ranges, formulas and sheet structure. The similarly named gws is maintained separately by the community.",
      "sourceIds": [
        "workspace-cli",
        "gws-cli"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "Exporting a Sheet through Drive files.export, or opening a synced Drive for desktop folder, is not established here as an agent local-file workspace for Google Sheets. CSV download by a person is not evidence that an agent can operate arbitrary Sheets offline.",
      "sourceIds": []
    }
  ],
  "clientTasks": [
    {
      "client": "chatgpt",
      "question": "Can ChatGPT read a Google Sheet?",
      "answer": "Yes. Sheets actions run through the Google Drive app. Use a spreadsheet link and the exact tab and range.",
      "setup": "Connect Google Drive in ChatGPT using the Google account that can open the file.",
      "limit": "A request for one range does not reduce the permissions granted to the app. Updates can require extra permissions.",
      "prompt": "Open [spreadsheet link]. Total Budget!D2:D12 and tell me which cells are blank. Leave the spreadsheet unchanged.",
      "sourceIds": [
        "chatgpt-task"
      ]
    },
    {
      "client": "claude",
      "question": "Can Claude work directly in Google Sheets?",
      "answer": "Yes. The Sheets connector supports a live spreadsheet beside the chat on the web and Claude Desktop.",
      "setup": "Connect Google Sheets in Claude and sign in with the right account. An organization owner may need to enable the connector.",
      "limit": "Connect Sheets separately from Drive. Check the tab and range before allowing an edit to a shared spreadsheet.",
      "prompt": "Review [sheet link] on the Sales tab. Identify rows with missing totals and propose formulas here without changing the sheet.",
      "sourceIds": [
        "claude-task"
      ]
    },
    {
      "client": "codex",
      "question": "Can Codex use Google Sheets from the terminal?",
      "answer": "Yes. Google’s official Workspace CLI supports Codex and includes commands for cell ranges, formulas and sheet structure.",
      "setup": "Set up gwscli, authorize the intended Google account and install its agent skills where Codex runs.",
      "limit": "The terminal needs access to the configured CLI. Confirm the active account and allow for interactive prompts before any write.",
      "prompt": "Use gwscli to read [spreadsheet] range Summary!A2:C10. Flag missing entries in column B without updating the sheet.",
      "sourceIds": [
        "workspace-cli"
      ]
    }
  ]
}
---

## A first check in Google Sheets

Give the spreadsheet link, tab and range, for example Budget!B2:B8. Ask for the values and their total without writing. Check how blank cells and currencies were handled.

Ask for the proposed cell addresses, old values and replacements. A range in a prompt does not restrict an OAuth grant to those cells.

## Which connection should I choose?

For a chat, use the client instructions above. For an agent you configure yourself, Google’s [Sheets MCP server](https://developers.google.com/workspace/sheets/api/guides/configure-mcp-server) is generally available. Read cell values and sheet details. Write tools can append or clear cells, change formulas, insert rows and apply several updates at once.

For a terminal, start with [Google’s official gwscli](https://developers.google.com/workspace/guides/workspace-cli). If a setup guide says `gws`, it refers to a different CLI. Check the account and enabled commands before relying on an unattended run.

### When will Google ask for approval?

With a personal Google account, authorized reads can run without another confirmation. Some private changes can also run immediately. Shared changes and sends can trigger prompts, and managed accounts follow organization policy. See [Google’s approval rules](https://developers.google.com/workspace/guides/mcp-elicitation).

### What changes on February 1, 2027?

Google’s [published timeline](https://developers.google.com/workspace/guides/quota-usage-tiers) calls for external AI tools accessing Workspace data to use Google’s MCP servers or its official CLI from that date. The [addendum](https://workspace.google.com/terms/ai-tools/) describes an exception for qualifying internal tools certified by a Workspace administrator. Review which route applies before building on REST.

Google Sheets is a good fit for a bounded range read after a person has connected an existing account. The useful first handoff is simple: give the agent one spreadsheet ID and an A1 range such as `Sheet1!A1:D20`, and ask it to report the ID, range, and row count. Stop before writing cells, formulas, or inserting rows. Finding the file in Drive is a [Google Drive](/products/google-drive) task; reading grid values is this product. Related guides: [Google Docs](/products/google-docs), [Google Slides](/products/google-slides), [Gmail](/products/gmail), and [Google Calendar](/products/google-calendar). This guide records documented routes, not a live test.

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

Spreadsheet data can contain indirect prompt injection. Start with a bounded range read. A write-capable tool should show the exact proposed mutation and wait for a human decision.

## API actions and human handoffs

The spreadsheet ID comes from the URL `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`. A1 notation names a sheet and cells, for example `Sheet1!A1:B2`. Sheet names with spaces need single quotes. [Google Sheets API Overview](https://developers.google.com/workspace/sheets/api/guides/concepts).

`GET https://sheets.googleapis.com/v4/spreadsheets/{spreadsheetId}/values/{range}` returns a `ValueRange`. Empty trailing rows and columns are omitted. The default render option is `FORMATTED_VALUE`. [Spreadsheets.values: get](https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets.values/get).

`POST https://sheets.googleapis.com/v4/spreadsheets` creates a spreadsheet. Write scopes required: `spreadsheets`, `drive`, or `drive.file`. [Spreadsheets: create](https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets/create).

Each batch request counts as one API request regardless of subrequest count. Requests apply atomically. Google recommends a **2 MB** maximum payload and notes a **180-second** processing timeout. [Usage limits](https://developers.google.com/workspace/sheets/api/limits).

File-sharing roles and protected ranges add boundaries after OAuth. A token with a write-capable scope cannot bypass a Viewer role, a protected range, or a Workspace policy.

## OAuth, admin, and operational limits

An OAuth app in Testing is limited to up to 100 listed test users. Sensitive Sheets scopes face additional verification; restricted Drive scopes can require a security assessment if restricted-scope data is stored on servers. [Manage App Audience](https://support.google.com/cloud/answer/15549945?hl=en); [Control which apps access Google Workspace data](https://support.google.com/a/answer/7281227?hl=en).

A person can review or remove a linked app from Google Account settings. [Manage links between your Google Account & apps from other developers](https://support.google.com/accounts/answer/13533235?hl=en).

CSV export or Drive for desktop sync is not established here as an agent local-file workspace. Keep local-files unverified.

## Related Google Workspace guides

[Gmail](/products/gmail) · [Google Calendar](/products/google-calendar) · [Google Docs](/products/google-docs) · [Google Drive](/products/google-drive) · [Google Slides](/products/google-slides)
