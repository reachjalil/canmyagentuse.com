---
{
  "title": "GitHub",
  "slug": "github",
  "vendor": "GitHub",
  "order": 7,
  "category": "Code & collaboration",
  "categorySlug": "developer-tools",
  "homepage": "https://github.com/",
  "aliases": [
    "git",
    "repositories",
    "pull requests",
    "issues",
    "GitHub MCP",
    "gh CLI",
    "GitHub Copilot MCP"
  ],
  "summary": "Read public repositories without an account, then operate authorized issues, pull requests, and repositories through official remote or local MCP, the gh CLI, or the REST API.",
  "scope": "GitHub.com repository and collaboration operations through the REST API, gh CLI, and GitHub’s official MCP server (remote at api.githubcopilot.com/mcp and a local Docker or binary). GitHub Copilot chat surfaces are a separate product; Copilot licenses and org MCP policies can still gate some MCP tools and some IDE setups. GitHub Enterprise Server does not host the remote MCP server. Documentation reviewed on 2026-09-09; the separate public GET check did not test OAuth, MCP, cloning or any write.",
  "bestFor": "Summarizing one public or authorized issue, then considering later writes after a person approves the change.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": true,
    "summary": "Public REST reads can retrieve repositories, commits, issues, and releases without private credentials. General unauthenticated reads have a 60-request hourly limit per IP; search has separate limits. Writes and private resources require authentication.",
    "actions": [
      {
        "name": "Search and inspect public repositories",
        "kind": "search",
        "accessMethod": "public-api",
        "summary": "Query public repositories, read commit history, inspect releases, and retrieve issue discussions.",
        "entrypoint": "https://api.github.com/repos/{owner}/{repo}",
        "inputs": "Repository owner and name, search query, issue number, or commit SHA",
        "outputs": "JSON repository metadata, file contents, commit diffs, issue threads, and release assets",
        "requirements": "General unauthenticated REST limit: 60 requests/hour/IP. Search has a separate 10 requests/minute limit and at most 1,000 results; code search has additional authentication restrictions. User-Agent required.",
        "sourceIds": [
          "api",
          "api-limits",
          "api-search"
        ]
      }
    ],
    "authBoundary": {
      "firstAction": "Writing resources, accessing private repositories, or using endpoints that require authentication",
      "detail": "Public reads remain subject to endpoint-specific limits. Writes, private resources, and authenticated-only endpoints require an appropriate token, OAuth grant, or gh login. Authentication may raise limits; it does not remove them. GitHub MCP OAuth or a PAT is a separate connection from unauthenticated REST.",
      "sourceIds": [
        "api",
        "cli",
        "api-limits",
        "mcp"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "Create a personal GitHub account in a browser and verify email.",
      "detail": "GitHub documents signup at github.com/signup, including Continue with Google. Email verification is required for basic tasks such as creating a repository. Enterprise Managed Users and GitHub Enterprise Server accounts are created by the organization, not this flow. Autonomous account creation is not verified here.",
      "sourceIds": [
        "signup"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Authorize OAuth, complete gh login in a browser, or supply a scoped token.",
      "detail": "Remote MCP uses one-click OAuth or a PAT sent as Authorization: Bearer. OAuth access is limited to approved scopes and organization policies. Enterprise Managed Users have PAT disabled by default unless an administrator enables it. gh auth login defaults to a web browser flow; --with-token reads a classic PAT from stdin with minimum scopes repo, read:org, and gist; GH_TOKEN is preferred for fine-grained tokens. Organization SAML SSO can require extra token authorization.",
      "sourceIds": [
        "mcp",
        "mcp-setup",
        "cli",
        "api"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Agent checkout for GitHub Copilot, Teams, or Enterprise is not verified.",
      "detail": "GitHub documents that the MCP server is available to all GitHub users regardless of plan type, while specific tools inherit the same paid-feature requirements as the matching GitHub feature (for example Copilot Cloud Agent tools need a paid Copilot license). No reviewed page establishes that an external agent can complete Copilot or plan checkout. Treat billing as human-owned.",
      "sourceIds": [
        "mcp-setup",
        "plans"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Read issues, files, and repositories when the token allows it; treat writes as a later human-approved step.",
      "detail": "Official MCP default toolsets include context, repos, issues, pull_requests, and users. Read-only mode restricts tools to reads. The REST API and gh issue view can retrieve one issue. This is documented capability, not a completed live agent run. GitHub Copilot chat is a separate product from this GitHub service guide.",
      "sourceIds": [
        "mcp",
        "cli-issue",
        "api"
      ]
    }
  ],
  "routes": [
    {
      "name": "Remote GitHub MCP server",
      "description": "Point an MCP host at https://api.githubcopilot.com/mcp (or the documented URL with a trailing slash, matching the host’s OAuth metadata). Prefer OAuth. Restrict with X-MCP-Readonly and X-MCP-Toolsets, or path suffixes such as /readonly. GitHub Enterprise Server does not host this remote server.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp",
        "mcp-setup",
        "mcp-remote"
      ]
    },
    {
      "name": "Local GitHub MCP server",
      "description": "Run ghcr.io/github/github-mcp-server or the local binary. Authenticate with OAuth or GITHUB_PERSONAL_ACCESS_TOKEN. Use --read-only or GITHUB_READ_ONLY. Required for GitHub Enterprise Server.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp",
        "mcp-config"
      ]
    },
    {
      "name": "GitHub CLI",
      "description": "Install gh, then gh auth login. A first read can be gh issue view {number} --json title,body,url,state. gh repo clone produces a local working tree.",
      "feature": "terminal",
      "sourceIds": [
        "cli",
        "cli-issue"
      ]
    },
    {
      "name": "GitHub REST API",
      "description": "Call https://api.github.com with a Bearer token for private resources, or without credentials for public reads at 60 requests/hour/IP. Authenticated users generally have 5,000 requests/hour.",
      "feature": "connectors",
      "sourceIds": [
        "api",
        "api-limits"
      ]
    }
  ],
  "setup": [
    {
      "title": "Choose the repository and first read",
      "actor": "You",
      "detail": "Name the owner/repo and one issue number. For a public repo, an unauthenticated REST read may be enough. For a private repo, prepare OAuth or a token first. Do not include issue comments that close, label, or create pull requests yet."
    },
    {
      "title": "Authenticate the selected route",
      "actor": "You + agent",
      "detail": "For remote MCP, configure https://api.githubcopilot.com/mcp with OAuth or a PAT. For gh, run gh auth login and complete the browser flow, or set GH_TOKEN. For REST, send Authorization: Bearer. Keep tokens out of source. Organization SAML SSO and PAT policies may require extra approval."
    },
    {
      "title": "Restrict tools and scopes",
      "actor": "You",
      "detail": "Start read-only: X-MCP-Readonly: true, gh with a read-only token, or REST GET only. Default MCP toolsets are context, repos, issues, pull_requests, and users. Copilot Business or Enterprise orgs must enable the MCP servers in Copilot policy for Copilot IDE use. Specific MCP tools can still require a paid GitHub or Copilot feature."
    },
    {
      "title": "Read one issue",
      "actor": "Agent",
      "detail": "Retrieve the named issue and report number, title, state, and URL. Expected output is those fields, not a created pull request. The public GET check below covers issue identity and the title field."
    },
    {
      "title": "Review any write",
      "actor": "You + agent",
      "detail": "Before creating issues, commenting, opening pull requests, or merging, show the exact repository, title, and intended change. Obtain an explicit human decision before the host executes it."
    },
    {
      "title": "Revoke unused access",
      "actor": "You",
      "detail": "Revoke OAuth apps and PATs in GitHub settings. gh auth logout clears the CLI session. Previously cloned working trees and copied data are a separate cleanup task."
    }
  ],
  "sources": [
    {
      "id": "mcp",
      "title": "GitHub MCP Server README",
      "href": "https://github.com/github/github-mcp-server",
      "publisher": "GitHub",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "mcp-setup",
      "title": "Setting up the GitHub MCP Server",
      "href": "https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/customize-copilot/extend-copilot-with-tools-and-context/set-up-the-github-mcp-server",
      "publisher": "GitHub Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "mcp-remote",
      "title": "Remote GitHub MCP Server",
      "href": "https://github.com/github/github-mcp-server/blob/main/docs/remote-server.md",
      "publisher": "GitHub",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "mcp-config",
      "title": "GitHub MCP server configuration",
      "href": "https://github.com/github/github-mcp-server/blob/main/docs/server-configuration.md",
      "publisher": "GitHub",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "cli",
      "title": "gh auth login",
      "href": "https://cli.github.com/manual/gh_auth_login",
      "publisher": "GitHub CLI",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "cli-issue",
      "title": "gh issue view",
      "href": "https://cli.github.com/manual/gh_issue_view",
      "publisher": "GitHub CLI",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "api",
      "title": "Authenticating to the REST API",
      "href": "https://docs.github.com/en/rest/authentication/authenticating-to-the-rest-api",
      "publisher": "GitHub Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "api-limits",
      "title": "Rate limits for the REST API",
      "href": "https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api",
      "publisher": "GitHub Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "api-search",
      "title": "REST API endpoints for search",
      "href": "https://docs.github.com/en/rest/search/search",
      "publisher": "GitHub Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "signup",
      "title": "Creating an account on GitHub",
      "href": "https://docs.github.com/en/account-and-profile/how-tos/account-management/creating-an-account-on-github",
      "publisher": "GitHub Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "plans",
      "title": "GitHub’s plans",
      "href": "https://docs.github.com/en/get-started/learning-about-github/githubs-plans",
      "publisher": "GitHub Docs",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "chatgpt-task",
      "title": "Connecting GitHub to ChatGPT",
      "href": "https://help.openai.com/en/articles/11145903-connecting-github-to-chatgpt",
      "publisher": "OpenAI",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "claude-task",
      "title": "Claude’s GitHub integration",
      "href": "https://support.claude.com/en/articles/10167454-use-the-github-integration",
      "publisher": "Anthropic",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "codex-task",
      "title": "Review GitHub pull requests with Codex",
      "href": "https://learn.chatgpt.com/docs/third-party/github",
      "publisher": "OpenAI",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "claude-code-task",
      "title": "GitHub for Claude Code",
      "href": "https://claude.com/marketplace/plugins/github",
      "publisher": "Anthropic",
      "reviewedAt": "2027-01-01"
    },
    {
      "title": "Import a GitHub repository into Gemini",
      "href": "https://support.google.com/gemini/answer/16176929?hl=en",
      "id": "gemini-repo",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "GitHub with ChatGPT, Claude and Codex · Access and reviews",
  "socialTitle": "GitHub with ChatGPT, Claude and Codex · Access and reviews",
  "socialDescription": "Read a private repository in ChatGPT, sync selected files in Claude or request a Codex review. See the permissions for each and try a public issue without a key.",
  "description": "Read a private repository in ChatGPT, sync selected files in Claude or request a Codex review. See the permissions for each and try a public issue without a key.",
  "llmSummary": "GitHub documents official remote MCP at api.githubcopilot.com/mcp and a local MCP server, plus gh CLI and REST. Unauthenticated public REST is 60 requests/hour/IP. Signup is a browser flow with email verification. Connection uses OAuth, PAT, or gh auth login. MCP is available regardless of plan; some tools inherit paid GitHub or Copilot feature licenses. Copilot IDE MCP policy can apply in Copilot Business/Enterprise orgs. GitHub Enterprise Server does not host remote MCP. Default MCP toolsets: context, repos, issues, pull_requests, users. Read-only mode is documented. MCP Apps remain unverified. Copilot chat is out of scope. Documentation reviewed 2026-09-09. A separate public issue read returned HTTP 200 on 2027-01-01. See the sourced ChatGPT, Claude, Codex and Claude Code examples for setup and limits.",
  "audience": "People and agents evaluating GitHub repository access, issues, pull requests, and MCP or CLI setup.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "github",
    "developer-tools",
    "saas",
    "mcp",
    "cli",
    "oauth",
    "account-setup",
    "chatgpt",
    "claude",
    "codex",
    "claude-code"
  ],
  "updated": "2027-01-01",
  "published": "2026-09-04",
  "canonicalPath": "/products/github",
  "previewImageAlt": "Can My Agent Use guide to GitHub MCP, CLI, REST API, and account setup.",
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "GitHub maintains a remote MCP server at https://api.githubcopilot.com/mcp and a local server image ghcr.io/github/github-mcp-server. Authenticate with OAuth or a PAT. Restrict with X-MCP-Readonly and X-MCP-Toolsets. Default toolsets are context, repos, issues, pull_requests, and users. GitHub Enterprise Server requires the local server. Using MCP from Copilot in some IDEs can require Copilot access and an org MCP policy. This is not GitHub Copilot chat.",
      "sourceIds": [
        "mcp",
        "mcp-setup",
        "mcp-remote",
        "mcp-config"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The reviewed GitHub MCP documentation establishes tools and host configuration, not an interactive MCP Apps rendering contract.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "GitHub REST at https://api.github.com. Unauthenticated public reads: 60 requests/hour/IP. Authenticated users: 5,000 requests/hour generally; GitHub Enterprise Cloud apps can be higher. Send Authorization: Bearer. Username/password authentication is not supported.",
      "sourceIds": [
        "api",
        "api-limits"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "Official gh CLI. gh auth login uses a browser by default; --with-token reads a classic PAT; GH_TOKEN suits fine-grained tokens and Actions. gh issue view retrieves one issue as JSON.",
      "sourceIds": [
        "cli",
        "cli-issue"
      ]
    },
    {
      "kind": "local-files",
      "status": "official",
      "detail": "gh repo clone or git clone produces a local working tree. That is a documented local-file route for repository contents after clone. It does not replace API or MCP access to GitHub.com issues, PRs, or Actions, and it does not grant private-repo access without credentials.",
      "sourceIds": [
        "cli"
      ]
    }
  ],
  "publicRead": {
    "url": "https://api.github.com/repos/octocat/Hello-World/issues/7",
    "task": "Read a public issue",
    "checkedAt": "2027-01-01T19:47:38.812Z",
    "result": "Issue #7, title field present, HTML link matches the requested issue.",
    "status": 200
  },
  "clientTasks": [
    {
      "client": "chatgpt",
      "question": "Can ChatGPT read a private GitHub repository?",
      "answer": "Yes, if the connected GitHub app has access to that repository. ChatGPT can search code and explain how it works.",
      "setup": "Connect GitHub, select the repository and request organization approval if required.",
      "limit": "This app is read-only. Pushing code and opening pull requests require a different route such as Codex. Availability can differ between chat and deep research.",
      "prompt": "In [owner/repo], find where the app reads its configuration. Cite the files and explain which values have defaults.",
      "sourceIds": [
        "chatgpt-task"
      ]
    },
    {
      "client": "claude",
      "question": "Can Claude explain code in a GitHub repository?",
      "answer": "Yes. Add the relevant files or folders to a chat or project using Claude’s GitHub integration.",
      "setup": "Authenticate with GitHub and select the repository and files. Private repositories may need an administrator’s approval.",
      "limit": "For project knowledge, use Sync to pick up changes. This route supplies code as context and does not establish permission to push.",
      "prompt": "Use the GitHub files in this project to explain how a request reaches the database. Cite file names and say which parts are missing.",
      "sourceIds": [
        "claude-task"
      ]
    },
    {
      "client": "codex",
      "question": "Can Codex review a GitHub pull request?",
      "answer": "Yes. Codex can review a pull request diff and publish review findings on GitHub.",
      "setup": "Connect the repository to Codex and enable code review for it. Mention @codex review in a pull request comment to request a review.",
      "limit": "The review is visible on GitHub. A connected ChatGPT GitHub app alone does not set up Codex review.",
      "prompt": "@codex review for regressions in the changed behavior and missing tests",
      "sourceIds": [
        "codex-task"
      ]
    },
    {
      "client": "claude-code",
      "question": "Can Claude Code review a GitHub pull request?",
      "answer": "Yes. The GitHub plugin adds the official GitHub MCP server for code review, issues and pull requests.",
      "setup": "Install the GitHub plugin in Claude Code and complete its connection steps for the intended project.",
      "limit": "Reviewing a diff and posting a review require different actions. Verify repository access before asking for a published review.",
      "prompt": "Read pull request [URL] and compare the behavior before and after. Flag untested cases here without commenting on GitHub.",
      "sourceIds": [
        "claude-code-task"
      ]
    },
    {
      "client": "gemini",
      "question": "Can Gemini read a GitHub repository?",
      "answer": "Yes. Import a repository or branch in the Gemini web app on a computer. The upload is a snapshot and will not pick up later commits.",
      "setup": "Use the GitHub attachment option with activity enabled. You must be 18 or older. Link GitHub for private code. Work accounts may need administrator approval.",
      "limit": "One repository per chat, up to 5,000 files and 100 MB. The attachment excludes pull request history and cannot write changes back to GitHub.",
      "prompt": "Using only the attached repository snapshot, trace what happens after [function] is called. List matching file paths and suggest one test.",
      "sourceIds": [
        "gemini-repo"
      ]
    }
  ]
}
---

GitHub is a good fit for a bounded issue or file read. For a **public** repository, an agent can call the REST API without an account, within the unauthenticated rate limit. For a **private** repository, a person must authorize OAuth, a token, or `gh` login first. The useful first handoff is: name `owner/repo` and one issue number, and ask for number, title, state, and URL. Stop before comments that change state, pull-request creation, or merges. This guide is GitHub the service, not GitHub Copilot chat. We checked one public issue read separately. No agent client or account was tested.

## Choose the route for the task

| Your task | Documented route | Setup or limit |
| --- | --- | --- |
| Inspect a public repo or issue | REST `https://api.github.com` without credentials | 60 requests/hour/IP; User-Agent required |
| Summarize one authorized issue | MCP issues tools, `gh issue view`, or REST GET issue | OAuth, PAT, or `gh` login |
| Clone and edit files locally | `gh repo clone` or `git clone` | Credentials for private repos; local tree ≠ GitHub.com API |
| Create issues or pull requests | MCP write tools, `gh`, or REST POST | Human approval; org policies and token scopes |
| Use GitHub Enterprise Server | Local MCP server, not the hosted remote URL | Remote MCP is not hosted on GHES |

Remote MCP is documented at `https://api.githubcopilot.com/mcp/`. Prefer the URL form your host’s OAuth metadata expects (with or without a trailing slash). [GitHub MCP Server](https://github.com/github/github-mcp-server); [Remote server](https://github.com/github/github-mcp-server/blob/main/docs/remote-server.md).

## Before signing in

Unauthenticated REST can fetch public repositories, issues, commits, and releases. The primary limit is **60 requests per hour per IP**. Authenticated users generally have **5,000 requests per hour**. Search endpoints have tighter limits. Username and password authentication is not supported. [Rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api); [Authenticating to the REST API](https://docs.github.com/en/rest/authentication/authenticating-to-the-rest-api).

## Account, connection, and billing

Signup is a browser flow at `https://github.com/signup`, with email verification required for tasks such as creating a repository. Social login with Google or Apple is documented. Enterprise Managed Users skip this personal signup. [Creating an account on GitHub](https://docs.github.com/en/account-and-profile/how-tos/account-management/creating-an-account-on-github).

`gh auth login` defaults to a web-based browser flow and stores a token in the system credential store when possible. `--with-token` reads a **classic** PAT from stdin; GitHub warns that fine-grained PATs may behave confusingly with `--with-token` and favours `GH_TOKEN` instead. Classic PAT minimum scopes for that flag are `repo`, `read:org`, and `gist`. [gh auth login](https://cli.github.com/manual/gh_auth_login).

Remote MCP OAuth is limited to scopes approved at sign-in and by organization policy. A PAT is subject to organization PAT restrictions. Enterprise Managed Users have PAT disabled by default unless an administrator enables it. Copilot Business or Enterprise organizations must enable the “MCP servers in Copilot” policy to use MCP with Copilot. [Setting up the GitHub MCP Server](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/customize-copilot/extend-copilot-with-tools-and-context/set-up-the-github-mcp-server).

GitHub says the MCP server is available to all GitHub users regardless of plan, while tools that wrap a paid feature inherit that feature’s license. That is not proof an agent can buy Copilot or upgrade a plan. [GitHub’s plans](https://docs.github.com/en/get-started/learning-about-github/githubs-plans).

## MCP, CLI, and REST after setup

Default MCP toolsets are `context`, `repos`, `issues`, `pull_requests`, and `users`. Read-only mode uses the `X-MCP-Readonly` header, a `/readonly` URL path, or `--read-only` locally. Insiders mode is a separate experimental switch. GitHub Enterprise Cloud with data residency uses a tenant Copilot API host; GitHub Enterprise Server must use the local server. [Server configuration](https://github.com/github/github-mcp-server/blob/main/docs/server-configuration.md).

A first CLI read:

```sh
gh issue view 21 --json number,title,state,url
```

[gh issue view](https://cli.github.com/manual/gh_issue_view).

REST sends `Authorization: Bearer YOUR-TOKEN` and `X-GitHub-Api-Version` as documented. Invalid credentials can temporarily lock further auth attempts. Organization SAML SSO can return `403` with an `X-GitHub-SSO` authorization URL for classic PATs. [Authenticating to the REST API](https://docs.github.com/en/rest/authentication/authenticating-to-the-rest-api).

A cloned working tree is a documented local-file route. It does not by itself list GitHub.com issues or Actions.

The reviewed sources establish MCP **tools**, not MCP Apps.

## Review boundary

All sources in this record were reviewed on **2026-09-09**. These are documentation-review dates, not feature release dates. No GitHub account was created, no OAuth or PAT was issued, and no MCP, clone, or issue operation was executed for this review.
