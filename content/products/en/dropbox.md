---
{
  "title": "Dropbox",
  "slug": "dropbox",
  "vendor": "Dropbox",
  "category": "Files & storage",
  "categorySlug": "files-storage",
  "order": 24,
  "homepage": "https://www.dropbox.com/",
  "aliases": [
    "dbx",
    "Dropbox files",
    "cloud storage",
    "shared links",
    "Dropbox MCP"
  ],
  "summary": "Browse, search, and manage authorized Dropbox files through the Dropbox API or Dropbox’s remote MCP server in open beta.",
  "scope": "Existing Dropbox accounts, the Dropbox HTTP API v2, and Dropbox’s remote file MCP server at mcp.dropbox.com/mcp. OAuth scopes, App Folder versus Full Dropbox access, team admin app controls, and the selected MCP host govern access. Dropbox Dash MCP and DocSend MCP are separate products and are out of scope. This is a documentation review, not a live account or file test.",
  "bestFor": "Finding and summarizing authorized Dropbox files after a person grants scoped access.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": false,
    "summary": "A view-only shared link can be opened and downloaded without a Dropbox account. Joining a shared folder, searching a private Dropbox, and API or MCP file operations require an authorized account.",
    "actions": [
      {
        "name": "Open a shared link without an account",
        "kind": "browse",
        "accessMethod": "public-web",
        "summary": "Preview or download the file or folder the owner shared by link, without creating a Dropbox account.",
        "entrypoint": "Dropbox shared link supplied by the file owner",
        "inputs": "Shared link URL",
        "outputs": "Preview and, when the link allows it, a local download that does not sync back to Dropbox",
        "requirements": "The owner must share a link. Team or Professional link settings can add passwords, expiration, or restrict who can open the link. Joining a shared folder still requires an account.",
        "sourceIds": [
          "share-outside",
          "join-folder"
        ]
      }
    ],
    "authBoundary": {
      "firstAction": "Listing, searching, or changing a private Dropbox through the API or MCP",
      "detail": "Private Dropbox operations need OAuth. A shared link does not grant API or MCP access to the rest of the owner’s Dropbox. Joining a shared folder requires creating or using a Dropbox account.",
      "sourceIds": [
        "oauth",
        "list-folder",
        "join-folder"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "Create the Dropbox account in a browser or app first.",
      "detail": "Dropbox documents an interactive sign-up on dropbox.com or in the desktop or mobile app, including email and password or Continue with Google or Apple, plus agreement to Dropbox terms. The flow can continue with 2 GB Dropbox Basic or a paid plan. Autonomous signup is not verified here.",
      "sourceIds": [
        "create-account"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "A person must approve Dropbox OAuth for the selected app or MCP client.",
      "detail": "API integrations need a Dropbox app, selected scopes, App Folder or Full Dropbox access, and user authorization. The official remote MCP server uses Dropbox OAuth. Cursor, Claude Code, Claude Web, ChatGPT Web, and ChatGPT Codex can use Dynamic Client Registration; other MCP clients need a Dropbox app, redirect URI, and credentials. Claude custom connectors are documented as available on select Claude plans, and ChatGPT Web requires Developer Mode on certain plans. Team admins can block new app connections.",
      "sourceIds": [
        "oauth",
        "mcp",
        "admin-apps",
        "apps"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Agent checkout for paid Dropbox storage is not verified.",
      "detail": "Dropbox documents a free 2 GB Basic plan and paid Plus, Standard, Advanced, and Enterprise plans. Recovery windows, transfer sizes, and some sharing controls vary by plan. No reviewed page establishes that an external agent can complete billing or change a plan. Treat subscription decisions as human-owned.",
      "sourceIds": [
        "plans"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "List or search files when the token allows it; treat creates, moves, and deletes as a later human-approved step.",
      "detail": "The Dropbox API documents list_folder, get_metadata, download, and upload under scoped OAuth. The official remote MCP beta lists browse, search, metadata, text extraction, create, copy, move, delete, shared links, file requests, and restore tools. GetFileContent and CreateFile are documented up to 5 MB. This is documented capability, not a completed live agent run.",
      "sourceIds": [
        "list-folder",
        "get-metadata",
        "download",
        "upload",
        "mcp"
      ]
    }
  ],
  "routes": [
    {
      "name": "Dropbox API v2 with user OAuth",
      "description": "Register a Dropbox app, request the smallest scopes, and call HTTP API v2. A read-only first task can list one folder with files/list_folder using files.metadata.read before any content.write scope is requested.",
      "feature": "connectors",
      "sourceIds": [
        "oauth",
        "list-folder",
        "get-metadata"
      ]
    },
    {
      "name": "Dropbox remote MCP server — open beta",
      "description": "Connect an MCP host to https://mcp.dropbox.com/mcp. Trusted clients can use Dynamic Client Registration; other clients need a Dropbox app. The documented tool list includes reads and writes. This article applies to an open beta and is subject to additional beta terms.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp"
      ]
    },
    {
      "name": "dbxcli (unofficial)",
      "description": "The dropbox/dbxcli repository documents a terminal client for ls, get, put, search, and related file commands after dbxcli login. Its README at tag v3.3.1 states the project is not official and is not supported by Dropbox Support.",
      "feature": "terminal",
      "sourceIds": [
        "dbxcli"
      ]
    }
  ],
  "setup": [
    {
      "title": "Choose the Dropbox and task boundary",
      "actor": "You",
      "detail": "Name the intended Dropbox account, whether the work is in a personal folder or a team folder, and a read-only goal. For the first task, ask the agent to list one folder and report names, IDs or paths, and sizes. Do not include upload, move, or delete yet."
    },
    {
      "title": "Prepare the selected route",
      "actor": "You + agent",
      "detail": "For the API, create a Dropbox app with Scoped access, choose App Folder unless Full Dropbox is required, and enable only the needed scopes. For MCP on Cursor, Claude Code, Claude Web, ChatGPT Web, or ChatGPT Codex, add https://mcp.dropbox.com/mcp and complete Dropbox OAuth. Other MCP clients need app credentials and redirect URIs. Claude custom connectors are documented as available on select Claude plans; ChatGPT Web needs Developer Mode on certain plans."
    },
    {
      "title": "Treat Dropbox MCP as beta",
      "actor": "You",
      "detail": "Dropbox’s MCP help article is labeled an open beta and says betas are subject to additional terms. Do not treat this route as a generally available, fully supported product surface. If you change app scopes later, reconnect the MCP server."
    },
    {
      "title": "Check team app policy",
      "actor": "Admin",
      "detail": "On Standard, Business, Advanced, Business Plus, and Enterprise teams, an admin can block registered integrations or specific apps. Blocking does not disconnect members who are already connected. If app creation or connection is missing, ask the team admin."
    },
    {
      "title": "Review and grant the OAuth scopes",
      "actor": "You",
      "detail": "Select the intended account and inspect the consent screen. For a first list-only API task, files.metadata.read is the documented scope for list_folder and get_metadata. files.content.read is required to download; files.content.write is required to upload. Full Dropbox is broader than an App Folder. The MCP setup page lists additional sharing and file-request scopes for the full tool set."
    },
    {
      "title": "Read one useful folder",
      "actor": "Agent",
      "detail": "List one named folder, or search for one named file, then report path or ID, name, and size. If list_folder returns has_more, stop after the first page unless the person asked for a complete listing. Stop before create, copy, move, delete, or shared-link creation. This is the proposed first task, not a live test."
    },
    {
      "title": "Review any write, share, or restore",
      "actor": "You + agent",
      "detail": "Before creating, copying, moving, deleting, restoring, or creating a shared link, show the exact paths, destinations, and whether delete goes to Deleted files. MCP CreateFile is documented for UTF-8 content up to 5 MB. Obtain an explicit human decision, then get metadata for the resulting path."
    },
    {
      "title": "Disconnect unused apps",
      "actor": "You + agent",
      "detail": "On dropbox.com, open Settings, Apps, and Disconnect the app. Disconnecting stops future access; it does not by itself prove that the app deleted data it already copied."
    }
  ],
  "sources": [
    {
      "id": "create-account",
      "title": "How to create and set up a Dropbox account",
      "href": "https://help.dropbox.com/account-access/create-account",
      "publisher": "Dropbox Help",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "oauth",
      "title": "Dropbox OAuth Guide",
      "href": "https://docs.dropboxapi.com/dropbox-api/docs/oauth",
      "publisher": "Dropbox Platform Team",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "apps",
      "title": "Dropbox App Console",
      "href": "https://www.dropbox.com/developers/apps",
      "publisher": "Dropbox Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "mcp",
      "title": "How to connect the Dropbox remote MCP server",
      "href": "https://help.dropbox.com/integrations/connect-dropbox-mcp-server",
      "publisher": "Dropbox Help",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "dash-mcp",
      "title": "How to connect the Dropbox Dash remote MCP server",
      "href": "https://help.dropbox.com/integrations/set-up-MCP-server",
      "publisher": "Dropbox Help",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "list-folder",
      "title": "files/list_folder",
      "href": "https://www.dropbox.com/developers/documentation/http/documentation#files-list_folder",
      "publisher": "Dropbox Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "get-metadata",
      "title": "files/get_metadata",
      "href": "https://www.dropbox.com/developers/documentation/http/documentation#files-get_metadata",
      "publisher": "Dropbox Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "download",
      "title": "files/download",
      "href": "https://www.dropbox.com/developers/documentation/http/documentation#files-download",
      "publisher": "Dropbox Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "upload",
      "title": "files/upload",
      "href": "https://www.dropbox.com/developers/documentation/http/documentation#files-upload",
      "publisher": "Dropbox Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "http-docs",
      "title": "Dropbox HTTP documentation",
      "href": "https://www.dropbox.com/developers/documentation/http/documentation",
      "publisher": "Dropbox Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "share-outside",
      "title": "How to share Dropbox files and folders with anyone",
      "href": "https://help.dropbox.com/share/share-outside-dropbox",
      "publisher": "Dropbox Help",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "join-folder",
      "title": "Do I need a Dropbox account to join a shared folder?",
      "href": "https://help.dropbox.com/share/join-folder-without-account",
      "publisher": "Dropbox Help",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "admin-apps",
      "title": "How to manage apps for your Dropbox team",
      "href": "https://help.dropbox.com/integrations/app-integrations",
      "publisher": "Dropbox Help",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "third-party",
      "title": "How to manage third-party apps on Dropbox",
      "href": "https://help.dropbox.com/integrations/third-party-apps",
      "publisher": "Dropbox Help",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "plans",
      "title": "Find your Dropbox plan",
      "href": "https://www.dropbox.com/plans",
      "publisher": "Dropbox",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "dbxcli",
      "title": "dbxcli README at v3.3.1",
      "href": "https://github.com/dropbox/dbxcli/blob/v3.3.1/README.md",
      "publisher": "dropbox/dbxcli maintainers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "chatgpt-task",
      "title": "Dropbox in the ChatGPT plugin directory",
      "href": "https://chatgpt.com/plugins/dropbox",
      "publisher": "OpenAI",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "claude-code-task",
      "title": "Dropbox for Claude Code",
      "href": "https://claude.com/marketplace/plugins/dropbox",
      "publisher": "Anthropic",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Dropbox with ChatGPT and Claude Code · Files and sharing",
  "socialTitle": "Dropbox with ChatGPT and Claude Code · Files and sharing",
  "socialDescription": "Find a Dropbox file from chat or a coding session, check who can open it and distinguish existing access from a new sharing link.",
  "description": "Find a Dropbox file from chat or a coding session, check who can open it and distinguish existing access from a new sharing link.",
  "llmSummary": "Dropbox documents HTTP API v2 and an official remote MCP server at mcp.dropbox.com/mcp in open beta. A user must authorize OAuth. MCP Dynamic Client Registration is documented for Cursor, Claude Code, Claude Web, ChatGPT Web and ChatGPT Codex; other clients need a Dropbox app. Official MCP tools include list, search, metadata, text extraction, create, copy, move, delete, shared links and restore. API list_folder needs files.metadata.read. dbxcli is an unofficial CLI in the Dropbox GitHub organization. Dash MCP and DocSend MCP are separate. MCP Apps are not established. See the sourced ChatGPT and Claude Code examples for setup and limits.",
  "audience": "People and agents evaluating Dropbox setup, authorization, file search, and file changes.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "dropbox",
    "files",
    "storage",
    "products",
    "account-setup",
    "agent-access",
    "oauth",
    "mcp",
    "chatgpt",
    "claude-code"
  ],
  "updated": "2027-01-01",
  "published": "2026-09-06",
  "canonicalPath": "/products/dropbox",
  "previewImageAlt": "Can My Agent Use product guide for Dropbox: OAuth, MCP beta and file actions.",
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Dropbox documents a remote MCP server at https://mcp.dropbox.com/mcp in open beta. Trusted clients can use Dynamic Client Registration; other clients need a Dropbox app. The documented tool list includes reads and writes. Claude custom connectors are available on select Claude plans. This is not Dropbox Dash MCP or DocSend MCP.",
      "sourceIds": [
        "mcp"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The reviewed Dropbox MCP help pages establish remote MCP tools and compatible hosts, but do not establish an interactive MCP Apps interface. Do not infer MCP Apps support from MCP support.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "Dropbox HTTP API v2 provides documented RPC and content endpoints, including files/list_folder, files/get_metadata, files/download, and files/upload. OAuth scopes and App Folder versus Full Dropbox access determine the effective boundary. Rate limiting returns HTTP 429 with Retry-After.",
      "sourceIds": [
        "oauth",
        "list-folder",
        "get-metadata",
        "download",
        "upload",
        "http-docs"
      ]
    },
    {
      "kind": "cli",
      "status": "community",
      "detail": "The dropbox/dbxcli repository at tag v3.3.1 documents a terminal client for listing, uploading, downloading, and searching Dropbox files. Its README states the project is not official and is not supported by Dropbox Support.",
      "sourceIds": [
        "dbxcli"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "The Dropbox desktop app can sync a local folder, but no reviewed first-party source establishes that sync folder as an agent local-file workspace. A CLI credential file is not evidence of offline Dropbox file operations.",
      "sourceIds": []
    }
  ],
  "clientTasks": [
    {
      "client": "chatgpt",
      "question": "Can ChatGPT find a file in Dropbox?",
      "answer": "Yes. The Dropbox plugin can locate files, work with their contents and save new material to Dropbox.",
      "setup": "Open the Dropbox plugin in ChatGPT and connect the account you want to use.",
      "limit": "Dropbox permissions still apply. Creating a shared link is a separate action with its own audience.",
      "prompt": "Find [filename] in Dropbox and list its main sections with a link to the original. Do not create a public sharing link.",
      "sourceIds": [
        "chatgpt-task"
      ]
    },
    {
      "client": "claude-code",
      "question": "Can Claude Code find a document in Dropbox?",
      "answer": "Yes. The Dropbox plugin supports searching files and organizing content with the connected user’s permissions.",
      "setup": "Install the Dropbox plugin in Claude Code and complete its connection steps for the intended project.",
      "limit": "Creating a sharing link or saving generated files changes Dropbox. Specify whether you want an existing link or a new share.",
      "prompt": "Find [filename] in [Dropbox folder]. Tell me which existing file is newest. Do not create or share any links.",
      "sourceIds": [
        "claude-code-task"
      ]
    }
  ]
}
---

Dropbox is a good fit for a bounded file task after a person has connected an existing account. The useful first handoff is simple: ask the agent to list one named folder and report paths or IDs, names, and sizes. Stop before upload, move, delete, or shared-link creation. This guide records documented routes, not a live test. Compare with [Google Drive](/products/google-drive) and [Box](/products/box) when the files already live there. Dropbox Dash MCP and DocSend MCP are separate products.

## Account to first useful task

Dropbox’s help describes creating an account on dropbox.com with email, name, password, and agreement to Dropbox terms, or signing up from the desktop or mobile app. The same article says you can continue with a 2 GB Dropbox Basic plan or choose a paid plan. That is an account prerequisite, not proof that an agent can create an account. [How to create and set up a Dropbox account](https://help.dropbox.com/account-access/create-account).

For an API integration, register one app in the Dropbox App Console, choose Scoped access, choose App Folder unless the task needs existing files across the account, and select only the scopes the first task needs. Dropbox OAuth 2.0 returns a short-lived access token. Apps that must call the API while the user is away need `token_access_type=offline` so the token endpoint also returns a refresh token. Generated tokens in the App Console are only for the developer’s own account. [OAuth Guide](https://docs.dropboxapi.com/dropbox-api/docs/oauth); [App Console](https://www.dropbox.com/developers/apps).

The scope is the real data boundary. `files.metadata.read` is the documented scope for `files/list_folder` and `files/get_metadata`. `files.content.read` is required to download; `files.content.write` is required to upload. App Folder limits the app to its own folder under Apps; Full Dropbox covers the user’s account. Asking an agent to “look at one file” does not turn a Full Dropbox grant into a one-file token. [files/list_folder](https://www.dropbox.com/developers/documentation/http/documentation#files-list_folder); [files/download](https://www.dropbox.com/developers/documentation/http/documentation#files-download); [files/upload](https://www.dropbox.com/developers/documentation/http/documentation#files-upload).

A view-only shared link can be opened and downloaded without a Dropbox account. Joining a shared folder still requires an account. A Dropbox user can also collect uploads through a file request without the uploader having an account; that is the owner’s request URL, not API access to the rest of the Dropbox. [Share with anyone](https://help.dropbox.com/share/share-outside-dropbox); [Join a shared folder](https://help.dropbox.com/share/join-folder-without-account).

## Dropbox’s official remote MCP beta

Dropbox documents a remote MCP server at `https://mcp.dropbox.com/mcp`. The help article is labeled an open beta and says betas are subject to additional terms. Dynamic Client Registration is documented for Claude Code, Claude Web, ChatGPT Codex, ChatGPT Web, and Cursor. Claude custom connectors are documented as available on select Claude plans. ChatGPT Web requires Developer Mode on certain plans. Other MCP clients need a Dropbox app, redirect URIs, and credentials; generated access tokens are short-lived. If you change app scopes, reconnect. [How to connect the Dropbox remote MCP server](https://help.dropbox.com/integrations/connect-dropbox-mcp-server).

The documented tool list includes reads and writes: `ListFolder`, `GetFileMetadata`, `GetFileContent`, `Search`, `WhoAmI`, `GetUsageAndQuota`, `CreateFolder`, `CreateFile`, `Copy`, `Move`, `Delete`, `CheckJobStatus`, `DownloadLink`, shared-link and file-request tools, revision and restore tools, plus `GetTranscript` and `GetMarkdown`. `ListFolder` returns up to 100 items per call. `GetFileContent` extracts text from PDFs, Word documents, and other text-representable files up to 5 MB and still returns Dropbox links when extraction fails. `CreateFile` creates a text-oriented file from inline UTF-8 content up to 5 MB. `Delete` moves items to Deleted files; recovery depends on the plan’s recovery window. Do not treat third-party “read-only MCP” summaries as a substitute for this tool list. [How to connect the Dropbox remote MCP server](https://help.dropbox.com/integrations/connect-dropbox-mcp-server).

Dropbox Dash uses a different remote server at `https://mcp.dropbox.com/dash`, with Dash-specific search and document tools. That is not this Dropbox files guide. [Dropbox Dash remote MCP](https://help.dropbox.com/integrations/set-up-MCP-server).

The reviewed sources establish MCP tools, not an interactive MCP Apps surface.

## API actions and human handoffs

`files/list_folder` starts returning folder contents at `https://api.dropboxapi.com/2/files/list_folder`. If `has_more` is true, continue with the returned cursor. Simultaneous identical `list_folder` calls from the same app for the same user may return `auth.RateLimitError`. [files/list_folder](https://www.dropbox.com/developers/documentation/http/documentation#files-list_folder).

`files/get_metadata` returns metadata for a file or folder; metadata for the root folder is unsupported. `files/download` uses the content host `https://content.dropboxapi.com/2/files/download` with a `Dropbox-API-Arg` path or ID. [files/get_metadata](https://www.dropbox.com/developers/documentation/http/documentation#files-get_metadata); [files/download](https://www.dropbox.com/developers/documentation/http/documentation#files-download).

HTTP 429 means the app is rate limited. Wait for the seconds in the `Retry-After` header. JSON bodies may use `too_many_requests` or `too_many_write_operations`. [Dropbox HTTP documentation](https://www.dropbox.com/developers/documentation/http/documentation).

## Admin, plans, and revocation

On Dropbox Standard, Business, Advanced, Business Plus, and Enterprise teams, an admin can block registered integrations or specific apps from the admin console Integrations tab. Blocking does not disconnect members who are already connected. [How to manage apps for your Dropbox team](https://help.dropbox.com/integrations/app-integrations).

A person can disconnect an app from dropbox.com Settings, Apps, Disconnect. [How to manage third-party apps on Dropbox](https://help.dropbox.com/integrations/third-party-apps).

Dropbox Basic is documented as 2 GB. Paid Plus, Standard, and Advanced plans advertise different storage, restore windows, and sharing controls. Those pages do not document an external agent completing checkout. [Find your Dropbox plan](https://www.dropbox.com/plans).

## CLI and local-file boundaries

The `dropbox/dbxcli` repository at tag `v3.3.1` documents a terminal client for `ls`, `get`, `put`, `search`, and related commands after `dbxcli login`. Its README states the project is **not official**, has no formal Dropbox support, and is not supported by Dropbox Support. Attribute this route to the `dbxcli` maintainers, not to Dropbox as an official CLI. [dbxcli README at v3.3.1](https://github.com/dropbox/dbxcli/blob/v3.3.1/README.md).

The Dropbox desktop app can sync a local folder. This review does not establish that folder as an agent local-file workspace. Keep the CLI row separate from MCP and keep local-files unverified.

## Source review notes

Every source in the structured record was opened or read on 2026-09-06 except the Dropbox remote MCP help article, which was re-opened on **2026-09-09** and still describes an open beta at `https://mcp.dropbox.com/mcp` with DCR for a named client list. The dates below are editorial review dates; they are not claims that every page was published on that date.
