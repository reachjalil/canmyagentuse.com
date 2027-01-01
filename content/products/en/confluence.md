---
{
  "title": "Confluence Cloud",
  "slug": "confluence",
  "vendor": "Atlassian",
  "category": "Notes & knowledge",
  "categorySlug": "note-taking",
  "order": 45,
  "homepage": "https://www.atlassian.com/software/confluence",
  "aliases": [
    "Confluence",
    "Atlassian wiki",
    "CQL",
    "Rovo"
  ],
  "summary": "Read a Confluence page, extract its decisions and cite the page version before proposing an update. Grant the client access to the site where the page lives. Space and page permissions still apply.",
  "scope": "Documentation review of Confluence Cloud for this task. Findings apply to the routes and permissions listed below.",
  "bestFor": "Turning a known project page into a decision log with a source link.",
  "unauthenticated": {
    "usefulWithoutAccount": false,
    "publicApiWithoutCredentials": false,
    "summary": "No account-free route was established for this task. Grant the client access to the site where the page lives. Space and page permissions still apply.",
    "actions": [],
    "authBoundary": {
      "firstAction": "Reading a restricted Confluence page",
      "detail": "Grant the client access to the site where the page lives. Space and page permissions still apply.",
      "sourceIds": [
        "pages",
        "setup"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "Start with an existing Confluence Cloud account or workspace.",
      "detail": "Grant the client access to the site where the page lives. Space and page permissions still apply.",
      "sourceIds": [
        "pages",
        "setup"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Select the right cloud site and authorize the assistant with the account that can open the page.",
      "detail": "Grant the client access to the site where the page lives. Space and page permissions still apply.",
      "sourceIds": [
        "pages",
        "setup"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Automated checkout is unverified.",
      "detail": "Rovo tool use can consume credits. The documented page operations do not establish subscription checkout.",
      "sourceIds": [
        "setup"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Read a Confluence page, extract its decisions and cite the page version before proposing an update.",
      "detail": "Return the exact title, ID, version and source URL. Before writing, fetch the version again and stop if an editor changed it.",
      "sourceIds": [
        "pages",
        "tools"
      ]
    }
  ],
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Use Atlassian’s hosted Rovo server at https://mcp.atlassian.com/v2/mcp. Discover the Confluence tools and use CQL to narrow a search to one space.",
      "sourceIds": [
        "rovo",
        "setup",
        "tools"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The sources for this task do not establish an interactive MCP App for Confluence Cloud.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "The v2 page API supports a page lookup by ID. OAuth read access uses read:page:confluence. Request the body representation needed for the summary.",
      "sourceIds": [
        "pages"
      ]
    },
    {
      "kind": "cli",
      "status": "unknown",
      "detail": "The sources for this task do not establish a command line interface for Confluence Cloud.",
      "sourceIds": []
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "The sources for this task do not establish a local file workflow for Confluence Cloud.",
      "sourceIds": []
    }
  ],
  "routes": [
    {
      "name": "Find the right wiki page",
      "description": "Use Atlassian’s hosted Rovo server at https://mcp.atlassian.com/v2/mcp. Discover the Confluence tools and use CQL to narrow a search to one space.",
      "feature": "mcp-tools",
      "sourceIds": [
        "rovo",
        "setup",
        "tools"
      ]
    },
    {
      "name": "Read a page by ID",
      "description": "The v2 page API supports a page lookup by ID. OAuth read access uses read:page:confluence. Request the body representation needed for the summary.",
      "feature": "connectors",
      "sourceIds": [
        "pages"
      ]
    }
  ],
  "setup": [
    {
      "actor": "You",
      "title": "Confirm the account",
      "detail": "Select the right cloud site and authorize the assistant with the account that can open the page."
    },
    {
      "actor": "Agent",
      "title": "Find the right wiki page",
      "detail": "Read a Confluence page, extract its decisions and cite the page version before proposing an update."
    },
    {
      "actor": "You + agent",
      "title": "Check the result",
      "detail": "Return the exact title, ID, version and source URL. Before writing, fetch the version again and stop if an editor changed it."
    }
  ],
  "sources": [
    {
      "id": "rovo",
      "title": "Rovo MCP overview",
      "href": "https://developer.atlassian.com/cloud/rovo-mcp/",
      "publisher": "Atlassian",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "setup",
      "title": "Connecting an MCP client",
      "href": "https://developer.atlassian.com/cloud/rovo-mcp/guides/getting-started/",
      "publisher": "Atlassian",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "tools",
      "title": "Supported Rovo MCP tools",
      "href": "https://developer.atlassian.com/cloud/rovo-mcp/guides/supported-tools/",
      "publisher": "Atlassian",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "pages",
      "title": "Confluence Cloud REST v2 – Pages",
      "href": "https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-page/",
      "publisher": "Atlassian",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "claude-task",
      "title": "Atlassian MCP in Claude Marketplace",
      "href": "https://claude.com/marketplace/plugins/atlassian",
      "publisher": "Anthropic",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Confluence Cloud? Find the right wiki page",
  "description": "Read a Confluence page, extract its decisions and cite the page version before proposing an update.",
  "socialTitle": "Can my agent use Confluence Cloud?",
  "socialDescription": "Read a Confluence page, extract its decisions and cite the page version before proposing an update.",
  "llmSummary": "Read a Confluence page, extract its decisions and cite the page version before proposing an update. Grant the client access to the site where the page lives. Space and page permissions still apply. Return the exact title, ID, version and source URL. Before writing, fetch the version again and stop if an editor changed it. See the sourced Claude example for setup and limits.",
  "audience": "People connecting AI assistants to Confluence Cloud and developers checking access requirements.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "confluence",
    "note-taking",
    "mcp",
    "api",
    "claude"
  ],
  "updated": "2027-01-01",
  "published": "2027-01-01",
  "canonicalPath": "/products/confluence",
  "previewImageAlt": "Can My Agent Use guide to Confluence Cloud access and setup.",
  "clientTasks": [
    {
      "client": "claude",
      "question": "Can Claude summarize a Confluence space?",
      "answer": "Yes. The Atlassian integration can search and summarize accessible Confluence pages.",
      "setup": "Add Atlassian MCP in Claude and authorize the account for the work you want to review.",
      "limit": "Name the space and limit the question to pages the connected account can read. Check for conflicting versions.",
      "prompt": "Find the rollout plan in Confluence space [key]. Cite its date and link the pages that mention unresolved launch risks.",
      "sourceIds": [
        "claude-task"
      ]
    }
  ]
}
---

## A title can identify the wrong page

Two teams can each have a page called Roadmap. Give the agent the original link. If all you have is a title, ask for the space, page ID and last version of each candidate before choosing one.

> Read the linked page. Put agreed decisions and unresolved proposals in different lists. Include the source version and draft any correction here.

For an approved edit, the [page API](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-page/) carries version information. Keep the original revision with the proposed edit so another author's work is visible before a write.

## Related guides

Use [Jira](/products/jira) to track the resulting work, or compare [Notion](/products/notion) for a different workspace model.
