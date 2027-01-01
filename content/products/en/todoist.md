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
    },
    {
      "id": "doist-0",
      "title": "Use Todoist in Claude",
      "href": "https://www.todoist.com/help/todoist/todoist-and-ai/use-todoist-in-claude-ANlg7v13q",
      "publisher": "Doist",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "doist-1",
      "title": "Use Todoist in Claude Code",
      "href": "https://www.todoist.com/help/todoist/todoist-and-ai/use-todoist-in-claude-code-b1USJ4HB3",
      "publisher": "Doist",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "doist-2",
      "title": "Use Todoist in ChatGPT",
      "href": "https://www.todoist.com/help/todoist/todoist-and-ai/use-todoist-in-chatgpt-ZvyCjjtmj",
      "publisher": "Doist",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "doist-3",
      "title": "Use Todoist in Codex",
      "href": "https://www.todoist.com/help/todoist/todoist-and-ai/use-todoist-in-codex-XgIvA7794",
      "publisher": "Doist",
      "reviewedAt": "2027-01-01"
    },
    {
      "title": "Use Todoist in Gemini",
      "href": "https://www.todoist.com/help/todoist/todoist-and-ai/use-todoist-in-gemini-dEb9IBNVY",
      "id": "gemini-gem-todo",
      "publisher": "Doist",
      "reviewedAt": "2027-01-01"
    },
    {
      "title": "Custom apps for Gemini",
      "href": "https://support.google.com/gemini/answer/17209137?hl=en",
      "id": "gemini-custom",
      "publisher": "Google",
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
        "claude-task",
        "doist-0"
      ]
    },
    {
      "client": "chatgpt",
      "question": "Can ChatGPT read Todoist without changing my tasks?",
      "answer": "Yes. The official Todoist plugin offers a read-only option for reviewing tasks and projects in ChatGPT.",
      "setup": "Select Todoist in ChatGPT’s plugin directory and choose read-only access on Todoist’s consent screen.",
      "limit": "The choice applies to the whole account. Full access is selected by default. Select read-only before approving a review connection.",
      "prompt": "Find open Todoist tasks mentioning [topic]. Group them by project, include due dates and leave each task unchanged.",
      "sourceIds": [
        "doist-2",
        "connect"
      ]
    },
    {
      "client": "codex",
      "question": "How do I use Todoist in Codex on desktop?",
      "answer": "Connect the official Todoist plugin in ChatGPT. Codex in the ChatGPT desktop app can use that same connection.",
      "setup": "Authorize Todoist in ChatGPT, then select Todoist with @ in a Codex conversation.",
      "limit": "This setup applies to the desktop app. Choose read-only in Todoist if you only need a list of tasks.",
      "prompt": "Check the Todoist project [project] and list tasks that mention [component]. Suggest an order for the work without modifying Todoist.",
      "sourceIds": [
        "doist-3",
        "connect"
      ]
    },
    {
      "client": "claude-code",
      "question": "Can Claude Code use Todoist from the terminal?",
      "answer": "Yes. Doist documents both the td command line and a remote MCP connection for Claude Code.",
      "setup": "Install the official Todoist CLI and sign in with td auth login --read-only for a review, or configure the hosted MCP service.",
      "limit": "Check the active account and project. The CLI and the remote connection each have their own authorization.",
      "prompt": "Using the Todoist CLI, list open tasks for [project] and flag any that mention [component]. Keep the task list unchanged.",
      "sourceIds": [
        "doist-1",
        "cli",
        "connect"
      ]
    },
    {
      "client": "gemini",
      "question": "How do I add Todoist to Gemini?",
      "answer": "Add Todoist’s remote MCP server as a custom connected app in Gemini on the web. Choose read-only access in Todoist for a review.",
      "setup": "On an eligible personal Google Account, keep History on and add https://ai.todoist.net/mcp in Gemini’s custom apps settings.",
      "limit": "Google lists English, age 18 or older and the United States as requirements for custom apps. This connection is unavailable for work or school accounts.",
      "prompt": "In Todoist, find unfinished tasks in [project] due before [date]. Group them by day. Do not change tasks or create reminders.",
      "sourceIds": [
        "gemini-gem-todo",
        "gemini-custom",
        "connect"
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
