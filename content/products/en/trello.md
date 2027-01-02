---
{
  "title": "Trello",
  "slug": "trello",
  "vendor": "Trello",
  "category": "Project & issue tracking",
  "categorySlug": "project-management",
  "order": 30,
  "homepage": "https://trello.com/",
  "aliases": [
    "boards",
    "cards",
    "lists",
    "Trello MCP",
    "Atlassian Trello"
  ],
  "summary": "Read and update authorized Trello boards, lists, and cards through Trello’s REST API or the hosted Trello MCP server after a person completes OAuth.",
  "scope": "Existing Trello workspaces, the REST API at api.trello.com/1, and the hosted Trello MCP server at mcp.trello.com/v1. Trello MCP is not Atlassian Rovo MCP (Jira, Confluence, Compass, Bitbucket). Comments, attachments, custom fields, member management, and permanent deletes are not current MCP capabilities. This is a documentation review, not a live board or MCP test.",
  "bestFor": "Identifying the authorized member, listing one workspace’s boards, then reading or moving a small set of cards after a person completes OAuth.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": false,
    "summary": "Anyone with the link can view a public Trello board in a browser. Private and Workspace-visible boards, the REST API, and Trello MCP still need an authorized account.",
    "actions": [
      {
        "name": "Open a public Trello board without an account",
        "kind": "browse",
        "accessMethod": "public-web",
        "summary": "View a public board, or a public card on that board, when someone shares the link. Search engines do not index public boards. Only board members can edit.",
        "entrypoint": "Public Trello board or card URL supplied by a board admin",
        "inputs": "Public board or public card URL",
        "outputs": "Visible lists, cards, and other public board content in the browser",
        "requirements": "The board visibility must be Public. Private and Workspace-visible boards still require membership. A public link is not REST API or MCP access.",
        "sourceIds": [
          "visibility",
          "share-links"
        ]
      }
    ],
    "authBoundary": {
      "firstAction": "Listing private boards or changing cards through the API or MCP",
      "detail": "Trello’s REST API needs an API key plus a user token. Trello MCP uses OAuth 2.0 and one workspace per connection at launch. A public board link does not grant API or MCP access to private work.",
      "sourceIds": [
        "auth",
        "mcp-help",
        "visibility"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "Create the first Trello account in a browser.",
      "detail": "Trello’s help sends new invitees to https://trello.com/signup and requires email verification before an invited person can join a board. Autonomous signup is not verified here.",
      "sourceIds": [
        "add-person"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "A person must approve Trello OAuth for MCP, or create an API key and user token for the REST API.",
      "detail": "Trello MCP uses OAuth 2.0. Add https://mcp.trello.com/v1 in the client, then choose one workspace and grant Read, Write, and Search as needed. ChatGPT and Claude have listing pages; other clients add the URL manually. The REST API uses a Power-Up API key from trello.com/apps/admin plus a user token from /1/authorize or OAuth 1.0. Trello MCP does not support API-token MCP authentication. The Rovo MCP Authentication tab does not apply to Trello MCP.",
      "sourceIds": [
        "mcp-help",
        "mcp-product",
        "auth"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Agent checkout for paid Trello plans is not verified.",
      "detail": "Trello MCP works on all plans, including Free. Creating focus time in Planner requires Premium or Enterprise. Free Workspaces are limited to 10 collaborators. No reviewed page establishes that an external agent can complete a paid plan purchase. Treat billing as human-owned.",
      "sourceIds": [
        "mcp-help",
        "add-person"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Read the authorized member and a small board or card set; treat writes, archives, and Planner changes as a later human-approved step.",
      "detail": "The REST API documents GET /1/members/me and GET /1/members/me/boards after a key and token are present. Trello MCP can view the member profile and workspace, view and create boards, view and move lists, and view, create, update, move, archive, or mark cards done. It can attach or detach labels, manage checklists, search cards and boards, and work with Inbox cards. Comments, attachments, custom fields, copy-card, member management, board edit or archive, and activity history are documented as coming soon. MCP cannot permanently delete boards, lists, cards, labels, comments, or attachments. This is documented capability, not a completed live agent run.",
      "sourceIds": [
        "api-intro",
        "mcp-help",
        "mcp-product"
      ]
    }
  ],
  "routes": [
    {
      "name": "Hosted Trello MCP server",
      "description": "Add https://mcp.trello.com/v1 in an MCP client, complete OAuth 2.0, and authorize one workspace. ChatGPT and Claude have listing pages; other clients add the URL manually. This is Trello MCP, not Atlassian Rovo MCP.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp-help",
        "mcp-product"
      ]
    },
    {
      "name": "Trello REST API",
      "description": "Call https://api.trello.com/1 with an API key and user token. A first read can GET /1/members/me, then GET /1/members/me/boards?fields=name,url. Nested list and board card routes avoid extra polling.",
      "feature": "connectors",
      "sourceIds": [
        "api-intro",
        "auth",
        "rate-limits"
      ]
    }
  ],
  "setup": [
    {
      "title": "Choose the workspace and first board",
      "actor": "You",
      "detail": "Name the Trello workspace and, for the first task, one board. Ask the agent to identify the authorized member and list that workspace’s boards, then report board ids, names, and URLs. Do not include card writes, archives, or Planner changes yet."
    },
    {
      "title": "Create the MCP connection or API credential",
      "actor": "You",
      "detail": "For MCP, add https://mcp.trello.com/v1 and complete the OAuth consent for one workspace. Grant Read for the first task; add Write or Search only when needed. For the REST API, create a Power-Up, generate an API key, and mint a short-lived read token. Do not put a never-expiring write token in source."
    },
    {
      "title": "Confirm the member and workspace",
      "actor": "Agent",
      "detail": "On MCP, start with the member profile and workspace details for the authorized workspace. On the REST API, call GET /1/members/me. If the client signed in with a different Atlassian account, Trello documents “No Trello workspaces found.” Stop and ask the person to reconnect."
    },
    {
      "title": "Read one board or a small card set",
      "actor": "Agent",
      "detail": "List boards, then read cards on one named board or list. Prefer nested resources such as GET /1/lists/{id}/cards or GET /1/boards/{id}/cards?filter=visible. Report ids, names, and list placement. Handle HTTP 429. This is the proposed first task, not a live test."
    },
    {
      "title": "Review any write, archive, or Planner change",
      "actor": "You + agent",
      "detail": "MCP can create boards and cards, move lists and cards, archive cards and lists, mark cards done, and change checklists. It cannot permanently delete, add comments, manage members, or edit board visibility. Creating focus time in Planner requires Premium or Enterprise. Obtain an explicit human decision before the host executes a write."
    },
    {
      "title": "Revoke unused MCP grants and tokens",
      "actor": "You",
      "detail": "Disconnect unused MCP clients and revoke tokens from the Trello account applications list or DELETE /1/tokens. Enterprise admins can uncheck read_trello or write_trello under Atlassian Administration → Rovo → Rovo MCP server. Revocation stops future access; it does not prove that an agent deleted board data it already copied."
    }
  ],
  "sources": [
    {
      "id": "mcp-help",
      "title": "Connect Trello to AI Assistants with Trello MCP",
      "href": "https://support.atlassian.com/trello/docs/connect-trello-to-ai-assistants-with-trello-mcp/",
      "publisher": "Atlassian Support",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "mcp-product",
      "title": "Connect Trello to your AI tools",
      "href": "https://trello.com/mcp",
      "publisher": "Trello",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "api-intro",
      "title": "API Introduction",
      "href": "https://developer.atlassian.com/cloud/trello/guides/rest-api/api-introduction/",
      "publisher": "Trello Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "auth",
      "title": "Authorizing With Trello's REST API",
      "href": "https://developer.atlassian.com/cloud/trello/guides/rest-api/authorization/",
      "publisher": "Trello Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "rate-limits",
      "title": "Rate Limits",
      "href": "https://developer.atlassian.com/cloud/trello/guides/rest-api/rate-limits/",
      "publisher": "Trello Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "visibility",
      "title": "Change the visibility of a board",
      "href": "https://support.atlassian.com/trello/docs/changing-the-visibility-of-a-board/",
      "publisher": "Atlassian Support",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "share-links",
      "title": "Share a link to a board, card, comment, or action",
      "href": "https://support.atlassian.com/trello/docs/sharing-links-to-cards-boards-comments-and-actions/",
      "publisher": "Atlassian Support",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "add-person",
      "title": "Add a person to a board",
      "href": "https://support.atlassian.com/trello/docs/adding-people-to-a-board/",
      "publisher": "Atlassian Support",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "chatgpt-task",
      "title": "Trello in the ChatGPT plugin directory",
      "href": "https://chatgpt.com/plugins/trello",
      "publisher": "OpenAI",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Trello? MCP, REST API and boards",
  "socialTitle": "Can my agent use Trello?",
  "socialDescription": "Read authorized Trello boards through the hosted MCP server or REST API after OAuth. Public boards can be viewed by link.",
  "description": "Read and update authorized Trello boards, lists, and cards through Trello’s REST API or the hosted Trello MCP server after a person completes OAuth.",
  "llmSummary": "Trello documents a hosted MCP server at https://mcp.trello.com/v1 with OAuth 2.0 and one workspace per connection at launch. It works on all plans, including Free. MCP can view and create boards and cards, move lists, archive cards and lists, manage checklists, and search. It cannot permanently delete, add comments, manage members, or edit board visibility; those are coming soon or in-product only. The REST API at https://api.trello.com/1 uses a Power-Up API key plus a user token. First reads: GET /1/members/me and GET /1/members/me/boards. Rate limits: 300 requests per 10 seconds per key and 100 per 10 seconds per token. Public boards are viewable by anyone with the link and are not search-indexed. Trello MCP is not Atlassian Rovo MCP. No official Trello CLI was reviewed. This is a documentation review, not a live test. See the sourced ChatGPT example for setup and limits.",
  "audience": "People and agents evaluating Trello board access, MCP workspace scope, and REST API authorization.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "trello",
    "project-management",
    "products",
    "account-setup",
    "agent-access",
    "oauth",
    "mcp",
    "chatgpt"
  ],
  "updated": "2027-01-01",
  "published": "2026-09-06",
  "canonicalPath": "/products/trello",
  "previewImageAlt": "Can My Agent Use product guide for Trello: MCP, REST API and board actions.",
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Trello documents a hosted MCP server at https://mcp.trello.com/v1. Authentication is OAuth 2.0. One workspace per connection at launch; multi-workspace support is planned. ChatGPT and Claude have listing pages; other MCP clients add the URL manually. This is not Atlassian Rovo MCP. Trello MCP does not support API-token authentication.",
      "sourceIds": [
        "mcp-help",
        "mcp-product"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The reviewed Trello MCP pages describe tools for boards, lists, cards, checklists, search, Planner, and Inbox. They do not establish an interactive MCP Apps interface.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "Trello documents REST at https://api.trello.com/1. Authorization is an API key plus a user token, passed as query parameters, an OAuth Authorization header, or a PUT/POST body. First reads include GET /1/members/me and GET /1/members/me/boards. Limits include 300 requests per 10 seconds per API key and 100 per 10 seconds per token.",
      "sourceIds": [
        "api-intro",
        "auth",
        "rate-limits"
      ]
    },
    {
      "kind": "cli",
      "status": "unknown",
      "detail": "The reviewed Trello developer and MCP pages do not establish an official Trello CLI for boards or cards.",
      "sourceIds": []
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "The reviewed Trello pages do not establish an agent local-file workspace for boards or cards.",
      "sourceIds": []
    }
  ],
  "clientTasks": [
    {
      "client": "chatgpt",
      "question": "Can ChatGPT find Trello cards due this week?",
      "answer": "Yes. The Trello plugin can work with boards, cards and tasks after you connect it.",
      "setup": "Open the Trello plugin in ChatGPT and connect the account you want to use.",
      "limit": "Include the board and a date range. Cards without a due date need a separate check.",
      "prompt": "In [Trello board], group this week’s cards by due date. List any undated cards in Doing separately. Keep all cards in place.",
      "sourceIds": [
        "chatgpt-task"
      ]
    }
  ]
}
---

Trello is a good fit for a bounded board read after a person has connected an existing account. The useful first handoff is simple: ask the agent to identify the authorized member, list boards in the connected workspace, and report board ids, names, and URLs. Stop before creating cards, archiving lists, or changing Planner. This guide records documented routes, not a live test. Compare with [Asana](/products/asana) and [Linear](/products/linear) when the work already lives there.

## Public boards versus private work

Anyone with the link can view a **public** Trello board. Public boards are not indexed by search engines. Only board members can edit. A link to a public card or comment on a public board can be opened by anyone given that link. Private boards stay limited to board members (and Workspace admins in paid Workspaces). Workspace-visible boards stay inside the Workspace. [Change the visibility of a board](https://support.atlassian.com/trello/docs/changing-the-visibility-of-a-board/), [Share a link to a board, card, comment, or action](https://support.atlassian.com/trello/docs/sharing-links-to-cards-boards-comments-and-actions/).

A public link is a browser view. It is not a credential-free REST API or MCP grant. Listing private boards, searching across a workspace, or changing cards still needs an authorized account.

## Account to first useful task

Trello’s help tells invited people who do not yet have an account to go to [trello.com/signup](https://trello.com/signup), sign up with the invited email, and confirm that address before they can join the board. New accounts must verify email access. That is an account prerequisite, not proof that an agent can complete signup. [Add a person to a board](https://support.atlassian.com/trello/docs/adding-people-to-a-board/).

Free Workspaces are limited to 10 collaborators. Paid plans raise that limit. No reviewed page establishes that an external agent can buy Premium or Enterprise.

## Hosted Trello MCP is not Rovo MCP

Do not treat these as one product.

**Trello MCP** at `https://mcp.trello.com/v1` is the Trello data route for external AI clients. Authentication is OAuth 2.0. At launch, each connection supports one workspace; multi-workspace support is planned. Trello says it works with any MCP-capable app. ChatGPT and Claude have listing pages; other clients add the URL manually. [Connect Trello to AI Assistants with Trello MCP](https://support.atlassian.com/trello/docs/connect-trello-to-ai-assistants-with-trello-mcp/), [Connect Trello to your AI tools](https://trello.com/mcp).

Trello MCP works on **all Trello plans**, including Free. Creating focus time in Planner requires Premium or Enterprise. Reading connected Google or Outlook calendar events in Planner is documented more broadly.

Permissions on the consent screen include Read, Write, and Search. Actions still follow the user’s existing Trello permissions. If a later feature needs a permission that was not granted, disconnect and reconnect. Inbox and Planner permissions are account-level; they may be disabled when the selected workspace is outside the user’s organization.

Trello MCP does **not** support destructive deletes. The assistant can archive cards and lists. It cannot permanently delete boards, lists, cards, labels, comments, or attachments.

Supported capability groups, without inventing tool ids, are: member profile; workspace details; view and create boards; view labels on boards; view and move lists; view, create, update, move, archive, and mark cards done; attach and detach labels; checklists and checklist items; search cards and boards; Planner calendar and focus-time (plan-gated); Inbox cards.

Documented as **coming soon**, not current: activity history; view, add, and edit comments; attachments; custom fields; create or update labels as objects; edit board name or visibility; archive boards; copy cards; view and manage members; Planner events linked to a specific card.

**Atlassian Rovo MCP** is a different server for Jira, Confluence, Compass, Bitbucket, and other Atlassian Cloud data. Trello may appear there in a future release. Enterprise admin controls for Trello MCP live under Atlassian Administration → Rovo → Rovo MCP server (domains plus `read_trello` / `write_trello`). The Authentication tab’s API-token setting does **not** apply to Trello MCP. Trello MCP uses OAuth consent only.

MCP Apps are not established.

## REST API

The REST API lives at `https://api.trello.com/1`. Create a Power-Up at [trello.com/apps/admin](https://trello.com/apps/admin), generate an API key, then mint a user token with `/1/authorize` or OAuth 1.0. The key is intended to be public; the token is secret and grants access to that user’s Trello account. Pass `key` and `token` as query parameters, as `Authorization: OAuth oauth_consumer_key=..., oauth_token=...`, or in a PUT/POST body. [API Introduction](https://developer.atlassian.com/cloud/trello/guides/rest-api/api-introduction/), [Authorization](https://developer.atlassian.com/cloud/trello/guides/rest-api/authorization/).

A first identity check is `GET https://api.trello.com/1/members/me`. A first board list is `GET https://api.trello.com/1/members/me/boards?fields=name,url`. Cards live on lists, and lists live on boards, so prefer nested resources such as `GET /1/lists/{id}/cards` or `GET /1/boards/{id}/cards?filter=visible` instead of walking every card id. Action queries are limited to 1,000 at a time; page with `before` and `since`. Prefer webhooks over polling.

Rate limits: **300 requests per 10 seconds per API key** and **100 requests per 10 seconds per token**. `/1/members/` is **100 requests per 900 seconds**. HTTP 429 includes `API_KEY_LIMIT_EXCEEDED` or `API_TOKEN_LIMIT_EXCEEDED`. Response headers report remaining key and token budget. [Rate Limits](https://developer.atlassian.com/cloud/trello/guides/rest-api/rate-limits/).

Users revoke tokens from the Applications list on their Trello account page or with `DELETE /1/tokens`. A revoked token returns HTTP 401 and `invalid token`.

No official Trello CLI was found in the reviewed first-party pages.

## Source review notes

Every source in the structured record was opened or read on 2026-09-06 except the Trello MCP help article, which was re-opened on **2026-09-09** and still documents one workspace per connection, OAuth 2.0, and no permanent deletes. The dates below are editorial review dates; they are not claims that every page was published on that date. No Trello account was created and no board, MCP, or billing operation was performed.
