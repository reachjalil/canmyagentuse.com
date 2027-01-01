---
{
  "title": "OneNote",
  "slug": "onenote",
  "vendor": "Microsoft",
  "order": 6,
  "category": "Notes & knowledge",
  "categorySlug": "note-taking",
  "homepage": "https://www.onenote.com/",
  "aliases": [
    "notes",
    "note-taking",
    "Microsoft OneNote",
    "notebooks",
    "Graph OneNote API"
  ],
  "summary": "Read authorized notebooks, sections, and pages through Microsoft Graph with delegated user consent. App-only authentication is not supported. No first-party OneNote MCP server is documented on Microsoft Learn.",
  "scope": "The Microsoft Graph OneNote API for personal Microsoft accounts and work or school accounts. This is not Microsoft 365 Copilot in OneNote, not Outlook, not OneDrive, and not Teams. A connector in another Microsoft product does not establish OneNote API access. Documentation reviewed on 2026-09-09; no Microsoft account, Entra app, OAuth, or notebook operation was live-tested.",
  "bestFor": "Listing notebooks for a signed-in user, then reading one named page’s title and HTML after delegated Graph consent.",
  "unauthenticated": {
    "usefulWithoutAccount": false,
    "publicApiWithoutCredentials": false,
    "summary": "Graph OneNote operations require a Bearer token from delegated user sign-in. A public OneNote marketing page is not notebook access.",
    "actions": [],
    "authBoundary": {
      "firstAction": "Listing notebooks or reading page content through Microsoft Graph",
      "detail": "The OneNote API requires delegated OAuth. Microsoft documents that the Graph OneNote API does not support app-only authentication, and that app-only support ended effective 31 March 2025. Personal Microsoft accounts and work or school accounts use different Notes permission sets. List notebooks is documented for the global Graph service only, not US Government or China clouds.",
      "sourceIds": [
        "api",
        "integrate",
        "notebooks",
        "auth"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "Create a Microsoft account in a browser, or use an existing work or school account.",
      "detail": "Microsoft Support documents creating a Microsoft account for consumer services. Child accounts need a parent or guardian to finish setup. Work or school OneNote lives in a Microsoft 365 tenant and is provisioned by an administrator, not this consumer signup. Autonomous account creation is not verified.",
      "sourceIds": [
        "signup"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Register an Entra app and complete delegated user consent for Notes permissions.",
      "detail": "Use the OAuth 2.0 authorization code flow against login.microsoftonline.com. Tenant can be common, organizations, consumers, or a specific tenant ID. Personal Microsoft accounts support Notes.Create, Notes.Read, and Notes.ReadWrite for listing notebooks; they do not use the .All application-style delegated set. Work or school delegated listing can use Notes.Create as least privileged, with Notes.Read / Notes.Read.All / Notes.ReadWrite / Notes.ReadWrite.All as higher privileged. The list-notebooks permission table still lists application Notes.Read.All, but the OneNote API overview states app-only authentication is not supported. Prefer delegated access. Organization admin consent can block user consent.",
      "sourceIds": [
        "auth",
        "notebooks",
        "api"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Agent checkout for Microsoft 365 or Copilot is not verified.",
      "detail": "Consumer OneNote can be used with a Microsoft account. Microsoft 365 and Copilot licensing are separate purchases. No reviewed page establishes that an external agent can complete those checkouts. Treat billing as human-owned.",
      "sourceIds": []
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "List notebooks and read one page after delegated consent; treat creates and HTML updates as later human-approved steps.",
      "detail": "GET https://graph.microsoft.com/v1.0/me/onenote/notebooks lists notebooks the signed-in user can access. GET pages/{id}/content returns page HTML. GET pages requests return the top 20 entries by default and include @odata.nextLink. Backup and restore of sections or notebooks is called out as an API limitation. Graph returns 429 with Retry-After when throttled. This is documented capability, not a completed live agent run.",
      "sourceIds": [
        "notebooks",
        "content",
        "throttling"
      ]
    }
  ],
  "routes": [
    {
      "name": "Microsoft Graph OneNote API",
      "description": "Call https://graph.microsoft.com/v1.0/me/onenote/ with a delegated Bearer token. First read: list notebooks, then one page’s metadata and HTML. Group and SharePoint site notebooks use /groups/{id}/onenote/ and /sites/{id}/onenote/.",
      "feature": "connectors",
      "sourceIds": [
        "api",
        "notebooks",
        "content"
      ]
    },
    {
      "name": "Microsoft Graph PowerShell",
      "description": "Get-MgUserOnenoteNotebook is documented on the list-notebooks page. It is the Graph Notes module, not a dedicated OneNote agent CLI, and still needs delegated Graph auth.",
      "feature": "terminal",
      "sourceIds": [
        "notebooks"
      ]
    }
  ],
  "setup": [
    {
      "title": "Name the account and one notebook or page",
      "actor": "You",
      "detail": "Say whether this is a personal Microsoft account or a work or school account. Give the notebook name and, if known, a page title. Ask for notebook id, display name, and one page title plus a short text excerpt. Do not ask to create or rewrite pages yet."
    },
    {
      "title": "Register the Entra app and Notes scopes",
      "actor": "You + agent",
      "detail": "Create an app registration, set a redirect URI, and request the least privileged delegated Notes permission that fits the read. For a personal account listing notebooks, Notes.Create is the documented least-privileged delegated permission; Notes.Read is a higher privileged alternative when you need to read rather than only create. Do not rely on app-only client credentials."
    },
    {
      "title": "Complete user sign-in and consent",
      "actor": "You",
      "detail": "Open the authorize URL, pick the correct account, and consent. A work or school tenant can require admin consent. Confirm the token’s tid and scp (or roles) match the intended user and Notes scopes."
    },
    {
      "title": "List notebooks, then one page",
      "actor": "Agent",
      "detail": "GET /me/onenote/notebooks, select the named notebook, then retrieve one page’s metadata and /content HTML. Follow @odata.nextLink when more than 20 pages are returned. Expected output is ids, titles, and a short excerpt, not a new page. This is the proposed first task, not a live test."
    },
    {
      "title": "Review any write",
      "actor": "You + agent",
      "detail": "Creating or updating pages sends HTML to Graph. Show the target section and proposed HTML before the host executes it."
    },
    {
      "title": "Revoke unused apps and tokens",
      "actor": "You",
      "detail": "Remove the app’s permissions from the Microsoft account or Entra enterprise application. Copied page HTML is a separate cleanup task."
    }
  ],
  "sources": [
    {
      "id": "api",
      "title": "Use the OneNote REST API",
      "href": "https://learn.microsoft.com/en-us/graph/api/resources/onenote-api-overview?view=graph-rest-1.0",
      "publisher": "Microsoft Learn",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "integrate",
      "title": "OneNote API overview",
      "href": "https://learn.microsoft.com/en-us/graph/integrate-with-onenote",
      "publisher": "Microsoft Learn",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "notebooks",
      "title": "List notebooks",
      "href": "https://learn.microsoft.com/en-us/graph/api/onenote-list-notebooks?view=graph-rest-1.0",
      "publisher": "Microsoft Learn",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "content",
      "title": "Get OneNote content and structure",
      "href": "https://learn.microsoft.com/en-us/graph/onenote-get-content",
      "publisher": "Microsoft Learn",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "auth",
      "title": "Get access on behalf of a user",
      "href": "https://learn.microsoft.com/en-us/graph/auth-v2-user",
      "publisher": "Microsoft Learn",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "throttling",
      "title": "Microsoft Graph throttling guidance",
      "href": "https://learn.microsoft.com/en-us/graph/throttling",
      "publisher": "Microsoft Learn",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "signup",
      "title": "How to create a new Microsoft account",
      "href": "https://support.microsoft.com/en-us/accounts-billing/manage/how-to-create-a-new-microsoft-account",
      "publisher": "Microsoft Support",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "chatgpt-task",
      "title": "OneNote in the ChatGPT plugin directory",
      "href": "https://chatgpt.com/plugins/onenote",
      "publisher": "OpenAI",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use OneNote? Graph API, accounts and setup",
  "socialTitle": "Can my agent use OneNote?",
  "socialDescription": "Microsoft Graph exposes OneNote with delegated user consent. App-only auth is unsupported. No first-party OneNote MCP server is documented on Microsoft Learn.",
  "description": "Read authorized OneNote notebooks through Microsoft Graph after delegated user consent. App-only authentication is not supported.",
  "llmSummary": "OneNote access for agents is Microsoft Graph /me/onenote with delegated OAuth. App-only authentication is not supported (overview) and was retired effective 2025-03-31. Personal MSA vs work/school Notes permissions differ; personal accounts have no Notes.*.All delegated set for list notebooks. List notebooks is global-cloud only. Pages GET defaults to top 20 plus nextLink. Backup/restore of notebooks is an API limitation. Graph PowerShell Get-MgUserOnenoteNotebook is documented. No Microsoft Learn product page documents an official OneNote MCP server; community wrappers are not reviewed here. MCP Apps unknown. Signup is browser Microsoft account creation or tenant provisioning. Billing checkout unverified. Reviewed 2026-09-09 from documentation; no live test. See the sourced ChatGPT example for setup and limits.",
  "audience": "People and agents evaluating OneNote notebook access through Microsoft Graph.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "onenote",
    "note-taking",
    "microsoft-graph",
    "oauth",
    "account-setup",
    "chatgpt"
  ],
  "updated": "2027-01-01",
  "published": "2026-09-04",
  "canonicalPath": "/products/onenote",
  "previewImageAlt": "Can My Agent Use guide to OneNote Graph API access and account setup.",
  "integrations": [
    {
      "kind": "mcp",
      "status": "unknown",
      "detail": "Microsoft Learn’s OneNote Graph documentation describes REST endpoints, not a first-party OneNote MCP server URL. Community Graph wrappers may exist; they are not reviewed here as a supported route. A Microsoft 365 Copilot or Outlook connector does not establish OneNote MCP.",
      "sourceIds": [
        "api"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "No reviewed OneNote source establishes an interactive MCP Apps rendering contract.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "Microsoft Graph OneNote at https://graph.microsoft.com/v1.0/{me|users|groups|sites}/onenote/. Delegated Bearer token required. App-only is explicitly unsupported. v1.0 for production; beta can change.",
      "sourceIds": [
        "api",
        "integrate",
        "notebooks"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "Microsoft Graph PowerShell documents Get-MgUserOnenoteNotebook on the list-notebooks reference. It is a Graph module, not a dedicated OneNote agent CLI, and still requires delegated authentication.",
      "sourceIds": [
        "notebooks"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "Graph documents backup and restore of OneNote notebooks and sections as API limitations. Desktop .one files and export UIs are not assessed here as an agent-ready local-file route.",
      "sourceIds": [
        "content"
      ]
    }
  ],
  "clientTasks": [
    {
      "client": "chatgpt",
      "question": "Can ChatGPT read my OneNote notebook?",
      "answer": "Yes. The OneNote plugin supports discovering notebooks and working with their content.",
      "setup": "Open the OneNote plugin in ChatGPT and connect the account you want to use.",
      "limit": "Use a connected Microsoft account that can access the notebook. Reading an existing page and updating it are separate actions.",
      "prompt": "Find [page] in the [notebook] OneNote notebook. List unresolved questions and link the page without changing it.",
      "sourceIds": [
        "chatgpt-task"
      ]
    }
  ]
}
---

OneNote is a good fit when the notes already live in Microsoft notebooks and you can complete **delegated** Graph consent. The useful first handoff is: name the account type (personal versus work or school), one notebook, and ask for notebook id, page titles, and a short excerpt. Stop before creating or rewriting pages. Outlook, OneDrive, Teams, and Copilot in OneNote are separate products. Documentation review only; no live test.

## Choose the route for the task

| Your task | Documented route | Setup or limit |
| --- | --- | --- |
| List notebooks for the signed-in user | `GET /me/onenote/notebooks` | Delegated Notes permission; global Graph cloud |
| Read one page | `GET /me/onenote/pages/{id}` and `/content` | Default page list is 20 items plus `@odata.nextLink` |
| Work or school group notebook | `GET /groups/{id}/onenote/...` | Group id and delegated access to that group |
| SharePoint team notebook | `GET /sites/{id}/onenote/...` | Site id; not a personal MSA notebook |
| Script the same list in a terminal | Graph PowerShell `Get-MgUserOnenoteNotebook` | Still delegated Graph auth |

There is no reviewed Microsoft Learn product page that publishes a first-party OneNote MCP server URL. [Use the OneNote REST API](https://learn.microsoft.com/en-us/graph/api/resources/onenote-api-overview?view=graph-rest-1.0).

## Before signing in

Graph OneNote calls need a Bearer token. A public OneNote homepage is not notebook JSON.

## Account, connection, and billing

Consumer signup is a Microsoft account in the browser. Addresses cannot be reused after an account is closed. Child accounts need a parent or guardian. [How to create a new Microsoft account](https://support.microsoft.com/en-us/accounts-billing/manage/how-to-create-a-new-microsoft-account). Work or school notebooks sit in a tenant an administrator provisions.

Connect with the authorization code flow. Register an app, send the user to `/oauth2/v2.0/authorize`, then redeem the code at `/token`. [Get access on behalf of a user](https://learn.microsoft.com/en-us/graph/auth-v2-user).

The OneNote API **does not support app-only authentication**. Microsoft also states app-only support ended effective **31 March 2025**. The list-notebooks permission table still shows application `Notes.Read.All`; treat the overview’s prohibition as controlling and use delegated tokens. [OneNote API overview](https://learn.microsoft.com/en-us/graph/integrate-with-onenote); [List notebooks](https://learn.microsoft.com/en-us/graph/api/onenote-list-notebooks?view=graph-rest-1.0).

Personal Microsoft accounts: delegated `Notes.Create` (least privileged for list notebooks), with `Notes.Read` and `Notes.ReadWrite` as higher privileged. Work or school: `Notes.Create` least privileged, plus `.All` variants. Admin consent can block user consent.

Agent checkout of Microsoft 365 or Copilot is not verified.

## Graph after setup

Service root: `https://graph.microsoft.com/v1.0/{location}/onenote/`. `me` is content the current user can access (owned and shared). `users/{id}` is content that user shared with the current user. [Use the OneNote REST API](https://learn.microsoft.com/en-us/graph/api/resources/onenote-api-overview?view=graph-rest-1.0).

A first read:

```http
GET https://graph.microsoft.com/v1.0/me/onenote/notebooks
Authorization: Bearer eyJ0eXAiOi...
```

Then `GET .../pages/{page-id}/content` for HTML. GET pages returns the **top 20** by default. Backup and restore of notebooks or sections is an API limitation. [Get OneNote content and structure](https://learn.microsoft.com/en-us/graph/onenote-get-content).

List notebooks is documented for the **global** Graph service, not US Government L4/L5 or China operated by 21Vianet. [List notebooks](https://learn.microsoft.com/en-us/graph/api/onenote-list-notebooks?view=graph-rest-1.0).

Throttling returns **429** and `Retry-After`. [Microsoft Graph throttling guidance](https://learn.microsoft.com/en-us/graph/throttling).

Microsoft Graph PowerShell documents `Get-MgUserOnenoteNotebook`. That is still Graph, not a OneNote-specific agent CLI.

## Review boundary

All sources in this record were reviewed on **2026-09-09**. These are documentation-review dates, not feature release dates. 31 March 2025 is Microsoft’s published end of OneNote app-only authentication, not this review date. No Microsoft account was created, no Entra app was registered, and no Graph call was executed for this review.
