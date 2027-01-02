---
{
  "title": "Figma",
  "slug": "figma",
  "vendor": "Figma",
  "category": "Design & prototyping",
  "categorySlug": "design-prototyping",
  "order": 26,
  "homepage": "https://www.figma.com/",
  "aliases": [
    "Figma Design",
    "FigJam",
    "Dev Mode",
    "Figma MCP",
    "design to code",
    "Code Connect"
  ],
  "summary": "Read design context from authorized Figma files through Figma’s REST API or official MCP server, and write to the canvas only with a Full seat on a supported remote client.",
  "scope": "Existing Figma accounts, the Figma REST API at api.figma.com, the remote MCP server at mcp.figma.com/mcp, and the desktop MCP server in the Figma desktop app. Plan, seat type, file permissions, and whether the MCP client is in Figma’s MCP Catalog govern access. Figma Weave, Figma Make as a product, and Figma for Government exceptions are noted only where they change the MCP or API route. This is a documentation review, not a live design or account test.",
  "bestFor": "Implementing one selected frame after a person pastes a Figma link into a supported MCP client.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": false,
    "summary": "A FigJam open session can let a visitor edit the board for 24 hours without creating a Figma account. REST API and MCP design-context tools still require an authorized Figma user. File invitations also require an account.",
    "actions": [
      {
        "name": "Join a FigJam open session as a visitor",
        "kind": "browse",
        "accessMethod": "public-web",
        "summary": "Open the shared FigJam link, enter a name or alias, and edit the board during the 24-hour open session without creating a Figma account.",
        "entrypoint": "FigJam file link after the owner starts an open session",
        "inputs": "Open-session link, optional password",
        "outputs": "Temporary can-edit access to that FigJam board for the session",
        "requirements": "Open sessions are documented on Professional, Education, Organization, and Enterprise plans. The file must be in a team space, not Drafts. Comments, audio, version history, and share settings remain unavailable to visitors. After the session ends, continued access needs a new session or an invitation, which requires a Figma account.",
        "sourceIds": [
          "open-session"
        ]
      }
    ],
    "authBoundary": {
      "firstAction": "Reading a private Figma file through the REST API or MCP, or accepting a file invitation",
      "detail": "API and MCP operations need an authorized Figma user. Figma documents that you need a Figma account to accept a file, team, or organization invitation. Anyone-with-the-link file access is a sharing setting, not a credential-free API or MCP grant.",
      "sourceIds": [
        "auth",
        "mcp",
        "invitations"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "Create the Figma account in a browser first.",
      "detail": "Figma’s help describes an interactive signup at figma.com: email and password, or Continue with Google, then email verification. Anyone can create a free account. Starter teams are documented as 3 collaborative files with 3 pages each. Autonomous signup is not verified here.",
      "sourceIds": [
        "signup"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "A person must approve Figma OAuth or create a token for the selected route.",
      "detail": "The remote MCP server uses Figma’s OAuth flow and is limited to clients in the Figma MCP Catalog. The desktop MCP server runs in the Figma desktop app at http://127.0.0.1:3845/mcp and is documented for Dev or Full seats on paid plans. REST API access uses an OAuth app, a personal access token, or, on Organization and Enterprise, a plan access token. Enterprise-managed MCP authorization is documented only for Claude via Okta Cross App Access.",
      "sourceIds": [
        "mcp-remote",
        "mcp-desktop",
        "mcp-help",
        "auth",
        "rate-limits"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Agent checkout for paid Figma plans or seat upgrades is not verified.",
      "detail": "Figma documents Starter, Professional, Organization, Enterprise, and Education plans, plus View, Collab, Dev, and Full seats. MCP rate limits and write-to-canvas eligibility depend on plan and seat. Write to canvas is currently free during a beta and is documented as becoming a usage-based paid feature. No reviewed page establishes that an external agent can complete billing. Treat plan and seat changes as human-owned.",
      "sourceIds": [
        "signup",
        "rate-limits",
        "write-canvas",
        "mcp-help"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Read design context for one linked frame when the seat and client allow it; treat canvas writes as a later Full-seat step.",
      "detail": "The REST API documents GET /v1/files/:key with file_content:read. The remote MCP server documents get_design_context, get_metadata, get_screenshot, and whoami. Remote MCP is link-based. Write tool use_figma is remote-only, requires a Full seat and edit permission, and is documented as beta quality. View and Collab seats have very small monthly MCP read limits. This is documented capability, not a completed live agent run.",
      "sourceIds": [
        "files",
        "mcp-tools",
        "rate-limits",
        "write-canvas"
      ]
    }
  ],
  "routes": [
    {
      "name": "Figma remote MCP server",
      "description": "Connect a catalog-listed MCP client to https://mcp.figma.com/mcp and complete Figma OAuth. Paste a frame or file link, then call whoami and get_design_context before any write tool. Only clients in the Figma MCP Catalog can connect.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp",
        "mcp-remote",
        "mcp-tools"
      ]
    },
    {
      "name": "Figma REST API",
      "description": "Call https://api.figma.com/v1/files/:key with a personal access token, OAuth app token, or plan access token. file_content:read is required to read file JSON. Figma for Government uses api.figma-gov.com instead.",
      "feature": "connectors",
      "sourceIds": [
        "rest",
        "auth",
        "files"
      ]
    },
    {
      "name": "Code Connect CLI",
      "description": "Install @figma/code-connect (Node.js 18+) and publish component mappings with figma connect publish. This is an official CLI for Code Connect, not a general Figma file shell.",
      "feature": "terminal",
      "sourceIds": [
        "code-connect-cli"
      ]
    }
  ],
  "setup": [
    {
      "title": "Choose the Figma file, seat, and first frame",
      "actor": "You",
      "detail": "Name the Figma account, plan, and seat. Remote MCP is documented as available on all seats and plans, but View and Collab seats have only a handful of monthly read-tool calls. Dev seats can read design context. Full seats are required to write to the canvas. For the first task, copy a link to one frame and ask the agent to identify the user and return that frame’s structure. Do not include use_figma yet."
    },
    {
      "title": "Connect a catalog-listed MCP client or the API",
      "actor": "You + agent",
      "detail": "For remote MCP, add https://mcp.figma.com/mcp in a client listed in the Figma MCP Catalog, such as Cursor, VS Code, Claude Code, or Codex, then complete Allow Access. Unlisted clients cannot connect; Figma documents a waitlist. For the REST API, generate a personal access token with file_content:read or create an OAuth app. Desktop MCP is a separate local server in the Figma desktop app and is not a substitute for the remote server."
    },
    {
      "title": "Confirm identity, plan, and seat",
      "actor": "Agent",
      "detail": "Run whoami and report the authenticated email, plans, and seat types. Rate-limit and write eligibility follow that seat, not the MCP host’s marketing name."
    },
    {
      "title": "Read one linked frame",
      "actor": "Agent",
      "detail": "Paste the copied Figma frame or file URL. On the remote server, selection-based prompting is not documented; the client extracts the node id from the link. Call get_design_context or, for a large file, get_metadata first. Report node ids, names, and types. Stop before use_figma, generate_figma_design, or asset uploads. This is the proposed first task, not a live test."
    },
    {
      "title": "Review any write-to-canvas or Code Connect change",
      "actor": "You + agent",
      "detail": "use_figma requires the remote server, a Full seat, edit permission on the file, and a supported client. Figma documents beta-level quality, a 20 kb output limit per call, and no image or custom-font support yet. The feature is currently free during the beta and is documented as becoming usage-based later. Obtain an explicit human decision before creating or editing canvas objects."
    },
    {
      "title": "Revoke unused tokens and MCP grants",
      "actor": "You",
      "detail": "Revoke unused personal access tokens from Settings, Security. Disconnect unused MCP clients from the client’s MCP settings and from Figma connected apps. Revocation stops future access; it does not prove that an agent deleted design data it already copied."
    }
  ],
  "sources": [
    {
      "id": "signup",
      "title": "Create a Figma account",
      "href": "https://help.figma.com/hc/en-us/articles/360039811114-Create-a-Figma-account",
      "publisher": "Figma Help",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "invitations",
      "title": "Accept invitations",
      "href": "https://help.figma.com/hc/en-us/articles/1500008023902-Accept-invitations",
      "publisher": "Figma Help",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "open-session",
      "title": "Invite visitors to an open session",
      "href": "https://help.figma.com/hc/en-us/articles/4410786053911-Invite-visitors-to-an-open-session",
      "publisher": "Figma Help",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "mcp",
      "title": "Figma MCP server introduction",
      "href": "https://developers.figma.com/docs/figma-mcp-server/",
      "publisher": "Figma Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "mcp-remote",
      "title": "Set up the remote server (recommended)",
      "href": "https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/",
      "publisher": "Figma Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "mcp-desktop",
      "title": "Set up the desktop server (using desktop app)",
      "href": "https://developers.figma.com/docs/figma-mcp-server/local-server-installation/",
      "publisher": "Figma Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "mcp-tools",
      "title": "Tools and prompts",
      "href": "https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/",
      "publisher": "Figma Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "mcp-help",
      "title": "Guide to the Figma MCP server",
      "href": "https://help.figma.com/hc/en-us/articles/32132100833559-Get-started-with-the-Figma-MCP-server",
      "publisher": "Figma Help",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "rate-limits",
      "title": "Rate limits & access",
      "href": "https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/",
      "publisher": "Figma Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "write-canvas",
      "title": "Write to canvas",
      "href": "https://developers.figma.com/docs/figma-mcp-server/write-to-canvas/",
      "publisher": "Figma Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "rest",
      "title": "Figma REST API introduction",
      "href": "https://developers.figma.com/docs/rest-api/",
      "publisher": "Figma Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "auth",
      "title": "REST API authentication",
      "href": "https://developers.figma.com/docs/rest-api/authentication/",
      "publisher": "Figma Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "files",
      "title": "REST API file endpoints",
      "href": "https://developers.figma.com/docs/rest-api/file-endpoints/",
      "publisher": "Figma Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "tokens",
      "title": "Personal access tokens",
      "href": "https://developers.figma.com/docs/rest-api/personal-access-tokens/",
      "publisher": "Figma Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "code-connect-cli",
      "title": "Getting started with Code Connect CLI",
      "href": "https://developers.figma.com/docs/code-connect/quickstart-guide/",
      "publisher": "Figma Developers",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "chatgpt-task",
      "title": "Figma in the ChatGPT plugin directory",
      "href": "https://chatgpt.com/plugins/figma",
      "publisher": "OpenAI",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "claude-task",
      "title": "Figma in Claude Marketplace",
      "href": "https://claude.com/marketplace/plugins/figma-connector",
      "publisher": "Anthropic",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Figma with ChatGPT and Claude · FigJam, code and MCP",
  "socialTitle": "Figma with ChatGPT and Claude · FigJam, code and MCP",
  "socialDescription": "Start a FigJam board in ChatGPT or use a Figma frame as context in Claude. Compare the setup and file permissions for each task.",
  "description": "Start a FigJam board in ChatGPT or use a Figma frame as context in Claude. Compare the setup and file permissions for each task.",
  "llmSummary": "Figma documents a remote MCP server at mcp.figma.com/mcp and a desktop MCP server in the Figma desktop app. Only MCP Catalog clients can connect to the remote server. Remote MCP is link-based. get_design_context is the default read tool. use_figma writes to the canvas, is remote-only, needs a Full seat and edit permission, and is beta quality. View and Collab seats have very small monthly MCP read limits. The REST API is at api.figma.com with file_content:read for GET /v1/files/:key. @figma/code-connect is an official Code Connect CLI, not a general file CLI. MCP Apps are not established. See the sourced ChatGPT and Claude examples for setup and limits.",
  "audience": "People and agents evaluating Figma setup, seats, design-to-code reads, and canvas writes.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "figma",
    "design",
    "products",
    "account-setup",
    "agent-access",
    "oauth",
    "mcp",
    "dev-mode",
    "chatgpt",
    "claude"
  ],
  "updated": "2027-01-01",
  "published": "2026-09-06",
  "canonicalPath": "/products/figma",
  "previewImageAlt": "Can My Agent Use product guide for Figma: MCP, seats and design context.",
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Figma documents a remote MCP server at https://mcp.figma.com/mcp and a separate desktop server at http://127.0.0.1:3845/mcp. Remote MCP is recommended and link-based. Only clients in the Figma MCP Catalog can connect. Desktop MCP requires the Figma desktop app and is documented for Dev or Full seats on paid plans. Figma for Government supports the desktop server only.",
      "sourceIds": [
        "mcp",
        "mcp-remote",
        "mcp-desktop",
        "mcp-help"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The reviewed Figma MCP pages establish tools and an MCP prompt for design-system rules. They do not establish an interactive MCP Apps interface. Do not infer MCP Apps support from MCP support.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "The Figma REST API at https://api.figma.com documents GET /v1/files/:key and related file, node, and image endpoints. Authentication is an OAuth app, a personal access token, or a plan access token on Organization and Enterprise. GET file requires the file_content:read scope. Figma for Government uses https://api.figma-gov.com.",
      "sourceIds": [
        "rest",
        "auth",
        "files",
        "tokens"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "Figma documents an official Code Connect CLI installed as npm package @figma/code-connect (Node.js 18 or later). It publishes component-to-code mappings with figma connect publish. It is not a general CLI for listing or editing Figma files.",
      "sourceIds": [
        "code-connect-cli"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "The desktop MCP server runs locally, but it still reads Figma cloud files through the desktop app. Viewers can save .fig copies when sharing settings allow it. Neither fact establishes an agent local-file workspace for arbitrary Figma documents.",
      "sourceIds": []
    }
  ],
  "clientTasks": [
    {
      "client": "chatgpt",
      "question": "Can ChatGPT brainstorm on a FigJam board?",
      "answer": "Yes. The Figma plugin supports working with a FigJam board, presentations and design files.",
      "setup": "Open the Figma plugin in ChatGPT and connect the account you want to use.",
      "limit": "A shared canvas is collaborative. Use a new draft if the existing board should stay intact.",
      "prompt": "Start a new FigJam board for [topic] with three groups of sticky notes for user problems, assumptions and questions. Keep it private.",
      "sourceIds": [
        "chatgpt-task"
      ]
    },
    {
      "client": "claude",
      "question": "Can Claude use a Figma frame as context for code?",
      "answer": "Yes. The Figma connector exposes design context that can inform implementation.",
      "setup": "Add Figma in Claude and authorize the account for the work you want to review.",
      "limit": "Use a link to the exact selection. Generated code still needs to be checked against the design and project conventions.",
      "prompt": "Inspect [Figma frame link]. List the components, spacing and typography I should use in my implementation. Flag anything you cannot determine.",
      "sourceIds": [
        "claude-task"
      ]
    }
  ]
}
---

Figma is a good fit for a bounded design-to-code task after a person has connected an existing account in a supported MCP client. The useful first handoff is simple: copy a link to one frame, ask the agent to run `whoami`, then return that frame’s structure with `get_design_context` or `get_metadata`. Stop before `use_figma` or live-UI capture. This guide records documented routes, not a live test. Figma Weave tools spend Weave credits and are out of scope for the first task.

## Account to first useful task

Figma’s help describes creating a free account at figma.com with email and password, or Continue with Google, then verifying the email. Starter teams can collaborate on 3 files with 3 pages each. That is an account prerequisite, not proof that an agent can create an account. [Create a Figma account](https://help.figma.com/hc/en-us/articles/360039811114-Create-a-Figma-account).

You need a Figma account to accept a file, team, or organization invitation. If link sharing is set to Anyone with the link, Figma documents that you can join the file by opening the link; edit rights still follow the link’s permissions. That is not API or MCP access. [Accept invitations](https://help.figma.com/hc/en-us/articles/1500008023902-Accept-invitations).

A FigJam open session can let a visitor edit the board for 24 hours without creating a Figma account. Open sessions are documented on paid plans, including Education, and the file must be in a team space rather than Drafts. After the session ends, continued access needs a new session or an invitation. [Invite visitors to an open session](https://help.figma.com/hc/en-us/articles/4410786053911-Invite-visitors-to-an-open-session).

## Figma’s official MCP servers

Figma documents a remote MCP server at `https://mcp.figma.com/mcp` and recommends it over the desktop server. You sign in through Figma OAuth. Only clients listed in the Figma MCP Catalog can connect; other client developers can join a waitlist. Documented setup examples include Cursor, VS Code, Claude Code, Codex, and Xcode 27 beta. [Figma MCP server](https://developers.figma.com/docs/figma-mcp-server/); [Set up the remote server](https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/).

The remote server is link-based. Selection-based prompting is documented for the desktop server only. Your client extracts the node id from a copied Figma URL; it does not navigate to Figma as a browser. [Tools and prompts](https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/).

Figma’s help says the remote server is available on all seats and plans, and the desktop server is available on a Dev or Full seat for all paid plans. Rate limits still apply. View and Collab seats are documented at up to 20 MCP read-tool calls per month on Starter and up to 6 per month on Professional, Organization, and Enterprise. Dev and Full seats on Professional are documented at up to 200 calls per day and 10 per minute, Organization at 200 per day and 15 per minute, and Enterprise at 600 per day and 20 per minute. Education matches Professional Dev and Full limits. Some write tools, including `whoami` and `create_new_file`, are exempt. [Guide to the Figma MCP server](https://help.figma.com/hc/en-us/articles/32132100833559-Get-started-with-the-Figma-MCP-server); [Rate limits & access](https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/).

Default read tools include `get_design_context` (Figma Design and Figma Make), `get_metadata`, `get_screenshot`, `get_variable_defs`, and `whoami` (remote only). Several tools are remote-only, including `download_assets`, `search_design_system`, `create_new_file`, `generate_figma_design`, `generate_diagram`, `upload_assets`, and `use_figma`. [Tools and prompts](https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/).

`use_figma` writes native Figma structure through the Plugin API. It requires a Full seat, edit permission on the target file, the remote server, and a supported client. Dev seats are documented for read-only MCP workflows. Figma lists current limitations: 20 kb output per call, no image assets yet, no custom fonts yet, and beta-level quality that may need manual cleanup. The tool is currently free during the beta and is documented as becoming a usage-based paid feature. [Write to canvas](https://developers.figma.com/docs/figma-mcp-server/write-to-canvas/).

The desktop MCP server runs at `http://127.0.0.1:3845/mcp` after you enable it in Dev Mode in the Figma desktop app. Figma strongly recommends the remote server for the broadest feature set. Figma for Government supports the desktop server only: no remote MCP, no `use_figma`, no `generate_figma_design`, and no agent skills. MCP for Figma for Government is documented as outside Figma’s FedRAMP audit. [Set up the desktop server](https://developers.figma.com/docs/figma-mcp-server/local-server-installation/).

Enterprise-managed MCP authorization is documented only for Claude via Okta Cross App Access. [Rate limits & access](https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/).

The reviewed sources establish MCP tools and one MCP prompt (`create_design_system_rules`). They do not establish an interactive MCP Apps surface.

## REST API and Code Connect CLI

All REST API endpoints use `https://api.figma.com`. `GET /v1/files/:key` returns the file JSON and requires `file_content:read`. The file key comes from the Figma URL. Figma for Government uses `https://api.figma-gov.com`. [REST API introduction](https://developers.figma.com/docs/rest-api/); [File endpoints](https://developers.figma.com/docs/rest-api/file-endpoints/).

Authenticate with an OAuth app, a personal access token from Settings, Security, or a plan access token on Organization and Enterprise. MCP OAuth is separate: you do not configure REST scopes for the MCP server. [Authentication](https://developers.figma.com/docs/rest-api/authentication/); [Personal access tokens](https://developers.figma.com/docs/rest-api/personal-access-tokens/).

Figma documents an official Code Connect CLI, `npm install --global @figma/code-connect@latest`, with Node.js 18 or later. It publishes component mappings with `figma connect publish`. That is not a general Figma file CLI. [Getting started with Code Connect CLI](https://developers.figma.com/docs/code-connect/quickstart-guide/).

## Source review notes

Every source in the structured record was opened or read on 2026-09-06. The dates below are editorial review dates; they are not claims that every page was published on that date. No Figma account was created and no file or MCP operation was performed.
