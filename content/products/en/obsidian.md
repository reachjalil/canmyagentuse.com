---
{
  "title": "Obsidian",
  "slug": "obsidian",
  "vendor": "Obsidian",
  "order": 5,
  "homepage": "https://obsidian.md/",
  "aliases": [
    "notes",
    "note-taking",
    "vault",
    "Markdown"
  ],
  "summary": "An agent can format notes with Obsidian skills, edit a vault it can reach or control the desktop app through the official CLI.",
  "scope": "Obsidian’s own format skills and desktop CLI, local vault files and the community Local REST API plugin. Access to sync and publishing is separate.",
  "bestFor": "Local Markdown notes when your agent has access to the vault or desktop.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": false,
    "summary": "Obsidian is a local-first application where notes reside in a local directory. An agent with workspace file access can read, search, create, and modify Markdown notes and canvas files completely offline without an account, API key, or network connection.",
    "actions": [
      {
        "name": "Read, search, and update local vault Markdown notes",
        "kind": "local-dev",
        "accessMethod": "local-tools",
        "summary": "Directly inspect, search, and edit notes, frontmatter, and links in the local vault directory.",
        "entrypoint": "Local vault filesystem path",
        "inputs": "Vault directory path, note file names, Markdown content",
        "outputs": "Plain text Markdown documents, frontmatter YAML, wikilinks",
        "requirements": "Filesystem read/write permissions on the local machine; no cloud account or credentials required",
        "sourceIds": [
          "files"
        ]
      },
      {
        "name": "Control desktop Obsidian app via CLI",
        "kind": "local-dev",
        "accessMethod": "local-tools",
        "summary": "Trigger note navigation and desktop commands from a terminal shell.",
        "entrypoint": "obsidian CLI",
        "inputs": "Vault name, note paths, CLI commands",
        "outputs": "Desktop application state changes",
        "requirements": "Install Obsidian on this computer and enable CLI access. The CLI can start the desktop app if it is closed.",
        "sourceIds": [
          "cli"
        ]
      }
    ],
    "authBoundary": {
      "firstAction": "Subscribing to Obsidian Sync or Obsidian Publish, or installing plugins requiring third-party cloud service credentials.",
      "detail": "Core note-taking, linking, and local searching require no account whatsoever. Authentication is only required if the user chooses to synchronize vaults through Obsidian's official cloud service or publish notes to the web.",
      "sourceIds": [
        "sync"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "conditional",
      "summary": "The local file route starts with a vault.",
      "detail": "Obsidian stores notes in a local folder. Working with those files does not establish an account signup flow; Sync has separate account and subscription requirements.",
      "sourceIds": [
        "files",
        "sync"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Grant vault access or configure a plugin.",
      "detail": "Select the local vault for your agent. The optional community REST/MCP route needs the plugin enabled and an API key.",
      "sourceIds": [
        "files",
        "plugin"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Sync purchase automation is not verified.",
      "detail": "Sync setup requires an account and active subscription; the reviewed guide does not establish agent checkout.",
      "sourceIds": [
        "sync"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Read and update notes in your vault.",
      "detail": "Use file access or the official CLI. The CLI controls the desktop application and requires it to run; it is not a generic headless server.",
      "sourceIds": [
        "files",
        "cli"
      ]
    }
  ],
  "routes": [
    {
      "name": "Local Markdown files",
      "description": "Use an agent that can read and edit the selected vault folder.",
      "feature": "workspace-files",
      "sourceIds": [
        "files"
      ]
    },
    {
      "name": "Obsidian CLI",
      "description": "Control the desktop app from a terminal after CLI setup.",
      "feature": "terminal",
      "sourceIds": [
        "cli"
      ]
    },
    {
      "name": "Community REST API + MCP",
      "description": "Install and authorize the named Local REST API plugin. This is maintained by a community developer.",
      "feature": "mcp-tools",
      "sourceIds": [
        "plugin"
      ]
    }
  ],
  "setup": [
    {
      "title": "Choose a vault",
      "actor": "You",
      "detail": "Give the agent access to the intended folder and define which notes it may edit."
    },
    {
      "title": "Pick an access route",
      "actor": "You + agent",
      "detail": "For formatting, start with the official skills. To save the result, choose file access, enable the desktop CLI or configure the community plugin."
    },
    {
      "title": "Keep desktop requirements in view",
      "actor": "You",
      "detail": "The CLI can start Obsidian if needed. The community Local REST API plugin runs inside Obsidian and uses its own API key."
    },
    {
      "title": "Try a small note edit",
      "actor": "Agent",
      "detail": "Create a draft note or append to a chosen file, then read it back."
    }
  ],
  "integrations": [
    {
      "kind": "mcp",
      "status": "community",
      "detail": "The Local REST API plugin includes an MCP endpoint. It is a community integration.",
      "sourceIds": [
        "plugin"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "No reviewed evidence establishes this interface for this product.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "community",
      "detail": "The same community plugin offers authenticated local REST operations.",
      "sourceIds": [
        "plugin"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "Obsidian CLI controls a running desktop app and can launch it on the first command.",
      "sourceIds": [
        "cli"
      ]
    },
    {
      "kind": "local-files",
      "status": "official",
      "detail": "Vault notes are stored as Markdown files in a local folder.",
      "sourceIds": [
        "files"
      ]
    }
  ],
  "sources": [
    {
      "id": "files",
      "title": "How Obsidian stores data",
      "href": "https://obsidian.md/help/data-storage",
      "publisher": "Obsidian",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "cli",
      "title": "Obsidian CLI",
      "href": "https://obsidian.md/help/cli",
      "publisher": "Obsidian",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "sync",
      "title": "Set up Obsidian Sync",
      "href": "https://obsidian.md/help/sync/setup",
      "publisher": "Obsidian",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "plugin",
      "title": "Local REST API with MCP",
      "href": "https://github.com/coddingtonbear/obsidian-local-rest-api",
      "publisher": "Adam Coddington / community maintainer",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "connectors",
      "title": "Obsidian connectors and agent skills",
      "href": "https://obsidian.md/help/connectors",
      "publisher": "Obsidian",
      "reviewedAt": "2027-01-01"
    }
  ],
  "category": "Notes & knowledge",
  "categorySlug": "note-taking",
  "locale": "en",
  "seoTitle": "Can ChatGPT, Claude or Codex edit Obsidian notes?",
  "socialTitle": "Can my agent use Obsidian?",
  "socialDescription": "Compare Obsidian skills, local vault access, the desktop CLI and community MCP. See when ChatGPT or Claude can format a note and when it can save one.",
  "description": "Compare Obsidian skills, local vault access, the desktop CLI and community MCP. See when ChatGPT or Claude can format a note and when it can save one.",
  "llmSummary": "An agent can format notes with Obsidian skills, edit a vault it can reach or control the desktop app through the official CLI. The skills alone give a hosted chat no permission to read a vault. The documented MCP route is community maintained.",
  "audience": "People and agents choosing a note-taking service with suitable agent access.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "obsidian",
    "note-taking",
    "products",
    "agent-access",
    "chatgpt",
    "claude",
    "codex",
    "claude-code"
  ],
  "updated": "2027-01-01",
  "published": "2026-09-04",
  "canonicalPath": "/products/obsidian",
  "previewImageAlt": "Can My Agent Use guide to Obsidian account setup and agent access.",
  "clientTasks": [
    {
      "client": "chatgpt",
      "question": "Can ChatGPT write an Obsidian note?",
      "answer": "Yes. Obsidian’s plugin teaches ChatGPT its Markdown conventions, including links and properties.",
      "setup": "Add the Obsidian plugin from ChatGPT’s directory and provide the text for a sample note.",
      "limit": "A skill can produce Markdown without access to a vault. Saving directly requires a separate file or execution path.",
      "prompt": "Convert [sample text] to an Obsidian note with a title, two tags and a wikilink to [[Projects]]. Return the Markdown here.",
      "sourceIds": [
        "connectors"
      ]
    },
    {
      "client": "claude",
      "question": "Can Claude turn meeting notes into an Obsidian file?",
      "answer": "Yes. Obsidian documents a Claude plugin with Markdown, Bases and Canvas skills.",
      "setup": "Install Obsidian from Claude’s plugin directory and use a sample of the text you want formatted.",
      "limit": "The plugin gives Claude format instructions. A chat still needs a way to see or save the relevant files.",
      "prompt": "Format these meeting notes as Obsidian Markdown with a date property and a checklist. Show the file contents in chat.",
      "sourceIds": [
        "connectors"
      ]
    },
    {
      "client": "codex",
      "question": "Can Codex edit an Obsidian vault?",
      "answer": "Yes, when the vault is available in its working environment. The Obsidian plugin adds guidance for the formats used by the app.",
      "setup": "Install Obsidian through the ChatGPT plugin directory and make a test folder available to Codex.",
      "limit": "Local file access and the desktop CLI have separate requirements. Give Codex a copy first if you want to inspect the changes.",
      "prompt": "In the sample vault, propose a patch for [note.md] that adds links to two existing related notes. Show the diff before writing.",
      "sourceIds": [
        "connectors"
      ]
    },
    {
      "client": "claude-code",
      "question": "Can Claude Code use the Obsidian CLI?",
      "answer": "Yes. The Obsidian plugin includes a skill for controlling the desktop app through its CLI.",
      "setup": "Install the official obsidian-skills plugin in Claude Code and turn on Obsidian CLI on the same computer.",
      "limit": "The CLI needs a running desktop instance. Direct file edits and headless sync are separate routes.",
      "prompt": "Use Obsidian CLI to locate [note title] in [vault]. Report its path and outgoing links. Do not modify the vault.",
      "sourceIds": [
        "connectors",
        "cli"
      ]
    }
  ]
}
---

## Can a chat edit my vault?

A chat with the [Obsidian plugin](https://obsidian.md/help/connectors) can turn pasted text into a note with properties, wikilinks and tasks. Ask it to return the file contents, then check the result in a scratch note. The same skills cover Bases and Canvas. Installing them alone gives a hosted chat no access to your private vault.

## What changes when the agent runs locally?

A [vault is a folder](https://obsidian.md/help/data-storage). Give a coding agent access to a sample folder and ask for a diff that adds one link and keeps all existing properties. The [desktop CLI](https://obsidian.md/help/cli) is useful when you need Obsidian itself to find the note or run an app command. It can launch the desktop app on first use.

The community Local REST API plugin offers a separate MCP route. Review its maintainer, credentials and access scope before enabling it.
