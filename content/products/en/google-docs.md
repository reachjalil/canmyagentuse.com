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
    "documents.get",
    "gwscli docs"
  ],
  "summary": "Agents can read a Google Doc and edit its structure or text with Docs MCP or the official CLI. Finding the right file is a separate Drive task.",
  "scope": "Google Docs access through Google’s generally available MCP server, the official gwscli and the REST API. Individual app connections can expose a smaller set of actions.",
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
      "summary": "Choose the Google account and approve access.",
      "detail": "Authorize the connection to the account holding the data. Managed accounts can require an administrator to allow the app and its scopes. For your own MCP connection, enable the Docs API and its MCP service, configure OAuth and check support for Google’s approval prompts. For terminal use, Google provides gwscli.",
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
      "summary": "Read document content and structure, then apply a group of edits covering text, styling or layout..",
      "detail": "Read document content and structure, then apply a group of edits covering text, styling or layout. Check that you have edit access and refresh the document after other collaborators change it. Recalculate edits that relied on text positions.",
      "sourceIds": [
        "documents-get",
        "documents-create",
        "manage-documents",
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
      "name": "Google Docs API with user OAuth",
      "description": "Build a Google Cloud project and OAuth client, request the smallest Docs scope, and call REST. A read-only first task can GET /v1/documents/{documentId} with documents.readonly before any write scope is requested. Check Google’s February 2027 access rules for external agents before choosing a direct REST integration.",
      "feature": "connectors",
      "sourceIds": [
        "quickstart",
        "scopes",
        "documents-get",
        "workspace-tiers",
        "workspace-addendum"
      ]
    },
    {
      "name": "Google Docs MCP",
      "description": "Connect an OAuth-capable MCP client to https://docsmcp.googleapis.com/mcp/v1. Use a client that handles form elicitation for approval prompts. The limited /mcp/v1self fallback can still require approval.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp",
        "workspace-mcp",
        "workspace-approvals"
      ]
    },
    {
      "name": "Official Google Workspace CLI",
      "description": "Use gwscli from a configured terminal for document text, structure and edits. Enable the required project services, authorize the intended account and inspect what is available before allowing changes.",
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
      "title": "Choose the document and task boundary",
      "actor": "You",
      "detail": "Name the intended Google account and one document ID from its URL (docs.google.com/document/d/DOCUMENT_ID). For the first task, ask the agent to retrieve that document and report its ID and title. Do not include create, copy, or batch updates yet. Finding the file in Drive is a separate Drive task."
    },
    {
      "title": "Choose one connection",
      "actor": "You + agent",
      "detail": "In a connected app, start with its own setup flow. For direct MCP or CLI access, configure a Cloud project, enable the listed Docs services and set up OAuth."
    },
    {
      "title": "Check how approvals work",
      "actor": "You",
      "detail": "Use an MCP client that can display Google’s approval forms or the interactive gwscli. A saved approval or workspace rule can affect whether you get a prompt."
    },
    {
      "title": "Check organization policy and file role",
      "actor": "Admin",
      "detail": "A Workspace security administrator may need to mark a client Trusted, Limited, Specific Google data, or Blocked. Separately check the file role: Viewer, Commenter, Editor, or Owner. Domain-wide delegation for a service account is a super-administrator grant and does not apply to consumer accounts."
    },
    {
      "title": "Review and grant the OAuth scopes",
      "actor": "You",
      "detail": "Sign in with the intended account. Review the access requested for this task. A narrow example in chat does not narrow a broad permission grant."
    },
    {
      "title": "Check one result",
      "actor": "Agent",
      "detail": "Supply a document link and a section heading. Ask for the first sentence under that heading and a proposed revision in chat. Check the quote against the correct tab before allowing an edit."
    },
    {
      "title": "Review changes",
      "actor": "You + agent",
      "detail": "Check that you have edit access and refresh the document after other collaborators change it. Recalculate edits that relied on text positions."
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
  "seoTitle": "Google Docs MCP and CLI · Read and edit a document",
  "socialTitle": "Google Docs MCP and CLI · Read and edit a document",
  "socialDescription": "Agents can read a Google Doc and edit its structure or text with Docs MCP or the official CLI. Finding the right file is a separate Drive task.",
  "description": "Agents can read a Google Doc and edit its structure or text with Docs MCP or the official CLI. Finding the right file is a separate Drive task.",
  "llmSummary": "Agents can read a Google Doc and edit its structure or text with Docs MCP or the official CLI. Finding the right file is a separate Drive task. Read document content and structure, then apply a group of edits covering text, styling or layout. Check that you have edit access and refresh the document after other collaborators change it. Recalculate edits that relied on text positions. The Google Workspace CLI (gwscli) is official. The older gws is community maintained. Check the Workspace AI Tools Addendum for external agent access from February 1, 2027. Documentation review only. See the sourced ChatGPT, Claude and Codex examples for setup and limits.",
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
    "mcp",
    "gwscli",
    "chatgpt",
    "claude",
    "codex"
  ],
  "updated": "2027-01-01",
  "published": "2026-09-09",
  "canonicalPath": "/products/google-docs",
  "previewImageAlt": "Google Docs agent access guide covering document text, structure and edits.",
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Google lists its Docs MCP server as generally available at https://docsmcp.googleapis.com/mcp/v1. Read document content and structure, then apply a group of edits covering text, styling or layout.",
      "sourceIds": [
        "mcp",
        "workspace-mcp",
        "workspace-approvals"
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
      "detail": "Google’s Docs API provides documented REST methods for documents.get, documents.create, and documents.batchUpdate at docs.googleapis.com. Copying a document uses Drive files.copy. OAuth scopes and the authenticated user’s file role determine the effective boundary. Check the February 2027 requirements for external AI tools.",
      "sourceIds": [
        "scopes",
        "documents-get",
        "documents-create",
        "manage-documents",
        "workspace-tiers",
        "workspace-addendum"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "Google’s official gwscli supports document text, structure and edits. The similarly named gws is maintained separately by the community.",
      "sourceIds": [
        "workspace-cli",
        "gws-cli"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "Exporting a Doc through Drive files.export, or opening a synced Drive for desktop folder, is not established here as an agent local-file workspace for Google Docs. A CLI credential file is not evidence that an agent can operate arbitrary Docs offline.",
      "sourceIds": []
    }
  ],
  "clientTasks": [
    {
      "client": "chatgpt",
      "question": "How do I use Google Docs in ChatGPT?",
      "answer": "Connect Google Drive. ChatGPT can reference Docs through that connection and may offer document actions.",
      "setup": "Connect Google Drive in ChatGPT using the Google account that can open the file.",
      "limit": "Editing may require additional Docs permissions and an enabled action. Start with a proposed change in chat.",
      "prompt": "Read [Google Doc link]. Quote the sentence that sets the deadline and propose a clearer version here without editing the document.",
      "sourceIds": [
        "chatgpt-task"
      ]
    },
    {
      "client": "claude",
      "question": "Can Claude edit a Google Doc while I watch?",
      "answer": "Yes. On the web and Claude Desktop, the Docs connector supports editing beside the conversation.",
      "setup": "Connect Google Docs in Claude and sign in with the right account. An organization owner may need to enable the connector.",
      "limit": "The Docs editor is separate from Drive search. Confirm the file and edit permission before changing shared text.",
      "prompt": "Open [document link] in Google Docs. Find the paragraph about [topic] and suggest a shorter version in chat before editing.",
      "sourceIds": [
        "claude-task"
      ]
    },
    {
      "client": "codex",
      "question": "Can Codex use Google Docs from the terminal?",
      "answer": "Yes. Google’s official Workspace CLI supports Codex and includes commands for document text, structure and edits.",
      "setup": "Set up gwscli, authorize the intended Google account and install its agent skills where Codex runs.",
      "limit": "The terminal needs access to the configured CLI. Confirm the active account and allow for interactive prompts before any write.",
      "prompt": "Use gwscli to list the section headings in [Google Doc link]. Keep the document unchanged.",
      "sourceIds": [
        "workspace-cli"
      ]
    },
    {
      "client": "gemini",
      "question": "Can Gemini summarize a specific Google Doc?",
      "answer": "Yes. The Google Workspace connection can find and summarize the text of a document you can access.",
      "setup": "Use the connected Google account with History on. Name Google Docs and include distinctive words from the document’s title or text.",
      "limit": "Comments and embedded images are outside this lookup. If two documents match, confirm the title before relying on the summary.",
      "prompt": "Find the Google Doc titled [title] about [topic]. Quote the line that states the deadline and give the section name. Do not edit it.",
      "sourceIds": [
        "gemini-ws"
      ]
    }
  ]
}
---

## A first check in Google Docs

Supply a document link and a section heading. Ask for the first sentence under that heading and a proposed revision in chat. Check the quote against the correct tab before allowing an edit.

Check that you have edit access and refresh the document after other collaborators change it. Recalculate edits that relied on text positions.

## Which connection should I choose?

For a chat, use the client instructions above. For an agent you configure yourself, Google’s [Docs MCP server](https://developers.google.com/workspace/docs/api/guides/configure-mcp-server) is generally available. Read document content and structure, then apply a group of edits covering text, styling or layout.

For a terminal, start with [Google’s official gwscli](https://developers.google.com/workspace/guides/workspace-cli). If a setup guide says `gws`, it refers to a different CLI. Check the account and enabled commands before relying on an unattended run.

### When will Google ask for approval?

With a personal Google account, authorized reads can run without another confirmation. Some private changes can also run immediately. Shared changes and sends can trigger prompts, and managed accounts follow organization policy. See [Google’s approval rules](https://developers.google.com/workspace/guides/mcp-elicitation).

### What changes on February 1, 2027?

Google’s [published timeline](https://developers.google.com/workspace/guides/quota-usage-tiers) calls for external AI tools accessing Workspace data to use Google’s MCP servers or its official CLI from that date. The [addendum](https://workspace.google.com/terms/ai-tools/) describes an exception for qualifying internal tools certified by a Workspace administrator. Review which route applies before building on REST.

Google Docs is a good fit for a bounded document read after a person has connected an existing account. The useful first handoff is simple: give the agent one document ID from the URL and ask it to report the ID and title. Stop before create, copy, or batch updates. Finding the file in Drive is a [Google Drive](/products/google-drive) task; reading document structure is this product. Related guides: [Google Sheets](/products/google-sheets), [Google Slides](/products/google-slides), [Gmail](/products/gmail), and [Google Calendar](/products/google-calendar). This guide records documented routes, not a live test.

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

Google warns that document data can contain indirect prompt injection. The setup guidance recommends trusted tools, caution with untrusted documents, screening prompts and responses, and reviewing every action. For this reason, the first task should read one named document. A write-capable tool should show the exact proposed mutation and wait for a human decision.

## API actions and human handoffs

`POST https://docs.googleapis.com/v1/documents` creates a blank document using the requested title. Other fields in the create body, including supplied content, are ignored. The new file is saved to the user’s Drive root; placing it in a folder requires a later Drive `files.update` or creating the file through Drive with MIME type `application/vnd.google-apps.document`. [Documents: create](https://developers.google.com/workspace/docs/api/reference/rest/v1/documents/create); [Create and manage documents](https://developers.google.com/workspace/docs/api/how-tos/documents).

Copying uses Drive `files.copy`. Google says you cannot use that method to copy a published document. [Create and manage documents](https://developers.google.com/workspace/docs/api/how-tos/documents).

`documents.batchUpdate` applies a list of requests atomically: if any request is invalid, none apply. `update_doc` documents the same contract and lists operations such as `insertText`, `replaceAllText`, `deleteContentRange`, table edits, and comment or suggestion requests. Treat deletion and suggestion acceptance as later, explicitly approved writes.

File-sharing roles add a second boundary after OAuth. A token with a write-capable scope cannot bypass a Viewer role or a Workspace policy. [Share files from Google Drive](https://support.google.com/drive/answer/2494822?hl=en).

## OAuth, admin, and operational limits

An OAuth app in Testing is limited to up to 100 listed test users. Sensitive Docs scopes face additional verification; restricted Drive scopes can require a security assessment if restricted-scope data is stored on servers. In a Workspace domain, administrators can set app access to Trusted, Limited, Specific Google data, or Blocked. [Manage App Audience](https://support.google.com/cloud/answer/15549945?hl=en); [Control which apps access Google Workspace data](https://support.google.com/a/answer/7281227?hl=en); [Configure OAuth consent](https://developers.google.com/workspace/guides/configure-oauth-consent).

A person can review or remove a linked app from Google Account settings. Removal stops future access; data already copied by the app may require a separate deletion request. [Manage links between your Google Account & apps from other developers](https://support.google.com/accounts/answer/13533235?hl=en).

Exporting a Google Doc through Drive, or relying on Drive for desktop sync, is not established here as an agent local-file workspace. Keep local-files unverified.

## Related Google Workspace guides

[Gmail](/products/gmail) · [Google Calendar](/products/google-calendar) · [Google Drive](/products/google-drive) · [Google Sheets](/products/google-sheets) · [Google Slides](/products/google-slides)
