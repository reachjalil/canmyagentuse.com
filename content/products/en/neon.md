---
{
  "title": "Neon",
  "slug": "neon",
  "vendor": "Neon",
  "category": "Databases & backend",
  "categorySlug": "databases-backend",
  "order": 33,
  "homepage": "https://neon.com/",
  "aliases": [
    "Neon Postgres",
    "Claimable Neon",
    "neonctl",
    "Neon MCP"
  ],
  "summary": "Provision a claimable Neon Postgres project without an account, or manage an authorized project through Neon’s official MCP server, API, and CLI.",
  "scope": "Neon serverless Postgres, Claimable Neon, the Management API at console.neon.tech/api/v2, the official Neon CLI (`neon` / `neonctl`), and the hosted MCP server at mcp.neon.tech/mcp. A claimable project, a claimed organization project, and application users in Managed Better Auth are different things. This is a documentation review, not a live provisioning or query test.",
  "bestFor": "Creating a 72-hour claimable project, then listing branches or inspecting schema on that project before any production SQL write.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": true,
    "summary": "Claimable Neon lets an agent provision one project and scoped credentials with no Neon account. Unclaimed projects expire in 72 hours. Hosted MCP (except docs), the Management API, and neon auth still need an account or a claimable identity assertion.",
    "actions": [
      {
        "name": "Provision a claimable project over HTTP",
        "kind": "local-dev",
        "accessMethod": "public-api",
        "summary": "Register an anonymous agent identity and receive a project id, identity assertion, and capability decisions. Exchange the assertion for a short-lived bearer token, then pull DATABASE_URL.",
        "entrypoint": "POST https://claimable.neon.tech/v1/agent/identity",
        "inputs": "JSON body with type anonymous and requested capabilities (postgres is always requested)",
        "outputs": "identity_assertion, project id, expires_at, and granted or denied capabilities",
        "requirements": "Start from GET https://neon.com/auth.md. The identity assertion is a secret. Access tokens last 900 seconds; re-exchange the assertion. Unclaimed projects expire in 72 hours and are capped at 100 MB storage and 1 GB transfer. Functions, object storage, and AI Gateway require a later human claim.",
        "sourceIds": [
          "claimable",
          "claimable-page"
        ]
      },
      {
        "name": "Provision a claimable project from the CLI",
        "kind": "local-dev",
        "accessMethod": "local-tools",
        "summary": "Create a claimable project and write credentials to .env without neon auth. If neon claim is missing, use the HTTP flow instead.",
        "entrypoint": "neon claim create --env-pull",
        "inputs": "Optional --service data-api and --service auth; neon.ts if present",
        "outputs": "Project credentials in .env and a saved identity assertion in the CLI store",
        "requirements": "Official Neon CLI installed (`npm i -g neon@latest`). neon claim --help must list create; otherwise use the Agent API. Claim with neon claim accept so a person can open the URL.",
        "sourceIds": [
          "claimable",
          "cli-quickstart"
        ]
      }
    ],
    "authBoundary": {
      "firstAction": "Connecting hosted MCP to an organization project, calling console.neon.tech/api/v2 with a personal key, or using services that require claim",
      "detail": "Hosted MCP and the Management API need OAuth or a Neon API key for account-backed projects. After claim, fetch a new DATABASE_URL from the destination organization. Docs-only MCP (`category=docs`) needs no OAuth; that is documentation, not project data.",
      "sourceIds": [
        "mcp",
        "api-keys",
        "claimable"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "conditional",
      "summary": "Provision a 72-hour claimable project without an account, or create a Neon account in the Console.",
      "detail": "Claimable Neon documents POST https://claimable.neon.tech/v1/agent/identity and neon claim create for agents when no human is present. No account or payment details are required. A human later claims the project into an organization. Unclaimed projects expire in 72 hours. A durable Neon account is a separate browser flow at console.neon.tech. Claimable Neon is not autonomous new-customer signup for a paid organization.",
      "sourceIds": [
        "claimable",
        "claimable-page",
        "quickstart"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "A person must complete MCP OAuth or create an API key; CLI login opens a browser.",
      "detail": "Hosted MCP is https://mcp.neon.tech/mcp. Recommended setup is npx neon@latest mcp or neon init. OAuth is the usual client path; API key uses an Authorization header. Append ?readonly=true and ?projectId=… to limit the grant. neon auth (alias neon login) saves credentials to ~/.config/neonctl/credentials.json. Vercel-managed Neon users must use an API key, not neon auth. Personal keys reach every organization the user can access; prefer a project-scoped key for a first task.",
      "sourceIds": [
        "mcp",
        "cli-auth",
        "api-keys"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Agent checkout for Launch or Scale is not verified.",
      "detail": "Neon documents a Free plan and usage-based Launch and Scale plans. Claimable Neon needs no payment details. No reviewed page establishes that an external agent can complete a paid-plan upgrade. Treat billing as human-owned in the Console.",
      "sourceIds": [
        "plans",
        "claimable-page"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "List the project and inspect schema or run inspect_database; treat SQL writes, branch deletes, and project deletes as a later human-approved step.",
      "detail": "After claimable credentials or an API key exist, GET https://console.neon.tech/api/v2/projects lists authorized projects. The CLI first reads are neon projects list and neon branches list. Hosted MCP can list and describe projects, inspect schema, and run SQL. Neon recommends MCP for development and testing, not production. Schema writes should go through a temporary-branch workflow. This is documented capability, not a completed live agent run.",
      "sourceIds": [
        "mcp",
        "api-keys",
        "cli-quickstart"
      ]
    }
  ],
  "routes": [
    {
      "name": "Hosted Neon MCP server",
      "description": "Connect to https://mcp.neon.tech/mcp. Prefer ?readonly=true and a projectId for the first task. Setup: npx neon@latest mcp. The older /sse transport is deprecated and is documented to stop on or after October 1, 2026. The local @neondatabase/mcp-server-neon package is deprecated.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp"
      ]
    },
    {
      "name": "Neon Management API and Claimable Neon",
      "description": "Account-backed calls use https://console.neon.tech/api/v2 with a Bearer API key. A first read is GET /projects. Claimable agents start at POST https://claimable.neon.tech/v1/agent/identity, then exchange the assertion for a 900-second token.",
      "feature": "connectors",
      "sourceIds": [
        "api-keys",
        "api-concepts",
        "claimable"
      ]
    },
    {
      "name": "Neon CLI",
      "description": "Install npm i -g neon or npm i -g neon@latest (`neonctl` is an alias). neon auth for an existing account, or neon claim create --env-pull for a claimable project. First reads: neon projects list, neon branches list.",
      "feature": "terminal",
      "sourceIds": [
        "cli-quickstart",
        "cli-auth",
        "claimable"
      ]
    }
  ],
  "setup": [
    {
      "title": "Choose claimable versus an existing organization",
      "actor": "You",
      "detail": "If no Neon account exists, ask the agent to provision a claimable project and report the project id, expiry, and claim URL. If an account exists, name one project and keep the first task read-only. Do not point MCP at production."
    },
    {
      "title": "Install the CLI or connect MCP",
      "actor": "You + agent",
      "detail": "Install npm i -g neon@latest. For claimable work, run neon claim create --env-pull, or POST /v1/agent/identity. For an existing account, run neon auth or set NEON_API_KEY. For MCP, run npx neon@latest mcp and append ?readonly=true&projectId=… Store the identity assertion like an API key."
    },
    {
      "title": "Confirm the project and mode",
      "actor": "Agent",
      "detail": "Report the project id, whether it is claimable or organization-owned, and expires_at if present. On MCP, stay in readonly and project-scoped mode. On the API, GET /v2/projects and stop if the key is live-organization-wide and the task only needed one project."
    },
    {
      "title": "Inspect schema or run inspect_database",
      "actor": "Agent",
      "detail": "List branches, then inspect tables or run inspect_database (the same 15 read-only checks as neon inspect db). Do not retrieve customer rows. Handle HTTP 429 and 423 Locked. This is the proposed first task, not a live test."
    },
    {
      "title": "Review SQL writes, branch deletes, and claim",
      "actor": "You + agent",
      "detail": "MCP can apply schema changes on a temporary branch, create or delete branches, and delete projects. Functions, object storage, and AI Gateway return capability_requires_claim until a person finishes claim. neon claim accept --no-open prints the URL. Continuing from the claim page to Neon starts a 15-minute transfer window and revokes the old project key, access tokens, and database password before ownership transfer completes. Fetch fresh organization credentials after claim."
    },
    {
      "title": "Revoke keys, assertions, and MCP sessions",
      "actor": "You",
      "detail": "Revoke unused API keys in the Console or with neon api-keys revoke. POST /v1/oauth2/revoke for a claimable assertion. After reconciled claim, discard the assertion and use organization credentials. Revocation stops future access; it does not prove that an agent deleted rows it already copied."
    }
  ],
  "sources": [
    {
      "id": "mcp",
      "title": "Neon MCP Server overview",
      "href": "https://neon.com/docs/ai/neon-mcp-server",
      "publisher": "Neon Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "claimable",
      "title": "Claimable Neon",
      "href": "https://neon.com/docs/reference/claimable-neon",
      "publisher": "Neon Docs",
      "reviewedAt": "2026-09-11"
    },
    {
      "id": "claimable-page",
      "title": "Claimable Neon for agents",
      "href": "https://neon.com/claimable-neon",
      "publisher": "Neon",
      "reviewedAt": "2026-09-11"
    },
    {
      "id": "cli-quickstart",
      "title": "Neon CLI quickstart",
      "href": "https://neon.com/docs/cli/quickstart",
      "publisher": "Neon Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "cli-auth",
      "title": "Neon CLI command: auth",
      "href": "https://neon.com/docs/cli/auth",
      "publisher": "Neon Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "api-keys",
      "title": "Manage API Keys",
      "href": "https://neon.com/docs/manage/api-keys",
      "publisher": "Neon Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "api-concepts",
      "title": "Neon API key concepts",
      "href": "https://neon.com/docs/reference/api/key-concepts",
      "publisher": "Neon Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "quickstart",
      "title": "Full backend quickstart",
      "href": "https://neon.com/docs/get-started/full-backend-quickstart",
      "publisher": "Neon Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "plans",
      "title": "Neon plans",
      "href": "https://neon.com/docs/introduction/plans",
      "publisher": "Neon Docs",
      "reviewedAt": "2026-09-06"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Neon? Claimable Postgres, MCP, CLI and API",
  "socialTitle": "Can my agent use Neon?",
  "socialDescription": "Provision a 72-hour claimable Neon project without an account, or manage an authorized project through official MCP, CLI, and API.",
  "description": "Provision a claimable Neon Postgres project without an account, or manage an authorized project through Neon’s official MCP server, API, and CLI.",
  "llmSummary": "Neon documents Claimable Neon: POST https://claimable.neon.tech/v1/agent/identity or neon claim create provisions one project with scoped credentials and no account. Unclaimed projects expire in 72 hours and are capped at 100 MB / 1 GB transfer. Claim codes last 15 minutes. Hosted MCP is https://mcp.neon.tech/mcp with OAuth or an API key; use ?readonly=true and ?projectId=. The /sse transport is deprecated (stops on or after 2026-10-01). Management API is https://console.neon.tech/api/v2. First read: GET /projects. Rate limits: 700 requests per minute, 40 per second burst. Official CLI is neon (neonctl alias). Neon recommends MCP for development, not production. MCP Apps are not established. This is a documentation review, not a live test.",
  "audience": "People and agents evaluating Neon claimable provisioning, MCP scope, and safe first database reads.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "neon",
    "databases",
    "postgres",
    "products",
    "account-setup",
    "agent-access",
    "mcp",
    "cli"
  ],
  "updated": "2026-09-11",
  "published": "2026-09-06",
  "canonicalPath": "/products/neon",
  "previewImageAlt": "Can My Agent Use product guide for Neon: claimable Postgres, MCP, CLI and API.",
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Neon documents a hosted MCP server at https://mcp.neon.tech/mcp. Setup is npx neon@latest mcp. Auth is OAuth or an API key Authorization header. Restrict with ?readonly=true, ?projectId=, and ?category=. Docs category needs no OAuth. Local @neondatabase/mcp-server-neon is deprecated. HTTP+SSE at /sse is deprecated and is documented to stop on or after October 1, 2026.",
      "sourceIds": [
        "mcp"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The reviewed Neon MCP page describes tools, categories, and inspect_database. It does not establish an interactive MCP Apps interface.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "Neon documents the Management API at https://console.neon.tech/api/v2 with a Bearer API key. A first read is GET /projects. Claimable Neon is a separate public API at claimable.neon.tech. Limits: 700 requests per minute, 40 per second burst per route. HTTP 429 and 423 Locked are documented.",
      "sourceIds": [
        "api-keys",
        "api-concepts",
        "claimable"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "Neon documents an official CLI invoked as neon; neonctl is an alias. Install with npm i -g neon or Homebrew neonctl. neon auth opens a browser. neon claim create provisions a claimable project when that subcommand exists. First reads: neon projects list, neon branches list.",
      "sourceIds": [
        "cli-quickstart",
        "cli-auth",
        "claimable"
      ]
    },
    {
      "kind": "local-files",
      "status": "official",
      "detail": "Neon documents neon.ts as config-as-code and .env / .env.local for pulled credentials. claim create --env-pull writes those files. Editing them does not itself change a claimed production database.",
      "sourceIds": [
        "claimable",
        "quickstart"
      ]
    }
  ]
}
---

Neon is a good fit for a bounded **claimable or development** database task. The useful first handoff is simple: if there is no account, ask the agent to provision a claimable project and report the project id, expiry, and claim URL; if an account exists, list that project’s branches and inspect schema without customer rows. Stop before SQL writes, branch deletes, or production MCP. This guide records documented routes, not a live test. Compare with [Supabase](/products/supabase) when the backend already lives there.

## Claimable project versus a Neon organization

These are different jobs.

**Claimable Neon** lets an agent provision one project before a human creates an account. Start from `GET https://neon.com/auth.md`, then `POST https://claimable.neon.tech/v1/agent/identity` with `type: "anonymous"`. Postgres is always requested; add `data_api` or `auth` only when needed. The response includes an `identity_assertion` (a secret), a project id, and `project.expires_at`. Exchange the assertion for a bearer token (`expires_in` 900 seconds). There are no refresh tokens; exchange the assertion again when the token expires. [Claimable Neon](https://neon.com/docs/reference/claimable-neon), [Claimable Neon for agents](https://neon.com/claimable-neon).

Unclaimed projects expire in **72 hours** and are capped at **100 MB storage** and **1 GB transfer**. Claim codes last **15 minutes**. Those are two clocks. Functions, object storage, and AI Gateway require a human claim (`capability_requires_claim`). Claiming rotates `DATABASE_URL`; Auth and the Data API stay enabled if they were granted.

**The claim handoff can interrupt the prototype before transfer finishes.** Opening the claim URL alone leaves access running. Continuing to Neon starts a separate 15-minute transfer window and revokes the old project key, access tokens, and database password before showing the Console transfer URL. If that window expires, generating another claim code does not restore the old database password. Re-exchange the identity assertion to poll claim status; the replacement token has no project scopes. After reconciliation, fetch organization credentials and reconnect the application. The 72-hour project lifetime and short claim windows need separate handling. [Claimable Neon claim reference](https://neon.com/docs/reference/claimable-neon#claim-a-project), reviewed September 11, 2026.

The CLI path is `neon claim create --env-pull` (alias `neon claimable`). If `neon claim --help` does not list `create`, use the HTTP flow. `neon claim accept --no-open` prints the URL for a person. After claim reaches `reconciled`, discard the assertion and use organization credentials.

A durable account is a separate browser flow. Neon’s backend quickstart says to sign up at [console.neon.tech](https://console.neon.tech) if you do not have an account. That is not autonomous paid-organization signup. [Full backend quickstart](https://neon.com/docs/get-started/full-backend-quickstart).

## Hosted MCP, official CLI, and Management API

Hosted MCP is `https://mcp.neon.tech/mcp`. Setup: `npx neon@latest mcp`. Plugins: `npx neon@latest plugins`. Full project setup: `npx neon@latest init`. Restrict the URL with `?readonly=true`, `?projectId=`, and repeatable `?category=`. The `docs` category needs no OAuth; that is documentation lookup, not project data. Neon recommends MCP for **development and testing only**, not production. If IP Allow is on, add the documented `mcp.neon.tech` egress addresses. [Neon MCP Server](https://neon.com/docs/ai/neon-mcp-server).

The local `@neondatabase/mcp-server-neon` package is **deprecated**. The older HTTP+SSE URL `https://mcp.neon.tech/sse` is deprecated and is documented to stop on or after **October 1, 2026**.

Tool categories include projects, branches, endpoints, snapshots, schema, querying (`inspect_database` matches `neon inspect db`), neon_auth, data_api, observability, docs, functions, and storage. Do not invent additional tool ids. Observability logs are backend-beta in `aws-us-east-2` and `aws-eu-central-1` only.

MCP Apps are not established.

The official CLI is invoked as `neon`; `neonctl` is an alias. Install with `npm i -g neon`, `npm i -g neon@latest`, or Homebrew `neonctl`. `neon auth` (alias `neon login`) opens a browser and writes `~/.config/neonctl/credentials.json`. `--api-key` and `NEON_API_KEY` take precedence. Vercel-managed Neon accounts must use an API key, not `neon auth`. First reads: `neon projects list`, then `neon branches list`. [CLI quickstart](https://neon.com/docs/cli/quickstart), [auth](https://neon.com/docs/cli/auth).

The Management API is `https://console.neon.tech/api/v2`. A first read is `GET /projects` with `Authorization: Bearer`. Prefer a **project-scoped** key for a first task; a personal key reaches every organization the user can access. Keys are shown once. Revocation is immediate and returns HTTP 401. Rate limits: **700 requests per minute**, **40 requests per second burst** per route, and **10 per second** for organization API-key creation. Overlapping project operations can return **423 Locked**. [Manage API Keys](https://neon.com/docs/manage/api-keys), [API key concepts](https://neon.com/docs/reference/api/key-concepts).

`neon.ts` is config-as-code. `claim create` can read it. Editing the file does not itself change a claimed production database.

## Plans

Neon documents Free, Launch, and Scale. Free is $0 with per-project allowances (including 0.5 GB storage in the reviewed plans table). Launch and Scale are usage-based with no monthly minimum in the reviewed plans page. Claimable Neon needs no payment details. No reviewed page establishes that an external agent can complete an upgrade. [Neon plans](https://neon.com/docs/introduction/plans).

## Source review notes

The Claimable Neon reference and product page were re-read on 2026-09-11, adding detail about claim windows and credential revocation. Other sources retain their 2026-09-06 review dates. These are editorial review dates, not publication dates. No Neon account was created and no claimable project, MCP, SQL, or billing operation was performed.
