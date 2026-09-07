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
    "Stripe CLI"
  ],
  "summary": "Operate a Stripe sandbox or authorized live account through Stripe’s REST API, official CLI, or remote MCP server after keys or OAuth are in place.",
  "scope": "Stripe developer tools for an existing or newly provisioned Stripe account: the REST API at api.stripe.com, the remote MCP server at mcp.stripe.com, and the official Stripe CLI. This guide is about an agent operating Stripe, not about an agent buying arbitrary goods through Stripe Checkout, and not about agentic commerce or the Stripe Directory. This is a documentation review, not a live payments or MCP test.",
  "bestFor": "Provisioning an expiring test sandbox from the CLI, then confirming the Stripe account and listing a small sandbox customer set before any live-mode write.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": false,
    "summary": "If the Stripe CLI is not logged in, stripe sandbox create can provision an isolated test sandbox with working keys without a prior Stripe account. Live-mode APIs, Dashboard OAuth, and claimed accounts still need a person.",
    "actions": [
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
      "firstAction": "Reading live account data, completing KYC, or writing charges, refunds, or subscriptions",
      "detail": "Live mode and Dashboard OAuth need a Stripe account. MCP can use OAuth or a restricted API key as a Bearer token. Restricted and secret keys must stay out of source. Going live requires business verification. The anonymous sandbox expires in seven days unless claimed.",
      "sourceIds": [
        "account-setup",
        "keys",
        "mcp"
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
      "detail": "The recommended setup is npm install -g @stripe/cli@latest then stripe agent setup. The remote MCP server is https://mcp.stripe.com. Use OAuth when the client supports the MCP specification. Otherwise send a restricted API key as Authorization: Bearer. Stripe recommends restricted keys (rk_…) over secret keys (sk_…). stripe login opens the Dashboard pairing flow; stripe login --interactive accepts a key when a browser is unavailable. MCP access is configured separately for live mode and sandbox. MCP OAuth does not act on Connect connected accounts; use a platform restricted key plus the Stripe-Account header.",
      "sourceIds": [
        "mcp",
        "cli-login",
        "keys"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Agent checkout for Stripe’s own commercial activation is not verified.",
      "detail": "Stripe’s commercial model is payment processing plus business verification, not a simple seat subscription an external agent completes. Live services require KYC information in the Dashboard. No reviewed page establishes that an outside agent can finish verification or take an account live. Agentic commerce and accepting payments from agents are a different product surface and are out of scope here.",
      "sourceIds": [
        "account-setup",
        "agents"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Confirm the Stripe account and read a small sandbox customer or payment set; treat refunds, voids, subscription cancels, and Checkout Session creates as a later human-approved step.",
      "detail": "The remote MCP server exposes get_stripe_account_info, stripe_api_search, stripe_api_details, stripe_api_read, and stripe_api_write, plus documentation search and an implementation planner. stripe_api_read and stripe_api_write cover a long official list of REST methods, including customers, charges, refunds, PaymentIntents, invoices, subscriptions, products, prices, and Checkout Sessions. Analytics tools are private preview. Treasury get_balance_summary is public preview. The REST API authenticates with HTTP Basic Auth (key as username) or a Bearer token. First task: identify the account, then list a handful of sandbox customers. This is documented capability, not a completed live agent run.",
      "sourceIds": [
        "mcp",
        "api-auth",
        "keys"
      ]
    }
  ],
  "routes": [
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
      "detail": "Install npm i -g @stripe/cli or @stripe/cli@latest. If no account exists, run stripe sandbox create with --email or --from-git and --non-interactive. If an account exists, run stripe login in a browser, or stripe login --interactive with a restricted key. Store keys in a secrets vault or environment variables, not in git."
    },
    {
      "title": "Connect the MCP client",
      "actor": "You + agent",
      "detail": "Preferred: stripe agent setup. Manual: add https://mcp.stripe.com. Complete OAuth when the client supports it. Otherwise attach a sandbox restricted key as Authorization: Bearer. Configure MCP access separately for sandbox and live mode. Do not point a first task at live mode."
    },
    {
      "title": "Confirm the account and mode",
      "actor": "Agent",
      "detail": "Call get_stripe_account_info, or retrieve the account through the API. Report the account id and whether the session is sandbox or live. If the keys are live-mode, stop and switch to a sandbox."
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
      "title": "Revoke sessions and expire unused keys",
      "actor": "You",
      "detail": "Revoke MCP OAuth sessions in the Dashboard user settings or, as an administrator, from Team and security. Expire unused restricted keys. stripe logout clears the local CLI session. Revocation stops future access; it does not prove that an agent deleted customer or payment data it already copied."
    }
  ],
  "sources": [
    {
      "id": "mcp",
      "title": "Model Context Protocol (MCP)",
      "href": "https://docs.stripe.com/mcp",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "agents",
      "title": "Agents and AI on Stripe",
      "href": "https://docs.stripe.com/agents",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "keys",
      "title": "API keys",
      "href": "https://docs.stripe.com/keys",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "sandboxes",
      "title": "Sandboxes",
      "href": "https://docs.stripe.com/sandboxes",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "cli-sandbox",
      "title": "stripe sandbox",
      "href": "https://docs.stripe.com/cli/sandbox",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "cli-install",
      "title": "Install the Stripe CLI",
      "href": "https://docs.stripe.com/stripe-cli/install",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "cli-login",
      "title": "stripe login",
      "href": "https://docs.stripe.com/cli/login",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "account-setup",
      "title": "Set up your account",
      "href": "https://docs.stripe.com/get-started/account/set-up",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "rate-limits",
      "title": "Rate limits",
      "href": "https://docs.stripe.com/rate-limits",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "api-auth",
      "title": "Authentication",
      "href": "https://docs.stripe.com/api/authentication",
      "publisher": "Stripe Docs",
      "reviewedAt": "2026-09-06"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Stripe? MCP, CLI, sandbox and API",
  "socialTitle": "Can my agent use Stripe?",
  "socialDescription": "Operate a Stripe sandbox through the official CLI, REST API, or remote MCP server. Live KYC and money-moving writes stay human-owned.",
  "description": "Operate a Stripe sandbox or authorized live account through Stripe’s REST API, official CLI, or remote MCP server after keys or OAuth are in place.",
  "llmSummary": "Stripe documents a remote MCP server at https://mcp.stripe.com. Recommended setup is npm install -g @stripe/cli@latest then stripe agent setup. Auth is OAuth when the client supports it, otherwise a restricted API key as a Bearer token. First MCP call: get_stripe_account_info in a sandbox. stripe_api_read and stripe_api_write expose a long official REST method list. Analytics tools are private preview. The CLI can provision an anonymous seven-day sandbox with stripe sandbox create when not logged in; no prior account is required. Live accounts need Dashboard KYC. Rate limits: 100 requests per second live, 25 in sandbox. This guide is about operating Stripe, not agent checkout of arbitrary goods. MCP Apps are not established. This is a documentation review, not a live test.",
  "audience": "People and agents evaluating Stripe sandbox setup, MCP authorization, and safe first API reads.",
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
    "cli"
  ],
  "updated": "2026-09-06",
  "published": "2026-09-06",
  "canonicalPath": "/products/stripe",
  "previewImageAlt": "Can My Agent Use product guide for Stripe: MCP, CLI, sandbox and API.",
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Stripe documents a remote MCP server at https://mcp.stripe.com. Recommended setup is stripe agent setup after installing @stripe/cli@latest. Cursor, Claude Code, ChatGPT, Codex, and VS Code are documented. Use OAuth when the client supports it; otherwise a restricted API key as Authorization: Bearer. MCP OAuth does not act on Connect connected accounts.",
      "sourceIds": [
        "mcp",
        "agents"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "Private-preview analytics tools include show_metric_app, and Treasury get_balance_summary is a public-preview visual summary. Those pages do not establish an interactive MCP Apps interface. Do not infer MCP Apps support from MCP support.",
      "sourceIds": []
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
      "detail": "Stripe documents an official CLI installed as npm package @stripe/cli or @stripe/cli@latest, with other install options on GitHub. stripe login uses a browser pairing flow; stripe login --interactive accepts a key. stripe sandbox create can provision an anonymous test sandbox when the CLI is not logged in. stripe agent setup configures MCP and skills.",
      "sourceIds": [
        "cli-install",
        "cli-login",
        "cli-sandbox",
        "sandboxes"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "The CLI stores credentials in the operating system credential store when available, and sandbox docs mention keys saved to the CLI profile. That is a credential store, not evidence of an agent local-file workspace for Stripe objects.",
      "sourceIds": []
    }
  ]
}
---

Stripe is a good fit for a bounded **sandbox** read after keys or OAuth exist. The useful first handoff is simple: ask the agent to identify the Stripe account, then list up to ten sandbox customers. Stop before refunds, invoice voids, subscription cancels, or Checkout Session creates. This guide is about an agent operating Stripe, not about an agent buying arbitrary goods, and not about agentic commerce. This is documented capability, not a live test.

## Anonymous sandbox versus live account

These are different jobs.

If the Stripe CLI is **not** logged in, `stripe sandbox create` provisions a sandbox with working test API keys and **no account registration**. Stripe’s sandbox overview tells coding agents to install `@stripe/cli` and run `stripe sandbox create --help`. Pass `--email` or `--from-git`. Use `--non-interactive` for agents. A proof-of-work challenge runs, then the CLI prints test keys, a `claim_url`, an `account_id`, and an expiry. The sandbox expires after **seven days**. Claim it with `stripe sandbox claim` (or the claim URL), then `stripe login`, to keep the account and data. If the CLI is already logged in, `sandbox create` opens Dashboard sandbox management instead. [Sandboxes](https://docs.stripe.com/sandboxes), [stripe sandbox](https://docs.stripe.com/cli/sandbox).

A **live** account is a separate human flow. Create the account, complete the checklist, and verify the business. Stripe collects KYC information for regulators and financial partners. After a live service is activated, the business origin country cannot be changed. [Set up your account](https://docs.stripe.com/get-started/account/set-up).

The anonymous sandbox is the Salesforce-scratch-org analog: an expiring test environment. It does not establish that an agent can finish new-customer signup, complete KYC, or take an account live.

## Remote MCP and official CLI

The remote MCP server is `https://mcp.stripe.com`. The recommended setup is `npm install -g @stripe/cli@latest` then `stripe agent setup`, which detects local agents and configures MCP plus skills. Cursor, Claude Code, ChatGPT, Codex, and VS Code are documented. Other clients use the same URL. [Model Context Protocol](https://docs.stripe.com/mcp), [Agents and AI on Stripe](https://docs.stripe.com/agents).

Prefer OAuth when the client implements the MCP specification. Otherwise send a **restricted API key** as `Authorization: Bearer`. Stripe recommends restricted keys (`rk_…`) over secret keys (`sk_…`). Administrators manage MCP access separately for live mode and sandbox. Authorized clients appear under OAuth sessions; users and admins can revoke them. Managed networks may need to allow `mcp.stripe.com`.

MCP OAuth does **not** act on Connect connected accounts. For that path, authenticate with a platform restricted key and pass `Stripe-Account`.

Named tools include `stripe_api_search`, `stripe_api_details`, `stripe_api_read`, `stripe_api_write`, `get_stripe_account_info`, `search_stripe_documentation`, `stripe_implementation_planner`, `send_stripe_mcp_feedback`, and `stripe_report`. Analytics tools (`stripe_analytics`, `show_metric_app`, and related) are **private preview**. Treasury `get_balance_summary` is **public preview**. Do not infer MCP Apps from those visual tools.

`stripe_api_read` and `stripe_api_write` expose a long official list of REST methods: customers, charges, refunds, PaymentIntents, invoices, subscriptions, products, prices, Checkout Sessions, and more. Treat refunds, voids, subscription cancels, and Checkout Session creates as later human-approved writes.

`stripe login` opens a Dashboard pairing page. `--non-interactive` prints a browser URL and verification code. `--interactive` accepts an API key when a browser is unavailable. Credentials go to the OS store when available. [stripe login](https://docs.stripe.com/cli/login), [Install the Stripe CLI](https://docs.stripe.com/stripe-cli/install).

Plain-text Stripe docs are available by appending `.md` to a `docs.stripe.com` URL. That is documentation, not account data.

Agentic commerce, the Stripe Directory, and “accept payments from agents” are a different job. They are out of scope here.

## REST API, keys, and limits

Call `https://api.stripe.com` over HTTPS. Authenticate with HTTP Basic Auth (API key as the username, empty password) or `Authorization: Bearer`. Sandbox keys start with `pk_test_`, `rk_test_`, or `sk_test_`. Live keys use `pk_live_`, `rk_live_`, or `sk_live_`. Objects do not cross modes. Do not put secret or restricted keys in source or client-side code. [Authentication](https://docs.stripe.com/api/authentication), [API keys](https://docs.stripe.com/keys).

A first sandbox read can be `GET https://api.stripe.com/v1/customers` or the account retrieve that `get_stripe_account_info` wraps. Confirm the account id and mode before any write.

Global rate limits: **100 requests per second** in live mode and **25** in a sandbox. Many endpoints are 25 requests per second. The Search API is 20 reads per second. HTTP 429 includes `Stripe-Rate-Limited-Reason` (`global-rate`, `endpoint-rate`, concurrency, or resource-specific). Retry with backoff. [Rate limits](https://docs.stripe.com/rate-limits).

## Sources

Every source in the structured record was opened or read on 2026-09-06. The dates below are editorial review dates; they are not claims that every page was published on that date. No Stripe account was created and no sandbox, MCP, payment, or billing operation was performed.
