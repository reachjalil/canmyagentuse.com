---
{
  "title": "E2B",
  "slug": "e2b",
  "vendor": "E2B",
  "category": "Code execution",
  "categorySlug": "code-execution",
  "order": 43,
  "homepage": "https://e2b.dev/",
  "aliases": ["E2B sandbox", "E2B CLI", "e2b sandbox"],
  "summary": "Run one command in an E2B sandbox, keep the sandbox id, and pause it if the machine itself must still exist after the timeout.",
  "scope": "E2B sandbox create, timeout, pause, resume, and kill, plus CLI authentication with E2B_API_KEY. The in-sandbox MCP gateway is noted as a separate connection that exists only after a sandbox is created. Documentation reviewed on January 1, 2027; no sandbox was created.",
  "bestFor": "Running a short command in an isolated Linux sandbox and returning its output before the sandbox is killed.",
  "unauthenticated": {
    "usefulWithoutAccount": false,
    "publicApiWithoutCredentials": false,
    "summary": "Creating a sandbox requires an E2B API key from the dashboard. This review does not establish a keyless sandbox.",
    "actions": [],
    "authBoundary": {
      "firstAction": "Creating a sandbox or running the CLI",
      "detail": "The same project API key authenticates the SDK and the CLI. E2B_ACCESS_TOKEN no longer works. With E2B_API_KEY set, the CLI does not need e2b auth login.",
      "sourceIds": ["api-key", "access-token"]
    }
  },
  "actions": [
    {"id": "sign-up", "status": "human-step", "summary": "Create the E2B project and copy its API key before the first sandbox.", "detail": "The API key page points to the dashboard. Autonomous signup is not established.", "sourceIds": ["api-key"]},
    {"id": "connect-account", "status": "human-step", "summary": "Set E2B_API_KEY for the SDK and the CLI.", "detail": "One project-scoped key selects the project. Do not also set E2B_ACCESS_TOKEN. That variable was deprecated and, as of August 1, 2026, no longer works. Use CLI 2.12.1 or later.", "sourceIds": ["api-key", "access-token"]},
    {"id": "buy-subscribe", "status": "unknown", "summary": "Agent purchase of an E2B plan is not verified.", "detail": "Continuous runtime differs by tier in the lifecycle docs. No reviewed page establishes that an agent can change the plan or pay.", "sourceIds": ["lifecycle", "persistence"]},
    {"id": "use-product", "status": "conditional", "summary": "Create a sandbox, run the command, and keep the sandbox id if you need the machine again.", "detail": "A running sandbox ends when its timeout expires unless lifecycle onTimeout is pause. The default is kill. JavaScript timeouts are milliseconds and Python timeouts are seconds. connect() does not shorten a remaining lifetime. A paused sandbox is kept by default. A configured paused retention can delete it.", "sourceIds": ["lifecycle", "persistence"]}
  ],
  "integrations": [
    {"kind": "mcp", "status": "official", "detail": "E2B documents an MCP gateway that runs inside a sandbox you already created. Clients reach it with getMcpUrl() and a bearer token from getMcpToken(). That gateway is not a substitute for the API key that creates the sandbox, and it does not start until the sandbox exists.", "sourceIds": ["mcp"]},
    {"kind": "mcp-apps", "status": "unknown", "detail": "The reviewed pages do not establish an interactive MCP App for approving a sandbox command.", "sourceIds": ["mcp"]},
    {"kind": "api", "status": "official", "detail": "The SDK creates sandboxes against the E2B API. POST /sandboxes on https://api.e2b.app is the documented create call and uses the API key. Pause, connect, setTimeout, and kill are separate lifecycle operations.", "sourceIds": ["lifecycle", "create"]},
    {"kind": "cli", "status": "official", "detail": "With E2B_API_KEY set, commands such as e2b sandbox list and e2b template create run without e2b auth login. The old access token is not a second factor. It is unused.", "sourceIds": ["access-token"]},
    {"kind": "local-files", "status": "unknown", "detail": "A sandbox has its own filesystem. Pausing saves that filesystem and, by default, memory. That is not a documented sync with the user’s local disk.", "sourceIds": ["persistence"]}
  ],
  "routes": [
    {"name": "Create and run", "description": "Create a sandbox with an explicit timeout, run one command, and return stdout, stderr, and the sandbox id.", "feature": "code-execution", "sourceIds": ["lifecycle"]},
    {"name": "Pause instead of losing the machine", "description": "Call pause and store the sandbox id. connect resumes it. kill is permanent. A 503 on pause means the sandbox is still running.", "feature": "code-execution", "sourceIds": ["persistence"]},
    {"name": "CLI with the API key only", "description": "Export E2B_API_KEY and run e2b sandbox list. Remove E2B_ACCESS_TOKEN if a script still sets it.", "feature": "terminal", "sourceIds": ["access-token"]}
  ],
  "setup": [
    {"title": "Name the command and the proof", "actor": "You", "detail": "Decide the command, the timeout, and what must come back: stdout, stderr, and the sandbox id. Say whether the machine must still exist afterward."},
    {"title": "Set the API key and drop the old token", "actor": "You", "detail": "Put the dashboard key in E2B_API_KEY. Delete E2B_ACCESS_TOKEN from the environment. It does not authenticate the CLI anymore."},
    {"title": "Run once and record the id", "actor": "Agent", "detail": "Create the sandbox, run the command, and return the output with the sandbox id and the end time from getInfo. Do not treat a killed sandbox as paused."},
    {"title": "Pause only if you need the same machine", "actor": "You + agent", "detail": "If the files or processes must survive, pause and keep the id. If pause returns 503, the sandbox is still running. Retry later. A killed sandbox cannot be resumed."},
    {"title": "Kill what you do not need", "actor": "You", "detail": "Check the paused retention setting. By default a paused sandbox persists, but an explicit retention can remove it while idle. Removing the local API key does not kill it."}
  ],
  "sources": [
    {"id": "api-key", "title": "API key", "href": "https://docs.e2b.dev/api-key", "publisher": "E2B", "reviewedAt": "2027-01-01"},
    {"id": "access-token", "title": "E2B_ACCESS_TOKEN deprecation", "href": "https://docs.e2b.dev/migration/access-token-deprecation", "publisher": "E2B", "reviewedAt": "2027-01-01"},
    {"id": "lifecycle", "title": "Sandbox lifecycle", "href": "https://docs.e2b.dev/sandbox", "publisher": "E2B", "reviewedAt": "2027-01-01"},
    {"id": "persistence", "title": "Sandbox persistence", "href": "https://docs.e2b.dev/sandbox/persistence", "publisher": "E2B", "reviewedAt": "2027-01-01"},
    {"id": "create", "title": "Create sandbox", "href": "https://docs.e2b.dev/api-reference/sandboxes/create-sandbox", "publisher": "E2B", "reviewedAt": "2027-01-01"},
    {"id": "mcp", "title": "MCP quickstart", "href": "https://docs.e2b.dev/mcp-gateway/quickstart", "publisher": "E2B", "reviewedAt": "2027-01-01"}
  ],
  "locale": "en",
  "seoTitle": "Can my agent use E2B? Sandbox timeout, pause, CLI key and MCP gateway",
  "socialTitle": "Did your agent pause the E2B sandbox, or did the timeout kill it?",
  "socialDescription": "Default timeout action, language-specific timeout units, and a CLI token that no longer works.",
  "description": "Review E2B sandbox lifetime, pause versus kill, CLI authentication, and the in-sandbox MCP gateway before an agent runs code.",
  "llmSummary": "E2B sandboxes use one project API key, E2B_API_KEY, for the SDK and CLI. E2B_ACCESS_TOKEN stopped working on August 1, 2026, and e2b auth login is not required when the API key is set. JavaScript timeouts are milliseconds and Python timeouts are seconds. onTimeout defaults to kill. connect() extends a lifetime to the later of the current expiry and now plus the timeout, default five minutes, and does not shorten it. Paused sandboxes persist by default unless a retention is set. A refused pause can return HTTP 503 while the sandbox keeps running. The MCP gateway is inside a created sandbox and needs getMcpUrl plus a bearer token. Continuous runtime is documented as 1 hour on Hobby and 24 hours on Pro, and pause resets that window. Documentation reviewed January 1, 2027; no sandbox was created.",
  "audience": "People asking an agent to run code, and developers choosing a sandbox lifecycle.",
  "contentKind": "product",
  "status": "published",
  "tags": ["e2b", "products", "sandbox", "code-execution", "cli", "mcp", "agent-access"],
  "updated": "2027-01-01",
  "published": "2027-01-01",
  "canonicalPath": "/products/e2b",
  "previewImageAlt": "Can My Agent Use guide to E2B sandboxes, timeouts, and pause."
}
---

E2B gives an agent a Linux machine with a clock on it. The command output and the machine are different results. This guide reviews documentation; it does not report a sandbox that was created.

## Keep the output and the sandbox id

> Run the command I give you in a new sandbox. Return stdout, stderr, the sandbox id, and the documented end time. Do not pause or kill it until I say which one I want. If the command fails, return the failure and still return the id.

The lifecycle page shows a created sandbox starting in the running state. `getInfo` includes `sandboxId` and `endAt`. JavaScript takes `timeoutMs` in milliseconds. Python takes `timeout` in seconds. Mixing those units does not produce a nearby timeout. It produces a timeout that is a thousand times off. [Sandbox lifecycle](https://docs.e2b.dev/sandbox).

`setTimeout` starts the new duration from now. It can shorten the life of a sandbox that had longer left. `connect` does the opposite of a careless reset: the new expiry is the later of the current expiry and now plus the timeout you pass. The default on connect is five minutes, so a sandbox with twenty minutes left stays at twenty minutes. [Sandbox persistence](https://docs.e2b.dev/sandbox/persistence).

## The timeout kills unless you change that

`onTimeout` defaults to `kill`. A finished command does not mean the machine is saved. Set `onTimeout` to `pause` when the filesystem and processes have to survive. Pause saves memory by default. The filesystem mode keeps the disk and reboots on resume. A killed sandbox cannot be resumed. [Sandbox persistence](https://docs.e2b.dev/sandbox/persistence).

A pause can be refused while the node is still finishing an earlier snapshot. The API can answer HTTP 503 and leave the sandbox running. Nothing was paused. Retry, or keep using it. E2B says this refusal behavior is rolling out by region, and until then the same situation can fail with a 500. [Sandbox persistence](https://docs.e2b.dev/sandbox/persistence).

Continuous runtime is not the same as pause retention. A running sandbox is documented at **1 hour** on Hobby, and **24 hours** on Pro. After a pause and resume, that continuous window resets. The default pause has no expiry. An explicit paused retention can delete an idle sandbox, so record that setting before promising to resume it. [Sandbox lifecycle](https://docs.e2b.dev/sandbox), [Sandbox persistence](https://docs.e2b.dev/sandbox/persistence).

## The old CLI token is not a login

`E2B_ACCESS_TOKEN` was deprecated and, as of **August 1, 2026**, no longer works. The CLI uses `E2B_API_KEY` alone. You do not run `e2b auth login` for that path. The key is the same one the SDK uses, and it selects the project. Confirm your deployment uses the project key before retiring obsolete token settings. [API key](https://docs.e2b.dev/api-key), [Access token deprecation](https://docs.e2b.dev/migration/access-token-deprecation).

The MCP quickstart is a gateway inside the sandbox. `getMcpUrl()` and `getMcpToken()` exist after create. Putting Browserbase or Exa keys into that gateway config does not create the sandbox, and creating the sandbox does not by itself connect those other products. [MCP quickstart](https://docs.e2b.dev/mcp-gateway/quickstart).

Compare [Browserbase](/products/browserbase) when the task is a page, not a shell. The E2B gateway can host a Browserbase MCP, which is still a Browserbase session with Browserbase’s own key.
