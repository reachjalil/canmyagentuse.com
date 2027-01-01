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
    "documents"
  ],
  "summary": "Search and read authorized Drive files through Google’s Drive API or its first-party remote MCP server in Developer Preview.",
  "scope": "Existing Google accounts with Drive enabled, the Google Drive API, and Google’s remote Drive MCP server. OAuth consent, file-sharing roles, Workspace administrator policy, and the selected MCP host govern access. This review covers Drive file search, metadata, content, and create or copy actions. Docs, Sheets, and Slides MCP are separate products with their own guides. Domain-wide delegation is a Workspace administrator grant for service accounts, not a consumer-account route. Documentation reviewed on 2026-09-09; no account, OAuth, MCP, or file operation was live-tested.",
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
      "summary": "A person must select the account and approve OAuth access.",
      "detail": "The API route needs a Cloud project, enabled Drive API, OAuth client, consent configuration, and user authorization. The remote MCP route also needs the Drive MCP API enabled and an OAuth-capable MCP host. Google still lists Drive MCP among Developer Preview Program features. Workspace administrators can restrict third-party OAuth clients, and file-sharing roles still limit what the authorized user can read or change. Domain-wide delegation is a Workspace super-administrator grant for service accounts; it does not apply to consumer Google Accounts. Claude custom connectors require an Enterprise, Pro, Max, or Team plan. Antigravity is a separately documented host.",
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
      "summary": "Agent checkout for Google Workspace or extra Drive storage is not verified.",
      "detail": "Standard Drive API use is documented as available at no additional cost today, with overage billing planned later in 2026 after at least 90 days’ notice. Google Workspace pricing and Drive storage limits exist, but no reviewed page establishes that an external agent can complete billing, add users, or buy storage. Treat subscription decisions as human-owned.",
      "sourceIds": [
        "pricing",
        "quota"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Search and read files when the token and sharing role allow it; treat creates and copies as a later human-approved step.",
      "detail": "The Drive API documents files.list, files.get, blob download, Workspace export, create, and copy. The first-party Drive MCP preview lists search_files, list_recent_files, get_file_metadata, get_file_permissions, read_file_content, download_file_content, create_file, and copy_file. MCP starter scopes include drive.readonly and the write-capable drive.file scope. Tool existence does not grant write authority, and Drive MCP does not establish Docs, Sheets, or Slides MCP. This is documented capability, not a completed live agent run.",
      "sourceIds": [
        "search-files",
        "files-list",
        "files-get",
        "downloads",
        "create-file",
        "mcp",
        "mcp-search",
        "mcp-create",
        "mcp-copy"
      ]
    }
  ],
  "routes": [
    {
      "name": "Google Drive API with user OAuth",
      "description": "Build a Google Cloud project and OAuth client, request the smallest Drive scope, and call the REST API. A read-only first task can list a small, filtered set of files with files.list before any write scope is requested.",
      "feature": "connectors",
      "sourceIds": [
        "quickstart",
        "scopes",
        "files-list",
        "search-files"
      ]
    },
    {
      "name": "Google remote Drive MCP — Developer Preview",
      "description": "Enable both Google Drive API and Drive MCP API in a Cloud project, configure the documented starter scopes, then connect an OAuth-capable MCP host to https://drivemcp.googleapis.com/mcp/v1 over HTTP. Google announced this server as Developer Preview on April 22, 2026 and still lists it on the Developer Preview Program page. Claude custom connectors require Enterprise, Pro, Max, or Team. Antigravity is a separately documented host. Universal Search MCP is a different preview server.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp",
        "mcp-search",
        "mcp-create",
        "mcp-copy",
        "release-notes",
        "preview"
      ]
    },
    {
      "name": "Google Workspace CLI (gws)",
      "description": "The community-maintained gws repository dynamically exposes Google Discovery APIs and documents Drive helpers such as files list and +upload. It requires a local install and Google OAuth setup; its own README says it is not an officially supported Google product.",
      "feature": "terminal",
      "sourceIds": [
        "gws-cli",
        "gws-context"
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
      "title": "Prepare the selected route",
      "actor": "You + agent",
      "detail": "For the API, create or select a Cloud project, enable Google Drive API, configure the OAuth consent screen, and create a client of the right application type. For Google’s MCP preview, also enable Drive MCP API, add the documented starter scopes (drive.readonly and drive.file), and use a host that supports remote HTTP MCP and OAuth. Claude custom connectors require an Enterprise, Pro, Max, or Team plan. Antigravity is a separately documented host with its own OAuth redirect."
    },
    {
      "title": "Treat Drive MCP as Pre-GA",
      "actor": "You",
      "detail": "The current Drive MCP setup page documents a Cloud project, APIs, OAuth, and a compatible host. It does not list a separate preview-application form. Google’s Developer Preview Program page still lists the Drive MCP server among Pre-GA features, and Pre-GA terms can restrict sharing an integration outside your domain or company. Do not treat this route as generally available."
    },
    {
      "title": "Check organization policy and file role",
      "actor": "Admin",
      "detail": "A Workspace security administrator may need to mark a client Trusted, Limited, Specific Google data, or Blocked. Separately check the file or folder role: Viewer, Commenter, Editor, or Owner. Folder access is inherited by files inside it. Organization policy can block Public or Anyone with the link sharing. Domain-wide delegation for a service account is a super-administrator grant and does not apply to consumer accounts."
    },
    {
      "title": "Review and grant the OAuth scopes",
      "actor": "You",
      "detail": "Select the intended account and inspect the consent screen. For a metadata-only first API task, the Python quickstart uses drive.metadata.readonly. drive.readonly is a restricted Drive-wide read scope. drive.file is a non-sensitive per-file create and modify scope, not a Drive-wide grant, and it is still write-capable. Request drive or other restricted write scopes only for an approved mutation, and check the host’s effective grant."
    },
    {
      "title": "Read one useful file",
      "actor": "Agent",
      "detail": "Search with a bounded query or list a small page of recent files, then retrieve metadata for one selected ID. Report the file ID, title, MIME type, and owner. Stop before create, copy, download of unknown files, or permission changes. This is the proposed first task, not a live test."
    },
    {
      "title": "Review any create, copy, or download",
      "actor": "You + agent",
      "detail": "Before creating, copying, or downloading, show the exact file ID, parent, title, MIME type, and destination. Creating a file can consume the user’s storage quota; copying does not copy the source file’s sharing settings. Obtain an explicit human decision before the host executes the change, then get the resulting file metadata to verify the ID and title."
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
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "workspace-mcp",
      "title": "Configure the Google Workspace MCP servers",
      "href": "https://developers.google.com/workspace/guides/configure-mcp-servers",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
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
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Google Drive? Setup, OAuth and files",
  "socialTitle": "Can my agent use Google Drive?",
  "socialDescription": "Search and read authorized Drive files through Google’s API or MCP preview, after account authorization.",
  "description": "Search and read authorized Drive files through Google’s Drive API or first-party MCP preview, with human approval for creates and copies.",
  "llmSummary": "Google Drive has a documented REST API and a first-party remote Drive MCP server announced as Developer Preview on April 22, 2026. A user must authorize OAuth access, and Workspace administrators and file-sharing roles can restrict it. Domain-wide delegation is a Workspace admin grant for service accounts, not a consumer-account route. The API supports list, get, download or export, create, and copy. The MCP preview lists search, recent files, metadata, permissions, read, download, create, and copy tools. MCP starter scopes include drive.readonly and write-capable drive.file. Separate Docs, Sheets, and Slides MCP servers are documented on their own product pages; Drive MCP does not establish those interfaces. Google also lists a Universal Search MCP preview as a different server. Google Workspace CLI (gws) is a community implementation and explicitly not an officially supported Google product. MCP Apps and local-file workflows are not established. Updated 2026-09-09 from documentation; Drive MCP tool pages were last opened 2026-09-06. No live test.",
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
    "mcp"
  ],
  "updated": "2026-09-09",
  "published": "2026-09-06",
  "canonicalPath": "/products/google-drive",
  "previewImageAlt": "Can My Agent Use product guide for Google Drive: OAuth, file search and create or copy actions.",
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Google documents a remote Drive MCP server at drivemcp.googleapis.com/mcp/v1. Release notes dated April 22, 2026 call it Developer Preview, and the Developer Preview Program page still lists it. The host, OAuth client, Pre-GA terms, and Workspace policy still matter. Claude custom connectors require Enterprise, Pro, Max, or Team. Drive MCP does not establish Docs, Sheets, or Slides MCP.",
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
      "detail": "The reviewed Google pages establish remote MCP tools and compatible hosts, but do not establish an interactive MCP Apps interface or a Google Drive app-rendering contract. Do not infer MCP Apps support from MCP support.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "Google’s Drive API v3 provides documented REST methods for listing and searching files, retrieving metadata, downloading blob content, exporting Google Workspace documents, and creating or copying files. OAuth scopes and the authenticated user’s file role determine the effective boundary.",
      "sourceIds": [
        "scopes",
        "files-list",
        "files-get",
        "downloads",
        "create-file",
        "search-files"
      ]
    },
    {
      "kind": "cli",
      "status": "community",
      "detail": "The googleworkspace/cli repository documents a dynamically generated gws CLI for Google Workspace APIs, including Drive helpers such as files list and +upload. Its README explicitly says it is not an officially supported Google product; its OAuth credentials and local execution remain the operator’s responsibility.",
      "sourceIds": [
        "gws-cli",
        "gws-context"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "Drive for desktop can sync files on a person’s computer, but no reviewed first-party Google source establishes that as an agent local-file workspace. A CLI’s local credential file or local installation is not evidence that an agent can operate arbitrary Drive files offline.",
      "sourceIds": []
    }
  ]
}
---

Google Drive is a good fit for a bounded file task after a person has connected an existing account. The useful first handoff is simple: ask the agent to find one named file and report its ID, title, MIME type, and owner. Stop before upload, copy, or permission changes. This guide records documented routes, not a live test. Related Google Workspace guides: [Gmail](/products/gmail), [Google Calendar](/products/google-calendar), [Google Docs](/products/google-docs), [Google Sheets](/products/google-sheets), and [Google Slides](/products/google-slides). Compare with [Dropbox](/products/dropbox) and [Box](/products/box) when the files already live there. Drive MCP does not establish Docs, Sheets, or Slides MCP.

## Choose the route for the task

| Your task | Documented route | Setup or limit |
| --- | --- | --- |
| Open a file the owner published without sign-in | Public or anyone-with-the-link URL | Organization policy can block it |
| Find a file by name or list recent files | Drive API `files.list` or Drive MCP `search_files` | OAuth; trashed files appear unless excluded |
| Read a Google Doc, Sheet, or Slide | Drive can export; native structure is [Docs](/products/google-docs), [Sheets](/products/google-sheets), or [Slides](/products/google-slides) | Separate MCP servers and APIs |
| Create or copy a Drive file | Drive API create/copy or Drive MCP `create_file` / `copy_file` | Write-capable scope; human approval first |

## Account to first useful task

Google’s Drive help describes using Drive in a browser at drive.google.com, and its Drive API Python quickstart requires a Google Cloud project plus a Google account with Drive enabled. That is an account prerequisite, not proof that an agent can create an account. Treat signup, email or phone verification, recovery setup, and any Workspace domain purchase as human work. [Create a Google Account](https://support.google.com/accounts/answer/27441?hl=en); [How to use Google Drive](https://support.google.com/drive/answer/2424384?hl=en); [Python quickstart](https://developers.google.com/workspace/drive/api/quickstart/python).

For an API integration, enable the Drive API in a Cloud project, configure the OAuth consent screen, create a client, and send the person through Google’s authorization screen. Google’s quickstart calls its simplified flow appropriate for testing and recommends the full authorization guidance for production. OAuth provides the access token and, when the application asks for offline access, a refresh token; the person chooses the account and accepts the requested scopes. [Python quickstart](https://developers.google.com/workspace/drive/api/quickstart/python); [Using OAuth 2.0](https://developers.google.com/identity/protocols/oauth2).

The scope is the real data boundary. The Python quickstart uses `https://www.googleapis.com/auth/drive.metadata.readonly` to list names and IDs. `drive.file` is a non-sensitive per-file scope: it can create files or modify files the user opens with the app or shares through a picker, not the entire Drive. `drive.readonly` and `drive` are restricted Drive-wide scopes and can require additional verification or a security assessment if restricted-scope data is stored on servers. [Choose Google Drive API scopes](https://developers.google.com/workspace/drive/api/guides/api-specific-auth).

Consumer Google Accounts use user OAuth. A Workspace super administrator can grant a service account [domain-wide authority](https://developers.google.com/identity/protocols/oauth2/service-account) to impersonate users in that domain. That is an administrator grant, not a consumer-account shortcut, and it does not establish that Drive MCP uses service-account OAuth.

The prompt supplies another boundary, but it is an application rule. Asking an agent to “look at one file” does not turn a Drive-wide OAuth grant into a one-file token. A host should enforce the smaller task in its tool arguments and display the actual granted scopes. A person can review or remove a linked app from Google Account settings; removal stops future access, while data already copied by the app may require a separate deletion request. [Manage links between your Google Account & apps from other developers](https://support.google.com/accounts/answer/13533235?hl=en); [How user authorization works](https://developers.google.com/identity/oauth2/web/guides/how-user-authz-works).

An owner can also share a file as Public or Anyone with the link so people can open it without signing in. That is a public web path for a specific URL, not API or MCP access to the rest of the Drive. Organization policy can restrict it. [Share files from Google Drive](https://support.google.com/drive/answer/2494822?hl=en).

## Google’s first-party Drive MCP preview

Google documents a remote Drive MCP server at `https://drivemcp.googleapis.com/mcp/v1`, using HTTP and OAuth 2.0. The setup requires a Cloud project, Google Drive API, Drive MCP API, and an MCP host. Its documented starter scopes are `https://www.googleapis.com/auth/drive.readonly` and `https://www.googleapis.com/auth/drive.file`. The second of those is write-capable. For Claude.ai or Claude Desktop, Google’s setup page requires an Enterprise, Pro, Max, or Team plan to add a custom connector. Google also documents Antigravity as a host, with a separate OAuth redirect. [Configure the Drive MCP server](https://developers.google.com/workspace/drive/api/guides/configure-mcp-server); [Configure the Google Workspace MCP servers](https://developers.google.com/workspace/guides/configure-mcp-servers).

The current Drive MCP setup page does not list a separate Developer Preview application form. Google still lists the Drive MCP server on the Developer Preview Program page, and Drive API release notes dated April 22, 2026 announced the server as Developer Preview. Treat the route as Pre-GA. Program terms can restrict sharing a Pre-GA integration outside the domain or company. [Developer Preview Program](https://developers.google.com/workspace/preview); [Google Drive API release notes](https://developers.google.com/workspace/drive/release-notes).

The documented tool list is concrete: `copy_file`, `create_file`, `download_file_content`, `get_file_metadata`, `get_file_permissions`, `list_recent_files`, `read_file_content`, and `search_files`. `copy_file` was added in a May 21, 2026 Developer Preview note. `create_file` and `copy_file` require `drive`, `drive.appdata`, or `drive.file`; they do not list `drive.readonly`. `read_file_content` may return empty text when the file is not supported for text formatting. Google Workspace documents separate Docs, Sheets, and Slides MCP servers; Drive MCP does not establish those interfaces. Google also lists a Universal Search MCP server on the Developer Preview Program page; that is a different product from Drive MCP. The reviewed sources establish MCP tools, not an interactive MCP Apps surface. [search_files](https://developers.google.com/workspace/drive/api/reference/mcp/tools_list/search_files); [create_file](https://developers.google.com/workspace/drive/api/reference/mcp/tools_list/create_file); [copy_file](https://developers.google.com/workspace/drive/api/reference/mcp/tools_list/copy_file); [Configure the Google Workspace MCP servers](https://developers.google.com/workspace/guides/configure-mcp-servers); [Developer Preview Program](https://developers.google.com/workspace/preview).

Google warns that file data can contain indirect prompt injection. The setup guidance recommends trusted tools, caution with untrusted documents, screening prompts and responses, and reviewing every action. For this reason, the first task should search and read one named file. A write-capable tool should show the exact proposed mutation and wait for a human decision. [Configure the Drive MCP server](https://developers.google.com/workspace/drive/api/guides/configure-mcp-server).

## API actions and human handoffs

`files.list` returns files for the authorized user. Use the `q` query to bound the search, set a small `pageSize`, and treat a non-empty `nextPageToken` as evidence that the page is incomplete. The method returns trashed files by default unless `trashed = false` is included. The default `fields` set is only `kind`, `id`, `name`, `mimeType`, and `resourceKey`. [Files: list](https://developers.google.com/workspace/drive/api/reference/rest/v3/files/list); [Search for files and folders](https://developers.google.com/workspace/drive/api/guides/search-files).

`files.get` retrieves metadata by file ID. `alt=media` downloads blob content stored in Drive. Google Docs, Sheets, and Slides need `files.export` instead of `alt=media`. Check `capabilities.canDownload` before a download. [Files: get](https://developers.google.com/workspace/drive/api/reference/rest/v3/files/get); [Download and export files](https://developers.google.com/workspace/drive/api/guides/manage-downloads).

Creating a file uses `files.create`. With user OAuth, the authenticated user owns the file and it consumes that user’s storage quota. A copied file does not inherit the source file’s sharing settings; the copier owns the copy. [Create and manage files](https://developers.google.com/workspace/drive/api/guides/create-file).

File-sharing roles add a second boundary after OAuth. Viewer, Commenter, Editor, and Owner are distinct. Folder access is inherited by files inside the folder. A token with a write-capable scope cannot bypass a file role or a Workspace policy. [Share files from Google Drive](https://support.google.com/drive/answer/2494822?hl=en).

## OAuth, admin, and operational limits

An OAuth app in Testing is limited to up to 100 listed test users. Restricted Drive scopes face additional verification. In a Workspace domain, administrators can inspect an app’s client ID, requested scopes, ownership, and verification status, then set access to Trusted, Limited, Specific Google data, or Blocked. Restricting a service can stop untrusted apps and revoke existing tokens. [Manage App Audience](https://support.google.com/cloud/answer/15549945?hl=en); [Control which apps access Google Workspace data](https://support.google.com/a/answer/7281227?hl=en).

As of the current Drive quota documentation, API usage is measured in quota units: **1,000,000 units per minute per project** and **325,000 per minute per user per project**, plus **1 TB egress per day per project**. Method costs include 5 units for reads such as `files.get`, 100 for lists, 200 for downloads, and 50 for edits. Google Workspace users can upload 750 GB per day and a maximum file size of 5 TB. Standard Drive API use is currently available at no additional cost; overage billing is planned later in 2026 with at least 90 days’ notice. The daily billing threshold is 400,000,000 quota units. [Usage limits](https://developers.google.com/workspace/drive/api/guides/limits).

The Drive MCP server uses a separate query-cost table. The reviewed page lists **325,000 query cost per minute per project** and **1,000,000 per minute per user per project** for MCP, with tool costs such as 100 for `search_files` and `list_recent_files`, 5 for metadata or permissions, 200 for read or download, and 50 for create or copy. Do not apply raw REST request counts unchanged to MCP calls. Google recommends truncated exponential backoff on 403 and 429 responses. [Usage limits](https://developers.google.com/workspace/drive/api/guides/limits).

## CLI and local-file boundaries

The `gws` repository at reviewed commit `a3768d0e82ad83cca2da97724e46bea4ff0e6dbd` documents a dynamic Google Workspace CLI that reads Google Discovery documents at runtime, returns structured JSON, and includes Drive helpers such as `gws drive files list` and `+upload`. Its own README also says, “This is not an officially supported Google product.” Attribute this route to the `googleworkspace/cli` maintainers, not to Google Drive as an official CLI. [Google Workspace CLI](https://github.com/googleworkspace/cli/tree/a3768d0e82ad83cca2da97724e46bea4ff0e6dbd); [Google Workspace CLI Context](https://github.com/googleworkspace/cli/blob/a3768d0e82ad83cca2da97724e46bea4ff0e6dbd/CONTEXT.md).

The CLI can be a useful terminal route for an operator who installs it, configures a Cloud project, and completes OAuth. That local installation and its credential file do not make Drive a local-file product for agents. Drive for desktop can sync files on a person’s computer; this review does not establish that sync folder as an agent workspace. Keep the CLI row separate from MCP and keep local-files unverified.

Google Workspace pricing shows paid plans and extra storage. Those pages do not document an external agent completing checkout, adding Workspace users, or changing billing. Record “not verified” for subscribe/billing until a source establishes that exact route and a separate authorized test covers it. [Compare Flexible Pricing Plan Options](https://workspace.google.com/pricing?hl=en).

## Sources

Every source in the structured record was opened or read on the `reviewedAt` date shown for that source. The Drive MCP tool and quota pages retain their 2026-09-06 review dates. Editorial updates on **2026-09-09** add the Docs, Sheets, and Slides product links, Antigravity as a documented host, Universal Search MCP as a separate preview, and the consumer versus domain-wide-delegation distinction. These dates are editorial review dates; they are not claims that every page was published on that date. No Drive account, OAuth session, MCP call, or file operation was executed for this review.
