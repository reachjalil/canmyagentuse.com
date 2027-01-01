---
{
  "title": "Netlify",
  "slug": "netlify",
  "vendor": "Netlify",
  "category": "Cloud & deployment",
  "categorySlug": "cloud-deployment",
  "order": 32,
  "homepage": "https://www.netlify.com/",
  "aliases": [
    "Netlify CLI",
    "Netlify MCP",
    "Deploy Preview",
    "Netlify Drop"
  ],
  "summary": "Deploy a draft or claimable preview through Netlify’s official CLI, REST API, or remote MCP server. Permanent team projects and paid credits stay on a later human path.",
  "scope": "Netlify project hosting, the REST API at api.netlify.com/api/v1, the official Netlify CLI, and the remote MCP server at netlify-mcp.netlify.app/mcp. Netlify Identity (end-user auth on a site) is a different product surface. This is a documentation review, not a live deploy or billing test.",
  "bestFor": "Publishing a draft or anonymous preview, then listing the authorized team’s sites after a person logs in or claims the project.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": false,
    "summary": "The official CLI can deploy without a Netlify account when you pass --allow-anonymous. The result is a temporary live URL. Claiming it, listing private team sites, and calling the REST or MCP APIs still need a person.",
    "actions": [
      {
        "name": "Anonymous CLI deploy",
        "kind": "preview-result",
        "accessMethod": "local-tools",
        "summary": "Create a project, deploy it, and get a live URL without logging in. Claim ownership within one hour or the project is removed.",
        "entrypoint": "netlify deploy --allow-anonymous",
        "inputs": "Local project directory and build output",
        "outputs": "Temporary live URL and a one-hour claim window",
        "requirements": "Netlify CLI installed (Node.js 18.14.0 or later). Use only when the project has no secrets. After claim, visibility follows the team default. This is not a credential-free REST or MCP grant.",
        "sourceIds": [
          "cli",
          "claude-setup"
        ]
      }
    ],
    "authBoundary": {
      "firstAction": "Listing team sites, linking a Git repo, or calling the REST or MCP APIs",
      "detail": "netlify login, a personal access token, or MCP connection is required for account-owned projects. Password reset invalidates existing PATs and OAuth tokens. An anonymous URL is not API access to the rest of a team.",
      "sourceIds": [
        "cli",
        "api",
        "mcp"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "conditional",
      "summary": "Deploy an anonymous preview first, or create a Netlify account in the browser.",
      "detail": "The CLI documents netlify deploy --allow-anonymous for agents that need a temporary project without credentials. You have one hour to claim it by logging in or creating an account. Netlify Drop also lets you deploy first and claim later; unsigned drops get a temporary password and are published as-is (Netlify only runs a build when you are signed in). Ordinary signup is at app.netlify.com/signup. Autonomous account creation is not verified here.",
      "sourceIds": [
        "cli",
        "drop",
        "import-repo"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "A person must complete netlify login, mint a PAT, or connect the MCP client.",
      "detail": "netlify login opens a browser and stores a token in the CLI config.json. A PAT from Applications → Personal access tokens can be set as NETLIFY_AUTH_TOKEN. SAML teams deny tokens unless the person grants team access while logged in with SSO. The remote MCP URL is https://netlify-mcp.netlify.app/mcp; Netlify recommends it over the local @netlify/mcp package. Password reset permanently invalidates earlier tokens.",
      "sourceIds": [
        "cli",
        "api",
        "mcp"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Agent checkout for Personal, Pro, or credit packs is not verified.",
      "detail": "New accounts use credit-based plans. Free is $0 with 300 credits a month and a hard limit. Personal is $9 a month; Pro starts at $20. Credit packs and auto recharge are Team Owner actions in Usage & billing. No reviewed page establishes that an external agent can complete a plan change or credit purchase. Treat billing as human-owned.",
      "sourceIds": [
        "plans"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "List authorized sites, then publish a draft deploy; treat production deploys and env-var writes as a later human-approved step.",
      "detail": "The REST API documents GET https://api.netlify.com/api/v1/sites with a Bearer token. The CLI default for netlify deploy is a unique draft URL; --prod publishes production. Production deploys consume 15 credits on credit-based plans; deploy previews and failed deploys are not metered that way. The remote MCP server equips an agent with Netlify CLI and platform context. This is documented capability, not a completed live agent run.",
      "sourceIds": [
        "api",
        "cli",
        "mcp",
        "plans"
      ]
    }
  ],
  "routes": [
    {
      "name": "Remote Netlify MCP server",
      "description": "Connect a client to https://netlify-mcp.netlify.app/mcp, or run npx -y add-mcp https://netlify-mcp.netlify.app/mcp. Netlify recommends the remote server. Local fallback is npx -y @netlify/mcp.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp",
        "claude-setup"
      ]
    },
    {
      "name": "Netlify REST API",
      "description": "Call https://api.netlify.com/api/v1 with Authorization: Bearer. A first read can GET /sites. Most requests are limited to 500 per minute; API deploys are 3 per minute and 100 per day.",
      "feature": "connectors",
      "sourceIds": [
        "api"
      ]
    },
    {
      "name": "Netlify CLI",
      "description": "Install netlify-cli (Node.js 18.14.0+), then netlify login or NETLIFY_AUTH_TOKEN. Draft: netlify deploy. Anonymous preview: netlify deploy --allow-anonymous. Production: netlify deploy --prod.",
      "feature": "terminal",
      "sourceIds": [
        "cli",
        "claude-setup"
      ]
    }
  ],
  "setup": [
    {
      "title": "Choose the first deploy and whether it may stay anonymous",
      "actor": "You",
      "detail": "Name the local project and decide whether the first publish is an anonymous one-hour preview or a draft on an existing team. Do not include secrets in an anonymous deploy. Do not use --prod yet."
    },
    {
      "title": "Install the CLI or connect MCP",
      "actor": "You + agent",
      "detail": "Install npm install -g netlify-cli. For an existing account, run netlify login or set a PAT as NETLIFY_AUTH_TOKEN. For MCP, add https://netlify-mcp.netlify.app/mcp. Keep tokens out of git. The CLI stores login tokens in OS-specific config.json paths."
    },
    {
      "title": "Confirm the account or claim window",
      "actor": "Agent",
      "detail": "Run netlify status, or GET /api/v1/sites. If the session is anonymous, report the live URL and the one-hour claim deadline. If the token is denied on a SAML team, stop and ask the person to mint a token with team access."
    },
    {
      "title": "Publish a draft, not production",
      "actor": "Agent",
      "detail": "Use netlify deploy without --prod, or an API digest deploy into a draft. Report the draft URL. Inspect build status before treating the URL as a successful build. This is the proposed first task, not a live test."
    },
    {
      "title": "Review production deploys, env vars, and Git linking",
      "actor": "You + agent",
      "detail": "netlify deploy --prod, netlify init, environment variables, and extension installs change a live site or team settings. Production deploys consume credits. Obtain an explicit human decision before the host executes those writes."
    },
    {
      "title": "Revoke unused tokens and MCP connections",
      "actor": "You",
      "detail": "Revoke Netlify CLI under Authorized applications, or delete unused personal access tokens. Password reset invalidates every earlier PAT and OAuth token. Revocation stops future access; it does not prove that an agent deleted site files it already copied."
    }
  ],
  "sources": [
    {
      "id": "mcp",
      "title": "Netlify MCP Server support",
      "href": "https://docs.netlify.com/welcome/build-with-ai/netlify-mcp-server/",
      "publisher": "Netlify Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "claude-setup",
      "title": "Set up Claude Code for Netlify",
      "href": "https://docs.netlify.com/build/build-with-ai/agent-setup-guides/set-up-claude-code-for-netlify/",
      "publisher": "Netlify Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "cli",
      "title": "Get started with the Netlify CLI",
      "href": "https://docs.netlify.com/api-and-cli-guides/cli-guides/get-started-with-cli/",
      "publisher": "Netlify Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "api",
      "title": "Get started with the Netlify API",
      "href": "https://docs.netlify.com/api-and-cli-guides/api-guides/get-started-with-api/",
      "publisher": "Netlify Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "drop",
      "title": "Netlify Drop Quickstart",
      "href": "https://docs.netlify.com/start/quickstarts/netlify-drop-quickstart/",
      "publisher": "Netlify Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "import-repo",
      "title": "Deploy from a repository",
      "href": "https://docs.netlify.com/start/quickstarts/deploy-from-repository/",
      "publisher": "Netlify Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "plans",
      "title": "Credit-based pricing plans",
      "href": "https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/",
      "publisher": "Netlify Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "claude-task",
      "title": "Netlify in Claude Marketplace",
      "href": "https://claude.com/marketplace/plugins/netlify",
      "publisher": "Anthropic",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Netlify? MCP, CLI, API and anonymous deploys",
  "socialTitle": "Can my agent use Netlify?",
  "socialDescription": "Deploy a draft or one-hour anonymous preview through the official CLI, REST API, or remote MCP server.",
  "description": "Deploy a draft or claimable preview through Netlify’s official CLI, REST API, or remote MCP server. Permanent team projects and paid credits stay on a later human path.",
  "llmSummary": "Netlify documents a remote MCP server at https://netlify-mcp.netlify.app/mcp and a local fallback via npx -y @netlify/mcp. The official CLI (netlify-cli, Node.js 18.14.0+) can run netlify deploy --allow-anonymous: a live URL with a one-hour claim window and no prior account. Draft deploys are the default; --prod publishes production and consumes 15 credits on credit-based plans. REST is https://api.netlify.com/api/v1 with a Bearer PAT. Limits: 500 requests per minute, 3 API deploys per minute, 100 per day. New accounts use credit-based Free, Personal, and Pro plans. MCP Apps are not established. This is a documentation review, not a live test. See the sourced Claude example for setup and limits.",
  "audience": "People and agents evaluating Netlify deploy setup, anonymous previews, and MCP or API authorization.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "netlify",
    "cloud-deployment",
    "products",
    "account-setup",
    "agent-access",
    "mcp",
    "cli",
    "claude"
  ],
  "updated": "2027-01-01",
  "published": "2026-09-06",
  "canonicalPath": "/products/netlify",
  "previewImageAlt": "Can My Agent Use product guide for Netlify: MCP, CLI, API and anonymous deploys.",
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Netlify documents a remote MCP server at https://netlify-mcp.netlify.app/mcp and recommends it over the local server. Setup includes npx -y add-mcp https://netlify-mcp.netlify.app/mcp. Local fallback is npx -y @netlify/mcp. Claude Code can add the remote URL over HTTP transport. Agent skills are a separate install (npx skills add netlify/context-and-tools).",
      "sourceIds": [
        "mcp",
        "claude-setup"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The reviewed Netlify MCP and agent-setup pages describe tools and skills. They do not establish an interactive MCP Apps interface.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "Netlify documents REST at https://api.netlify.com/api/v1. Authenticate with OAuth2 or a personal access token as Authorization: Bearer. A first read is GET /sites. Most requests are 500 per minute. API deploys are 3 per minute and 100 per day. Responses include X-RateLimit-* headers.",
      "sourceIds": [
        "api"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "Netlify documents an official CLI installed as npm package netlify-cli. Node.js 18.14.0 or later. netlify login stores a token in config.json. NETLIFY_AUTH_TOKEN accepts a PAT. netlify deploy publishes a draft by default; --allow-anonymous creates a one-hour claimable project; --prod publishes production.",
      "sourceIds": [
        "cli",
        "claude-setup"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "netlify.toml and .netlify/state.json are project configuration. The CLI config.json is a credential store. That is not evidence of an agent local-file workspace for hosted Netlify sites.",
      "sourceIds": []
    }
  ],
  "clientTasks": [
    {
      "client": "claude",
      "question": "Can Claude manage a Netlify site?",
      "answer": "Yes. The Netlify connector exposes tools for creating, deploying and managing sites.",
      "setup": "Connect Netlify in Claude and choose the team that owns the site.",
      "limit": "A deployment can affect visitors. Specify an inspection first and confirm the site and deploy target before publishing.",
      "prompt": "Review [Netlify site] and explain its current deployment configuration. Do not trigger a build or change settings.",
      "sourceIds": [
        "claude-task"
      ]
    }
  ]
}
---

Netlify is a good fit for a bounded **draft** deploy after the CLI is installed. The useful first handoff is simple: ask the agent to publish a draft (or an anonymous one-hour preview if there is no account yet), then report the URL and whether a claim is still open. Stop before `--prod`, Git linking, or environment-variable writes. This guide records documented routes, not a live test. Compare with [Vercel](/products/vercel) when the deploys already live there.

## Anonymous preview versus a claimed team project

These are different jobs.

`netlify deploy --allow-anonymous` creates a project, deploys it, and returns a live URL **without** logging in. You have **one hour** to claim ownership by logging in or creating a Netlify account. After one hour, unclaimed projects are removed. When claimed, visibility follows the team default. Netlify documents this for AI agents and automated workflows. Use it only when the project has no secrets. [Get started with the Netlify CLI](https://docs.netlify.com/api-and-cli-guides/cli-guides/get-started-with-cli/), [Set up Claude Code for Netlify](https://docs.netlify.com/build/build-with-ai/agent-setup-guides/set-up-claude-code-for-netlify/).

[Netlify Drop](https://docs.netlify.com/start/quickstarts/netlify-drop-quickstart/) is a browser drag-and-drop path. You can deploy first and claim later. Unsigned drops get a temporary password and are published as-is; Netlify only runs a build when you are signed in.

Ordinary signup is interactive at [app.netlify.com/signup](https://app.netlify.com/signup). That is an account prerequisite, not proof that an agent can complete signup. [Deploy from a repository](https://docs.netlify.com/start/quickstarts/deploy-from-repository/).

## Remote MCP, official CLI, and REST API

The remote MCP server is `https://netlify-mcp.netlify.app/mcp`. Netlify recommends it so the client gets the current capabilities. Setup: `npx -y add-mcp https://netlify-mcp.netlify.app/mcp`. Claude Code can run `claude mcp add --transport http netlify https://netlify-mcp.netlify.app/mcp`. If remote MCP is blocked, the local fallback is `npx -y @netlify/mcp`. Agent skills are a separate install: `npx skills add netlify/context-and-tools --skill '*' --yes`. [Netlify MCP Server](https://docs.netlify.com/welcome/build-with-ai/netlify-mcp-server/).

MCP Apps are not established.

The official CLI is `netlify-cli`. Node.js **18.14.0 or later**. `netlify login` opens a browser and stores a token in `config.json` (macOS: `Library/Preferences/netlify/config.json`). A PAT from Applications → Personal access tokens can be set as `NETLIFY_AUTH_TOKEN`. SAML teams deny tokens unless the person grants team access while logged in with SSO. Resetting the Netlify password permanently invalidates earlier PATs and OAuth tokens. [CLI authentication](https://docs.netlify.com/api-and-cli-guides/cli-guides/get-started-with-cli/).

Draft is the default: `netlify deploy`. Production is `netlify deploy --prod`. `netlify create` can generate, deploy, and download a project from a prompt using Agent Runners; that still follows team visibility defaults and is not autonomous signup.

REST lives at `https://api.netlify.com/api/v1`. Authenticate with `Authorization: Bearer`. A first identity-style read is `GET https://api.netlify.com/api/v1/sites`. Project ID in the UI is the API `site_id`. Rate limits: **500 requests per minute** for most calls; API deploys **3 per minute** and **100 per day**. Headers include `X-RateLimit-Limit`, `X-RateLimit-Remaining`, and `X-RateLimit-Reset`. Pages of more than 100 items use `?page` and `?per_page`. [Get started with the Netlify API](https://docs.netlify.com/api-and-cli-guides/api-guides/get-started-with-api/).

Revoke CLI access under Authorized applications, or delete unused personal tokens.

## Credits and plans

Accounts created on or after September 4, 2025 use credit-based plans. Free is $0 with **300 credits a month** and a hard limit. Personal is $9 a month. Pro starts at $20. Production deploys consume **15 credits**; deploy previews, branch deploys, and failed deploys are not metered that way. Free cannot buy extra credits. Personal and Pro Team Owners buy credit packs or enable auto recharge in Usage & billing. No reviewed page establishes that an external agent can complete those purchases. [Credit-based pricing plans](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/).

## Sources

Every source in the structured record was opened or read on 2026-09-06. The dates below are editorial review dates; they are not claims that every page was published on that date. No Netlify account was created and no deploy, MCP, or billing operation was performed.
