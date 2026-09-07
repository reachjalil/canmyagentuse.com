---
{
  "title": "Joplin",
  "slug": "joplin",
  "vendor": "Joplin",
  "category": "Notes & knowledge",
  "categorySlug": "note-taking",
  "order": 17,
  "homepage": "https://joplinapp.org/",
  "aliases": [
    "Joplin Cloud",
    "Joplin Terminal",
    "Web Clipper",
    "local notes"
  ],
  "summary": "Work with local notes through official MCP, a desktop Data API or the terminal app. Cloud sync is optional.",
  "scope": "Local Joplin profiles, the documented desktop MCP and Web Clipper Data API, and the official terminal app. Joplin Cloud signup and billing are separate from local note access.",
  "bestFor": "Local notes with official agent tools and a choice of sync providers.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": false,
    "summary": "An agent can interact with local notes through the Joplin terminal application or inspect exported Markdown files without requiring a Joplin Cloud account or network credentials.",
    "actions": [
      {
        "name": "Local terminal note inspection and management",
        "kind": "local-dev",
        "accessMethod": "local-tools",
        "summary": "Run terminal shell commands to view, search, and edit notes within the local Joplin profile.",
        "entrypoint": "joplin CLI",
        "inputs": "Terminal profile path, search query, note title, Markdown body",
        "outputs": "Plain text note content, notebook hierarchies, tag associations",
        "requirements": "Local terminal application installed; local profile access; no cloud account required",
        "sourceIds": [
          "terminal",
          "overview"
        ]
      },
      {
        "name": "Markdown note import and export",
        "kind": "local-dev",
        "accessMethod": "local-tools",
        "summary": "Exchange structured notes and folders as local Markdown files without cloud dependencies.",
        "entrypoint": "Local export directory",
        "inputs": "Exported Markdown files and frontmatter metadata",
        "outputs": "Imported notes into local Joplin profile",
        "requirements": "Filesystem read/write access",
        "sourceIds": [
          "import-export"
        ]
      }
    ],
    "authBoundary": {
      "firstAction": "Enabling desktop Web Clipper / MCP API (requires local desktop authorization token) or configuring Joplin Cloud / WebDAV synchronization.",
      "detail": "Local terminal notes require no credentials. Connecting via the local desktop MCP server requires enabling Web Clipper and approving an authorization token. Syncing across devices requires account credentials for Joplin Cloud or an external storage provider.",
      "sourceIds": [
        "authorization",
        "mcp",
        "cloud-sync"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "conditional",
      "summary": "Start locally; choose Cloud separately.",
      "detail": "Local desktop and terminal workflows start from the app and its profile, without requiring Joplin Cloud. Cloud has a separate account and subscription; autonomous Cloud signup is not verified.",
      "sourceIds": [
        "overview",
        "terminal",
        "cloud-login",
        "plans"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Enable local access and supply its token.",
      "detail": "For desktop integration, start Web Clipper and provide its token, or approve a programmatic authorization request. MCP additionally needs its server and selected tools enabled. Cloud sync uses separate account credentials.",
      "sourceIds": [
        "clipper",
        "authorization",
        "mcp",
        "cloud-sync"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Cloud checkout automation is not verified.",
      "detail": "The local applications are free. Joplin Cloud is a separate paid subscription with a trial and account-based billing controls; these do not establish an autonomous purchase route.",
      "sourceIds": [
        "overview",
        "plans",
        "cloud-billing"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Read notes and make approved changes.",
      "detail": "Use enabled MCP tools, authenticated Data API requests or terminal commands. Read and write capabilities depend on the route; the shared local token has no permission scopes.",
      "sourceIds": [
        "mcp-spec",
        "data-api",
        "terminal"
      ]
    }
  ],
  "routes": [
    {
      "name": "Joplin desktop MCP",
      "description": "Use the local HTTP endpoint on the Web Clipper port, with its token and explicitly enabled tools.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp",
        "mcp-spec"
      ]
    },
    {
      "name": "Web Clipper Data API",
      "description": "A local agent calls the running desktop service for notes, notebooks and tags using token-authenticated HTTP requests.",
      "feature": "connectors",
      "sourceIds": [
        "data-api",
        "clipper"
      ]
    },
    {
      "name": "Joplin Terminal",
      "description": "Run official shell commands against the selected terminal profile; configure synchronization separately.",
      "feature": "terminal",
      "sourceIds": [
        "terminal",
        "sync"
      ]
    },
    {
      "name": "Markdown import and export",
      "description": "Exchange selected notes as Markdown files, then explicitly import approved results. This is not direct editing of a live vault.",
      "feature": "workspace-files",
      "sourceIds": [
        "import-export",
        "markdown-metadata",
        "architecture",
        "faq"
      ]
    }
  ],
  "setup": [
    {
      "title": "Select a profile and a small task",
      "actor": "You",
      "detail": "Choose the local notes the agent should inspect. Decide separately whether to sync them to Joplin Cloud or another provider."
    },
    {
      "title": "Enable the desktop connection",
      "actor": "You",
      "detail": "Start Web Clipper, note the actual port, and provide its authorization token securely. For MCP, enable the server and only the read tools needed initially."
    },
    {
      "title": "Confirm the local service",
      "actor": "Agent",
      "detail": "Check the configured service and retrieve only the requested note metadata. Do not assume a remote agent can reach the desktop's localhost endpoint."
    },
    {
      "title": "Read one note before writing",
      "actor": "You + agent",
      "detail": "Review up to five matching titles, select one note to summarize, then approve any proposed change and destination before enabling the necessary write tool."
    },
    {
      "title": "End access deliberately",
      "actor": "You",
      "detail": "Disable MCP when finished, or stop Web Clipper to stop the shared desktop service. This stops service access; it is not documented as per-client token revocation."
    }
  ],
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Joplin documents a built-in local HTTP MCP server with per-tool switches, using the Web Clipper service and token.",
      "sourceIds": [
        "mcp",
        "mcp-spec"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The reviewed documentation establishes MCP tools, not an MCP Apps interface rendered inside an external chat.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "The official Data API accesses local notes through the running Web Clipper service; it is separate from Cloud account authentication.",
      "sourceIds": [
        "data-api",
        "cloud-sync"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "The Joplin Terminal application includes shell commands for notes, notebooks, import, export and sync.",
      "sourceIds": [
        "terminal"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "A live Markdown notebook workspace is not established. Import/export and external editing are supported, while live notes use SQLite and sync files are not intended for direct editing.",
      "sourceIds": [
        "architecture",
        "faq",
        "import-export",
        "external-editor"
      ]
    }
  ],
  "sources": [
    {
      "id": "overview",
      "title": "Joplin's free local applications and offline data",
      "href": "https://joplinapp.org/help/",
      "publisher": "Joplin",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "mcp",
      "title": "Official Joplin MCP setup and tool controls",
      "href": "https://joplinapp.org/help/apps/ai_mcp/",
      "publisher": "Joplin",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "mcp-spec",
      "title": "MCP transport, shared token and permission boundaries",
      "href": "https://joplinapp.org/help/dev/spec/ai_mcp/",
      "publisher": "Joplin",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "data-api",
      "title": "Joplin Data API authorization, ports and operations",
      "href": "https://joplinapp.org/help/api/references/rest_api/",
      "publisher": "Joplin",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "authorization",
      "title": "Clipper authorization and user approval",
      "href": "https://joplinapp.org/help/dev/spec/clipper_auth/",
      "publisher": "Joplin",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "clipper",
      "title": "Desktop Web Clipper service",
      "href": "https://joplinapp.org/help/apps/clipper/",
      "publisher": "Joplin",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "terminal",
      "title": "Official terminal application and shell commands",
      "href": "https://joplinapp.org/help/apps/terminal/",
      "publisher": "Joplin",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "architecture",
      "title": "Joplin local SQLite storage and application architecture",
      "href": "https://joplinapp.org/help/dev/spec/architecture/",
      "publisher": "Joplin",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "faq",
      "title": "Why sync files are not user-editable notes",
      "href": "https://joplinapp.org/help/faq/",
      "publisher": "Joplin",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "import-export",
      "title": "Importing Markdown and exporting Joplin data",
      "href": "https://joplinapp.org/help/apps/import_export/",
      "publisher": "Joplin",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "markdown-metadata",
      "title": "Markdown with front matter import and export",
      "href": "https://joplinapp.org/help/dev/spec/interop_with_frontmatter/",
      "publisher": "Joplin",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "external-editor",
      "title": "Supported external text editor handoff",
      "href": "https://joplinapp.org/help/apps/external_text_editor/",
      "publisher": "Joplin",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "sync",
      "title": "Synchronization providers and local changes",
      "href": "https://joplinapp.org/help/apps/sync/",
      "publisher": "Joplin",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "cloud-sync",
      "title": "Joplin Cloud synchronization credentials",
      "href": "https://joplinapp.org/help/apps/sync/joplin_cloud/",
      "publisher": "Joplin",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "cloud-login",
      "title": "Joplin Cloud account login and signup",
      "href": "https://joplincloud.com/login",
      "publisher": "Joplin",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "plans",
      "title": "Joplin Cloud plans, storage and attachment limits",
      "href": "https://joplinapp.org/plans/",
      "publisher": "Joplin",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "cloud-billing",
      "title": "Cloud subscription, trial and cancellation controls",
      "href": "https://joplincloud.com/help/",
      "publisher": "Joplin",
      "reviewedAt": "2026-09-04"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Joplin? Local MCP, API, CLI and Cloud setup",
  "socialTitle": "Can my agent use Joplin?",
  "socialDescription": "Work with local notes through official MCP, a desktop Data API or the terminal app. Cloud sync is optional.",
  "description": "Work with local notes through official MCP, a desktop Data API or the terminal app. Cloud sync is optional.",
  "llmSummary": "Work with local notes through official MCP, a desktop Data API or the terminal app. Cloud sync is optional.",
  "audience": "People and agents choosing a note-taking service with suitable agent access.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "joplin",
    "note-taking",
    "products",
    "agent-access",
    "local-notes"
  ],
  "updated": "2026-09-06",
  "published": "2026-09-06",
  "canonicalPath": "/products/joplin",
  "previewImageAlt": "Can My Agent Use guide to Joplin local notes, agent connections and Cloud setup."
}
---

## Local notes come before a Cloud account

Joplin's free applications keep note data on your device and work offline. A local desktop or terminal workflow can therefore start before choosing a Cloud account. This is the practical distinction for an agent: selecting and authorizing the local profile is separate from signing up for hosted synchronization. [Joplin overview](https://joplinapp.org/help/) · [Terminal application](https://joplinapp.org/help/apps/terminal/)

Sync can use Joplin Cloud, WebDAV, Nextcloud, Dropbox, OneDrive, S3 or a local filesystem target. For Joplin Cloud, select that target and enter its email and password. A Cloud login does not substitute for the desktop API token. [Sync options](https://joplinapp.org/help/apps/sync/) · [Cloud connection](https://joplinapp.org/help/apps/sync/joplin_cloud/)

## Official MCP, with tool switches

Joplin documents a built-in HTTP MCP endpoint at `http://127.0.0.1:PORT/mcp?token=YOUR_TOKEN`. Start Web Clipper, enable MCP and select the required tools. The server and tools are initially off. Its localhost listener requires an agent that can reach that computer; this is not a hosted Joplin Cloud endpoint. [MCP setup](https://joplinapp.org/help/apps/ai_mcp/)

The token is shared with the Data API and has **no permission scopes**. MCP switches limit the exposed tools; they do not make the credential read-only or notebook-scoped. Treat a named notebook as a task boundary. Joplin does not prompt for each enabled write, so arrange approval in the agent workflow. MCP Apps remain unverified. [MCP security boundaries](https://joplinapp.org/help/dev/spec/ai_mcp/) · [Write behavior](https://joplinapp.org/help/apps/ai_mcp/)

## The Data API needs a running local service

The desktop Data API operates through Web Clipper, normally on port **41184**. Read the actual port in settings; documented discovery checks ports 41184–41194 using `/ping`. Authenticated requests carry the token as a query parameter. Protect that credential in client configuration and logs. [Data API reference](https://joplinapp.org/help/api/references/rest_api/) · [Desktop service](https://joplinapp.org/help/apps/clipper/)

An application can request access programmatically with `/auth`, but Joplin still asks the user to accept or reject it before releasing the API token. The Data API supports reads, creation, updates and deletion; it is broader than a carefully selected MCP tool set. [Authorization flow](https://joplinapp.org/help/dev/spec/clipper_auth/) · [Available API operations](https://joplinapp.org/help/api/references/rest_api/)

## CLI and Markdown exchange are different workflows

The official terminal app supports shell commands for searching, reading, creating and editing notes, plus import, export and sync. Select its intended profile before operating. Its API-server command is explicitly experimental and recommends a separate profile to avoid concurrent access. [Terminal commands](https://joplinapp.org/help/apps/terminal/)

Live Joplin notes reside in **SQLite**. The sync directory is also a managed data format, not an editable Markdown vault. Use the supported external-editor handoff for an existing note, or export selected notes as Markdown and explicitly import approved results. Markdown with front matter preserves supported metadata; JEX is the documented lossless backup format. Editing an export alone does not update the original note. [Storage architecture](https://joplinapp.org/help/dev/spec/architecture/) · [Sync-file limitation](https://joplinapp.org/help/faq/) · [External editing](https://joplinapp.org/help/apps/external_text_editor/) · [Markdown metadata](https://joplinapp.org/help/dev/spec/interop_with_frontmatter/) · [Import and backup formats](https://joplinapp.org/help/apps/import_export/)

## Cloud is optional and separately billed

Cloud Basic includes 2 GB of storage with a 10 MB per-note or attachment limit; Pro includes 30 GB with a 200 MB limit. Review the current monthly or annual price and collaboration features before choosing. These hosted limits are separate from local API access. [Cloud plans](https://joplinapp.org/plans/)

The subscription starts with a 14-day trial; billing follows unless canceled. Account owners manage payment details, plans and cancellation through **Profile → Manage subscription**. This review does not verify autonomous signup or checkout. [Cloud billing and cancellation](https://joplincloud.com/help/)

## A bounded first task, then disconnect

Suggested first task: enable search and read tools, find at most five matching note titles, then summarize one selected note. Review a proposed change before enabling writes. A local connection can still send retrieved content to the external agent's model provider. [MCP controls and data handling](https://joplinapp.org/help/apps/ai_mcp/)

Disable MCP when finished, or stop Web Clipper to stop the shared service. These are service controls; the reviewed documentation does not establish per-client token revocation. [MCP lifecycle](https://joplinapp.org/help/dev/spec/ai_mcp/)

This is documentation review, with no installation, account creation or note mutation performed. Compare the alternatives in [Which notes app can my agent use?](/news/which-notes-app-can-my-agent-use).
