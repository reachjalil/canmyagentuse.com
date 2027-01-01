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
    "presentations.get",
    "gwscli slides"
  ],
  "summary": "Read a Google Slides deck and propose changes to one slide. Google’s MCP server and CLI support slide content and layout edits with permission.",
  "scope": "Google Slides access through Google’s generally available MCP server, the official gwscli and the REST API. Individual app connections can expose a smaller set of actions.",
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
      "summary": "Choose the Google account and approve access.",
      "detail": "Authorize the connection to the account holding the data. Managed accounts can require an administrator to allow the app and its scopes. For your own MCP connection, enable the Slides API and its MCP service, configure OAuth and check support for Google’s approval prompts. For terminal use, Google provides gwscli.",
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
      "summary": "Read the deck structure, layouts and styles.",
      "detail": "Read the deck structure, layouts and styles. Write tools can change slides and their elements in a batch. Verify the slide and element IDs against the latest deck. After changing text, check the rendered slide for clipped text and shifted elements.",
      "sourceIds": [
        "presentations-get",
        "manage-presentations",
        "mcp",
        "mcp-read",
        "mcp-update",
        "workspace-mcp",
        "workspace-approvals",
        "workspace-cli"
      ]
    }
  ],
  "routes": [
    {
      "name": "Google Slides API with user OAuth",
      "description": "Build a Google Cloud project and OAuth client, request the smallest Slides scope, and call REST. A read-only first task can GET /v1/presentations/{presentationId} with presentations.readonly before any write scope is requested. Check Google’s February 2027 access rules for external agents before choosing a direct REST integration.",
      "feature": "connectors",
      "sourceIds": [
        "quickstart",
        "scopes",
        "presentations-get",
        "workspace-tiers",
        "workspace-addendum"
      ]
    },
    {
      "name": "Google Slides MCP",
      "description": "Connect an OAuth-capable MCP client to https://slidesmcp.googleapis.com/mcp/v1. Use a client that handles form elicitation for approval prompts. The limited /mcp/v1self fallback can still require approval.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp",
        "workspace-mcp",
        "workspace-approvals"
      ]
    },
    {
      "name": "Official Google Workspace CLI",
      "description": "Use gwscli from a configured terminal for presentation structure and slide edits. Enable the required project services, authorize the intended account and inspect what is available before allowing changes.",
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
      "title": "Choose the presentation and task boundary",
      "actor": "You",
      "detail": "Name the intended Google account and one presentation ID from its URL (docs.google.com/presentation/d/presentationId). For the first task, ask the agent to retrieve that presentation and report its ID, title, and slide count. Do not include create, copy, duplicate, or batch updates yet. Finding the file in Drive is a separate Drive task."
    },
    {
      "title": "Choose one connection",
      "actor": "You + agent",
      "detail": "In a connected app, start with its own setup flow. For direct MCP or CLI access, configure a Cloud project, enable the listed Slides services and set up OAuth."
    },
    {
      "title": "Check how approvals work",
      "actor": "You",
      "detail": "Use an MCP client that can display Google’s approval forms or the interactive gwscli. A saved approval or workspace rule can affect whether you get a prompt."
    },
    {
      "title": "Check organization policy and file role",
      "actor": "Admin",
      "detail": "A Workspace security administrator may need to mark a client Trusted, Limited, Specific Google data, or Blocked. Separately check the file role: Viewer, Commenter, Editor, or Owner. Embedded Sheets charts can need Sheets scopes in addition to Slides scopes. Domain-wide delegation for a service account is a super-administrator grant and does not apply to consumer accounts."
    },
    {
      "title": "Review and grant the OAuth scopes",
      "actor": "You",
      "detail": "Sign in with the intended account. Review the access requested for this task. A narrow example in chat does not narrow a broad permission grant."
    },
    {
      "title": "Check one result",
      "actor": "Agent",
      "detail": "Provide a link and ask for the title of slide three and a shorter alternative. Check the slide number, speaker notes and visual layout in the deck before editing."
    },
    {
      "title": "Review changes",
      "actor": "You + agent",
      "detail": "Verify the slide and element IDs against the latest deck. After changing text, check the rendered slide for clipped text and shifted elements."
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
  "seoTitle": "Google Slides MCP and CLI · Read and edit a presentation",
  "socialTitle": "Google Slides MCP and CLI · Read and edit a presentation",
  "socialDescription": "Read a Google Slides deck and propose changes to one slide. Google’s MCP server and CLI support slide content and layout edits with permission.",
  "description": "Read a Google Slides deck and propose changes to one slide. Google’s MCP server and CLI support slide content and layout edits with permission.",
  "llmSummary": "Read a Google Slides deck and propose changes to one slide. Google’s MCP server and CLI support slide content and layout edits with permission. Read the deck structure, layouts and styles. Write tools can change slides and their elements in a batch. Verify the slide and element IDs against the latest deck. After changing text, check the rendered slide for clipped text and shifted elements. The Google Workspace CLI (gwscli) is official. The older gws is community maintained. Check the Workspace AI Tools Addendum for external agent access from February 1, 2027. Documentation review only. See the sourced ChatGPT, Claude and Codex examples for setup and limits.",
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
    "mcp",
    "gwscli",
    "chatgpt",
    "claude",
    "codex"
  ],
  "updated": "2027-01-01",
  "published": "2026-09-09",
  "canonicalPath": "/products/google-slides",
  "previewImageAlt": "Google Slides agent access guide covering presentation structure and slide edits.",
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Google lists its Slides MCP server as generally available at https://slidesmcp.googleapis.com/mcp/v1. Read the deck structure, layouts and styles. Write tools can change slides and their elements in a batch.",
      "sourceIds": [
        "mcp",
        "workspace-mcp",
        "workspace-approvals"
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
      "detail": "Google’s Slides API provides documented REST methods for presentations.get, presentations.create, and presentations.batchUpdate at slides.googleapis.com. Copying a presentation uses Drive files.copy. OAuth scopes and the authenticated user’s file role determine the effective boundary. Embedded Sheets charts can require Sheets scopes. Check the February 2027 requirements for external AI tools.",
      "sourceIds": [
        "scopes",
        "presentations-get",
        "manage-presentations",
        "overview",
        "workspace-tiers",
        "workspace-addendum"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "Google’s official gwscli supports presentation structure and slide edits. The similarly named gws is maintained separately by the community.",
      "sourceIds": [
        "workspace-cli",
        "gws-cli"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "Exporting a presentation through Drive files.export, or opening a synced Drive for desktop folder, is not established here as an agent local-file workspace for Google Slides. A CLI credential file is not evidence that an agent can operate arbitrary Slides offline.",
      "sourceIds": []
    }
  ],
  "clientTasks": [
    {
      "client": "chatgpt",
      "question": "Can ChatGPT review a Google Slides deck?",
      "answer": "Yes. Use the Google Drive connection to reference an accessible presentation and discuss its contents.",
      "setup": "Connect Google Drive in ChatGPT using the Google account that can open the file.",
      "limit": "Writing to Slides may need additional permissions. Check the deck visually before sharing it.",
      "prompt": "Review [Google Slides link]. Which slide states the main recommendation? Suggest a clearer headline here and keep the deck unchanged.",
      "sourceIds": [
        "chatgpt-task"
      ]
    },
    {
      "client": "claude",
      "question": "Can Claude edit my Google Slides presentation?",
      "answer": "Yes. On the web and Claude Desktop, use the Slides connector for live work alongside the chat.",
      "setup": "Connect Google Slides in Claude and sign in with the right account. An organization owner may need to enable the connector.",
      "limit": "Drive search alone does not enable the live editor. Review layout changes in the presentation before sharing.",
      "prompt": "Open [deck link] in Google Slides. Suggest a clearer title for each of the first three slides here and wait before editing.",
      "sourceIds": [
        "claude-task"
      ]
    },
    {
      "client": "codex",
      "question": "Can Codex use Google Slides from the terminal?",
      "answer": "Yes. Google’s official Workspace CLI supports Codex and includes commands for presentation structure and slide edits.",
      "setup": "Set up gwscli, authorize the intended Google account and install its agent skills where Codex runs.",
      "limit": "The terminal needs access to the configured CLI. Confirm the active account and allow for interactive prompts before any write.",
      "prompt": "Use gwscli to list slide titles from [Google Slides link]. Identify duplicate titles without changing the presentation.",
      "sourceIds": [
        "workspace-cli"
      ]
    }
  ]
}
---

## A first check in Google Slides

Provide a link and ask for the title of slide three and a shorter alternative. Check the slide number, speaker notes and visual layout in the deck before editing.

Verify the slide and element IDs against the latest deck. After changing text, check the rendered slide for clipped text and shifted elements.

## Which connection should I choose?

For a chat, use the client instructions above. For an agent you configure yourself, Google’s [Slides MCP server](https://developers.google.com/workspace/slides/api/guides/configure-mcp-server) is generally available. Read the deck structure, layouts and styles. Write tools can change slides and their elements in a batch.

For a terminal, start with [Google’s official gwscli](https://developers.google.com/workspace/guides/workspace-cli). If a setup guide says `gws`, it refers to a different CLI. Check the account and enabled commands before relying on an unattended run.

### When will Google ask for approval?

With a personal Google account, authorized reads can run without another confirmation. Some private changes can also run immediately. Shared changes and sends can trigger prompts, and managed accounts follow organization policy. See [Google’s approval rules](https://developers.google.com/workspace/guides/mcp-elicitation).

### What changes on February 1, 2027?

Google’s [published timeline](https://developers.google.com/workspace/guides/quota-usage-tiers) calls for external AI tools accessing Workspace data to use Google’s MCP servers or its official CLI from that date. The [addendum](https://workspace.google.com/terms/ai-tools/) describes an exception for qualifying internal tools certified by a Workspace administrator. Review which route applies before building on REST.

Google Slides is a good fit for a bounded presentation read after a person has connected an existing account. The useful first handoff is simple: give the agent one presentation ID from the URL and ask it to report the ID, title, and slide count. Stop before create, copy, duplicate, or batch updates. Finding the file in Drive is a [Google Drive](/products/google-drive) task; reading slide structure is this product. Related guides: [Google Docs](/products/google-docs), [Google Sheets](/products/google-sheets), [Gmail](/products/gmail), and [Google Calendar](/products/google-calendar). This guide records documented routes, not a live test.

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

Presentation data can contain indirect prompt injection. Start with one named read. A write-capable tool should show the exact proposed mutation and wait for a human decision.

## API actions and human handoffs

The presentation ID comes from `https://docs.google.com/presentation/d/presentationId/edit` and matches the Drive file ID. A presentation contains pages (masters, layouts, slides, notes) and page elements (shapes, images, tables, Sheets charts). [Introduction](https://developers.google.com/workspace/slides/api/guides/overview).

Creating a presentation uses `presentations.create` with a title. The new file is saved to the user’s Drive root; placing it in a folder requires Drive `files.update` or creating the file through Drive with MIME type `application/vnd.google-apps.presentation`. Copying uses Drive `files.copy`. [Create and manage presentations](https://developers.google.com/workspace/slides/api/guides/presentations).

File-sharing roles add a second boundary after OAuth. A token with a write-capable scope cannot bypass a Viewer role or a Workspace policy. [Share files from Google Drive](https://support.google.com/drive/answer/2494822?hl=en).

## OAuth, admin, and operational limits

An OAuth app in Testing is limited to up to 100 listed test users. Sensitive Slides scopes face additional verification; restricted Drive scopes can require a security assessment if restricted-scope data is stored on servers. [Manage App Audience](https://support.google.com/cloud/answer/15549945?hl=en); [Control which apps access Google Workspace data](https://support.google.com/a/answer/7281227?hl=en).

A person can review or remove a linked app from Google Account settings. [Manage links between your Google Account & apps from other developers](https://support.google.com/accounts/answer/13533235?hl=en).

Exporting a presentation through Drive, or relying on Drive for desktop sync, is not established here as an agent local-file workspace. Keep local-files unverified.

## Related Google Workspace guides

[Gmail](/products/gmail) · [Google Calendar](/products/google-calendar) · [Google Docs](/products/google-docs) · [Google Drive](/products/google-drive) · [Google Sheets](/products/google-sheets)
