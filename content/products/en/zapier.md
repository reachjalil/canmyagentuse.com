---
{
  "title": "Zapier",
  "slug": "zapier",
  "vendor": "Zapier",
  "category": "Workflow automation",
  "categorySlug": "automation",
  "order": 50,
  "homepage": "https://zapier.com/",
  "aliases": [
    "Zaps",
    "Zapier MCP",
    "workflow tools"
  ],
  "summary": "Find a record through a connected app in Zapier and verify the account and action before allowing any follow-up. Zapier relies on the app connections in the chosen account. Managed mode gives you a fixed list of actions. Agentic mode can discover and enable tools as the task changes.",
  "scope": "Documentation review of Zapier for this task. Findings apply to the routes and permissions listed below.",
  "bestFor": "Giving an assistant a controlled set of actions across previously connected services.",
  "unauthenticated": {
    "usefulWithoutAccount": false,
    "publicApiWithoutCredentials": false,
    "summary": "No account-free route was established for this task. Zapier relies on the app connections in the chosen account. Managed mode gives you a fixed list of actions. Agentic mode can discover and enable tools as the task changes.",
    "actions": [],
    "authBoundary": {
      "firstAction": "Using a connected app action",
      "detail": "Zapier relies on the app connections in the chosen account. Managed mode gives you a fixed list of actions. Agentic mode can discover and enable tools as the task changes.",
      "sourceIds": [
        "servers",
        "tools"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "Start with an existing Zapier account or workspace.",
      "detail": "Zapier relies on the app connections in the chosen account. Managed mode gives you a fixed list of actions. Agentic mode can discover and enable tools as the task changes.",
      "sourceIds": [
        "servers",
        "tools"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Connect the client to the correct Zapier MCP server and review the default account for each action.",
      "detail": "Zapier relies on the app connections in the chosen account. Managed mode gives you a fixed list of actions. Agentic mode can discover and enable tools as the task changes.",
      "sourceIds": [
        "servers",
        "tools"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Automated checkout is unverified.",
      "detail": "The usage guide currently describes a limited-time waiver for MCP calls. Separately priced actions can still incur charges. Check Usage Insights before planning a recurring workflow.",
      "sourceIds": [
        "usage"
      ]
    },
    {
      "id": "use-product",
      "status": "conditional",
      "summary": "Find a record through a connected app in Zapier and verify the account and action before allowing any follow-up.",
      "detail": "Return the app, selected connection, action and matching record ID. Confirm the call in server history. A successful lookup is separate from a downstream write.",
      "sourceIds": [
        "tools",
        "usage"
      ]
    }
  ],
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Zapier MCP can expose a managed action list or tools for dynamic discovery. Inspect what the connected server exposes before treating a destination app as usable.",
      "sourceIds": [
        "servers",
        "tools"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The sources for this task do not establish an interactive MCP App for Zapier.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "unknown",
      "detail": "The sources for this task do not establish a service API for Zapier.",
      "sourceIds": []
    },
    {
      "kind": "cli",
      "status": "unknown",
      "detail": "The sources for this task do not establish a command line interface for Zapier.",
      "sourceIds": []
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "The sources for this task do not establish a local file workflow for Zapier.",
      "sourceIds": []
    }
  ],
  "routes": [
    {
      "name": "Check a connected action",
      "description": "Zapier MCP can expose a managed action list or tools for dynamic discovery. Inspect what the connected server exposes before treating a destination app as usable.",
      "feature": "mcp-tools",
      "sourceIds": [
        "servers",
        "tools"
      ]
    }
  ],
  "setup": [
    {
      "actor": "You",
      "title": "Confirm the account",
      "detail": "Connect the client to the correct Zapier MCP server and review the default account for each action."
    },
    {
      "actor": "Agent",
      "title": "Check a connected action",
      "detail": "Find a record through a connected app in Zapier and verify the account and action before allowing any follow-up."
    },
    {
      "actor": "You + agent",
      "title": "Check the result",
      "detail": "Return the app, selected connection, action and matching record ID. Confirm the call in server history. A successful lookup is separate from a downstream write."
    }
  ],
  "sources": [
    {
      "id": "tools",
      "title": "Action discovery and tool selection",
      "href": "https://docs.zapier.com/mcp/overview/how-tools-work",
      "publisher": "Zapier",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "servers",
      "title": "Server modes and connections",
      "href": "https://docs.zapier.com/mcp/overview/how-servers-work",
      "publisher": "Zapier",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "usage",
      "title": "MCP usage and task billing",
      "href": "https://docs.zapier.com/mcp/overview/usage",
      "publisher": "Zapier",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "setup",
      "title": "Connecting through ChatGPT",
      "href": "https://docs.zapier.com/mcp/get-started/connect/chatgpt",
      "publisher": "Zapier",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "claude-code-task",
      "title": "Zapier for Claude Code",
      "href": "https://claude.com/marketplace/plugins/zapier",
      "publisher": "Anthropic",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Zapier? Check a connected action",
  "description": "Find a record through a connected app in Zapier and verify the account and action before allowing any follow-up.",
  "socialTitle": "Can my agent use Zapier?",
  "socialDescription": "Find a record through a connected app in Zapier and verify the account and action before allowing any follow-up.",
  "llmSummary": "Find a record through a connected app in Zapier and verify the account and action before allowing any follow-up. Zapier relies on the app connections in the chosen account. Managed mode gives you a fixed list of actions. Agentic mode can discover and enable tools as the task changes. Return the app, selected connection, action and matching record ID. Confirm the call in server history. A successful lookup is separate from a downstream write. See the sourced Claude Code example for setup and limits.",
  "audience": "People connecting AI assistants to Zapier and developers checking access requirements.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "zapier",
    "automation",
    "mcp",
    "claude-code"
  ],
  "updated": "2027-01-01",
  "published": "2027-01-01",
  "canonicalPath": "/products/zapier",
  "previewImageAlt": "Can My Agent Use guide to Zapier access and setup.",
  "clientTasks": [
    {
      "client": "claude-code",
      "question": "Can Claude Code help plan a Zapier workflow?",
      "answer": "Yes. The Zapier plugin supports building workflows using triggers and actions.",
      "setup": "Install the Zapier plugin in Claude Code and complete its connection steps for the intended project.",
      "limit": "Running an action or enabling a trigger can affect connected apps. Review a plan before building or running it.",
      "prompt": "Outline a Zapier workflow for [task]. Identify its trigger, actions and required accounts. Keep it as a plan without creating or running anything.",
      "sourceIds": [
        "claude-code-task"
      ]
    }
  ]
}
---

## A connection can point at the wrong account

Two CRM connections can both authenticate successfully. Check the workspace or account label before asking for any customer record. Use a known test record for the first lookup.

> Find the test contact using only the selected CRM connection. Return its record ID and link. Stop there and tell me which tool ran.

Zapier’s [tool guide](https://docs.zapier.com/mcp/overview/how-tools-work) explains why an agent in managed mode can see a different set of actions from one using dynamic discovery. An available action inside Zapier is evidence for that route only. It does not prove the destination app publishes its own MCP server.

## Related guides

Look at [HubSpot](/products/hubspot) and [Salesforce](/products/salesforce) for direct CRM routes.
