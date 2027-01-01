---
{
  "title": "Google Drive",
  "slug": "google-drive",
  "vendor": "Google",
  "category": "Files & storage",
  "categorySlug": "files-storage",
  "order": 23,
  "homepage": "https://drive.google.com/",
  "aliases": [
    "Drive",
    "Google Workspace Drive",
    "My Drive",
    "shared drives",
    "files",
    "documents",
    "gwscli drive"
  ],
  "summary": "Find and read files with Google Drive MCP or the official CLI. Sharing a folder or moving a file to Trash needs a separate decision.",
  "scope": "Google Drive access through Google’s generally available MCP server, the official gwscli and the REST API. Individual app connections can expose a smaller set of actions.",
  "bestFor": "Finding and summarizing authorized Drive files after a person grants scoped access.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": false,
    "summary": "An owner can publish a file as Public or Anyone with the link so people can open it without signing in. Searching a private Drive, reading restricted files, and creating or copying files require an authorized route.",
    "actions": [
      {
        "name": "Open an explicitly public Drive file",
        "kind": "browse",
        "accessMethod": "public-web",
        "summary": "Read the file or folder the owner has chosen to share without a Google Account sign-in.",
        "entrypoint": "Public or anyone-with-the-link URL supplied by the file owner",
        "inputs": "Shared Drive URL",
        "outputs": "Published file or folder contents at the granted Viewer, Commenter, or Editor role",
        "requirements": "Owner must set Public or Anyone with the link access. Organization policy can restrict external sharing. This is public web access, not a credential-free Drive API claim.",
        "sourceIds": [
          "share-files"
        ]
      }
    ],
    "authBoundary": {
      "firstAction": "Searching a private Drive, reading restricted files, or creating, copying, or downloading through the API or MCP",
      "detail": "Private Drive operations need the relevant OAuth grant. A public link does not grant API or MCP access to the rest of the owner's Drive.",
      "sourceIds": [
        "oauth",
        "quickstart",
        "share-files"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "Create or select the Google account first.",
      "detail": "Google’s account help and Drive getting-started page describe an interactive browser sign-in. The Drive API Python quickstart assumes a Google Cloud project and a Google account with Drive enabled, so autonomous account creation is not verified here.",
      "sourceIds": [
        "account",
        "drive-start",
        "quickstart"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Choose the Google account and approve access.",
      "detail": "Authorize the connection to the account holding the data. Managed accounts can require an administrator to allow the app and its scopes. For your own MCP connection, enable the Drive API and its MCP service, configure OAuth and check support for Google’s approval prompts. For terminal use, Google provides gwscli.",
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
      "summary": "Search accessible files, inspect permissions and revisions or read content.",
      "detail": "Search accessible files, inspect permissions and revisions or read content. The server also exposes uploads, copies, sharing, comments and trash operations. For a share, check the exact file, recipient and role. For a copy, check its destination folder and who can already open that folder.",
      "sourceIds": [
        "search-files",
        "files-list",
        "files-get",
        "downloads",
        "create-file",
        "mcp",
        "mcp-search",
        "mcp-create",
        "mcp-copy",
        "workspace-mcp",
        "workspace-approvals",
        "workspace-cli"
      ]
    }
  ],
  "routes": [
    {
      "name": "Google Drive API with user OAuth",
      "description": "Build a Google Cloud project and OAuth client, request the smallest Drive scope, and call the REST API. A read-only first task can list a small, filtered set of files with files.list before any write scope is requested. Check Google’s February 2027 access rules for external agents before choosing a direct REST integration.",
      "feature": "connectors",
      "sourceIds": [
        "quickstart",
        "scopes",
        "files-list",
        "search-files",
        "workspace-tiers",
        "workspace-addendum"
      ]
    },
    {
      "name": "Google Drive MCP",
      "description": "Connect an OAuth-capable MCP client to https://drivemcp.googleapis.com/mcp/v1. Use a client that handles form elicitation for approval prompts. The limited /mcp/v1self fallback can still require approval.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp",
        "workspace-mcp",
        "workspace-approvals"
      ]
    },
    {
      "name": "Official Google Workspace CLI",
      "description": "Use gwscli from a configured terminal for drive files, permissions and revisions. Enable the required project services, authorize the intended account and inspect what is available before allowing changes.",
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
      "title": "Choose the Drive and task boundary",
      "actor": "You",
      "detail": "Name the intended Google account, whether the work is in My Drive or a shared drive, and a read-only goal. For the first task, ask the agent to find one named file and report its ID, title, MIME type, and owner. Do not include upload, copy, or permission changes yet."
    },
    {
      "title": "Choose one connection",
      "actor": "You + agent",
      "detail": "In a connected app, start with its own setup flow. For direct MCP or CLI access, configure a Cloud project, enable the listed Drive services and set up OAuth."
    },
    {
      "title": "Check how approvals work",
      "actor": "You",
      "detail": "Use an MCP client that can display Google’s approval forms or the interactive gwscli. A saved approval or workspace rule can affect whether you get a prompt."
    },
    {
      "title": "Check organization policy and file role",
      "actor": "Admin",
      "detail": "A Workspace security administrator may need to mark a client Trusted, Limited, Specific Google data, or Blocked. Separately check the file or folder role: Viewer, Commenter, Editor, or Owner. Folder access is inherited by files inside it. Organization policy can block Public or Anyone with the link sharing. Domain-wide delegation for a service account is a super-administrator grant and does not apply to consumer accounts."
    },
    {
      "title": "Review and grant the OAuth scopes",
      "actor": "You",
      "detail": "Sign in with the intended account. Review the access requested for this task. A narrow example in chat does not narrow a broad permission grant."
    },
    {
      "title": "Check one result",
      "actor": "Agent",
      "detail": "Ask for up to three files matching a title in a named folder. Compare owners and last-edited dates, then choose one link. This avoids reading a stale copy just because it has the expected title."
    },
    {
      "title": "Review changes",
      "actor": "You + agent",
      "detail": "For a share, check the exact file, recipient and role. For a copy, check its destination folder and who can already open that folder."
    },
    {
      "title": "Revoke unused access",
      "actor": "You + agent",
      "detail": "Remove the linked app from Google Account settings or revoke the OAuth grant. In a Workspace domain, an administrator can revoke or block app access; blocking a restricted service can revoke existing tokens. Revocation prevents further access, but it does not by itself prove that a third-party service deleted data it already copied."
    }
  ],
  "sources": [
    {
      "id": "account",
      "title": "Create a Google Account",
      "href": "https://support.google.com/accounts/answer/27441?hl=en",
      "publisher": "Google Account Help",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "drive-start",
      "title": "How to use Google Drive",
      "href": "https://support.google.com/drive/answer/2424384?hl=en",
      "publisher": "Google Drive Help",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "quickstart",
      "title": "Python quickstart",
      "href": "https://developers.google.com/workspace/drive/api/quickstart/python",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "scopes",
      "title": "Choose Google Drive API scopes",
      "href": "https://developers.google.com/workspace/drive/api/guides/api-specific-auth",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "oauth",
      "title": "Using OAuth 2.0 to Access Google APIs",
      "href": "https://developers.google.com/identity/protocols/oauth2",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "oauth-user-authz",
      "title": "How user authorization works",
      "href": "https://developers.google.com/identity/oauth2/web/guides/how-user-authz-works",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "service-account",
      "title": "Using OAuth 2.0 for Server to Server Applications",
      "href": "https://developers.google.com/identity/protocols/oauth2/service-account",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "audience",
      "title": "Manage App Audience",
      "href": "https://support.google.com/cloud/answer/15549945?hl=en",
      "publisher": "Google Cloud Platform Help",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "admin-controls",
      "title": "Control which apps access Google Workspace data",
      "href": "https://support.google.com/a/answer/7281227?hl=en",
      "publisher": "Google Workspace Admin Help",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "share-files",
      "title": "Share files from Google Drive",
      "href": "https://support.google.com/drive/answer/2494822?hl=en",
      "publisher": "Google Drive Help",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "mcp",
      "title": "Configure the Drive MCP server",
      "href": "https://developers.google.com/workspace/drive/api/guides/configure-mcp-server",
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
      "id": "mcp-search",
      "title": "MCP Tools Reference: drivemcp.googleapis.com — search_files",
      "href": "https://developers.google.com/workspace/drive/api/reference/mcp/tools_list/search_files",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "mcp-create",
      "title": "MCP Tools Reference: drivemcp.googleapis.com — create_file",
      "href": "https://developers.google.com/workspace/drive/api/reference/mcp/tools_list/create_file",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "mcp-copy",
      "title": "MCP Tools Reference: drivemcp.googleapis.com — copy_file",
      "href": "https://developers.google.com/workspace/drive/api/reference/mcp/tools_list/copy_file",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "release-notes",
      "title": "Google Drive API release notes",
      "href": "https://developers.google.com/workspace/drive/release-notes",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "search-files",
      "title": "Search for files and folders",
      "href": "https://developers.google.com/workspace/drive/api/guides/search-files",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "files-list",
      "title": "Files: list",
      "href": "https://developers.google.com/workspace/drive/api/reference/rest/v3/files/list",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "files-get",
      "title": "Files: get",
      "href": "https://developers.google.com/workspace/drive/api/reference/rest/v3/files/get",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "downloads",
      "title": "Download and export files",
      "href": "https://developers.google.com/workspace/drive/api/guides/manage-downloads",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "create-file",
      "title": "Create and manage files",
      "href": "https://developers.google.com/workspace/drive/api/guides/create-file",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "quota",
      "title": "Usage limits",
      "href": "https://developers.google.com/workspace/drive/api/guides/limits",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "revoke",
      "title": "Manage links between your Google Account & apps from other developers",
      "href": "https://support.google.com/accounts/answer/13533235?hl=en",
      "publisher": "Google Account Help",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "pricing",
      "title": "Compare Flexible Pricing Plan Options",
      "href": "https://workspace.google.com/pricing?hl=en",
      "publisher": "Google Workspace",
      "reviewedAt": "2026-09-06"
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
  "seoTitle": "Google Drive MCP and CLI · Find, read and share files",
  "socialTitle": "Google Drive MCP and CLI · Find, read and share files",
  "socialDescription": "Find and read files with Google Drive MCP or the official CLI. Sharing a folder or moving a file to Trash needs a separate decision.",
  "description": "Find and read files with Google Drive MCP or the official CLI. Sharing a folder or moving a file to Trash needs a separate decision.",
  "llmSummary": "Find and read files with Google Drive MCP or the official CLI. Sharing a folder or moving a file to Trash needs a separate decision. Search accessible files, inspect permissions and revisions or read content. The server also exposes uploads, copies, sharing, comments and trash operations. For a share, check the exact file, recipient and role. For a copy, check its destination folder and who can already open that folder. The Google Workspace CLI (gwscli) is official. The older gws is community maintained. Check the Workspace AI Tools Addendum for external agent access from February 1, 2027. Documentation review only. See the sourced ChatGPT, Claude and Codex examples for setup and limits.",
  "audience": "People and agents evaluating Drive setup, authorization, file search, and file changes.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "google-drive",
    "files",
    "storage",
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
  "published": "2026-09-06",
  "canonicalPath": "/products/google-drive",
  "previewImageAlt": "Google Drive agent access guide covering drive files, permissions and revisions.",
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Google lists its Drive MCP server as generally available at https://drivemcp.googleapis.com/mcp/v1. Search accessible files, inspect permissions and revisions or read content. The server also exposes uploads, copies, sharing, comments and trash operations.",
      "sourceIds": [
        "mcp",
        "workspace-mcp",
        "workspace-approvals"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The reviewed Google pages establish remote MCP tools and compatible hosts, but do not establish an interactive MCP Apps interface or a Google Drive app-rendering contract. Do not infer MCP Apps support from MCP support.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "Google’s Drive API v3 provides documented REST methods for listing and searching files, retrieving metadata, downloading blob content, exporting Google Workspace documents, and creating or copying files. OAuth scopes and the authenticated user’s file role determine the effective boundary. Check the February 2027 requirements for external AI tools.",
      "sourceIds": [
        "scopes",
        "files-list",
        "files-get",
        "downloads",
        "create-file",
        "search-files",
        "workspace-tiers",
        "workspace-addendum"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "Google’s official gwscli supports drive files, permissions and revisions. The similarly named gws is maintained separately by the community.",
      "sourceIds": [
        "workspace-cli",
        "gws-cli"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "Drive for desktop can sync files on a person’s computer, but no reviewed first-party Google source establishes that as an agent local-file workspace. A CLI’s local credential file or local installation is not evidence that an agent can operate arbitrary Drive files offline.",
      "sourceIds": []
    }
  ],
  "clientTasks": [
    {
      "client": "chatgpt",
      "question": "Can ChatGPT find files in Google Drive?",
      "answer": "Yes. It can search files and folders the connected Google account can open.",
      "setup": "Connect Google Drive in ChatGPT using the Google account that can open the file.",
      "limit": "A file can appear in a search even when its contents cannot be read. Check shared-drive rules and the account’s permissions.",
      "prompt": "Find the most recently edited file called [title] in [Drive folder]. Show the owner, date and link before reading it.",
      "sourceIds": [
        "chatgpt-task"
      ]
    },
    {
      "client": "claude",
      "question": "Can Claude read a Google Drive document?",
      "answer": "Yes. It can search Drive and extract text from documents it can access.",
      "setup": "Connect Google Drive in Claude and sign in with the right account. An organization owner may need to enable the connector.",
      "limit": "The Drive text reader skips embedded images. For live editing, use the separate connector for that file type.",
      "prompt": "Find [document name] in Drive, give its link and summarize its text. Flag any references to charts you cannot read.",
      "sourceIds": [
        "claude-task"
      ]
    },
    {
      "client": "codex",
      "question": "Can Codex use Google Drive from the terminal?",
      "answer": "Yes. Google’s official Workspace CLI supports Codex and includes commands for drive files, permissions and revisions.",
      "setup": "Set up gwscli, authorize the intended Google account and install its agent skills where Codex runs.",
      "limit": "The terminal needs access to the configured CLI. Confirm the active account and allow for interactive prompts before any write.",
      "prompt": "Use gwscli to find files named [filename] in Google Drive. Return names and modification dates without downloading them.",
      "sourceIds": [
        "workspace-cli"
      ]
    },
    {
      "client": "gemini",
      "question": "Can Gemini find files in Google Drive?",
      "answer": "Yes. It can locate information in accessible documents through the Google Workspace connection.",
      "setup": "Connect Google Workspace with History enabled and choose Google Drive. Search for words from the document and specify its file type.",
      "limit": "Gemini Apps cannot move files between folders or give a reliable total file count through this connection.",
      "prompt": "Find the [file type] in my Google Drive that mentions [distinctive phrase]. Return likely titles and source links. Leave every file in place.",
      "sourceIds": [
        "gemini-ws"
      ]
    }
  ]
}
---

## A first check in Google Drive

Ask for up to three files matching a title in a named folder. Compare owners and last-edited dates, then choose one link. This avoids reading a stale copy just because it has the expected title.

For a share, check the exact file, recipient and role. For a copy, check its destination folder and who can already open that folder.

## Which connection should I choose?

For a chat, use the client instructions above. For an agent you configure yourself, Google’s [Drive MCP server](https://developers.google.com/workspace/drive/api/guides/configure-mcp-server) is generally available. Search accessible files, inspect permissions and revisions or read content. The server also exposes uploads, copies, sharing, comments and trash operations.

For a terminal, start with [Google’s official gwscli](https://developers.google.com/workspace/guides/workspace-cli). If a setup guide says `gws`, it refers to a different CLI. Check the account and enabled commands before relying on an unattended run.

### When will Google ask for approval?

With a personal Google account, authorized reads can run without another confirmation. Some private changes can also run immediately. Shared changes and sends can trigger prompts, and managed accounts follow organization policy. See [Google’s approval rules](https://developers.google.com/workspace/guides/mcp-elicitation).

### What changes on February 1, 2027?

Google’s [published timeline](https://developers.google.com/workspace/guides/quota-usage-tiers) calls for external AI tools accessing Workspace data to use Google’s MCP servers or its official CLI from that date. The [addendum](https://workspace.google.com/terms/ai-tools/) describes an exception for qualifying internal tools certified by a Workspace administrator. Review which route applies before building on REST.

## Account to first useful task

Google’s Drive help describes using Drive in a browser at drive.google.com, and its Drive API Python quickstart requires a Google Cloud project plus a Google account with Drive enabled. That is an account prerequisite, not proof that an agent can create an account. Treat signup, email or phone verification, recovery setup, and any Workspace domain purchase as human work. [Create a Google Account](https://support.google.com/accounts/answer/27441?hl=en); [How to use Google Drive](https://support.google.com/drive/answer/2424384?hl=en); [Python quickstart](https://developers.google.com/workspace/drive/api/quickstart/python).

For an API integration, enable the Drive API in a Cloud project, configure the OAuth consent screen, create a client, and send the person through Google’s authorization screen. Google’s quickstart calls its simplified flow appropriate for testing and recommends the full authorization guidance for production. OAuth provides the access token and, when the application asks for offline access, a refresh token; the person chooses the account and accepts the requested scopes. [Python quickstart](https://developers.google.com/workspace/drive/api/quickstart/python); [Using OAuth 2.0](https://developers.google.com/identity/protocols/oauth2).

The scope is the real data boundary. The Python quickstart uses `https://www.googleapis.com/auth/drive.metadata.readonly` to list names and IDs. `drive.file` is a non-sensitive per-file scope: it can create files or modify files the user opens with the app or shares through a picker, not the entire Drive. `drive.readonly` and `drive` are restricted Drive-wide scopes and can require additional verification or a security assessment if restricted-scope data is stored on servers. [Choose Google Drive API scopes](https://developers.google.com/workspace/drive/api/guides/api-specific-auth).

The prompt supplies another boundary, but it is an application rule. Asking an agent to “look at one file” does not turn a Drive-wide OAuth grant into a one-file token. A host should enforce the smaller task in its tool arguments and display the actual granted scopes. A person can review or remove a linked app from Google Account settings; removal stops future access, while data already copied by the app may require a separate deletion request. [Manage links between your Google Account & apps from other developers](https://support.google.com/accounts/answer/13533235?hl=en); [How user authorization works](https://developers.google.com/identity/oauth2/web/guides/how-user-authz-works).

## API actions and human handoffs

`files.list` returns files for the authorized user. Use the `q` query to bound the search, set a small `pageSize`, and treat a non-empty `nextPageToken` as evidence that the page is incomplete. The method returns trashed files by default unless `trashed = false` is included. The default `fields` set is only `kind`, `id`, `name`, `mimeType`, and `resourceKey`. [Files: list](https://developers.google.com/workspace/drive/api/reference/rest/v3/files/list); [Search for files and folders](https://developers.google.com/workspace/drive/api/guides/search-files).

`files.get` retrieves metadata by file ID. `alt=media` downloads blob content stored in Drive. Google Docs, Sheets, and Slides need `files.export` instead of `alt=media`. Check `capabilities.canDownload` before a download. [Files: get](https://developers.google.com/workspace/drive/api/reference/rest/v3/files/get); [Download and export files](https://developers.google.com/workspace/drive/api/guides/manage-downloads).

File-sharing roles add a second boundary after OAuth. Viewer, Commenter, Editor, and Owner are distinct. Folder access is inherited by files inside the folder. A token with a write-capable scope cannot bypass a file role or a Workspace policy. [Share files from Google Drive](https://support.google.com/drive/answer/2494822?hl=en).

## OAuth, admin, and operational limits

An OAuth app in Testing is limited to up to 100 listed test users. Restricted Drive scopes face additional verification. In a Workspace domain, administrators can inspect an app’s client ID, requested scopes, ownership, and verification status, then set access to Trusted, Limited, Specific Google data, or Blocked. Restricting a service can stop untrusted apps and revoke existing tokens. [Manage App Audience](https://support.google.com/cloud/answer/15549945?hl=en); [Control which apps access Google Workspace data](https://support.google.com/a/answer/7281227?hl=en).

## Related Google Workspace guides

[Gmail](/products/gmail) · [Google Calendar](/products/google-calendar) · [Google Docs](/products/google-docs) · [Google Sheets](/products/google-sheets) · [Google Slides](/products/google-slides)
