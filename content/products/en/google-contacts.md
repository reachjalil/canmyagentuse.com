---
{
  "title": "Google Contacts",
  "slug": "google-contacts",
  "vendor": "Google",
  "category": "CRM & sales",
  "categorySlug": "crm",
  "order": 59,
  "homepage": "https://contacts.google.com/",
  "aliases": [
    "People API",
    "Google People",
    "Google Workspace directory",
    "Contacts MCP",
    "Address book",
    "gwscli people"
  ],
  "summary": "Find a saved Google contact by name and check which entry matches. Workspace directory search uses separate access. Authorize the Google account that holds the contacts. Personal contacts and an organization’s directory have separate read scopes.",
  "scope": "Google’s People API MCP server, REST API and gwscli, plus the named client connections. The review covers documented behavior without access to a private account.",
  "bestFor": "Distinguishing two people with similar names before preparing an invitation.",
  "unauthenticated": {
    "usefulWithoutAccount": false,
    "publicApiWithoutCredentials": false,
    "summary": "A personal address book requires authorized access to the relevant Google account.",
    "actions": [],
    "authBoundary": {
      "firstAction": "Searching a saved contact",
      "detail": "Authorize the Google account that holds the contacts. Personal contacts and an organization’s directory have separate read scopes.",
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
      "detail": "Authorize the Google account that holds the contacts. Personal contacts and an organization’s directory have separate read scopes. Account creation is outside this workflow.",
      "sourceIds": [
        "mcp",
        "setup"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Choose the account and grant read access to contacts.",
      "detail": "Authorize the Google account that holds the contacts. Personal contacts and an organization’s directory have separate read scopes.",
      "sourceIds": [
        "mcp",
        "setup"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Automated checkout is unverified.",
      "detail": "Using People API does not establish permission to purchase a Workspace plan.",
      "sourceIds": [
        "setup"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Find a saved Google contact by name and check which entry matches. Workspace directory search uses separate access.",
      "detail": "Confirm the name and organization before using an address. If two records match, let the person choosing the recipient decide which one to use.",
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
      "detail": "Find saved contacts and look up profiles at https://people.googleapis.com/mcp/v1. Google’s published MCP tool list covers lookups. This review does not establish an MCP action to update a contact.",
      "sourceIds": [
        "mcp",
        "tools",
        "setup"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The sources for this task do not establish an interactive MCP App for Google Contacts.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "The People API searches the authenticated user’s contacts using prefixes. Its REST method requires a field mask for the returned contact data.",
      "sourceIds": [
        "api"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "Google’s gwscli can find saved contacts and look up people in an organization. Directory lookup needs a Google Workspace account.",
      "sourceIds": [
        "cli"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "The sources for this task do not establish a local file workflow for Google Contacts.",
      "sourceIds": []
    }
  ],
  "routes": [
    {
      "name": "People API MCP",
      "description": "Find saved contacts and look up profiles at https://people.googleapis.com/mcp/v1. Google’s published MCP tool list covers lookups. This review does not establish an MCP action to update a contact.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp",
        "tools",
        "setup"
      ]
    },
    {
      "name": "People API REST API",
      "description": "The People API searches the authenticated user’s contacts using prefixes. Its REST method requires a field mask for the returned contact data.",
      "feature": "connectors",
      "sourceIds": [
        "api"
      ]
    },
    {
      "name": "Google Workspace CLI",
      "description": "Google’s gwscli can find saved contacts and look up people in an organization. Directory lookup needs a Google Workspace account.",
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
      "detail": "Choose the account and grant read access to contacts."
    },
    {
      "actor": "Agent",
      "title": "Look up a saved contact",
      "detail": "Find a saved Google contact by name and check which entry matches. Workspace directory search uses separate access."
    },
    {
      "actor": "You + agent",
      "title": "Check the result",
      "detail": "Confirm the name and organization before using an address. If two records match, let the person choosing the recipient decide which one to use."
    }
  ],
  "sources": [
    {
      "id": "mcp",
      "title": "Configure the People API MCP server",
      "href": "https://developers.google.com/people/v1/configure-mcp-server",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "tools",
      "title": "Google Contacts MCP tools",
      "href": "https://developers.google.com/people/api/mcp",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "api",
      "title": "Search saved contacts with the People API",
      "href": "https://developers.google.com/people/api/rest/v1/people/searchContacts",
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
      "id": "contacts-access",
      "publisher": "OpenAI",
      "title": "Google Contacts read scopes in ChatGPT",
      "href": "https://help.openai.com/en/articles/10408842-google-app-data-controls-faq",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "accounts",
      "publisher": "OpenAI",
      "title": "ChatGPT release notes for multiple Google accounts",
      "href": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
      "reviewedAt": "2027-01-01"
    },
    {
      "title": "Manage contacts in Gemini Apps",
      "href": "https://support.google.com/gemini/answer/17100956",
      "id": "gemini-contacts",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    },
    {
      "title": "Connected app availability and requirements",
      "href": "https://support.google.com/gemini/table/17434654?hl=en",
      "id": "gemini-eligibility",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Can AI search Google Contacts? People API and MCP access",
  "description": "Look up saved contacts in ChatGPT or Claude. Compare Google’s People MCP server, REST API and CLI and see when a Workspace directory needs separate access.",
  "socialTitle": "Can AI search Google Contacts? People API and MCP access",
  "socialDescription": "Find a saved Google contact by name and check which entry matches. Workspace directory search uses separate access.",
  "llmSummary": "Find a saved Google contact by name and check which entry matches. Workspace directory search uses separate access. Authorize the Google account that holds the contacts. Personal contacts and an organization’s directory have separate read scopes. Confirm the name and organization before using an address. If two records match, let the person choosing the recipient decide which one to use.",
  "audience": "People connecting AI assistants to Google Contacts and developers checking access requirements.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "google-contacts",
    "crm",
    "mcp",
    "api",
    "cli"
  ],
  "updated": "2027-01-01",
  "published": "2027-01-01",
  "canonicalPath": "/products/google-contacts",
  "previewImageAlt": "Can My Agent Use guide to Google Contacts access and setup.",
  "clientTasks": [
    {
      "client": "claude",
      "question": "Can Claude find someone in Google Contacts?",
      "answer": "Yes. Connect Google’s People API MCP server in Claude to look up a contact or profile.",
      "setup": "Use the People API MCP endpoint and a Google OAuth client in Claude’s connector settings. Google’s walkthrough covers Pro, Max, Team and Enterprise.",
      "limit": "Directory access is separate from saved contacts. Check which account is connected and ask for only the fields you need.",
      "prompt": "Find saved contacts starting with [name]. If there are several, show only their names and organizations and ask me to choose. Do not message anyone.",
      "sourceIds": [
        "mcp",
        "tools",
        "setup",
        "claude"
      ]
    },
    {
      "client": "chatgpt",
      "question": "Can ChatGPT read my Google Contacts?",
      "answer": "ChatGPT offers a Google Contacts connection with read-only access to saved and other contacts.",
      "setup": "Choose Google Contacts in ChatGPT and authorize the Google account you want to search. If you have multiple connections, name the account.",
      "limit": "These read scopes do not authorize edits, sending a message or searching your organization’s entire directory.",
      "prompt": "Search my connected Google Contacts for [name] in my work account. Tell me how many matches there are before sharing any contact details.",
      "sourceIds": [
        "contacts-access",
        "accounts"
      ]
    },
    {
      "client": "gemini",
      "question": "Can Gemini search contacts saved in my Google account?",
      "answer": "Yes, through the Contacts connection for eligible personal accounts. Results can also include contacts from signed-in devices.",
      "setup": "Use Gemini on web or mobile with activity on. Google requires a personal Google Account, age 18 or older and eligibility for Personal Intelligence.",
      "limit": "Google currently excludes the EEA, Nigeria, Switzerland and the UK from this connection. Workspace directory searches are a different route.",
      "prompt": "Look in Contacts for [name]. Tell me the number of matches and the organizations listed. Do not edit records or contact anyone.",
      "sourceIds": [
        "gemini-contacts",
        "gemini-eligibility"
      ]
    }
  ]
}
---

## Why does a colleague appear in the directory but not in my contacts?

A personal contact is a record saved under the connected Google account. A directory result comes from your organization. The People API exposes these separately. Pick the source you need and request only the fields that help distinguish the person.

## Why can the REST search miss a new record?

Google recommends an empty warm-up query to refresh the contact cache before a search. The method matches prefixes, so try the beginning of a name or address. This is guidance for the REST method. A chat connector may handle those details internally.

## Related guides

After confirming the recipient, check the rules for [Gmail](/products/gmail) or an invitation in [Google Calendar](/products/google-calendar).
