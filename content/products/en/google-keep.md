---
{
  "title": "Google Keep",
  "slug": "google-keep",
  "vendor": "Google",
  "category": "Notes & knowledge",
  "categorySlug": "note-taking",
  "order": 60,
  "homepage": "https://keep.google.com/",
  "aliases": [
    "Keep notes",
    "Google Keep notes",
    "Keep lists",
    "Google Keep API"
  ],
  "summary": "Find a Google Keep checklist with Gemini and review the items in chat. The separate Keep API is intended for enterprise administration. For Gemini, sign in to the account that owns the notes and connect Google Workspace. The Keep REST API has separate enterprise requirements.",
  "scope": "Google Keep through Gemini Apps and Google’s enterprise REST API. A personal Workspace connection is separate from API authorization.",
  "bestFor": "Finding a checklist in a Google account and reviewing the unchecked items.",
  "unauthenticated": {
    "usefulWithoutAccount": false,
    "publicApiWithoutCredentials": false,
    "summary": "Looking up an existing Keep list requires access to the account that holds the note.",
    "actions": [],
    "authBoundary": {
      "firstAction": "Looking up a saved note",
      "detail": "For Gemini, sign in to the account that owns the notes and connect Google Workspace. The Keep REST API has separate enterprise requirements.",
      "sourceIds": [
        "gemini-keep",
        "api"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "Use an existing Google account.",
      "detail": "For Gemini, sign in to the account that owns the notes and connect Google Workspace. The Keep REST API has separate enterprise requirements.",
      "sourceIds": [
        "gemini-keep",
        "api"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Connect Google Workspace in Gemini or ask your Workspace administrator about API access.",
      "detail": "For Gemini, sign in to the account that owns the notes and connect Google Workspace. The Keep REST API has separate enterprise requirements.",
      "sourceIds": [
        "gemini-keep",
        "api"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Automated checkout is unverified.",
      "detail": "The reviewed note workflow does not cover a paid Workspace subscription.",
      "sourceIds": []
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Find a Google Keep checklist with Gemini and review the items in chat. The separate Keep API is intended for enterprise administration.",
      "detail": "Open the matching note and confirm the list name before making changes. Gemini can work with text and lists, but cannot inspect drawings in notes.",
      "sourceIds": [
        "gemini-keep"
      ]
    }
  ],
  "integrations": [
    {
      "kind": "mcp",
      "status": "unknown",
      "detail": "The sources for this task do not establish a MCP server for Google Keep.",
      "sourceIds": []
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The sources for this task do not establish an interactive MCP App for Google Keep.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "Administrators can build authorized workflows that list notes through the Google Keep API. The notes.list method accepts a read-only scope.",
      "sourceIds": [
        "api",
        "list"
      ]
    },
    {
      "kind": "cli",
      "status": "unknown",
      "detail": "The sources for this task do not establish a command line interface for Google Keep.",
      "sourceIds": []
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "The sources for this task do not establish a local file workflow for Google Keep.",
      "sourceIds": []
    }
  ],
  "routes": [
    {
      "name": "Google Keep in Gemini",
      "description": "Find a Google Keep checklist with Gemini and review the items in chat. The separate Keep API is intended for enterprise administration.",
      "feature": "connectors",
      "sourceIds": [
        "gemini-keep"
      ]
    },
    {
      "name": "Keep REST API",
      "description": "Administrators can build authorized workflows that list notes through the Google Keep API. The notes.list method accepts a read-only scope.",
      "feature": "connectors",
      "sourceIds": [
        "api",
        "list"
      ]
    }
  ],
  "setup": [
    {
      "actor": "You",
      "title": "Confirm the account",
      "detail": "Connect Google Workspace in Gemini or ask your Workspace administrator about API access."
    },
    {
      "actor": "Agent",
      "title": "Find a list by name",
      "detail": "Find a Google Keep checklist with Gemini and review the items in chat. The separate Keep API is intended for enterprise administration."
    },
    {
      "actor": "You + agent",
      "title": "Check the result",
      "detail": "Open the matching note and confirm the list name before making changes. Gemini can work with text and lists, but cannot inspect drawings in notes."
    }
  ],
  "sources": [
    {
      "id": "api",
      "title": "Keep API overview for administrators",
      "href": "https://developers.google.com/workspace/keep/api/guides",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "list",
      "title": "List notes with the Keep API",
      "href": "https://developers.google.com/workspace/keep/api/reference/rest/v1/notes/list",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "gemini-keep",
      "title": "Use notes and lists in Gemini Apps",
      "href": "https://support.google.com/gemini/answer/15230597?co=GENIE.Platform%3DDesktop&hl=en",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    },
    {
      "title": "Google Workspace in Gemini Apps",
      "href": "https://support.google.com/gemini/answer/15229592?hl=en",
      "id": "gemini-ws",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Can Gemini read Google Keep notes and checklists?",
  "description": "Find a Google Keep checklist in Gemini. Check which notes, images and sharing actions are available and when the enterprise Keep API applies.",
  "socialTitle": "Google Keep in Gemini and the Keep API",
  "socialDescription": "Find a Google Keep checklist with Gemini and review the items in chat. The separate Keep API is intended for enterprise administration.",
  "llmSummary": "Find a Google Keep checklist with Gemini and review the items in chat. The separate Keep API is intended for enterprise administration. For Gemini, sign in to the account that owns the notes and connect Google Workspace. The Keep REST API has separate enterprise requirements. Open the matching note and confirm the list name before making changes. Gemini can work with text and lists, but cannot inspect drawings in notes.",
  "audience": "People connecting AI assistants to Google Keep and developers checking access requirements.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "google-keep",
    "note-taking",
    "api"
  ],
  "updated": "2027-01-01",
  "published": "2027-01-01",
  "canonicalPath": "/products/google-keep",
  "previewImageAlt": "Can My Agent Use guide to Google Keep access and setup.",
  "clientTasks": [
    {
      "client": "gemini",
      "question": "Can Gemini retrieve a Google Keep checklist?",
      "answer": "Yes. Connect Google Workspace and ask Gemini to find the list by name or a distinctive phrase.",
      "setup": "Use the Google account with access to the list and enable History in Gemini. Specify Google Keep if you have multiple notes apps.",
      "limit": "Gemini cannot share the note, add an image or inspect a drawing through this connection.",
      "prompt": "In Google Keep, find my checklist called [title]. Show the remaining items grouped by topic without changing the note.",
      "sourceIds": [
        "gemini-keep",
        "gemini-ws"
      ]
    }
  ]
}
---

## Can I use Keep without setting up a developer project?

For a personal lookup, connect Google Workspace in Gemini and ask for a named list. If several notes match, compare their titles before relying on the answer. Open Keep to see drawings or images and to manage who can see a note.

## Is the Keep API a personal sync service?

Google describes a separate enterprise administration API. One use is to inventory notes a managed application has permission to read. The API has its own authorization requirements. Connecting Keep to a personal Gemini chat does not grant an external program access to those notes.

## Related guides

For due dates and reminders, see [Google Tasks](/products/google-tasks). For a shared document with more structure, see [Google Docs](/products/google-docs).
