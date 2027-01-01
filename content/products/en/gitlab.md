---
{
  "title": "GitLab",
  "slug": "gitlab",
  "vendor": "GitLab",
  "category": "Code & collaboration",
  "categorySlug": "developer-tools",
  "order": 51,
  "homepage": "https://gitlab.com/",
  "aliases": [
    "glab",
    "GitLab Duo",
    "GitLab.com"
  ],
  "summary": "Read a private GitLab issue by project and issue number and return its state, labels and source URL. Private issues require project access. On GitLab.com the top-level group controls MCP access. Self-managed and Dedicated instances have an instance-level setting.",
  "scope": "Public and private project issues via REST, glab and GitLab MCP. The ChatGPT plugin has its own release status and permissions.",
  "bestFor": "Reading a specific private issue without asking for repository changes.",
  "unauthenticated": {
    "usefulWithoutAccount": false,
    "publicApiWithoutCredentials": false,
    "summary": "No account-free route was established for this task. Private issues require project access. On GitLab.com the top-level group controls MCP access. Self-managed and Dedicated instances have an instance-level setting.",
    "actions": [],
    "authBoundary": {
      "firstAction": "Reading a private project issue",
      "detail": "Private issues require project access. On GitLab.com the top-level group controls MCP access. Self-managed and Dedicated instances have an instance-level setting.",
      "sourceIds": [
        "mcp",
        "issues"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "Start with an existing GitLab account or workspace.",
      "detail": "Private issues require project access. On GitLab.com the top-level group controls MCP access. Self-managed and Dedicated instances have an instance-level setting.",
      "sourceIds": [
        "mcp",
        "issues"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Authorize the intended GitLab host and check whether the group permits MCP. A REST or CLI client has its own setup.",
      "detail": "Private issues require project access. On GitLab.com the top-level group controls MCP access. Self-managed and Dedicated instances have an instance-level setting.",
      "sourceIds": [
        "mcp",
        "issues"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Automated checkout is unverified.",
      "detail": "The reviewed GitLab workflow covers reading a specific private issue without asking for repository changes. It does not establish billing authority.",
      "sourceIds": []
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Read a private GitLab issue by project and issue number and return its state, labels and source URL.",
      "detail": "Use the project path and project-local issue number together. Compare the returned web URL with the requested host and namespace before summarizing the issue.",
      "sourceIds": [
        "issues",
        "cli"
      ]
    }
  ],
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "GitLab MCP became generally available in GitLab 19.5. The top-level group on GitLab.com or an instance administrator on self-managed and Dedicated installations must allow access. Tools can depend on licensing and user permissions.",
      "sourceIds": [
        "mcp"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The sources for this task do not establish an interactive MCP App for GitLab.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "Use the Issues API for the selected project and issue IID. Read only fields needed for triage. A private project needs a permitted identity.",
      "sourceIds": [
        "issues"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "glab issue view accepts a full issue URL or a number in the current project. Include comments only when the task needs them.",
      "sourceIds": [
        "cli"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "The sources for this task do not establish a local file workflow for GitLab.",
      "sourceIds": []
    }
  ],
  "routes": [
    {
      "name": "Verify group and tool access",
      "description": "GitLab documents OAuth with the mcp scope or a fine-grained token with MCP execution permission. Each resource also requires its own permission. Check the tools allowed for your group.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp"
      ]
    },
    {
      "name": "Read a private issue",
      "description": "Use the Issues API for the selected project and issue IID. Read only fields needed for triage. A private project needs a permitted identity.",
      "feature": "connectors",
      "sourceIds": [
        "issues"
      ]
    },
    {
      "name": "Open the issue from a terminal",
      "description": "glab issue view accepts a full issue URL or a number in the current project. Include comments only when the task needs them.",
      "feature": "terminal",
      "sourceIds": [
        "cli"
      ]
    }
  ],
  "setup": [
    {
      "actor": "You",
      "title": "Confirm the account",
      "detail": "Authorize the intended GitLab host and check whether the group permits MCP. A REST or CLI client has its own setup."
    },
    {
      "actor": "Agent",
      "title": "Verify group and tool access",
      "detail": "Read a private GitLab issue by project and issue number and return its state, labels and source URL."
    },
    {
      "actor": "You + agent",
      "title": "Check the result",
      "detail": "Use the project path and project-local issue number together. Compare the returned web URL with the requested host and namespace before summarizing the issue."
    }
  ],
  "sources": [
    {
      "id": "issues",
      "title": "GitLab Issues API",
      "href": "https://docs.gitlab.com/api/issues/",
      "publisher": "GitLab",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "cli",
      "title": "GitLab CLI – View an issue",
      "href": "https://docs.gitlab.com/cli/issue/view/",
      "publisher": "GitLab",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "mcp",
      "title": "GitLab MCP server and permission requirements",
      "href": "https://docs.gitlab.com/user/model_context_protocol/mcp_server/",
      "publisher": "GitLab",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "chatgpt-task",
      "title": "GitLab in the ChatGPT plugin directory",
      "href": "https://chatgpt.com/plugins/gitlab",
      "publisher": "OpenAI",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use GitLab? Verify group and tool access",
  "description": "Read a private GitLab issue by project and issue number and return its state, labels and source URL.",
  "socialTitle": "Can my agent use GitLab?",
  "socialDescription": "Read a private GitLab issue by project and issue number and return its state, labels and source URL.",
  "llmSummary": "Read a private GitLab issue by project and issue number and return its state, labels and source URL. Private issues require project access. On GitLab.com the top-level group controls MCP access. Self-managed and Dedicated instances have an instance-level setting. Use the project path and project-local issue number together. Compare the returned web URL with the requested host and namespace before summarizing the issue. See the sourced ChatGPT example for setup and limits.",
  "audience": "People connecting AI assistants to GitLab and developers checking access requirements.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "gitlab",
    "developer-tools",
    "api",
    "mcp",
    "cli",
    "chatgpt"
  ],
  "updated": "2027-01-01",
  "published": "2027-01-01",
  "canonicalPath": "/products/gitlab",
  "previewImageAlt": "Can My Agent Use guide to GitLab access and setup.",
  "clientTasks": [
    {
      "client": "chatgpt",
      "question": "Can ChatGPT investigate a failed GitLab pipeline?",
      "answer": "Yes. The GitLab beta plugin can review a merge request and help investigate failed CI checks.",
      "setup": "Open the GitLab plugin in ChatGPT and connect the account you want to use.",
      "limit": "The plugin also supports code changes and draft merge requests. Specify a read-only review if that is all you want.",
      "prompt": "For [GitLab merge request], identify the first failing job, cite the relevant log lines and suggest a fix in chat. Do not rerun or edit anything.",
      "sourceIds": [
        "chatgpt-task"
      ]
    }
  ]
}
---

## The same issue number can belong to different projects

> Read the private issue at the URL I provide. Return the project path, issue number, state and missing reproduction steps. Do not edit labels or submit comments.

For a terminal agent, use the [full URL form](https://docs.gitlab.com/cli/issue/view/) when its working directory belongs to another repository. A bare number can resolve against the wrong project. In an MCP client, check the available tools as well as the resource permissions. A successful connection does not grant every project operation.

The scope here is private issues. Public projects have different visibility rules.

## Related guides

Compare [GitHub](/products/github) for public issue access and [Jira](/products/jira) for work tracked outside a repository.

## Is GitLab MCP still in beta?

GitLab marks the [MCP server](https://docs.gitlab.com/user/model_context_protocol/mcp_server/) generally available from 19.5. The separate ChatGPT plugin is labeled beta. Check your server version and ask the owner whether the group or instance allows MCP. Then check the returned tool list for the specific operation you need.
