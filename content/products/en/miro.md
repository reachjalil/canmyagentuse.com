---
{
  "title": "Miro",
  "slug": "miro",
  "vendor": "Miro",
  "category": "Design & prototyping",
  "categorySlug": "design-prototyping",
  "order": 47,
  "homepage": "https://miro.com/",
  "aliases": [
    "Miro boards",
    "whiteboard",
    "sticky notes"
  ],
  "summary": "Summarize sticky notes in one Miro frame and link back to the board before creating any new items. Miro checks the user’s board permissions and the team chosen at authorization. Switching the active team can leave a previously accessible board outside the connection.",
  "scope": "Documentation review of Miro for this task. Findings apply to the routes and permissions listed below.",
  "bestFor": "Summarizing workshop notes from a named board or frame.",
  "unauthenticated": {
    "usefulWithoutAccount": false,
    "publicApiWithoutCredentials": false,
    "summary": "No account-free route was established for this task. Miro checks the user’s board permissions and the team chosen at authorization. Switching the active team can leave a previously accessible board outside the connection.",
    "actions": [],
    "authBoundary": {
      "firstAction": "Reading a private team board",
      "detail": "Miro checks the user’s board permissions and the team chosen at authorization. Switching the active team can leave a previously accessible board outside the connection.",
      "sourceIds": [
        "faq"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "Start with an existing Miro account or workspace.",
      "detail": "Miro checks the user’s board permissions and the team chosen at authorization. Switching the active team can leave a previously accessible board outside the connection.",
      "sourceIds": [
        "faq"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Authorize https://mcp.miro.com with OAuth 2.1 and select the team that owns the board.",
      "detail": "Miro checks the user’s board permissions and the team chosen at authorization. Switching the active team can leave a previously accessible board outside the connection.",
      "sourceIds": [
        "faq"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Automated checkout is unverified.",
      "detail": "The context_get tool can consume AI credits. Retrieve raw items through REST if all you need is a deterministic inventory.",
      "sourceIds": [
        "compare"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Summarize sticky notes in one Miro frame and link back to the board before creating any new items.",
      "detail": "Return the board URL, frame name and the items used. If some content was inaccessible, identify the gap before grouping feedback.",
      "sourceIds": [
        "faq",
        "tools"
      ]
    }
  ],
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Miro’s remote server can read board content, summarize context and create layouts. A board URL narrows the task to the intended board.",
      "sourceIds": [
        "faq",
        "tools"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The sources for this task do not establish an interactive MCP App for Miro.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "The REST API returns raw board items under a separate OAuth 2.0 integration. It suits repeatable inventories of cards, frames and sticky notes.",
      "sourceIds": [
        "compare"
      ]
    },
    {
      "kind": "cli",
      "status": "unknown",
      "detail": "The sources for this task do not establish a command line interface for Miro.",
      "sourceIds": []
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "The sources for this task do not establish a local file workflow for Miro.",
      "sourceIds": []
    }
  ],
  "routes": [
    {
      "name": "Summarize a workshop board",
      "description": "Miro’s remote server can read board content, summarize context and create layouts. A board URL narrows the task to the intended board.",
      "feature": "mcp-tools",
      "sourceIds": [
        "faq",
        "tools"
      ]
    },
    {
      "name": "Inventory board items",
      "description": "The REST API returns raw board items under a separate OAuth 2.0 integration. It suits repeatable inventories of cards, frames and sticky notes.",
      "feature": "connectors",
      "sourceIds": [
        "compare"
      ]
    }
  ],
  "setup": [
    {
      "actor": "You",
      "title": "Confirm the account",
      "detail": "Authorize https://mcp.miro.com with OAuth 2.1 and select the team that owns the board."
    },
    {
      "actor": "Agent",
      "title": "Summarize a workshop board",
      "detail": "Summarize sticky notes in one Miro frame and link back to the board before creating any new items."
    },
    {
      "actor": "You + agent",
      "title": "Check the result",
      "detail": "Return the board URL, frame name and the items used. If some content was inaccessible, identify the gap before grouping feedback."
    }
  ],
  "sources": [
    {
      "id": "faq",
      "title": "Miro MCP – Permissions and team selection",
      "href": "https://developers.miro.com/docs/miro-mcp-server-frequently-asked-questions",
      "publisher": "Miro",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "tools",
      "title": "Miro MCP tools and prompts",
      "href": "https://developers.miro.com/docs/miro-mcp-tools",
      "publisher": "Miro",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "compare",
      "title": "MCP server and REST API comparison",
      "href": "https://developers.miro.com/docs/mcp-server-vs-rest-api",
      "publisher": "Miro",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "chatgpt-task",
      "title": "Miro in the ChatGPT plugin directory",
      "href": "https://chatgpt.com/plugins/miro",
      "publisher": "OpenAI",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "claude-code-task",
      "title": "Miro for Claude Code",
      "href": "https://claude.com/marketplace/plugins/miro",
      "publisher": "Anthropic",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Miro? Summarize a workshop board",
  "description": "Summarize sticky notes in one Miro frame and link back to the board before creating any new items.",
  "socialTitle": "Can my agent use Miro?",
  "socialDescription": "Summarize sticky notes in one Miro frame and link back to the board before creating any new items.",
  "llmSummary": "Summarize sticky notes in one Miro frame and link back to the board before creating any new items. Miro checks the user’s board permissions and the team chosen at authorization. Switching the active team can leave a previously accessible board outside the connection. Return the board URL, frame name and the items used. If some content was inaccessible, identify the gap before grouping feedback. See the sourced ChatGPT and Claude Code examples for setup and limits.",
  "audience": "People connecting AI assistants to Miro and developers checking access requirements.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "miro",
    "design-prototyping",
    "mcp",
    "api",
    "chatgpt",
    "claude-code"
  ],
  "updated": "2027-01-01",
  "published": "2027-01-01",
  "canonicalPath": "/products/miro",
  "previewImageAlt": "Can My Agent Use guide to Miro access and setup.",
  "clientTasks": [
    {
      "client": "chatgpt",
      "question": "Can ChatGPT summarize a Miro board?",
      "answer": "Yes. It can use a board’s existing content to explain a discussion, or help build a new board.",
      "setup": "Open the Miro plugin in ChatGPT and connect the account you want to use.",
      "limit": "Use the intended board link and confirm the connected account can open it. Updating a shared board affects other collaborators.",
      "prompt": "Read [Miro board link]. Group the notes by theme and list questions with no recorded answer. Keep the board unchanged.",
      "sourceIds": [
        "chatgpt-task"
      ]
    },
    {
      "client": "claude-code",
      "question": "Can Claude Code turn a Miro board into a plan?",
      "answer": "Yes. The Miro plugin can read a board’s structure and summarize the content for implementation work.",
      "setup": "Install the Miro plugin in Claude Code and complete its connection steps for the intended project.",
      "limit": "A board can contain alternatives and old ideas. Ask which items are approved before changing code.",
      "prompt": "Use [Miro board URL] to list approved implementation steps. Separate unresolved ideas from decisions and leave the board and code unchanged.",
      "sourceIds": [
        "claude-code-task"
      ]
    }
  ]
}
---

## A board link is only half the setup

If a board opens in your browser but the agent reports a team mismatch, compare the team selected during OAuth with the team shown on the board. Miro’s [connection FAQ](https://developers.miro.com/docs/miro-mcp-server-frequently-asked-questions) explains why connecting another team can change which board is reachable.

> Group the notes in the Retrospective frame into decisions and open questions. Link to the board, include one example per group and leave the original layout untouched.

Use raw items when an exact count matters. A semantic summary can group near-duplicates and is a poor substitute for an inventory.

## Related guides

Compare [Figma](/products/figma) for design context and [Canva](/products/canva) for an export workflow.
