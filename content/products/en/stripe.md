---
{
  "title": "Stripe",
  "slug": "stripe",
  "vendor": "Stripe",
  "category": "Payments",
  "categorySlug": "payments",
  "order": 31,
  "homepage": "https://stripe.com/",
  "aliases": [
    "payments",
    "billing",
    "Checkout",
    "Stripe MCP",
    "Stripe CLI",
    "Stripe Projects",
    "Stripe Directory",
    "Stripe agent plugin",
    "Stripe skills",
    "machine payments"
  ],
  "summary": "Use Stripe’s official MCP server, CLI, API, plugins, and skills to build integrations, operate authorized accounts, and provision services through Stripe Projects.",
  "scope": "Stripe developer and agent tools: the REST API, remote MCP server, CLI, agent plugins and skills, plus Stripe Projects for third-party provisioning. Related Directory and machine-payment routes are explained separately. Projects paid upgrades do not establish autonomous activation of a live Stripe merchant account or checkout at arbitrary merchants. Documentation reviewed on 2026-09-09; no account, MCP, provisioning, or payment flow was live-tested.",
  "bestFor": "Building and testing a Stripe integration in a sandbox, operating an authorized account, or provisioning supported third-party services through Stripe Projects after setup.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": false,
    "summary": "Read public Markdown documentation and discover agent skills before signing in. An unauthenticated Stripe CLI can also provision a temporary sandbox with test credentials; account operations then use those credentials.",
    "actions": [
      {
        "name": "Read documentation and discover agent skills",
        "kind": "browse",
        "accessMethod": "public-web",
        "summary": "Read Stripe documentation as Markdown and inspect its machine-readable skills catalog without a private account credential.",
        "entrypoint": "https://docs.stripe.com/.well-known/skills/index.json",
        "inputs": "A documentation path or a skill selected from the public index",
        "outputs": "Markdown guidance and a skills index with downloadable files",
        "requirements": "Append .md to documentation URLs. These resources provide instructions; account operations require separate authorization.",
        "sourceIds": [
          "agents",
          "skills"
        ]
      },
      {
        "name": "Provision an anonymous Stripe sandbox",
        "kind": "local-dev",
        "accessMethod": "local-tools",
        "summary": "Create a seven-day test sandbox with working API keys from the Stripe CLI without registering an account first.",
        "entrypoint": "stripe sandbox create --help",
        "inputs": "--email or --from-git; --non-interactive for agent or scripted workflows",
        "outputs": "Test secret and publishable keys, a claim URL, an account id, and an expiry timestamp",
        "requirements": "The official Stripe CLI must be installed. A proof-of-work challenge runs. If the CLI is already logged in, sandbox create opens Dashboard sandbox management instead. The returned keys are credentials for that sandbox, not a public Stripe API. Claiming the sandbox and activating live services still need a person.",
        "sourceIds": [
          "sandboxes",
          "cli-sandbox"
        ]
      }
    ],
    "authBoundary": {
      "firstAction": "Reading or changing private Stripe account data, including sandbox objects after temporary credentials are issued",
      "detail": "Anonymous sandbox creation issues credentials; subsequent API requests are authenticated. Existing-account access needs an approved session or key. Projects also requires Stripe sign-in and provider associations, with payment setup for paid services. Live merchant activation requires business verification.",
      "sourceIds": [
        "cli-sandbox",
        "api-auth",
        "mcp",
        "projects",
        "account-setup"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "conditional",
      "summary": "Provision an expiring test sandbox from the CLI without a prior account, or create a live Stripe account in the Dashboard.",
      "detail": "Stripe tells coding agents to install @stripe/cli and run stripe sandbox create --help. If the CLI is not logged in, sandbox create provisions a sandbox with working test keys, no account registration required. Pass --email or --from-git. Use --non-interactive for agents. The sandbox expires after seven days unless claimed with stripe sandbox claim. A live account is a separate human flow: create the account, complete the checklist, and verify the business. After live services are activated, the business origin country cannot be changed.",
      "sourceIds": [
        "sandboxes",
        "cli-sandbox",
        "account-setup"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "A person must complete Stripe OAuth for MCP or create a restricted API key; CLI login opens a browser.",
      "detail": "Run stripe agent setup to install the relevant plugin, skills, and MCP configuration; --json previews planned actions without changes. Complete MCP OAuth or supply a restricted API key. CLI browser approval is separate: stripe login --non-interactive returns a next_step command that must run after approval. For Connect resources, MCP requires a platform restricted key with connected-account permissions and the Stripe-Account header; OAuth does not cover that route.",
      "sourceIds": [
        "mcp",
        "cli-login",
        "keys",
        "agent-setup",
        "agent-plugin"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "conditional",
      "summary": "Stripe Projects documents paid provider upgrades after account linking and payment setup; autonomous live merchant activation remains unverified.",
      "detail": "For supported Projects services, an authorized agent can use stripe projects upgrade after a person prepares provider access and billing. Paid-tier availability depends on country. This assessment covers third-party service upgrades through Projects. Taking a Stripe payments account live still requires Dashboard business verification.",
      "sourceIds": [
        "projects",
        "projects-countries",
        "account-setup"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Build an integration, read or update permitted Stripe resources, run eligible reports, or provision supported Projects services.",
      "detail": "MCP provides API discovery, parameter lookup, reads, writes, account identification, documentation search, and implementation planning. Start with an account check and a small sandbox customer list. Reporting availability varies by workflow: consult the preview breakdown below. Projects adds a separate CLI provisioning route. Live billing changes and paid upgrades need authorization for the specific action. These are documented capabilities, not completed agent runs.",
      "sourceIds": [
        "mcp",
        "analytics",
        "projects",
        "sandboxes"
      ]
    }
  ],
  "routes": [
    {
      "name": "Agent plugin or standalone skills",
      "description": "Use stripe agent setup for automatic plugin support in Claude Code, Codex, and Cursor. Skills can be installed separately; they supply guidance and need a separate MCP connection for account access.",
      "feature": "agent-skills",
      "sourceIds": [
        "agent-plugin",
        "skills",
        "agent-setup"
      ]
    },
    {
      "name": "Remote Stripe MCP server",
      "description": "Install with stripe agent setup, or point an MCP client at https://mcp.stripe.com over HTTP. Prefer OAuth. Otherwise send a restricted API key as a Bearer token. Call get_stripe_account_info first, in a sandbox.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp",
        "agents"
      ]
    },
    {
      "name": "Stripe REST API",
      "description": "Call https://api.stripe.com/v1 with a sandbox restricted or secret key. A first read can GET /v1/customers or retrieve the account. Do not put secret or restricted keys in source. Live mode is a later, separate credential.",
      "feature": "connectors",
      "sourceIds": [
        "api-auth",
        "keys",
        "rate-limits"
      ]
    },
    {
      "name": "Stripe CLI and anonymous sandbox",
      "description": "Install @stripe/cli, then stripe sandbox create when not logged in, or stripe login for an existing account. stripe agent setup configures MCP and skills. The CLI is the official terminal route, including agent-oriented --non-interactive flags.",
      "feature": "terminal",
      "sourceIds": [
        "cli-install",
        "cli-sandbox",
        "cli-login",
        "sandboxes"
      ]
    },
    {
      "name": "Stripe Projects",
      "description": "Use the Projects CLI plugin to provision services and manage upgrades. Complete Stripe login, provider linking, and billing setup first.",
      "feature": "terminal",
      "sourceIds": [
        "projects",
        "projects-countries"
      ]
    },
    {
      "name": "Stripe Directory discovery",
      "description": "The Directory CLI plugin returns provider records and supported connection or payment routes; search supports --format json. Availability is described as preview.",
      "feature": "terminal",
      "sourceIds": [
        "directory"
      ]
    }
  ],
  "setup": [
    {
      "title": "Choose sandbox first, then the first read",
      "actor": "You",
      "detail": "Keep the first task in a sandbox. Ask the agent to identify the Stripe account, then list up to ten customers or recent PaymentIntents. Do not include refunds, invoice voids, subscription cancels, or Checkout Session creates yet."
    },
    {
      "title": "Install the CLI or create a restricted key",
      "actor": "You + agent",
      "detail": "Install @stripe/cli@latest. For a new temporary sandbox, use stripe sandbox create with --email or --from-git and --non-interactive. For an existing account, approve stripe login in the browser. In non-interactive mode, run the returned next_step after approval to complete login. Keep private credentials in a secrets vault or environment variables."
    },
    {
      "title": "Connect the MCP client",
      "actor": "You + agent",
      "detail": "Inspect stripe agent setup --json, then run stripe agent setup for the intended client. Manual MCP setup uses https://mcp.stripe.com with OAuth or a restricted key. Configure sandbox and live access separately. Installing skills alone does not authorize account access."
    },
    {
      "title": "Confirm the account and mode",
      "actor": "Agent",
      "detail": "Identify the account with get_stripe_account_info or the API. Verify the environment from the selected OAuth/CLI context or credential configuration and, where present, returned object livemode fields. Do not assume the account ID alone proves sandbox mode."
    },
    {
      "title": "Read a small sandbox result set",
      "actor": "Agent",
      "detail": "List customers or PaymentIntents with a small page size. Report ids and a few non-sensitive fields. Handle HTTP 429 and the Stripe-Rate-Limited-Reason header. Sandbox global rate limit is 25 requests per second. This is the proposed first task, not a live test."
    },
    {
      "title": "Review any write that moves money or changes billing",
      "actor": "You + agent",
      "detail": "stripe_api_write can create refunds, void invoices, cancel subscriptions, and create Checkout Sessions. Obtain an explicit human decision before the host executes those writes. Connect connected-account calls need a platform restricted key and Stripe-Account; MCP OAuth does not cover that path."
    },
    {
      "title": "Prepare Projects separately when provisioning services",
      "actor": "You + agent",
      "detail": "Complete Stripe sign-in, link the intended providers, and add a payment method for paid plans. Review the service, tier, and country eligibility before authorizing an upgrade. Treat provisioned provider resources separately from Stripe payment sandboxes."
    },
    {
      "title": "Revoke sessions and expire unused keys",
      "actor": "You",
      "detail": "Revoke MCP OAuth sessions in Dashboard settings in each intended account or organization and environment. Revocation applies only to the current scope; other accounts can retain access. Expire unused keys. stripe logout revokes the CLI session and clears local credentials. Previously copied data is a separate cleanup task."
    }
  ],
  "sources": [
    {
      "id": "mcp",
      "title": "Model Context Protocol (MCP)",
      "href": "https://docs.stripe.com/mcp",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "agents",
      "title": "Agents and AI on Stripe",
      "href": "https://docs.stripe.com/agents",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "keys",
      "title": "API keys",
      "href": "https://docs.stripe.com/keys",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "sandboxes",
      "title": "Sandboxes",
      "href": "https://docs.stripe.com/sandboxes",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "cli-sandbox",
      "title": "stripe sandbox",
      "href": "https://docs.stripe.com/cli/sandbox",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "cli-install",
      "title": "Install the Stripe CLI",
      "href": "https://docs.stripe.com/cli/install",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "cli-login",
      "title": "stripe login",
      "href": "https://docs.stripe.com/cli/login",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "account-setup",
      "title": "Set up your account",
      "href": "https://docs.stripe.com/get-started/account/set-up",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "rate-limits",
      "title": "Rate limits",
      "href": "https://docs.stripe.com/rate-limits",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "api-auth",
      "title": "Authentication",
      "href": "https://docs.stripe.com/api/authentication",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "agent-plugin",
      "title": "Agent plugins for Stripe",
      "href": "https://docs.stripe.com/agents/plugin",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "skills",
      "title": "Skills for agents",
      "href": "https://docs.stripe.com/skills",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "agent-setup",
      "title": "stripe agent setup",
      "href": "https://docs.stripe.com/cli/agent/setup",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "cli-docs",
      "title": "stripe docs",
      "href": "https://docs.stripe.com/cli/docs",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "analytics",
      "title": "Analyze your Stripe data with AI",
      "href": "https://docs.stripe.com/data/analyze-with-ai",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "projects",
      "title": "Stripe Projects CLI",
      "href": "https://docs.stripe.com/projects",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "projects-countries",
      "title": "Projects paid tier countries",
      "href": "https://docs.stripe.com/projects/paid-tier-countries",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "directory",
      "title": "Stripe Directory",
      "href": "https://docs.stripe.com/directory",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "machine-payments",
      "title": "Machine payments",
      "href": "https://docs.stripe.com/payments/machine",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "agentic-commerce",
      "title": "Agentic commerce",
      "href": "https://docs.stripe.com/agentic-commerce",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "agent-architecture",
      "title": "How agents work with Stripe",
      "href": "https://docs.stripe.com/agents/how-it-works",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "claude-code-task",
      "title": "Stripe for Claude Code",
      "href": "https://claude.com/marketplace/plugins/stripe",
      "publisher": "Anthropic",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Stripe? MCP, plugins, CLI and Projects",
  "socialTitle": "Can my agent use Stripe?",
  "socialDescription": "Stripe agent access reviewed: MCP, plugins, skills, sandbox setup, reporting previews, and Projects provisioning with account and payment handoffs.",
  "description": "Use Stripe’s official MCP server, CLI, API, plugins, and skills to build integrations, operate authorized accounts, and provision services through Stripe Projects.",
  "llmSummary": "Stripe documents official MCP, API, CLI, agent plugins and skills. Anonymous CLI sandboxes expire after seven days unless claimed. Account access requires OAuth or credentials. Projects enables third-party provisioning and conditional paid upgrades after setup, with official local project files. Reporting has workflow-specific preview limits. MCP Apps remain unverified. Directory discovers providers; machine payments use MPP or x402, separately from merchant MCP access. Reviewed 2026-09-09 from documentation; no live test. See the sourced Claude Code example for setup and limits.",
  "audience": "People and agents evaluating Stripe integration development, account operations, reporting, and third-party provisioning.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "stripe",
    "payments",
    "products",
    "account-setup",
    "agent-access",
    "oauth",
    "mcp",
    "cli",
    "agent-skills",
    "provisioning",
    "reporting",
    "claude-code"
  ],
  "updated": "2027-01-01",
  "published": "2026-09-06",
  "canonicalPath": "/products/stripe",
  "previewImageAlt": "Can My Agent Use guide to Stripe MCP, plugins, CLI, and Projects.",
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Official remote server at https://mcp.stripe.com, authenticated with OAuth or a restricted key. Agent plugins can configure it. Connect connected-account operations require the platform-key and Stripe-Account route.",
      "sourceIds": [
        "mcp",
        "agent-plugin"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "Stripe documents visual analytics and an interactive Treasury balance tool, but the reviewed sources do not establish MCP Apps protocol support or exact client rendering compatibility.",
      "sourceIds": [
        "mcp"
      ]
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "Stripe documents authenticated REST at https://api.stripe.com. Use HTTP Basic Auth with the API key as the username, or Authorization: Bearer. Prefer restricted keys (rk_…) over secret keys (sk_…). Sandbox keys are for test objects; live keys move real money. Global limits are 100 requests per second live and 25 in sandbox.",
      "sourceIds": [
        "api-auth",
        "keys",
        "rate-limits"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "Official @stripe/cli supports account login, anonymous sandbox creation, documentation browsing, and agent setup. Projects and Directory are separate CLI plugins.",
      "sourceIds": [
        "cli-install",
        "cli-login",
        "cli-sandbox",
        "agent-setup",
        "cli-docs",
        "projects",
        "directory"
      ]
    },
    {
      "kind": "local-files",
      "status": "official",
      "detail": "Stripe Projects maintains local .projects state and credential files. This finding covers its development workspace; it does not establish a local-file interface to all Stripe payment objects.",
      "sourceIds": [
        "projects"
      ]
    }
  ],
  "clientTasks": [
    {
      "client": "claude-code",
      "question": "Can Claude Code help implement Stripe payments?",
      "answer": "Yes. The Stripe plugin can use documentation to help build and debug an integration.",
      "setup": "Install the Stripe plugin in Claude Code and complete its connection steps for the intended project.",
      "limit": "Keep test and live modes separate. Documentation lookup needs no live customer transaction.",
      "prompt": "Using Stripe documentation, outline how this application could test a checkout in a sandbox. Link the relevant references and do not create a payment.",
      "sourceIds": [
        "claude-code-task"
      ]
    }
  ]
}
---

Stripe supports several distinct agent jobs: building an integration, operating an authorized payments account, analyzing account data, and provisioning third-party services. This review adds the plugin, skills, reporting, Projects, and Directory routes to the earlier sandbox/API/MCP coverage. The review date is **September 9, 2026**, not a launch date for those features.

## Choose the route for the task

| Your task | Documented route | Setup or limit |
| --- | --- | --- |
| Learn Stripe and build an integration | Public Markdown docs, skills, agent plugin | Skills provide guidance; account access needs authorization |
| Test without a prior Stripe account | Anonymous CLI sandbox | Temporary credentials; claim within seven days |
| Operate an existing payments account | Remote MCP, REST API, CLI | OAuth or a permitted key; distinguish sandbox and live contexts |
| Analyze billing or financial data | Analytics and reporting MCP tools | Workflow-specific previews and permissions; own account only |
| Provision or upgrade third-party services | Stripe Projects CLI plugin | Stripe sign-in, provider linking, and payment setup for paid plans |
| Discover providers and supported access routes | Stripe Directory CLI plugin | Preview; inspect the returned provider-specific requirements |
| Accept payments from agents | Machine payments or agentic commerce integration | Separate protocol, payment-method, and regional requirements |

These routes are documented in Stripe’s [agent architecture](https://docs.stripe.com/agents/how-it-works), [Projects guide](https://docs.stripe.com/projects), and [Directory guide](https://docs.stripe.com/directory). They do not establish that every agent client can complete every task.

## Start with current guidance and a sandbox

Read documentation by appending `.md` to a Stripe Docs URL. The public [skills index](https://docs.stripe.com/.well-known/skills/index.json) lists installable guidance and files. The CLI also provides terminal documentation browsing:

```sh
stripe docs /mcp --no-pager
```

`stripe docs` supports API reference lookup and keyword search through subcommands. Stripe’s documentation advertises terminal reading with CLI **v1.43.3 or later**. [Agents and AI](https://docs.stripe.com/agents), [CLI docs reference](https://docs.stripe.com/cli/docs).

When the CLI is not logged in, `stripe sandbox create` creates a temporary environment without prior account registration. Supply an email or use `--from-git`; `--non-interactive` supports scripted output. The CLI performs proof of work, saves credentials, and returns keys, an account ID, claim URL, and expiry. Subsequent API calls use those credentials. The sandbox expires after seven days unless claimed. When already logged in, the create command opens Dashboard sandbox management. [Sandbox CLI reference](https://docs.stripe.com/cli/sandbox).

Sandbox payments are simulated. Live merchant services require a separate account checklist, business verification, and activation. A temporary sandbox does not prove an agent can complete that process. [Sandboxes](https://docs.stripe.com/sandboxes), [Account setup](https://docs.stripe.com/get-started/account/set-up).

## Agent plugins, skills, and login

Stripe recommends installing its CLI and running agent setup:

```sh
npm install -g @stripe/cli@latest
stripe agent setup --json
stripe agent setup
```

The `--json` invocation reports planned actions without changing the installation. Automatic setup supports Claude Code, Codex, and Cursor; `--client` selects one, and `--status` inspects installed tooling. [Agent setup reference](https://docs.stripe.com/cli/agent/setup).

The [agent plugin](https://docs.stripe.com/agents/plugin) bundles MCP configuration and maintained skills. Other clients can combine manual MCP setup with separately installed skills:

```sh
npx skills add https://docs.stripe.com
```

Manually installed skills require updates; they do not automatically stay current. Skills supply integration instructions and do not grant account access. [Skills for agents](https://docs.stripe.com/skills).

For CLI account access, `stripe login --non-interactive` returns a browser URL, verification code, and `next_step`. Approve access in the browser, then run that returned command to finish authentication. Use `stripe login list` to inspect contexts, `stripe switch context` to select one, and `stripe reauth` to adjust access. `--interactive` instead accepts an API key. [CLI login](https://docs.stripe.com/cli/login).

## Account operations through MCP and REST

The MCP endpoint is `https://mcp.stripe.com`. Prefer OAuth, or use a restricted key as a Bearer token. API discovery and parameter-lookup tools help choose a method before a read or write. For Connect connected-account resources, use a platform restricted key with the required connected-account permissions and `Stripe-Account`; that route does not support MCP OAuth. Revoking an OAuth session affects the account or organization and environment currently selected, not every account attached to that session. [Stripe MCP](https://docs.stripe.com/mcp).

For a first task, ask the agent to identify the account, verify the selected environment, and list at most ten sandbox customers. An account ID alone is not proof of test mode. Check the credential or session context and object `livemode` fields where available. Authorize any later live billing changes explicitly.

REST uses HTTPS at `api.stripe.com`, with the API key as the HTTP Basic Auth username and an empty password, or a Bearer token. Prefer restricted server-side keys over unrestricted secrets. Publishable keys are for client integration and cannot read private account data. Keep private keys in a secrets vault or environment variables. [Authentication](https://docs.stripe.com/api/authentication), [API keys](https://docs.stripe.com/keys).

The documented global ceilings remain **100 requests/second live** and **25 in a sandbox**. Individual endpoints generally allow 25; Search allows 20 reads/second. Handle HTTP 429 with backoff and inspect `Stripe-Rate-Limited-Reason`. [Rate limits](https://docs.stripe.com/rate-limits).

## Reporting: check the individual preview

The MCP overview groups analytics under private preview. The dedicated reporting guide provides a more specific breakdown:

| Workflow | Tool | Documented availability |
| --- | --- | --- |
| Stripe-defined metric queries | `stripe_analytics` | Private preview |
| Subscription and billing templates | `stripe_analytics` | Public preview |
| Financial report runs and CSV output | `stripe_report` | Public preview |
| SQL against reporting tables | `stripe_analytics` | Public preview |

These operations require **Write** permissions because they create POST-based queries or report runs, although Stripe says they do not modify the underlying business data. OAuth labels are Analytics, Financial Reports, and Sigma Queries; restricted-key labels are Analytics, Reporting, and Sigma. Runs can be asynchronous. These tools are limited to the authenticated account and cannot analyze Connect connected-account data. Check eligibility for the specific workflow rather than treating all analytics as generally available. [Analyze your Stripe data with AI](https://docs.stripe.com/data/analyze-with-ai).

The MCP page also lists visual analytics and an interactive Treasury summary. That description alone does not establish MCP Apps protocol support or compatibility with an individual client’s renderer. [MCP tool reference](https://docs.stripe.com/mcp).

## Stripe Projects: provisioning, upgrades, and local files

Projects is a separate CLI plugin for supported third-party services. Prepare account access and billing before delegating provisioning; payment sandboxes do not establish that a provider resource is disposable or free.

Projects stores shared state under `.projects/`, caches encrypted credentials in `.projects/vault/`, and writes local environment files. `stripe projects env --pull` refreshes local credentials; it does not configure production-host environment variables. Removing a service can deprovision its resource while leaving previously written credentials behind. This is the evidence for the guide’s **official local-files** assessment, scoped to Projects. [Stripe Projects](https://docs.stripe.com/projects).

The **conditional purchase** finding applies to supported Projects upgrades after setup. It does not establish autonomous activation of a live merchant account. Check the current [paid-tier country list](https://docs.stripe.com/projects/paid-tier-countries) for eligibility and the [account setup requirements](https://docs.stripe.com/get-started/account/set-up) for live Stripe services.

## Directory and payments from agents

The Directory plugin discovers providers and returns structured routes to Stripe Apps, Projects services, machine-payment endpoints, and businesses. Its docs describe a preview. An example discovery workflow is:

```sh
stripe plugin install directory
stripe directory search "serverless postgres database" --format json
```

A discovery result is evidence of a possible route; follow that provider’s setup, authorization, and payment requirements before acting. [Stripe Directory](https://docs.stripe.com/directory).

For APIs charging agents per call, Stripe documents **MPP** for cards and stablecoins and **x402** for stablecoins. Card flows use scoped Shared Payment Tokens. The listed stablecoin routes are MPP on Tempo or Solana and x402 on Base. Payment-method activation and regional eligibility apply; the stablecoin guide excludes New York from its US availability and describes an access request for businesses outside the US. A merchant MCP connection is not a funded buyer wallet. [Machine payments](https://docs.stripe.com/payments/machine).

Selling catalogs through agents and embedding commerce in an AI interface use separate integrations. Stripe’s overview identifies UCP or ACP for seller commerce and labels its agent-intermediary integration private preview. This does not prove an arbitrary Stripe Checkout page supports autonomous purchase. [Agentic commerce](https://docs.stripe.com/agentic-commerce).

## Review boundary

All sources in this record were reviewed on **2026-09-09**. These are documentation-review dates, not feature release dates. No Stripe account was created, no plugin was installed, and no sandbox, MCP, provisioning, payment, or billing operation was executed for this review. The proposed workflows have not been live-tested.
