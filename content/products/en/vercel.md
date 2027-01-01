---
{
  "title": "Vercel",
  "slug": "vercel",
  "vendor": "Vercel",
  "category": "Cloud & deployment",
  "categorySlug": "cloud-deployment",
  "order": 14,
  "homepage": "https://vercel.com/",
  "aliases": [
    "Vercel CLI",
    "Vercel MCP",
    "preview deployment"
  ],
  "summary": "An agent can deploy a temporary site without signing in. To inspect an existing team project, authorize Vercel MCP or give the CLI or API access.",
  "scope": "Vercel CLI, temporary deployments and the account-based MCP and API routes. This review covers documentation. No site was deployed or purchased to test it.",
  "bestFor": "Shipping web previews and managing an existing deployment project.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": false,
    "summary": "A signed-out CLI can deploy a temporary live site from an unlinked directory outside CI. The site targets production. You need an account to claim and keep it.",
    "actions": [
      {
        "name": "Deploy a temporary site from an unlinked project",
        "kind": "preview-result",
        "accessMethod": "local-tools",
        "summary": "Publish a temporary live site with the CLI and give the owner its claim link privately.",
        "entrypoint": "vercel deploy --temporary",
        "inputs": "Local project directory or prebuilt project output",
        "outputs": "A public site URL, private claim link and time left to claim",
        "requirements": "Use a signed-out CLI outside CI, in a directory that is not linked to Vercel. Temporary deploys target production. With credentials the CLI can perform a normal deployment or fail in non-interactive mode.",
        "sourceIds": [
          "cli-deploy",
          "claim-ownership"
        ]
      }
    ],
    "authBoundary": {
      "firstAction": "Permanent project deployment (`vercel deploy`), linking remote projects, or accessing Vercel REST/MCP APIs.",
      "detail": "Account-owned deployments, remote project settings and team resources require the supported login or token route. A local build is not proof that all prerequisites are available without authentication.",
      "sourceIds": [
        "access-tokens",
        "cli-deploy"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "Sign in to keep a temporary project.",
      "detail": "The CLI can publish from an unlinked, signed-out directory outside CI. Have the project owner open the separate claim URL, sign in and select the right team before expiry.",
      "sourceIds": [
        "accounts",
        "cli-deploy",
        "claim-ownership"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Authorize OAuth or provide a scoped token.",
      "detail": "Approve the remote MCP connection in a supported client, or provide API/CLI credentials. Project-scoped tokens limit resources to one project; team scope reaches every project in that team.",
      "sourceIds": [
        "mcp",
        "access-tokens"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "conditional",
      "summary": "Review the terms, then approve a purchase.",
      "detail": "MCP purchase tools require a quote, confirmation and a team payment method, and may not be enabled yet. The CLI also documents purchases of Pro, credits and domains.",
      "sourceIds": [
        "mcp-tools",
        "cli-buy"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Inspect projects and deploy approved changes.",
      "detail": "Use the CLI or REST API for deployment workflows, or the available MCP tools. Choose the intended project, team and deployment target before uploading code.",
      "sourceIds": [
        "cli-deploy",
        "api",
        "mcp"
      ]
    }
  ],
  "routes": [
    {
      "name": "Vercel MCP",
      "description": "Connect to https://mcp.vercel.com with OAuth on any plan. Use a client with a Client ID Metadata Document (CIMD) or one Vercel has approved.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp"
      ]
    },
    {
      "name": "Vercel CLI",
      "description": "Check whether the CLI is signed in. A temporary deploy requires a signed-out CLI. For a team preview, use the linked project and select the intended environment.",
      "feature": "terminal",
      "sourceIds": [
        "cli-deploy",
        "claim-ownership"
      ]
    },
    {
      "name": "Vercel REST API",
      "description": "Use bearer authentication for project and deployment operations; choose the narrowest suitable token scope.",
      "feature": "connectors",
      "sourceIds": [
        "api",
        "access-tokens"
      ]
    }
  ],
  "setup": [
    {
      "title": "Choose the owner and first task",
      "actor": "You",
      "detail": "Choose between an account-owned preview and a temporary public site. Verify the login state, project link and files to publish first. Identify who will claim the temporary site."
    },
    {
      "title": "Authorize a suitable connection",
      "actor": "You",
      "detail": "Approve MCP OAuth in an eligible client, or create a token with the needed project or team scope and an expiry. Keep the token in the agent's secret storage."
    },
    {
      "title": "Start with inspection",
      "actor": "Agent",
      "detail": "Retrieve the named project's details and report its current deployment state. Propose the files and target for any deployment before changing resources."
    },
    {
      "title": "Approve the deployment and any charge",
      "actor": "You + agent",
      "detail": "Review the preview target, code, plan and function region. Approve a purchase separately after reviewing its quote or linked pricing, renewal terms and the team being charged."
    },
    {
      "title": "Verify the result and retire access",
      "actor": "You + agent",
      "detail": "Check build completion and the preview URL; finish any claim handoff. Remove temporary personal tokens by their token ID when the work ends."
    }
  ],
  "sources": [
    {
      "id": "accounts",
      "title": "Vercel account signup and login methods",
      "href": "https://vercel.com/docs/accounts",
      "publisher": "Vercel",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "claim-ownership",
      "title": "Claim a temporary Vercel deployment",
      "href": "https://vercel.com/docs/deployments/claim-deployments",
      "publisher": "Vercel",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "mcp",
      "title": "Vercel MCP availability, clients and authorization",
      "href": "https://vercel.com/docs/agent-resources/vercel-mcp",
      "publisher": "Vercel",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "mcp-tools",
      "title": "Vercel MCP tools and purchase confirmation",
      "href": "https://vercel.com/docs/agent-resources/vercel-mcp/tools",
      "publisher": "Vercel",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "access-tokens",
      "title": "Account, team and project access tokens",
      "href": "https://vercel.com/docs/accounts/access-tokens",
      "publisher": "Vercel",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "api",
      "title": "Vercel REST API reference",
      "href": "https://vercel.com/docs/rest-api",
      "publisher": "Vercel",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "cli-deploy",
      "title": "Vercel CLI deployment targets and build output",
      "href": "https://vercel.com/docs/cli/deploy",
      "publisher": "Vercel",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "cli-buy",
      "title": "Vercel CLI purchases and confirmation options",
      "href": "https://vercel.com/docs/cli/buy",
      "publisher": "Vercel",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "cli-tokens",
      "title": "Create, list and revoke Vercel personal tokens",
      "href": "https://vercel.com/docs/cli/tokens",
      "publisher": "Vercel",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "hobby",
      "title": "Hobby plan use and included limits",
      "href": "https://vercel.com/docs/plans/hobby",
      "publisher": "Vercel",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "regions",
      "title": "Function regions and plan limits",
      "href": "https://vercel.com/docs/functions/configuring-functions/region",
      "publisher": "Vercel",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "chatgpt-task",
      "title": "Vercel in the ChatGPT plugin directory",
      "href": "https://chatgpt.com/plugins/vercel",
      "publisher": "OpenAI",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "claude-code-task",
      "title": "Vercel for Claude Code",
      "href": "https://claude.com/marketplace/plugins/vercel",
      "publisher": "Anthropic",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Can an AI agent deploy to Vercel without an account?",
  "socialTitle": "Can my agent use Vercel?",
  "socialDescription": "How to use vercel deploy --temporary, what changes when you are signed in and when Codex or ChatGPT needs an authorized Vercel project.",
  "description": "How to use vercel deploy --temporary, what changes when you are signed in and when Codex or ChatGPT needs an authorized Vercel project.",
  "llmSummary": "Vercel CLI can deploy a temporary public production site from an unlinked directory outside CI when the CLI has no credentials. The CLI prints a claim URL and expiry. The team must accept ownership to keep the site. Vercel MCP uses OAuth and a compatible client for account access.",
  "audience": "People and agents evaluating product setup and account access.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "vercel",
    "products",
    "account-setup",
    "agent-access",
    "deployment",
    "chatgpt",
    "claude-code",
    "codex"
  ],
  "updated": "2027-01-01",
  "published": "2026-09-04",
  "canonicalPath": "/products/vercel",
  "previewImageAlt": "Can My Agent Use product guide for Vercel: accounts, setup and actions.",
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Vercel’s hosted MCP server at https://mcp.vercel.com supports OAuth on all plans. A client must support a Client ID Metadata Document (CIMD) or be reviewed and approved by Vercel. Tools operate with the connected account’s permissions.",
      "sourceIds": [
        "mcp"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The reviewed sources establish MCP tools, but do not verify an MCP Apps interface for this product.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "Vercel documents REST operations for projects, deployments and other account resources.",
      "sourceIds": [
        "api"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "The official CLI supports deployment and documented purchase workflows.",
      "sourceIds": [
        "cli-deploy",
        "cli-buy"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "Local source and configuration files are deployment inputs; a standalone file interface for managing the hosted account is not verified.",
      "sourceIds": []
    }
  ],
  "clientTasks": [
    {
      "client": "chatgpt",
      "question": "Can ChatGPT inspect a Vercel project?",
      "answer": "Yes. The plugin includes a Vercel MCP connection for inspecting and managing projects as well as deployment guidance.",
      "setup": "Open the Vercel plugin in ChatGPT and connect the account you want to use.",
      "limit": "Confirm which team and project are selected. Read-only diagnosis can be done without requesting a deployment.",
      "prompt": "Review [Vercel project]. Summarize the latest preview deployment and link any reported build failure. Do not deploy.",
      "sourceIds": [
        "chatgpt-task"
      ]
    },
    {
      "client": "claude-code",
      "question": "Can Claude Code review a Vercel app’s performance?",
      "answer": "Yes. The Vercel plugin includes guidance on loading, rendering, caching and frontend performance.",
      "setup": "Install the Vercel plugin in Claude Code and complete its connection steps for the intended project.",
      "limit": "A code review can identify possible improvements. Verify the impact with measurements before changing production.",
      "prompt": "Review this app for avoidable client JavaScript on the landing page. Cite files and suggest one measurement. Make no edits or deployments.",
      "sourceIds": [
        "claude-code-task"
      ]
    },
    {
      "client": "codex",
      "question": "Can Codex inspect a Vercel deployment?",
      "answer": "Yes. Vercel documents a Codex CLI connection to its hosted MCP server for project and deployment checks.",
      "setup": "Add the Vercel MCP server in Codex and approve the OAuth connection in the browser.",
      "limit": "The connection’s tool list and your project permissions determine what you can inspect or change.",
      "prompt": "Inspect the most recent deployment for [project]. Link the deployment and identify the build stage it reached. Make no changes.",
      "sourceIds": [
        "mcp"
      ]
    }
  ]
}
---

## Can I publish without a Vercel login?

Yes. With **no credentials**, outside CI and in a folder that is not linked to Vercel, `vercel deploy --temporary` builds a site locally and publishes it. The target is **production**. Only use files suitable for public access. The CLI prints a claim URL and the time remaining. You can redeploy the temporary project while it is active. [Vercel CLI reference](https://vercel.com/docs/cli/deploy).

A signed-in CLI can warn and do a normal deployment instead. In non-interactive mode, that combination fails. For an expiring project, share only the site URL with reviewers. Give the claim link privately to the person who will sign in and choose a team. [Claim a deployment](https://vercel.com/docs/deployments/claim-deployments).

## Connect the agent to the right resources

[Vercel MCP](https://vercel.com/docs/agent-resources/vercel-mcp) is available on all plans at `https://mcp.vercel.com`. The user authorizes with OAuth. Clients can identify themselves through a Client ID Metadata Document (CIMD) or use Vercel’s client review process. Check that the connected account can reach the right team and project.

For API or CLI automation, select an expiring token for one project when the task permits. Project scope allows reads and writes within that project and denies team-level or user-level operations. Team scope covers all its projects; full-account scope reaches every team you belong to. Resource scope is not a read-only permission. A full-account API token still needs `teamId` for team resources; narrower tokens infer their scope. [Access-token boundaries](https://vercel.com/docs/accounts/access-tokens)

## Start with a read, then deploy a preview

Suggested first task: “Inspect this project's current deployment state and explain the proposed preview.” MCP offers `get_project` with explicit project and team identifiers. Its `deploy_to_vercel` tool accepts files and a required preview or production target. [MCP tools](https://vercel.com/docs/agent-resources/vercel-mcp/tools)

Before approving a deployment, review the files, destination and environment settings. With the CLI, `--target preview` makes the target explicit. A returned deployment URL is not proof of a successful build: `--no-wait` returns before completion. Inspect build status and open the resulting preview before promoting work to production. These are suggested steps, not actions tested by this catalog. [Deployment options](https://vercel.com/docs/cli/deploy) · [Inspecting deployment results](https://github.com/vercel-labs/agent-skills/blob/main/skills/deploy-to-vercel/SKILL.md)

## Can the agent buy services?

**Conditionally.** MCP purchases are rolling out gradually. `get_purchase_quote` is read-only; confirmation requires matching parameters, `confirm: true` and its five-minute `idempotencyKey`. A team payment method is required. Charges are immediate and non-refundable; Pro starts recurring billing. Some quotes link to pricing instead of returning a number, so review those terms before approval. Successful purchases return billing and proof links. [Purchase requirements](https://vercel.com/docs/agent-resources/vercel-mcp/tools)

The CLI also supports Pro, credits and domain purchases. Its `--yes` option skips confirmation for applicable subcommands; that flag cannot stand in for the owner's spending approval. [CLI purchasing](https://vercel.com/docs/cli/buy)

## Match the plan and function region to the app

Hobby is limited to personal, non-commercial use. An agent publishing a commercial application should resolve the suitable paid plan before launch. Most exhausted Hobby allowances require waiting until 30 days have passed; a working preview does not establish capacity for production traffic. [Hobby plan](https://vercel.com/docs/plans/hobby)

New projects default Vercel Functions to Washington, D.C. (`iad1`). The reviewed limits allow one function region on Hobby, five on Pro and all regions on Enterprise. Exceeding that allowance fails deployment before the build. Choose a location near the app's external data services. Function placement alone does not establish where every service in an application stores data. [Function region configuration](https://vercel.com/docs/functions/configuring-functions/region)

## Revoke temporary credentials after the task

Personal tokens can be listed and revoked by ID with `vercel tokens rm`. Keep that ID in the access handoff, separate from the secret value. Creating tokens through the CLI requires an existing classic token with account-level scope; a CLI OAuth login cannot mint one. Use the dashboard to provision the narrow credential instead of granting an agent broad access just to create its own token. [Token lifecycle](https://vercel.com/docs/cli/tokens)

Choose [MCP tools](/features/mcp-tools) for a supported remote client or [terminal access](/features/terminal) for CLI work. Compare the actual agent surface in the [harness catalog](/harnesses). Compare with [Netlify](/products/netlify) when the deploys already live there.

## Review boundary

The temporary deployment, claiming and MCP connection instructions were checked against Vercel documentation on January 1, 2027. Each source below has a review date. This guide does not report a live deployment, login or purchase test.
