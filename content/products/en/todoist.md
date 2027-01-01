---
{
  "title": "Todoist",
  "slug": "todoist",
  "vendor": "Doist",
  "category": "Project & issue tracking",
  "categorySlug": "project-management",
  "order": 46,
  "homepage": "https://www.todoist.com/",
  "aliases": [
    "Doist",
    "td",
    "to-do list",
    "reminders"
  ],
  "summary": "Read upcoming Todoist tasks and build a daily plan with a read-only grant that prevents task changes. Todoist offers read-only consent for the entire account. Full access is the default. Naming one project in a prompt does not restrict the token to that project.",
  "scope": "Documentation review of Todoist for this task. Findings apply to the routes and permissions listed below.",
  "bestFor": "Planning the day from a task list without giving the assistant permission to complete tasks.",
  "unauthenticated": {
    "usefulWithoutAccount": false,
    "publicApiWithoutCredentials": false,
    "summary": "No account-free route was established for this task. Todoist offers read-only consent for the entire account. Full access is the default. Naming one project in a prompt does not restrict the token to that project.",
    "actions": [],
    "authBoundary": {
      "firstAction": "Reading tasks in your account",
      "detail": "Todoist offers read-only consent for the entire account. Full access is the default. Naming one project in a prompt does not restrict the token to that project.",
      "sourceIds": [
        "connect"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "Start with an existing Todoist account or workspace.",
      "detail": "Todoist offers read-only consent for the entire account. Full access is the default. Naming one project in a prompt does not restrict the token to that project.",
      "sourceIds": [
        "connect"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Choose read-only access on the Todoist consent screen for a planning session.",
      "detail": "Todoist offers read-only consent for the entire account. Full access is the default. Naming one project in a prompt does not restrict the token to that project.",
      "sourceIds": [
        "connect"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Automated checkout is unverified.",
      "detail": "The reviewed Todoist workflow covers planning the day from a task list without giving the assistant permission to complete tasks. It does not establish billing authority.",
      "sourceIds": []
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Read upcoming Todoist tasks and build a daily plan with a read-only grant that prevents task changes.",
      "detail": "Return project names, dates, overdue items and tasks with no due date separately. A read-only grant blocks completion and rescheduling.",
      "sourceIds": [
        "connect",
        "cli"
      ]
    }
  ],
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Connect to https://ai.todoist.net/mcp and approve the account in Todoist. Choose the read-only option for a summary.",
      "sourceIds": [
        "connect",
        "api"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The sources for this task do not establish an interactive MCP App for Todoist.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "The Todoist API accepts an authorized caller. Inspect the granted scopes before assuming data can be edited.",
      "sourceIds": [
        "api"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "Doist’s td CLI can show the connection mode with td auth status and list tasks in one project with td task list --project. Externally supplied tokens can have unknown scope.",
      "sourceIds": [
        "cli"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "The sources for this task do not establish a local file workflow for Todoist.",
      "sourceIds": []
    }
  ],
  "routes": [
    {
      "name": "Plan a day without write access",
      "description": "Connect to https://ai.todoist.net/mcp and approve the account in Todoist. Choose the read-only option for a summary.",
      "feature": "mcp-tools",
      "sourceIds": [
        "connect",
        "api"
      ]
    },
    {
      "name": "Check the authorized task list",
      "description": "The Todoist API accepts an authorized caller. Inspect the granted scopes before assuming data can be edited.",
      "feature": "connectors",
      "sourceIds": [
        "api"
      ]
    },
    {
      "name": "Verify CLI access",
      "description": "Doist’s td CLI can show the connection mode with td auth status and list tasks in one project with td task list --project. Externally supplied tokens can have unknown scope.",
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
      "detail": "Choose read-only access on the Todoist consent screen for a planning session."
    },
    {
      "actor": "Agent",
      "title": "Plan a day without write access",
      "detail": "Read upcoming Todoist tasks and build a daily plan with a read-only grant that prevents task changes."
    },
    {
      "actor": "You + agent",
      "title": "Check the result",
      "detail": "Return project names, dates, overdue items and tasks with no due date separately. A read-only grant blocks completion and rescheduling."
    }
  ],
  "sources": [
    {
      "id": "connect",
      "title": "Connect Todoist to an AI assistant",
      "href": "https://www.todoist.com/help/todoist/todoist-and-ai/connect-todoist-to-an-ai-assistant-xMSzFfHng",
      "publisher": "Doist",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "api",
      "title": "Todoist API v1",
      "href": "https://developer.todoist.com/api/v1/",
      "publisher": "Doist",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "cli",
      "title": "Todoist CLI and read-only mode",
      "href": "https://github.com/Doist/todoist-cli",
      "publisher": "Doist",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "claude-task",
      "title": "Todoist in Claude Marketplace",
      "href": "https://claude.com/marketplace/plugins/todoist",
      "publisher": "Anthropic",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Todoist? Plan a day without write access",
  "description": "Read upcoming Todoist tasks and build a daily plan with a read-only grant that prevents task changes.",
  "socialTitle": "Can my agent use Todoist?",
  "socialDescription": "Read upcoming Todoist tasks and build a daily plan with a read-only grant that prevents task changes.",
  "llmSummary": "Read upcoming Todoist tasks and build a daily plan with a read-only grant that prevents task changes. Todoist offers read-only consent for the entire account. Full access is the default. Naming one project in a prompt does not restrict the token to that project. Return project names, dates, overdue items and tasks with no due date separately. A read-only grant blocks completion and rescheduling. See the sourced Claude example for setup and limits.",
  "audience": "People connecting AI assistants to Todoist and developers checking access requirements.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "todoist",
    "project-management",
    "mcp",
    "api",
    "cli",
    "claude"
  ],
  "updated": "2027-01-01",
  "published": "2027-01-01",
  "canonicalPath": "/products/todoist",
  "previewImageAlt": "Can My Agent Use guide to Todoist access and setup.",
  "clientTasks": [
    {
      "client": "claude",
      "question": "Can Claude search and complete Todoist tasks?",
      "answer": "Yes. The Todoist connector supports finding, managing and completing tasks.",
      "setup": "Add Todoist in Claude and authorize the account with the project you want to check.",
      "limit": "Completing a task changes its state. Ask for a list first to check which items match.",
      "prompt": "Find incomplete Todoist tasks due this week in [project]. Group them by day. Leave every task open.",
      "sourceIds": [
        "claude-task"
      ]
    }
  ]
}
---

## Two different controls

Choosing read-only in [Todoist’s authorization flow](https://www.todoist.com/help/todoist/todoist-and-ai/connect-todoist-to-an-ai-assistant-xMSzFfHng) limits what the assistant can change. Selecting Work in a query limits what you ask to see. The latter still leaves other projects within the grant.

> Read only the Work project. Put today's tasks first and overdue tasks second. Leave undated work in a separate list. Do not complete, move or reschedule anything.

If the CLI reports an unknown mode, resolve it before asking for changes. A successful read is insufficient evidence of the scope of a token supplied outside the login flow.

## Related guides

Compare [Asana](/products/asana) for team planning and [Google Calendar](/products/google-calendar) for availability.
