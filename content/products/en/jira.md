---
{
  "title": "Jira Cloud",
  "slug": "jira",
  "vendor": "Atlassian",
  "category": "Project & issue tracking",
  "categorySlug": "project-management",
  "order": 44,
  "homepage": "https://www.atlassian.com/software/jira",
  "aliases": [
    "Jira",
    "JQL",
    "Atlassian Rovo",
    "Jira tickets"
  ],
  "summary": "Read a Jira ticket by key, summarize its status and assignee, and draft a follow-up without posting it. The connected user needs access to the project and permission to see the issue. Rovo honors existing restrictions.",
  "scope": "Documentation review of Jira Cloud for this task. Findings apply to the routes and permissions listed below.",
  "bestFor": "Reading the latest state of an issue before a stand-up.",
  "unauthenticated": {
    "usefulWithoutAccount": false,
    "publicApiWithoutCredentials": false,
    "summary": "No account-free route was established for this task. The connected user needs access to the project and permission to see the issue. Rovo honors existing restrictions.",
    "actions": [],
    "authBoundary": {
      "firstAction": "Reading a restricted issue",
      "detail": "The connected user needs access to the project and permission to see the issue. Rovo honors existing restrictions.",
      "sourceIds": [
        "setup",
        "issues"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "Start with an existing Jira Cloud account or workspace.",
      "detail": "The connected user needs access to the project and permission to see the issue. Rovo honors existing restrictions.",
      "sourceIds": [
        "setup",
        "issues"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Authorize the correct Atlassian site through OAuth 2.1 and check the project key.",
      "detail": "The connected user needs access to the project and permission to see the issue. Rovo honors existing restrictions.",
      "sourceIds": [
        "setup",
        "issues"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Automated checkout is unverified.",
      "detail": "Some Rovo calls consume credits. Confirm the workspace allowance before a large search. The connection does not authorize buying more credits.",
      "sourceIds": [
        "setup"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Read a Jira ticket by key, summarize its status and assignee, and draft a follow-up without posting it.",
      "detail": "Return the issue key, current status, assignee and link. An inaccessible issue and a nonexistent key can look alike. Ask the project owner before treating a missing result as deleted.",
      "sourceIds": [
        "issues",
        "rovo"
      ]
    }
  ],
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Use https://mcp.atlassian.com/v2/mcp. Clients can discover Jira tools on demand. Headless API token access depends on administrator settings.",
      "sourceIds": [
        "rovo",
        "setup",
        "tools"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The sources for this task do not establish an interactive MCP App for Jira Cloud.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "Use the Jira Cloud v3 issue resource with the issue ID or key. Limit the fields to the ones needed for the summary.",
      "sourceIds": [
        "issues"
      ]
    },
    {
      "kind": "cli",
      "status": "unknown",
      "detail": "The sources for this task do not establish a command line interface for Jira Cloud.",
      "sourceIds": []
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "The sources for this task do not establish a local file workflow for Jira Cloud.",
      "sourceIds": []
    }
  ],
  "routes": [
    {
      "name": "Look up a Jira issue",
      "description": "Use https://mcp.atlassian.com/v2/mcp. Clients can discover Jira tools on demand. Headless API token access depends on administrator settings.",
      "feature": "mcp-tools",
      "sourceIds": [
        "rovo",
        "setup",
        "tools"
      ]
    },
    {
      "name": "Read the issue fields",
      "description": "Use the Jira Cloud v3 issue resource with the issue ID or key. Limit the fields to the ones needed for the summary.",
      "feature": "connectors",
      "sourceIds": [
        "issues"
      ]
    }
  ],
  "setup": [
    {
      "actor": "You",
      "title": "Confirm the account",
      "detail": "Authorize the correct Atlassian site through OAuth 2.1 and check the project key."
    },
    {
      "actor": "Agent",
      "title": "Look up a Jira issue",
      "detail": "Read a Jira ticket by key, summarize its status and assignee, and draft a follow-up without posting it."
    },
    {
      "actor": "You + agent",
      "title": "Check the result",
      "detail": "Return the issue key, current status, assignee and link. An inaccessible issue and a nonexistent key can look alike. Ask the project owner before treating a missing result as deleted."
    }
  ],
  "sources": [
    {
      "id": "rovo",
      "title": "Rovo MCP overview",
      "href": "https://developer.atlassian.com/cloud/rovo-mcp/",
      "publisher": "Atlassian",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "setup",
      "title": "Connecting an MCP client",
      "href": "https://developer.atlassian.com/cloud/rovo-mcp/guides/getting-started/",
      "publisher": "Atlassian",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "tools",
      "title": "Supported Rovo MCP tools",
      "href": "https://developer.atlassian.com/cloud/rovo-mcp/guides/supported-tools/",
      "publisher": "Atlassian",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "issues",
      "title": "Jira Cloud REST v3 – Issues",
      "href": "https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/",
      "publisher": "Atlassian",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "claude-task",
      "title": "Atlassian MCP in Claude Marketplace",
      "href": "https://claude.com/marketplace/plugins/atlassian",
      "publisher": "Anthropic",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Jira Cloud? Look up a Jira issue",
  "description": "Read a Jira ticket by key, summarize its status and assignee, and draft a follow-up without posting it.",
  "socialTitle": "Can my agent use Jira Cloud?",
  "socialDescription": "Read a Jira ticket by key, summarize its status and assignee, and draft a follow-up without posting it.",
  "llmSummary": "Read a Jira ticket by key, summarize its status and assignee, and draft a follow-up without posting it. The connected user needs access to the project and permission to see the issue. Rovo honors existing restrictions. Return the issue key, current status, assignee and link. An inaccessible issue and a nonexistent key can look alike. Ask the project owner before treating a missing result as deleted. See the sourced Claude example for setup and limits.",
  "audience": "People connecting AI assistants to Jira Cloud and developers checking access requirements.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "jira",
    "project-management",
    "mcp",
    "api",
    "claude"
  ],
  "updated": "2027-01-01",
  "published": "2027-01-01",
  "canonicalPath": "/products/jira",
  "previewImageAlt": "Can My Agent Use guide to Jira Cloud access and setup.",
  "clientTasks": [
    {
      "client": "claude",
      "question": "Can Claude search Jira issues?",
      "answer": "Yes. The Atlassian integration supports finding and summarizing Jira work and creating issues.",
      "setup": "Add Atlassian MCP in Claude and authorize the account for the work you want to review.",
      "limit": "Choose the right Atlassian site and project. A recommendation does not require creating or updating a ticket.",
      "prompt": "Read Jira issue [key]. List unresolved dependencies, link the issues and leave all statuses unchanged.",
      "sourceIds": [
        "claude-task"
      ]
    }
  ]
}
---

## Start with the key, not a broad search

> Read DEV-42 on the site I name. Give me its current status, who owns it and the next unanswered question. Do not add a comment or change the ticket.

One project key can appear on different sites. Include the site in the returned link and compare it with the one you opened. A transition needs its own decision. If an agent can read an issue, that alone tells you nothing about whether it can move the issue to Done.

A short tool list can be normal. The [Rovo setup guide](https://developer.atlassian.com/cloud/rovo-mcp/guides/getting-started/) explains the discovery step and the separate configuration for clients that need the full list.

## Related guides

Compare [Linear](/products/linear) for issues and [Confluence Cloud](/products/confluence) for the project brief.
