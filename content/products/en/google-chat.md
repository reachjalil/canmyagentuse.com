---
{
  "title": "Google Chat",
  "slug": "google-chat",
  "vendor": "Google",
  "category": "Team communication",
  "categorySlug": "communication",
  "order": 57,
  "homepage": "https://chat.google.com/",
  "aliases": [
    "Google Spaces",
    "Chat MCP",
    "Google Chat messages",
    "chatmcp",
    "gwscli chat",
    "Google Workspace Chat"
  ],
  "summary": "Search a Google Chat space and summarize the messages behind a decision. Sending a reply requires a configured Chat app. Sign in with the Google account that belongs to the space. For a custom MCP connection, enable the Chat API and Chat MCP service and authorize the read scopes.",
  "scope": "Google’s Google Chat MCP server, REST API and gwscli, plus the named client connections. The review covers documented behavior without access to a private account.",
  "bestFor": "Finding a decision in an existing space before drafting a reply.",
  "unauthenticated": {
    "usefulWithoutAccount": false,
    "publicApiWithoutCredentials": false,
    "summary": "A private space requires authorized access to the relevant Google account.",
    "actions": [],
    "authBoundary": {
      "firstAction": "Searching a private conversation",
      "detail": "Sign in with the Google account that belongs to the space. For a custom MCP connection, enable the Chat API and Chat MCP service and authorize the read scopes.",
      "sourceIds": [
        "mcp",
        "setup",
        "api"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "A person connects an existing Google account.",
      "detail": "Sign in with the Google account that belongs to the space. For a custom MCP connection, enable the Chat API and Chat MCP service and authorize the read scopes. Account creation is outside this workflow.",
      "sourceIds": [
        "mcp",
        "setup",
        "api"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Authorize read access to one Google Chat account.",
      "detail": "Sign in with the Google account that belongs to the space. For a custom MCP connection, enable the Chat API and Chat MCP service and authorize the read scopes.",
      "sourceIds": [
        "mcp",
        "setup",
        "api"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Automated checkout is unverified.",
      "detail": "Using Google Chat does not establish permission to purchase a Workspace plan.",
      "sourceIds": [
        "setup"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Search a Google Chat space and summarize the messages behind a decision. Sending a reply requires a configured Chat app.",
      "detail": "Compare the space name, message dates and authors with the original conversation. Use a space you belong to. The Chat API omits system messages such as notices that someone joined.",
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
      "detail": "Search conversations and read messages at https://chatmcp.googleapis.com/mcp/v1. Sending a message requires additional permissions and a configured Chat app.",
      "sourceIds": [
        "mcp",
        "tools",
        "setup"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The sources for this task do not establish an interactive MCP App for Google Chat.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "The Chat API can list messages in a space you belong to. Follow the next page token when the conversation spans multiple pages.",
      "sourceIds": [
        "api"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "Google’s gwscli can search messages and list spaces. Sending a message through the CLI requires a Workspace account and a configured Chat app.",
      "sourceIds": [
        "cli"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "The sources for this task do not establish a local file workflow for Google Chat.",
      "sourceIds": []
    }
  ],
  "routes": [
    {
      "name": "Google Chat MCP",
      "description": "Search conversations and read messages at https://chatmcp.googleapis.com/mcp/v1. Sending a message requires additional permissions and a configured Chat app.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp",
        "tools",
        "setup"
      ]
    },
    {
      "name": "Google Chat REST API",
      "description": "The Chat API can list messages in a space you belong to. Follow the next page token when the conversation spans multiple pages.",
      "feature": "connectors",
      "sourceIds": [
        "api"
      ]
    },
    {
      "name": "Google Workspace CLI",
      "description": "Google’s gwscli can search messages and list spaces. Sending a message through the CLI requires a Workspace account and a configured Chat app.",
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
      "detail": "Authorize read access to one Google Chat account."
    },
    {
      "actor": "Agent",
      "title": "Find the conversation",
      "detail": "Search a Google Chat space and summarize the messages behind a decision. Sending a reply requires a configured Chat app."
    },
    {
      "actor": "You + agent",
      "title": "Check the result",
      "detail": "Compare the space name, message dates and authors with the original conversation. Use a space you belong to. The Chat API omits system messages such as notices that someone joined."
    }
  ],
  "sources": [
    {
      "id": "mcp",
      "title": "Configure the Google Chat MCP server",
      "href": "https://developers.google.com/workspace/chat/api/guides/configure-mcp-server",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "tools",
      "title": "Google Chat MCP tools",
      "href": "https://developers.google.com/workspace/chat/api/reference/mcp",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "api",
      "title": "List messages in a Chat space",
      "href": "https://developers.google.com/workspace/chat/api/reference/rest/v1/spaces.messages/list",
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
      "title": "Gemini for work or school accounts",
      "href": "https://support.google.com/gemini/answer/14959807?hl=en",
      "id": "gemini-managed",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Can AI search Google Chat? MCP setup and sending limits",
  "description": "Find a decision in Google Chat with an authorized agent. Compare MCP, the Chat API and gwscli, and see what changes when you need to send a reply.",
  "socialTitle": "Can AI search Google Chat? MCP setup and sending limits",
  "socialDescription": "Search a Google Chat space and summarize the messages behind a decision. Sending a reply requires a configured Chat app.",
  "llmSummary": "Search a Google Chat space and summarize the messages behind a decision. Sending a reply requires a configured Chat app. Sign in with the Google account that belongs to the space. For a custom MCP connection, enable the Chat API and Chat MCP service and authorize the read scopes. Compare the space name, message dates and authors with the original conversation. Use a space you belong to. The Chat API omits system messages such as notices that someone joined.",
  "audience": "People connecting AI assistants to Google Chat and developers checking access requirements.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "google-chat",
    "communication",
    "mcp",
    "api",
    "cli"
  ],
  "updated": "2027-01-01",
  "published": "2027-01-01",
  "canonicalPath": "/products/google-chat",
  "previewImageAlt": "Can My Agent Use guide to Google Chat access and setup.",
  "clientTasks": [
    {
      "client": "claude",
      "question": "Can Claude find an earlier decision in Google Chat?",
      "answer": "Yes, with Google’s remote Chat MCP server connected in Claude on the web or desktop.",
      "setup": "Use the Google Chat MCP endpoint and a Google OAuth client in Claude’s connector settings. Google’s walkthrough covers Pro, Max, Team and Enterprise.",
      "limit": "Search uses the connected account’s access. Sending requires extra Chat app setup.",
      "prompt": "In [space], find messages about [decision] from [date range]. Summarize the final choice with dates and links if available. Do not post or react.",
      "sourceIds": [
        "mcp",
        "tools",
        "setup",
        "claude"
      ]
    },
    {
      "client": "gemini",
      "question": "Can Gemini search Google Chat at work?",
      "answer": "Yes. Gemini can find and summarize Chat messages on eligible work or school accounts.",
      "setup": "Check that your administrator allows connected apps and activity on a qualifying Workspace edition. Use the same account that belongs to the conversation.",
      "limit": "Google lists this Chat connection in English when Gemini Apps is a core service. These conditions differ from adding a custom MCP server.",
      "prompt": "Find the discussion of [topic] in the Google Chat space [name] last week. List decisions and unresolved questions with links. Do not post.",
      "sourceIds": [
        "gemini-managed"
      ]
    }
  ]
}
---

## Can I read messages without creating a Chat app?

Yes, for Google’s remote MCP server. An authorized search can work before a developer configures a Chat app. It still needs the correct Google account, OAuth access and an enabled service. If a search looks incomplete, check the space membership and date range.

## What changes when I need to reply?

A search connection can stop at a draft. To post through Google's server, the project also needs a Chat app and authorization to send messages. Review the space, thread and final wording before taking that separate step.

## Related guides

Compare [Slack](/products/slack) and [Microsoft Teams](/products/microsoft-teams), or check a meeting date in [Google Calendar](/products/google-calendar).
