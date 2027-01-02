---
{
  "title": "Google Calendar",
  "slug": "google-calendar",
  "vendor": "Google",
  "category": "Calendar & scheduling",
  "categorySlug": "calendar-scheduling",
  "order": 19,
  "homepage": "https://calendar.google.com/",
  "aliases": [
    "Calendar",
    "Google Workspace Calendar",
    "scheduling",
    "meetings",
    "events",
    "gwscli calendar"
  ],
  "summary": "Check free time in Google Calendar before creating an event. Google’s MCP server and CLI support both, with calendar access and approvals.",
  "scope": "Google Calendar access through Google’s generally available MCP server, the official gwscli and the REST API. Individual app connections can expose a smaller set of actions.",
  "bestFor": "Checking availability and managing authorized calendar events.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": false,
    "summary": "An explicitly public calendar can be viewed through its public URL without signing in. Private calendar reads and event changes require the appropriate authorized route.",
    "actions": [
      {
        "name": "View an explicitly public calendar",
        "kind": "browse",
        "accessMethod": "public-web",
        "summary": "Read the event details or free/busy information the owner has chosen to publish.",
        "entrypoint": "Public URL to this calendar, supplied by the calendar owner",
        "inputs": "Public calendar URL and date range",
        "outputs": "Published event details or free/busy information",
        "requirements": "Owner must enable public sharing; organization policy can restrict it. This is public web access, not a credential-free Calendar API claim.",
        "sourceIds": [
          "public-calendar"
        ]
      }
    ],
    "authBoundary": {
      "firstAction": "Reading private calendars or creating, updating or deleting events",
      "detail": "Private reads and authorized event changes need the relevant OAuth grant or configured delegated service-account access. Public view access does not grant editing permission.",
      "sourceIds": [
        "oauth",
        "quickstart"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "human-step",
      "summary": "Create or select the Google account first.",
      "detail": "Google’s account and Calendar help pages document an interactive browser sign-up and sign-in flow. The Calendar API quickstart assumes a Google account with Calendar enabled, so autonomous account creation is not verified here.",
      "sourceIds": [
        "account",
        "calendar-start",
        "quickstart"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Choose the Google account and approve access.",
      "detail": "Authorize the connection to the account holding the data. Managed accounts can require an administrator to allow the app and its scopes. For your own MCP connection, enable the Calendar API and its MCP service, configure OAuth and check support for Google’s approval prompts. For terminal use, Google provides gwscli.",
      "sourceIds": [
        "quickstart",
        "oauth",
        "admin-controls",
        "sharing",
        "mcp",
        "workspace-mcp",
        "workspace-approvals",
        "workspace-cli"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Automated purchase of a Workspace plan is unverified.",
      "detail": "Have the billing owner review subscription access and Cloud usage separately. The CLI uses project quotas. Check the current limits and billing tier before running repeated requests.",
      "sourceIds": [
        "pricing",
        "appointment-schedule",
        "quota",
        "workspace-tiers",
        "workspace-cli"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Read calendars, find gaps and review event details.",
      "detail": "Read calendars, find gaps and review event details. The server also supports creating, changing and deleting events. Preview the start, end, time zone, calendar, guests and any repeat rule together. Editing one occurrence and changing the whole series have different consequences.",
      "sourceIds": [
        "events-list",
        "events-get",
        "events-insert",
        "events-update",
        "events-delete",
        "freebusy",
        "mcp",
        "mcp-tools",
        "mcp-update",
        "mcp-delete",
        "workspace-mcp",
        "workspace-approvals",
        "workspace-cli"
      ]
    }
  ],
  "routes": [
    {
      "name": "Google Calendar API with user OAuth",
      "description": "Build a Google Cloud project and OAuth client, request the smallest Calendar scope, and call the REST API for the selected calendar. A read-only first task can list events or query free/busy before any write scope is requested. Check Google’s February 2027 access rules for external agents before choosing a direct REST integration.",
      "feature": "connectors",
      "sourceIds": [
        "quickstart",
        "scopes",
        "events-list",
        "freebusy",
        "workspace-tiers",
        "workspace-addendum"
      ]
    },
    {
      "name": "Google Calendar MCP",
      "description": "Connect an OAuth-capable MCP client to https://calendarmcp.googleapis.com/mcp/v1. Use a client that handles form elicitation for approval prompts. The limited /mcp/v1self fallback can still require approval.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp",
        "workspace-mcp",
        "workspace-approvals"
      ]
    },
    {
      "name": "Official Google Workspace CLI",
      "description": "Use gwscli from a configured terminal for calendar availability and events. Enable the required project services, authorize the intended account and inspect what is available before allowing changes.",
      "feature": "terminal",
      "sourceIds": [
        "workspace-cli",
        "workspace-approvals"
      ]
    },
    {
      "name": "Community CLI (gws)",
      "description": "The older gws tool is a separate community project. Its commands and configuration differ from Google’s supported gwscli.",
      "feature": "terminal",
      "sourceIds": [
        "workspace-cli",
        "gws-cli"
      ]
    }
  ],
  "setup": [
    {
      "title": "Choose the calendar and task boundary",
      "actor": "You",
      "detail": "Name the intended Google account, calendar ID (usually primary), time zone, and read-only goal. For the first task, ask for the next three events or a bounded free/busy window. Do not include attendees or a write request yet."
    },
    {
      "title": "Choose one connection",
      "actor": "You + agent",
      "detail": "In a connected app, start with its own setup flow. For direct MCP or CLI access, configure a Cloud project, enable the listed Calendar services and set up OAuth."
    },
    {
      "title": "Check how approvals work",
      "actor": "You",
      "detail": "Use an MCP client that can display Google’s approval forms or the interactive gwscli. A saved approval or workspace rule can affect whether you get a prompt."
    },
    {
      "title": "Check organization policy and calendar role",
      "actor": "Admin",
      "detail": "A Workspace security administrator may need to mark a client Trusted, Limited, Specific Google data, or Blocked. Separately check the user’s calendar ACL role: freeBusyReader exposes availability, reader hides private-event details, writerWithoutPrivateAccess can change non-private events, and writer can edit event details."
    },
    {
      "title": "Review and grant the OAuth scopes",
      "actor": "You",
      "detail": "Sign in with the intended account. Review the access requested for this task. A narrow example in chat does not narrow a broad permission grant."
    },
    {
      "title": "Check one result",
      "actor": "Agent",
      "detail": "Request two 30-minute gaps tomorrow in a named time zone on one calendar. Check the hours against the calendar before proceeding. A free slot says nothing about another attendee’s availability unless their calendars were included."
    },
    {
      "title": "Review changes",
      "actor": "You + agent",
      "detail": "Preview the start, end, time zone, calendar, guests and any repeat rule together. Editing one occurrence and changing the whole series have different consequences."
    },
    {
      "title": "Revoke unused access",
      "actor": "You + agent",
      "detail": "Remove the linked app from Google Account settings or revoke the OAuth grant/token. In a Workspace domain, an administrator can revoke or block app access; blocking a restricted service can revoke existing tokens. Revocation prevents further access, but it does not by itself prove that a third-party service deleted data it already copied."
    }
  ],
  "sources": [
    {
      "id": "account",
      "title": "Create a Google Account",
      "href": "https://support.google.com/accounts/answer/27441?hl=en",
      "publisher": "Google Account Help",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "calendar-start",
      "title": "Get started with Google Calendar",
      "href": "https://support.google.com/calendar/answer/2465776?hl=en",
      "publisher": "Google Calendar Help",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "quickstart",
      "title": "Python quickstart",
      "href": "https://developers.google.com/workspace/calendar/api/quickstart/python",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "scopes",
      "title": "Choose Google Calendar API scopes",
      "href": "https://developers.google.com/workspace/calendar/api/auth",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "oauth",
      "title": "Using OAuth 2.0 to Access Google APIs",
      "href": "https://developers.google.com/identity/protocols/oauth2",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "oauth-user-authz",
      "title": "How user authorization works",
      "href": "https://developers.google.com/identity/oauth2/web/guides/how-user-authz-works",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "workspace-mcp",
      "title": "Configure the Google Workspace MCP servers",
      "href": "https://developers.google.com/workspace/guides/configure-mcp-servers",
      "publisher": "Google for Developers",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "service-account",
      "title": "Using OAuth 2.0 for Server to Server Applications",
      "href": "https://developers.google.com/identity/protocols/oauth2/service-account",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-09"
    },
    {
      "id": "audience",
      "title": "Manage App Audience",
      "href": "https://support.google.com/cloud/answer/15549945?hl=en",
      "publisher": "Google Cloud Platform Help",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "admin-controls",
      "title": "Control which apps access Google Workspace data",
      "href": "https://support.google.com/a/answer/7281227?hl=en",
      "publisher": "Google Workspace Admin Help",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "sharing",
      "title": "Calendar sharing",
      "href": "https://developers.google.com/workspace/calendar/api/concepts/sharing",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "mcp",
      "title": "Configure the Calendar MCP server",
      "href": "https://developers.google.com/workspace/calendar/api/guides/configure-mcp-server",
      "publisher": "Google for Developers",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "mcp-tools",
      "title": "MCP Tools Reference: calendarmcp.googleapis.com",
      "href": "https://developers.google.com/workspace/calendar/api/v3/reference/mcp/tools_list/create_event",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "mcp-update",
      "title": "MCP Tools Reference: calendarmcp.googleapis.com — update_event",
      "href": "https://developers.google.com/workspace/calendar/api/v3/reference/mcp/tools_list/update_event",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "mcp-delete",
      "title": "MCP Tools Reference: calendarmcp.googleapis.com — delete_event",
      "href": "https://developers.google.com/workspace/calendar/api/v3/reference/mcp/tools_list/delete_event",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "release-notes",
      "title": "Google Calendar API release notes",
      "href": "https://developers.google.com/workspace/calendar/release-notes",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "events-list",
      "title": "Events: list",
      "href": "https://developers.google.com/workspace/calendar/api/v3/reference/events/list",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "events-get",
      "title": "Events: get",
      "href": "https://developers.google.com/workspace/calendar/api/v3/reference/events/get",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "events-insert",
      "title": "Create events",
      "href": "https://developers.google.com/workspace/calendar/api/guides/create-events",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "events-update",
      "title": "Events: update",
      "href": "https://developers.google.com/workspace/calendar/api/v3/reference/events/update",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "events-delete",
      "title": "Events: delete",
      "href": "https://developers.google.com/workspace/calendar/api/v3/reference/events/delete",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "freebusy",
      "title": "Freebusy: query",
      "href": "https://developers.google.com/workspace/calendar/api/v3/reference/freebusy/query",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "attendees",
      "title": "Invite users to an event",
      "href": "https://developers.google.com/workspace/calendar/api/concepts/inviting-attendees-to-events",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "quota",
      "title": "Usage limits",
      "href": "https://developers.google.com/workspace/calendar/api/guides/quotas",
      "publisher": "Google for Developers",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "revoke",
      "title": "Manage links between your Google Account & apps from other developers",
      "href": "https://support.google.com/accounts/answer/13533235?hl=en",
      "publisher": "Google Account Help",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "pricing",
      "title": "Compare Flexible Pricing Plan Options",
      "href": "https://workspace.google.com/pricing?hl=en",
      "publisher": "Google Workspace",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "appointment-schedule",
      "title": "Create an appointment schedule",
      "href": "https://support.google.com/calendar/answer/10729749?hl=en",
      "publisher": "Google Calendar Help",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "gws-cli",
      "title": "Google Workspace CLI",
      "href": "https://github.com/googleworkspace/cli/tree/a3768d0e82ad83cca2da97724e46bea4ff0e6dbd",
      "publisher": "googleworkspace/cli maintainers",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "gws-context",
      "title": "Google Workspace CLI Context",
      "href": "https://github.com/googleworkspace/cli/blob/a3768d0e82ad83cca2da97724e46bea4ff0e6dbd/CONTEXT.md",
      "publisher": "googleworkspace/cli maintainers",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "gws-calendar-recipe",
      "title": "Find Free Time Across Calendars",
      "href": "https://github.com/googleworkspace/cli/blob/a3768d0e82ad83cca2da97724e46bea4ff0e6dbd/skills/recipe-find-free-time/SKILL.md",
      "publisher": "googleworkspace/cli maintainers",
      "reviewedAt": "2026-09-05"
    },
    {
      "id": "public-calendar",
      "title": "Public calendar links without sign-in",
      "href": "https://support.google.com/calendar/answer/37083?hl=en",
      "publisher": "Google",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "workspace-cli",
      "title": "Google Workspace CLI (gwscli)",
      "href": "https://developers.google.com/workspace/guides/workspace-cli",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "workspace-approvals",
      "title": "How Google handles tool approvals",
      "href": "https://developers.google.com/workspace/guides/mcp-elicitation",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "workspace-tiers",
      "title": "Workspace API and MCP usage tiers and rollout dates",
      "href": "https://developers.google.com/workspace/guides/quota-usage-tiers",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "workspace-addendum",
      "title": "Workspace AI Tools Addendum",
      "href": "https://workspace.google.com/terms/ai-tools/",
      "publisher": "Google",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "chatgpt-task",
      "title": "Google Calendar plugin for ChatGPT",
      "href": "https://chatgpt.com/plugins/google-calendar",
      "publisher": "OpenAI",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "claude-task",
      "title": "Google Workspace connectors in Claude",
      "href": "https://support.claude.com/en/articles/10166901-use-google-workspace-connectors",
      "publisher": "Anthropic",
      "reviewedAt": "2027-01-01"
    },
    {
      "title": "Manage calendar events in Gemini",
      "href": "https://support.google.com/gemini/answer/15305236?hl=en",
      "id": "gemini-gcal",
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
  "seoTitle": "Google Calendar MCP and CLI · Find free time and book events",
  "socialTitle": "Google Calendar MCP and CLI · Find free time and book events",
  "socialDescription": "Check free time in Google Calendar before creating an event. Google’s MCP server and CLI support both, with calendar access and approvals.",
  "description": "Check free time in Google Calendar before creating an event. Google’s MCP server and CLI support both, with calendar access and approvals.",
  "llmSummary": "Check free time in Google Calendar before creating an event. Google’s MCP server and CLI support both, with calendar access and approvals. Read calendars, find gaps and review event details. The server also supports creating, changing and deleting events. Preview the start, end, time zone, calendar, guests and any repeat rule together. Editing one occurrence and changing the whole series have different consequences. The Google Workspace CLI (gwscli) is official. The older gws is community maintained. Check the Workspace AI Tools Addendum for external agent access from February 1, 2027. Documentation review only. See the sourced ChatGPT, Claude and Codex examples for setup and limits.",
  "audience": "People and agents evaluating calendar setup, authorization, scheduling, and event changes.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "google-calendar",
    "calendar",
    "scheduling",
    "products",
    "account-setup",
    "agent-access",
    "oauth",
    "gwscli",
    "mcp",
    "chatgpt",
    "claude",
    "codex"
  ],
  "updated": "2027-01-01",
  "published": "2026-09-05",
  "canonicalPath": "/products/google-calendar",
  "previewImageAlt": "Google Calendar agent access guide covering calendar availability and events.",
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Google lists its Calendar MCP server as generally available at https://calendarmcp.googleapis.com/mcp/v1. Read calendars, find gaps and review event details. The server also supports creating, changing and deleting events.",
      "sourceIds": [
        "mcp",
        "workspace-mcp",
        "workspace-approvals"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The reviewed Google pages establish remote MCP tools and compatible hosts, but do not establish an interactive MCP Apps interface or a Google Calendar app-rendering contract. Do not infer MCP Apps support from MCP support.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "Google’s Calendar API v3 provides documented REST methods for listing and retrieving events, querying free/busy, and creating, updating, or deleting events. OAuth scopes and the authenticated user’s calendar role determine the effective boundary. Check the February 2027 requirements for external AI tools.",
      "sourceIds": [
        "scopes",
        "events-list",
        "events-get",
        "events-insert",
        "events-update",
        "events-delete",
        "freebusy",
        "sharing",
        "workspace-tiers",
        "workspace-addendum"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "Google’s official gwscli supports calendar availability and events. The similarly named gws is maintained separately by the community.",
      "sourceIds": [
        "workspace-cli",
        "gws-cli"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "No reviewed first-party Google source establishes a local-file workspace for operating Calendar data. A CLI’s local credential file or local installation is not evidence that an agent can use arbitrary calendar files offline.",
      "sourceIds": []
    }
  ],
  "clientTasks": [
    {
      "client": "chatgpt",
      "question": "Can ChatGPT find a free meeting slot?",
      "answer": "Yes. The Google Calendar plugin can check availability and manage events.",
      "setup": "Connect Calendar and specify the calendar, working hours, date and time zone.",
      "limit": "Checking your calendar alone cannot establish another person’s availability. Confirm guests and time zone before sending an invite.",
      "prompt": "Find three 30-minute gaps on my work calendar next Thursday between 10 am and 4 pm in [time zone]. Do not create events.",
      "sourceIds": [
        "chatgpt-task"
      ]
    },
    {
      "client": "claude",
      "question": "Can Claude check my Google Calendar?",
      "answer": "Yes. It can read available calendars and events and help manage invitations.",
      "setup": "Connect Google Calendar in Claude and sign in with the right account. An organization owner may need to enable the connector.",
      "limit": "Connected calendars can include shared events. Name the calendars you want checked and confirm time zones before any changes.",
      "prompt": "List the gaps of at least 45 minutes on [calendar] tomorrow in [time zone]. Keep my events unchanged.",
      "sourceIds": [
        "claude-task"
      ]
    },
    {
      "client": "codex",
      "question": "Can Codex use Google Calendar from the terminal?",
      "answer": "Yes. Google’s official Workspace CLI supports Codex and includes commands for calendar availability and events.",
      "setup": "Set up gwscli, authorize the intended Google account and install its agent skills where Codex runs.",
      "limit": "The terminal needs access to the configured CLI. Confirm the active account and allow for interactive prompts before any write.",
      "prompt": "Use gwscli to check [calendar] for open times next Monday morning in [time zone]. Leave events unchanged.",
      "sourceIds": [
        "workspace-cli"
      ]
    },
    {
      "client": "gemini",
      "question": "Can Gemini check a shared Google Calendar?",
      "answer": "Yes. Gemini can look up events and work with secondary or shared calendars when your account has access.",
      "setup": "Connect Google Workspace, enable activity and name the calendar, date range and time zone.",
      "limit": "Check the selected calendar before allowing an edit. Undoing an event change may leave guests with a notification that has already been sent.",
      "prompt": "In Google Calendar, check [calendar] on [date] in [time zone]. Give me two free half-hour windows. Do not create an event.",
      "sourceIds": [
        "gemini-gcal",
        "gemini-ws"
      ]
    }
  ]
}
---

## A first check in Google Calendar

Request two 30-minute gaps tomorrow in a named time zone on one calendar. Check the hours against the calendar before proceeding. A free slot says nothing about another attendee’s availability unless their calendars were included.

Preview the start, end, time zone, calendar, guests and any repeat rule together. Editing one occurrence and changing the whole series have different consequences.

## Which connection should I choose?

For a chat, use the client instructions above. For an agent you configure yourself, Google’s [Calendar MCP server](https://developers.google.com/workspace/calendar/api/guides/configure-mcp-server) is generally available. Read calendars, find gaps and review event details. The server also supports creating, changing and deleting events.

For a terminal, start with [Google’s official gwscli](https://developers.google.com/workspace/guides/workspace-cli). If a setup guide says `gws`, it refers to a different CLI. Check the account and enabled commands before relying on an unattended run.

### When will Google ask for approval?

With a personal Google account, authorized reads can run without another confirmation. Some private changes can also run immediately. Shared changes and sends can trigger prompts, and managed accounts follow organization policy. See [Google’s approval rules](https://developers.google.com/workspace/guides/mcp-elicitation).

### What changes on February 1, 2027?

Google’s [published timeline](https://developers.google.com/workspace/guides/quota-usage-tiers) calls for external AI tools accessing Workspace data to use Google’s MCP servers or its official CLI from that date. The [addendum](https://workspace.google.com/terms/ai-tools/) describes an exception for qualifying internal tools certified by a Workspace administrator. Review which route applies before building on REST.

## Account to first useful task

Google’s browser help describes signing in to Calendar with a Google Account, and its Calendar API quickstart requires a Google Cloud project plus a Google account with Calendar enabled. That is an account prerequisite, not proof that an agent can create an account. Treat signup, email or phone verification, recovery setup, and any Workspace domain purchase as human work. [Create a Google Account](https://support.google.com/accounts/answer/27441?hl=en); [Get started with Google Calendar](https://support.google.com/calendar/answer/2465776?hl=en); [Python quickstart](https://developers.google.com/workspace/calendar/api/quickstart/python).

For an API integration, enable the Calendar API in a Cloud project, configure the OAuth consent screen, create a client, and send the person through Google’s authorization screen. Google’s quickstart calls its simplified flow appropriate for testing and recommends the full authorization guidance for production. OAuth provides the access token and, when the application asks for offline access, a refresh token; the person chooses the account and accepts the requested scopes. [Python quickstart](https://developers.google.com/workspace/calendar/api/quickstart/python); [Using OAuth 2.0](https://developers.google.com/identity/protocols/oauth2).

The scope is the real data boundary. For a read-only task on calendars the user owns, `https://www.googleapis.com/auth/calendar.events.owned.readonly` is narrower than the broad Calendar scope. `https://www.googleapis.com/auth/calendar.freebusy` is suitable for availability-only queries. `calendar.events.readonly` reads events across accessible calendars, while `calendar.events.owned` permits creating, changing, and deleting events on calendars the user owns. The broad `calendar` scope includes sharing and permanent deletion across accessible calendars. [Choose Google Calendar API scopes](https://developers.google.com/workspace/calendar/api/auth).

The prompt supplies another boundary, but it is an application rule. Asking an agent to “look at one meeting” does not turn a mailbox-wide or calendar-wide OAuth grant into a one-event token. A host should enforce the smaller task in its tool arguments and display the actual granted scopes. A person can review or remove a linked app from Google Account settings; removal stops future access, while data already copied by the app may require a separate deletion request. [Manage links between your Google Account & apps from other developers](https://support.google.com/accounts/answer/13533235?hl=en); [How user authorization works](https://developers.google.com/identity/oauth2/web/guides/how-user-authz-works).

## API actions and human handoffs

The REST API’s `events.list` returns events for a specified calendar, supports time bounds, free-text search, pagination, and the calendar’s time zone. `events.get` retrieves one event by Calendar event ID. For a first task, use `calendarId=primary`, a short `timeMin`/`timeMax` window, `singleEvents=true` when recurring instances need expansion, and a small `maxResults`; treat a non-empty `nextPageToken` as evidence that the page is incomplete. [Events: list](https://developers.google.com/workspace/calendar/api/v3/reference/events/list); [Events: get](https://developers.google.com/workspace/calendar/api/v3/reference/events/get).

Creating an event uses `events.insert` on a calendar where the authenticated user has write access. Start and end are required. Adding attendee email addresses makes the event appear on attendees’ primary calendars according to their invitation settings, and `sendUpdates=all` or `externalOnly` can send notifications. This is why the first task avoids external invitations. [Create events](https://developers.google.com/workspace/calendar/api/guides/create-events); [Invite users to an event](https://developers.google.com/workspace/calendar/api/concepts/inviting-attendees-to-events).

Updating is a full resource replacement, so a safe client should `get` the event, preserve fields it did not intend to change, and use an ETag-aware update. The update can notify guests about changes. Deleting requires a write scope and can also notify guests through `sendUpdates`; an apparently successful empty response means the API accepted the deletion, so a client should fetch or list again where the route permits to verify the resulting state. [Events: update](https://developers.google.com/workspace/calendar/api/v3/reference/events/update); [Events: delete](https://developers.google.com/workspace/calendar/api/v3/reference/events/delete).

Calendar ACLs add a second boundary after OAuth. `freeBusyReader` exposes free/busy only; `reader` hides private event details; `writerWithoutPrivateAccess` can read and write non-private events while private events remain busy blocks; `writer` can read and write event details and ACLs. A token with a write-capable scope cannot bypass a calendar role or a Workspace policy. [Calendar sharing](https://developers.google.com/workspace/calendar/api/concepts/sharing).

## OAuth, admin, and operational limits

An OAuth app in Testing is limited to up to 100 listed test users. Test-user authorizations expire seven days after consent, and an offline refresh token received by that client also expires; the basic identity-only exception does not cover Calendar data scopes. In Production, sensitive-scope verification may still be required, and Workspace administrators or account protections can block access. [Manage App Audience](https://support.google.com/cloud/answer/15549945?hl=en); [Choose Google Calendar API scopes](https://developers.google.com/workspace/calendar/api/auth).

Workspace administrators can inspect an app’s client ID, requested scopes, ownership, and verification status, then set access to Trusted, Limited, Specific Google data, or Blocked. Restricting a service can stop untrusted apps and revoke existing tokens. The admin action requires the relevant security privilege, so an agent cannot infer approval from a user’s successful OAuth screen. [Control which apps access Google Workspace data](https://support.google.com/a/answer/7281227?hl=en).

## Related Google Workspace guides

[Gmail](/products/gmail) · [Google Docs](/products/google-docs) · [Google Drive](/products/google-drive) · [Google Sheets](/products/google-sheets) · [Google Slides](/products/google-slides)
