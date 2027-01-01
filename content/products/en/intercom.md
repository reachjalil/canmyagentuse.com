---
{
  "title": "Intercom",
  "slug": "intercom",
  "vendor": "Intercom",
  "category": "Customer support",
  "categorySlug": "customer-support",
  "order": 48,
  "homepage": "https://www.intercom.com/",
  "aliases": [
    "Fin",
    "Intercom Inbox",
    "support conversation"
  ],
  "summary": "Read one Intercom conversation and prepare an internal summary, with separate checks for region and history length. Check the workspace’s hosting region and your teammate permissions. Intercom’s developer guide lists US only, while its Help Center also describes EU access. Verify the EU connection before relying on it.",
  "scope": "Documentation review of Intercom for this task. Findings apply to the routes and permissions listed below.",
  "bestFor": "Reviewing one support conversation and drafting an internal handoff.",
  "unauthenticated": {
    "usefulWithoutAccount": false,
    "publicApiWithoutCredentials": false,
    "summary": "No account-free route was established for this task. Check the workspace’s hosting region and your teammate permissions. Intercom’s developer guide lists US only, while its Help Center also describes EU access. Verify the EU connection before relying on it.",
    "actions": [],
    "authBoundary": {
      "firstAction": "Reading a workspace conversation",
      "detail": "Check the workspace’s hosting region and your teammate permissions. Intercom’s developer guide lists US only, while its Help Center also describes EU access. Verify the EU connection before relying on it.",
      "sourceIds": [
        "mcp",
        "regions",
        "connect"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "Start with an existing Intercom account or workspace.",
      "detail": "Check the workspace’s hosting region and your teammate permissions. Intercom’s developer guide lists US only, while its Help Center also describes EU access. Verify the EU connection before relying on it.",
      "sourceIds": [
        "mcp",
        "regions",
        "connect"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Choose the endpoint for your workspace and authorize the integration from Intercom.",
      "detail": "Check the workspace’s hosting region and your teammate permissions. Intercom’s developer guide lists US only, while its Help Center also describes EU access. Verify the EU connection before relying on it.",
      "sourceIds": [
        "mcp",
        "regions",
        "connect"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Automated checkout is unverified.",
      "detail": "The reviewed Intercom workflow covers reviewing one support conversation and drafting an internal handoff. It does not establish billing authority.",
      "sourceIds": []
    },
    {
      "id": "use-product",
      "status": "conditional",
      "summary": "Read one Intercom conversation and prepare an internal summary, with separate checks for region and history length.",
      "detail": "Return the conversation ID, the latest question and the time span covered. The REST response defaults to the 500 most recent parts without pagination. A long case may need another page.",
      "sourceIds": [
        "conversation",
        "regions"
      ]
    }
  ],
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Intercom lists https://mcp.intercom.com/mcp for the US. Its Help Center also lists https://mcp.eu.intercom.com/mcp for EU workspaces. AU availability is excluded by that guide. The developer guide still describes a US-only rollout.",
      "sourceIds": [
        "mcp",
        "regions"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The sources for this task do not establish an interactive MCP App for Intercom.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "The conversation endpoint accepts a conversation ID. Choose plaintext if appropriate and request further parts as needed. Use the app’s authorized token.",
      "sourceIds": [
        "conversation",
        "connect"
      ]
    },
    {
      "kind": "cli",
      "status": "unknown",
      "detail": "The sources for this task do not establish a command line interface for Intercom.",
      "sourceIds": []
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "The sources for this task do not establish a local file workflow for Intercom.",
      "sourceIds": []
    }
  ],
  "routes": [
    {
      "name": "Read a support thread",
      "description": "Intercom lists https://mcp.intercom.com/mcp for the US. Its Help Center also lists https://mcp.eu.intercom.com/mcp for EU workspaces. AU availability is excluded by that guide. The developer guide still describes a US-only rollout.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp",
        "regions"
      ]
    },
    {
      "name": "Retrieve the full case history",
      "description": "The conversation endpoint accepts a conversation ID. Choose plaintext if appropriate and request further parts as needed. Use the app’s authorized token.",
      "feature": "connectors",
      "sourceIds": [
        "conversation",
        "connect"
      ]
    }
  ],
  "setup": [
    {
      "actor": "You",
      "title": "Confirm the account",
      "detail": "Choose the endpoint for your workspace and authorize the integration from Intercom."
    },
    {
      "actor": "Agent",
      "title": "Read a support thread",
      "detail": "Read one Intercom conversation and prepare an internal summary, with separate checks for region and history length."
    },
    {
      "actor": "You + agent",
      "title": "Check the result",
      "detail": "Return the conversation ID, the latest question and the time span covered. The REST response defaults to the 500 most recent parts without pagination. A long case may need another page."
    }
  ],
  "sources": [
    {
      "id": "mcp",
      "title": "Developer guide to the Intercom MCP server",
      "href": "https://developers.intercom.com/docs/guides/mcp",
      "publisher": "Intercom",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "regions",
      "title": "Workspace availability and regional MCP addresses",
      "href": "https://www.intercom.com/help/en/articles/18600127-how-to-set-up-channels-with-the-intercom-mcp-server",
      "publisher": "Intercom",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "connect",
      "title": "App and API authentication",
      "href": "https://developers.intercom.com/docs/build-an-integration/learn-more/authentication",
      "publisher": "Intercom",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "conversation",
      "title": "Retrieve a conversation and its parts",
      "href": "https://developers.intercom.com/docs/references/rest-api/api.intercom.io/conversations/retrieveconversation",
      "publisher": "Intercom",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "claude-code-task",
      "title": "Intercom for Claude Code",
      "href": "https://claude.com/marketplace/plugins/intercom",
      "publisher": "Anthropic",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Intercom? Read a support thread",
  "description": "Read one Intercom conversation and prepare an internal summary, with separate checks for region and history length.",
  "socialTitle": "Can my agent use Intercom?",
  "socialDescription": "Read one Intercom conversation and prepare an internal summary, with separate checks for region and history length.",
  "llmSummary": "Read one Intercom conversation and prepare an internal summary, with separate checks for region and history length. Check the workspace’s hosting region and your teammate permissions. Intercom’s developer guide lists US only, while its Help Center also describes EU access. Verify the EU connection before relying on it. Return the conversation ID, the latest question and the time span covered. The REST response defaults to the 500 most recent parts without pagination. A long case may need another page. See the sourced Claude Code example for setup and limits.",
  "audience": "People connecting AI assistants to Intercom and developers checking access requirements.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "intercom",
    "customer-support",
    "mcp",
    "api",
    "claude-code"
  ],
  "updated": "2027-01-01",
  "published": "2027-01-01",
  "canonicalPath": "/products/intercom",
  "previewImageAlt": "Can My Agent Use guide to Intercom access and setup.",
  "clientTasks": [
    {
      "client": "claude-code",
      "question": "Can Claude Code summarize Intercom conversations?",
      "answer": "Yes. The Intercom plugin supports searching conversations and identifying recurring support patterns.",
      "setup": "Install the Intercom plugin in Claude Code and complete its connection steps for the intended project.",
      "limit": "The connected workspace determines which conversations are available. Request an aggregate when individual customer details are unnecessary.",
      "prompt": "Summarize the three most frequent questions about [feature] in the last week. Use counts and paraphrases, omit personal information and send no messages.",
      "sourceIds": [
        "claude-code-task"
      ]
    }
  ]
}
---

## Two things to confirm before a handoff

The account’s hosting region controls the connection. The [developer guide](https://developers.intercom.com/docs/guides/mcp) and [Help Center](https://www.intercom.com/help/en/articles/18600127-how-to-set-up-channels-with-the-intercom-mcp-server) disagree about EU availability. Record which endpoint your workspace accepts. Do not use the operator’s physical location to choose one.

> Read the case by ID. Summarize the unresolved request and the last commitment. Tell me whether you saw the start of the conversation. Draft the handoff here.

An internal note still changes the case. Get approval before saving it. Sending a customer reply requires a separate decision.

## Related guides

Compare [Zendesk](/products/zendesk) for tickets and [Slack](/products/slack) for a team discussion.
