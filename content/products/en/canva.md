---
{
  "title": "Canva",
  "slug": "canva",
  "vendor": "Canva",
  "category": "Design & prototyping",
  "categorySlug": "design-prototyping",
  "order": 39,
  "homepage": "https://www.canva.com/",
  "aliases": [
    "Canva MCP",
    "Canva AI Connector",
    "Canva for AI assistants"
  ],
  "summary": "Create a design candidate in an existing Canva account, turn the chosen candidate into an editable design, and export a file whose download link you use immediately.",
  "scope": "Canva also documents OAuth REST design creation and export, reviewed January 1, 2027. Canva’s remote MCP server for design generation, editing transactions, and export. Brand-template and autofill tools are noted only where plan gates change the first task. Original documentation reviewed on September 21, 2026; no design was generated, edited, exported, or purchased.",
  "bestFor": "Turning a short visual brief into a chosen Canva design and one downloadable export a person can inspect.",
  "unauthenticated": {
    "usefulWithoutAccount": false,
    "publicApiWithoutCredentials": false,
    "summary": "Canva requires each person to authenticate before MCP tools can read or create that person’s designs. This review does not establish a useful pre-account design workflow.",
    "actions": [],
    "authBoundary": {
      "firstAction": "Creating a Canva account and completing per-user OAuth for the assistant",
      "detail": "Every MCP user authenticates individually. Designs, assets, and permissions are stored per user. An AI application is recognized either through a Developer Portal app or, for clients that use a Client ID Metadata Document, through Canva’s allowlist.",
      "sourceIds": [
        "access",
        "about"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "A person creates the Canva account before any reviewed design tool can run.",
      "detail": "The MCP overview says a Canva account on any plan is the starting point, and access documentation says each user of the assistant needs their own account. Autonomous account creation is not established.",
      "sourceIds": [
        "about",
        "access"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Each user completes OAuth. The assistant’s client must already be recognized by Canva.",
      "detail": "Developer Portal apps use a client ID and secret. Clients identified by a Client ID Metadata Document apply through a waitlist so Canva can allow their redirect URI. Dynamic client registration is documented as deprecated but still available for compatibility. Tool access then follows that user’s design and asset permissions.",
      "sourceIds": [
        "access"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Agent purchase of a Canva plan is not verified.",
      "detail": "Plan gates are documented per tool, including resize on Pro and above and autofill on Enterprise. No reviewed page establishes that an agent can complete Canva billing or change a plan.",
      "sourceIds": [
        "tools",
        "access"
      ]
    },
    {
      "id": "use-product",
      "status": "conditional",
      "summary": "Generate candidates, save the one a person chooses, then export.",
      "detail": "generate-design is documented on all plans and tells the assistant to present candidates rather than auto-select one. create-design-from-candidate turns the chosen candidate into a design. Editing stays in a transaction until commit. Export returns an asynchronous job whose signed URLs expire, and a design with premium elements can fail with license_required.",
      "sourceIds": [
        "generate",
        "candidate",
        "edit",
        "commit",
        "export",
        "tools"
      ]
    }
  ],
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Canva documents a remote MCP server for generation, editing, search, comments, folders, and export. Discover the connected server’s current tool schemas. Rate limits are per tool, from 20 requests per minute for generate-design and export-design up to 100 for several read tools.",
      "sourceIds": [
        "about",
        "tools"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The reviewed MCP pages describe tools and OAuth. They do not establish an interactive MCP App for choosing a candidate or approving an export.",
      "sourceIds": [
        "about"
      ]
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "With OAuth, POST /rest/v1/designs creates a design for a user. The design:content:write scope is required. POST /rest/v1/exports starts a separate export job. Download URLs from this REST operation expire after 24 hours.",
      "sourceIds": [
        "rest-create",
        "rest-export"
      ]
    },
    {
      "kind": "cli",
      "status": "unknown",
      "detail": "The reviewed Canva MCP documentation does not establish a design CLI.",
      "sourceIds": [
        "about"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "export-design returns expiring download URLs. That is not a documented local-file import or export workflow.",
      "sourceIds": [
        "export"
      ]
    }
  ],
  "routes": [
    {
      "name": "Generate and keep one design",
      "description": "Call generate-design, keep the job id and candidate ids, and call create-design-from-candidate only after a person chooses. Return the new design id and edit URL.",
      "feature": "mcp-tools",
      "sourceIds": [
        "generate",
        "candidate"
      ]
    },
    {
      "name": "Edit inside a transaction",
      "description": "Start an editing transaction, use the element ids it returns, perform operations, and commit. Cancel and start over if a concurrent edit makes the snapshot stale.",
      "feature": "mcp-tools",
      "sourceIds": [
        "edit",
        "commit"
      ]
    },
    {
      "name": "Export and use the link immediately",
      "description": "Check get-export-formats, call export-design, and download from the job URLs before they expire. Treat license_required as a plan or element problem, not as a missing design.",
      "feature": "mcp-tools",
      "sourceIds": [
        "export",
        "tools"
      ]
    }
  ],
  "setup": [
    {
      "title": "Write the brief and the finish line",
      "actor": "You",
      "detail": "Name the format, the message, and what “done” means: a saved design id, an edit URL, and one export. Keep the first task on a design the connected user is allowed to edit."
    },
    {
      "title": "Connect that user’s Canva account",
      "actor": "You",
      "detail": "Complete OAuth in the assistant. Confirm the Canva plan before relying on resize, brand templates, or autofill. Connecting the server does not upgrade the plan."
    },
    {
      "title": "Choose a candidate before saving it",
      "actor": "You + agent",
      "detail": "Let the agent generate candidates and show their links. Pick one. The agent then creates the design from that candidate id and the generation job id."
    },
    {
      "title": "Commit edits and export once",
      "actor": "Agent",
      "detail": "If the design needs a text or image change, open a transaction and commit it. Export only after the design id exists. Record the export job id, status, and format."
    },
    {
      "title": "Download, then disconnect if unused",
      "actor": "You",
      "detail": "Download from the signed URL immediately. Removing the assistant connection is not evidence that a Canva subscription was cancelled."
    }
  ],
  "sources": [
    {
      "id": "rest-create",
      "title": "REST API – Create design",
      "href": "https://www.canva.dev/docs/apps/rest-apis/reference/designs/create-design/",
      "publisher": "Canva",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "rest-export",
      "title": "REST API – Create design export job",
      "href": "https://www.canva.dev/docs/apps/rest-apis/reference/exports/create-design-export-job/",
      "publisher": "Canva",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "about",
      "title": "About Canva MCP",
      "href": "https://www.canva.dev/docs/apps/mcp/",
      "publisher": "Canva",
      "reviewedAt": "2026-09-21"
    },
    {
      "id": "access",
      "title": "Access and permissions",
      "href": "https://www.canva.dev/docs/apps/mcp/access/",
      "publisher": "Canva",
      "reviewedAt": "2026-09-21"
    },
    {
      "id": "tools",
      "title": "MCP tools and rate limits",
      "href": "https://www.canva.dev/docs/apps/mcp/tools/",
      "publisher": "Canva",
      "reviewedAt": "2026-09-21"
    },
    {
      "id": "generate",
      "title": "generate-design",
      "href": "https://www.canva.dev/docs/apps/mcp/tools/generate-design/",
      "publisher": "Canva",
      "reviewedAt": "2026-09-21"
    },
    {
      "id": "candidate",
      "title": "create-design-from-candidate",
      "href": "https://www.canva.dev/docs/apps/mcp/tools/create-design-from-candidate/",
      "publisher": "Canva",
      "reviewedAt": "2026-09-21"
    },
    {
      "id": "edit",
      "title": "start-editing-transaction",
      "href": "https://www.canva.dev/docs/apps/mcp/tools/start-editing-transaction/",
      "publisher": "Canva",
      "reviewedAt": "2026-09-21"
    },
    {
      "id": "commit",
      "title": "commit-editing-transaction",
      "href": "https://www.canva.dev/docs/apps/mcp/tools/commit-editing-transaction/",
      "publisher": "Canva",
      "reviewedAt": "2026-09-21"
    },
    {
      "id": "export",
      "title": "export-design",
      "href": "https://www.canva.dev/docs/apps/mcp/tools/export-design/",
      "publisher": "Canva",
      "reviewedAt": "2026-09-21"
    },
    {
      "id": "chatgpt-task",
      "title": "Canva in the ChatGPT plugin directory",
      "href": "https://chatgpt.com/plugins/canva",
      "publisher": "OpenAI",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "claude-task",
      "title": "Canva in Claude Marketplace",
      "href": "https://claude.com/marketplace/plugins/canva-connector",
      "publisher": "Anthropic",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Canva with ChatGPT and Claude · Presentations and designs",
  "socialTitle": "Canva with ChatGPT and Claude · Presentations and designs",
  "socialDescription": "Create an editable Canva presentation in ChatGPT or find an existing design in Claude. Check account setup, export access and Bulk Create eligibility.",
  "description": "Create an editable Canva presentation in ChatGPT or find an existing design in Claude. Check account setup, export access and Bulk Create eligibility.",
  "llmSummary": "Canva also documents OAuth REST design creation and export, reviewed January 1, 2027. Canva’s remote MCP requires per-user OAuth and a Canva account. generate-design returns candidates and documents that they should be presented for a person to choose; create-design-from-candidate needs the candidate id and the generation job id. Edits stay in a transaction until commit and are discarded otherwise. A concurrent edit makes that snapshot stale. export-design returns a job with expiring URLs and can fail with license_required when a design contains premium elements. Resize is Pro and above. autofill-design is Enterprise only. The tools table lists brand-template search and creation as Pro and above, while the access summary groups brand kits and brand templates with Enterprise. No CLI, MCP App, or agent billing flow was established. Documentation reviewed September 21, 2026; no live design test. See the sourced ChatGPT and Claude examples for setup and limits.",
  "audience": "People asking an agent to create or revise a visual, and developers connecting Canva to an assistant.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "canva",
    "products",
    "design",
    "mcp",
    "export",
    "agent-access",
    "chatgpt",
    "claude"
  ],
  "updated": "2027-01-01",
  "published": "2026-09-21",
  "canonicalPath": "/products/canva",
  "previewImageAlt": "Can My Agent Use guide to Canva design generation, editing, and export.",
  "clientTasks": [
    {
      "client": "chatgpt",
      "question": "Can ChatGPT make an editable Canva presentation?",
      "answer": "Yes. Canva can turn an outline into a presentation that you can refine in chat or in the editor.",
      "setup": "Open the Canva plugin in ChatGPT and connect the account you want to use.",
      "limit": "Bulk Create needs an eligible Canva Enterprise plan. Review layout and text before sharing.",
      "prompt": "Create a three-slide Canva presentation from [outline]. Use one finding per slide. Leave it as an editable draft and do not share it.",
      "sourceIds": [
        "chatgpt-task"
      ]
    },
    {
      "client": "claude",
      "question": "Can Claude find designs in Canva?",
      "answer": "Yes. The Canva connector can search, summarize, generate and export designs.",
      "setup": "Add Canva in Claude and authorize the account for the work you want to review.",
      "limit": "Check the team and file before exporting. A search alone does not confirm permission to use a team template.",
      "prompt": "Find the Canva designs for [campaign]. Show the titles and links and summarize the differences. Do not export anything.",
      "sourceIds": [
        "claude-task"
      ]
    }
  ]
}
---

Canva fits a visual task with a visible finish line: a saved design and one file you can open. A generated preview is not that finish line. This guide reviews documentation; it does not report a completed design.

## A candidate is not a design yet

> Make three candidates for the announcement I describe. Show me the links and wait. After I pick one, save that design, return its id and edit URL, and export a single PDF. Stop if the connected account cannot edit or the export asks for a license.

`generate-design` returns a job whose result lists candidates, each with a candidate id, a URL, and thumbnails. Canva’s tool page says to present those candidates for a person to choose rather than auto-selecting. `create-design-from-candidate` then needs both the chosen candidate id and the generation job’s top-level id. The saved design summary includes an id plus edit and view URLs. [generate-design](https://www.canva.dev/docs/apps/mcp/tools/generate-design/), [create-design-from-candidate](https://www.canva.dev/docs/apps/mcp/tools/create-design-from-candidate/).

Thumbnail URLs may redirect and are not always directly embeddable. Follow the redirect before treating a thumbnail as the exported file.

## Uncommitted edits are discarded

Editing is three tools: start a transaction, perform operations, then commit. The transaction response includes element ids for text and fills. Those ids are the inputs for later edits; they do not come from `get-design-content`. If the transaction is never committed, Canva says the edits are discarded. A commit can also fail when someone edits the same design in the browser during the transaction. Retrying that same transaction does not help, because its snapshot is stale. Cancel it, start a new transaction, re-apply the changes, and commit. [start-editing-transaction](https://www.canva.dev/docs/apps/mcp/tools/start-editing-transaction/), [commit-editing-transaction](https://www.canva.dev/docs/apps/mcp/tools/commit-editing-transaction/).

`perform-editing-operations` is limited to **50 requests per minute**. Starting and committing a transaction are **20 per minute**. [MCP tools and rate limits](https://www.canva.dev/docs/apps/mcp/tools/).

## An export job can succeed and still be unusable

`export-design` wraps the result in a job. On success, `urls` holds the download links. Those signed URLs expire, and Canva says to use them immediately rather than store or share them. Keep the job id and status beside the design id. [export-design](https://www.canva.dev/docs/apps/mcp/tools/export-design/).

Export is listed for every plan, with a quality split: Free gets standard quality, and Pro and above add lossless PNG, transparent backgrounds, and premium-element export. On every plan, a design that contains premium elements may fail with `license_required`. That error is about the elements in the file, not proof that the design was never created. [MCP tools and rate limits](https://www.canva.dev/docs/apps/mcp/tools/).

## “All plans” does not cover every brand tool

The access page groups capabilities this way: generation, editing, search, exports, comments, and asset uploads on all plans; resizing on Pro and above; autofill, brand kits, and brand templates on Enterprise. The tools table is finer. `resize-design` is Pro and above at 20 requests per minute. `autofill-design` and `get-brand-template-dataset` are Enterprise only. `search-brand-templates`, `list-brand-kits`, and `create-design-from-brand-template` are listed as Pro and above. Treat the tools table as the specific gate, and re-check the account before a workflow depends on brand kits, because the access summary describes that area more coarsely. [Access and permissions](https://www.canva.dev/docs/apps/mcp/access/), [MCP tools and rate limits](https://www.canva.dev/docs/apps/mcp/tools/).

Compare [Figma](/products/figma) when the job is to read an existing design file and implement a selected frame. Canva’s reviewed path is generation and export inside Canva. These guides do not rank design quality.


## When to use the REST API

If you already have a design ID, an authorized integration can [start an export](https://www.canva.dev/docs/apps/rest-apis/reference/exports/create-design-export-job/) directly. Keep the job ID, wait for completion and fetch the file while the 24-hour link still works. A job ID alone does not show the file was downloaded.

[Creating a blank design](https://www.canva.dev/docs/apps/rest-apis/reference/designs/create-design/) uses a user grant. Edit it within seven days if you intend to keep it. Canva can permanently remove untouched blank designs. This workflow is separate from choosing an AI-generated candidate.
