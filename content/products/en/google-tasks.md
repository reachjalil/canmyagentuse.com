---
{
  "title": "Google Tasks",
  "slug": "google-tasks",
  "vendor": "Google",
  "category": "Project & issue tracking",
  "categorySlug": "project-management",
  "order": 58,
  "homepage": "https://tasks.google.com/",
  "aliases": [
    "Google to-do list",
    "Tasks MCP",
    "Google Tasks API",
    "tasksmcp",
    "gwscli tasks",
    "Google Tasks lists"
  ],
  "summary": "List open Google Tasks by due date and identify overdue work. Completing or moving a task requires write access. Connect the Google account that owns the task list. Google’s remote server uses OAuth and supports a read-only Tasks scope.",
  "scope": "Google’s Google Tasks MCP server, REST API and gwscli, plus the named client connections. The review covers documented behavior without access to a private account.",
  "bestFor": "Reviewing overdue items in a specific list before rescheduling or completing anything.",
  "unauthenticated": {
    "usefulWithoutAccount": false,
    "publicApiWithoutCredentials": false,
    "summary": "A personal task list requires authorized access to the relevant Google account.",
    "actions": [],
    "authBoundary": {
      "firstAction": "Reading a task list",
      "detail": "Connect the Google account that owns the task list. Google’s remote server uses OAuth and supports a read-only Tasks scope.",
      "sourceIds": [
        "mcp",
        "setup"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "A person connects an existing Google account.",
      "detail": "Connect the Google account that owns the task list. Google’s remote server uses OAuth and supports a read-only Tasks scope. Account creation is outside this workflow.",
      "sourceIds": [
        "mcp",
        "setup"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Select the right Google account and authorize access to your lists.",
      "detail": "Connect the Google account that owns the task list. Google’s remote server uses OAuth and supports a read-only Tasks scope.",
      "sourceIds": [
        "mcp",
        "setup"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Automated checkout is unverified.",
      "detail": "Using Google Tasks does not establish permission to purchase a Workspace plan.",
      "sourceIds": [
        "setup"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "List open Google Tasks by due date and identify overdue work. Completing or moving a task requires write access.",
      "detail": "Check the list name and return undated items separately. The REST API excludes assigned tasks by default, so a missing assignment may require a different query.",
      "sourceIds": [
        "mcp",
        "tools",
        "api"
      ]
    }
  ],
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "List task lists and retrieve tasks at https://tasksmcp.googleapis.com/mcp/v1. Creating, moving or completing tasks needs access beyond the read-only scope.",
      "sourceIds": [
        "mcp",
        "tools",
        "setup"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The sources for this task do not establish an interactive MCP App for Google Tasks.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "The Tasks API lists items for one task list. It offers separate controls for assignments, completed items and hidden tasks.",
      "sourceIds": [
        "api"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "Google’s gwscli can read tasks and manage lists. It can also move or complete tasks when the account has granted write access.",
      "sourceIds": [
        "cli"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "The sources for this task do not establish a local file workflow for Google Tasks.",
      "sourceIds": []
    }
  ],
  "routes": [
    {
      "name": "Google Tasks MCP",
      "description": "List task lists and retrieve tasks at https://tasksmcp.googleapis.com/mcp/v1. Creating, moving or completing tasks needs access beyond the read-only scope.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp",
        "tools",
        "setup"
      ]
    },
    {
      "name": "Google Tasks REST API",
      "description": "The Tasks API lists items for one task list. It offers separate controls for assignments, completed items and hidden tasks.",
      "feature": "connectors",
      "sourceIds": [
        "api"
      ]
    },
    {
      "name": "Google Workspace CLI",
      "description": "Google’s gwscli can read tasks and manage lists. It can also move or complete tasks when the account has granted write access.",
      "feature": "terminal",
      "sourceIds": [
        "cli"
      ]
    }
  ],
  "setup": [
    {
      "actor": "You",
      "title": "Select a Google account",
      "detail": "Select the right Google account and authorize access to your lists."
    },
    {
      "actor": "Agent",
      "title": "Read one list",
      "detail": "List open Google Tasks by due date and identify overdue work. Completing or moving a task requires write access."
    },
    {
      "actor": "You + agent",
      "title": "Check the result",
      "detail": "Check the list name and return undated items separately. The REST API excludes assigned tasks by default, so a missing assignment may require a different query."
    }
  ],
  "sources": [
    {
      "id": "mcp",
      "title": "Configure the Google Tasks MCP server",
      "href": "https://developers.google.com/workspace/tasks/guides/configure-mcp-server",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "tools",
      "title": "Google Tasks MCP tools",
      "href": "https://developers.google.com/workspace/tasks/reference/mcp",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "api",
      "title": "List tasks and include assigned items",
      "href": "https://developers.google.com/workspace/tasks/reference/rest/v1/tasks/list",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "cli",
      "title": "Google Workspace CLI (gwscli)",
      "href": "https://developers.google.com/workspace/guides/workspace-cli",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "setup",
      "title": "Google Workspace MCP setup",
      "href": "https://developers.google.com/workspace/guides/configure-mcp-servers",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "claude",
      "title": "Custom connectors and plan limits",
      "href": "https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp",
      "publisher": "Anthropic",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "chatgpt-agent-todo",
      "title": "Agent Todo for ChatGPT",
      "href": "https://chatgpt.com/plugins/plugin_asdk_app_6b02304aeaf881918c1e7d17ca73f5a9",
      "publisher": "SapientsAI LLC via the ChatGPT plugin directory",
      "reviewedAt": "2027-01-01"
    },
    {
      "title": "Tasks and reminders in Gemini",
      "href": "https://support.google.com/gemini/answer/15230285?hl=en",
      "id": "gemini-gtask",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    },
    {
      "title": "Google Workspace in Gemini Apps",
      "href": "https://support.google.com/gemini/answer/15229592?hl=en",
      "id": "gemini-ws",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    },
    {
      "title": "Gemini for work or school accounts",
      "href": "https://support.google.com/gemini/answer/14959807?hl=en",
      "id": "gemini-managed",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Can AI read Google Tasks? Claude and ChatGPT setup",
  "description": "Find overdue Google Tasks with Claude or ChatGPT. Compare Google’s MCP server with a third-party plugin and see why assigned tasks can be missing.",
  "socialTitle": "Can AI read Google Tasks? Claude and ChatGPT setup",
  "socialDescription": "List open Google Tasks by due date and identify overdue work. Completing or moving a task requires write access.",
  "llmSummary": "List open Google Tasks by due date and identify overdue work. Completing or moving a task requires write access. Connect the Google account that owns the task list. Google’s remote server uses OAuth and supports a read-only Tasks scope. Check the list name and return undated items separately. The REST API excludes assigned tasks by default, so a missing assignment may require a different query.",
  "audience": "People connecting AI assistants to Google Tasks and developers checking access requirements.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "google-tasks",
    "project-management",
    "mcp",
    "api",
    "cli"
  ],
  "updated": "2027-01-01",
  "published": "2027-01-01",
  "canonicalPath": "/products/google-tasks",
  "previewImageAlt": "Can My Agent Use guide to Google Tasks access and setup.",
  "clientTasks": [
    {
      "client": "claude",
      "question": "Can Claude read my Google Tasks?",
      "answer": "Yes. With Google’s remote Tasks MCP connection, Claude can list tasks from the selected Google account.",
      "setup": "Use the Google Tasks MCP endpoint and a Google OAuth client in Claude’s connector settings. Google’s walkthrough covers Pro, Max, Team and Enterprise.",
      "limit": "Confirm the list name. Read-only access is enough for a review. Updating or completing items requires a broader grant.",
      "prompt": "Look in the Google Tasks list [name]. Group unfinished items into overdue, due this week and undated. Leave all tasks unchanged.",
      "sourceIds": [
        "mcp",
        "tools",
        "setup",
        "claude"
      ]
    },
    {
      "client": "chatgpt",
      "question": "Can ChatGPT read my Google Tasks tasks?",
      "answer": "Agent Todo, a third-party plugin by SapientsAI LLC, lists Google Tasks as a supported service for checking due dates and finding tasks.",
      "setup": "Review the plugin’s data access and connect Google Tasks in Agent Todo. Choose the correct list if you use several services.",
      "limit": "This route shares information with another provider. Check the account and list before allowing changes.",
      "prompt": "Use Agent Todo to show only items from Google Tasks due in the next three days. Include each list name and leave everything unchanged.",
      "sourceIds": [
        "chatgpt-agent-todo"
      ]
    },
    {
      "client": "gemini",
      "question": "Can Gemini read my Google Tasks list?",
      "answer": "Yes. The Google Workspace connection can show tasks and help manage reminders.",
      "setup": "Connect Google Workspace with History on. Use the account that holds the list and mention Google Tasks in your prompt.",
      "limit": "A work or school administrator may need to enable Tasks. If a prompt combines multiple apps, each required connection needs to be available.",
      "prompt": "In Google Tasks, find unfinished work due before [date] in [list]. Show due dates and leave the tasks unchanged.",
      "sourceIds": [
        "gemini-gtask",
        "gemini-ws",
        "gemini-managed"
      ]
    }
  ]
}
---

## Why are tasks from Docs or a Chat space missing?

Start by comparing the selected Google account and list. With the REST API, assigned tasks are excluded by default. Set `showAssigned` to true to request them. For work completed in Google's web or mobile app, the API needs both `showCompleted` and `showHidden` enabled.

## Do I have to allow edits?

For a first lookup through Google’s API, request the read-only scope and ask for an ordered list. Keep undated tasks separate. If you later want to mark something complete, confirm the list and item because two tasks can share a title.

## Related guides

Check [Todoist](/products/todoist) for shared projects or compare deadlines with [Google Calendar](/products/google-calendar).
