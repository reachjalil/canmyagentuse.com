---
title: Connectors
description: "Compare built-in app connections, remote MCP connectors and local extensions in ChatGPT and Claude. See who can add a connection and which account grants access."
slug: connectors
locale: en
seoTitle: "AI connectors for ChatGPT and Claude — access and limits"
socialTitle: Connectors
socialDescription: "Compare built-in app connections, remote MCP connectors and local extensions in ChatGPT and Claude. See who can add a connection and which account grants access."
llmSummary: "A connector lets an agent use another service through an authorized account. Check whether you need a built-in app, a remote server or a local extension."
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: feature
status: published
tags:
  - tools
updated: 2027-01-02
published: 2026-08-28
category: tools
summary: "A connector lets an agent use another service through an authorized account. Check whether you need a built-in app, a remote server or a local extension."
specLabel: Common product term
highlight: false
notes:
  - id: 94
    text: "Devin CLI · Reviewed 2027-01-02. A project can share MCP configuration while a local override keeps individual settings on the computer."
  - id: 93
    text: "Devin Local in Devin Desktop · Reviewed 2027-01-02. A project can share MCP configuration while a local override keeps individual settings on the computer."
  - id: 92
    text: "Replit Agent · Reviewed 2027-01-02. Replit lets users sign in to a listed MCP server or add a custom server. Review the requested access when adding the service."
  - id: 91
    text: "Devin web · Reviewed 2027-01-02. Devin’s Customize page supports service plugins and custom MCP connections. A personal sign-in and an organization connection can use different identities."
  - id: 90
    text: "Perplexity web · Reviewed 2027-01-02. Perplexity supports selected file attachments from connected services and remote tools added through Plugins. Choose the workflow that matches the task."
  - id: 89
    text: "ChatGPT desktop · Reviewed 2027-01-02. A plugin in ChatGPT desktop can connect one or more apps. Choose the correct service account before asking for a document or action."
  - id: 88
    text: "GitHub Copilot cloud agent · Reviewed 2027-01-02. GitHub-verified service connectors can supply context to a session running in a cloud sandbox."
  - id: 87
    text: "Microsoft Copilot (personal) · Reviewed 2027-01-02. On Copilot.com, open the plus menu and choose Use connectors. Enable a service for the conversation. Copilot can then retrieve relevant information from authorized accounts."
  - id: 86
    text: "Gemini web · Reviewed 2027-01-01. Gemini can connect to Gmail, Drive, Tasks and other Google services. Custom MCP connections use a different setup."
  - id: 85
    text: "Claude desktop · Reviewed 2027-01-01. The desktop app offers two connection paths, local extensions and cloud-hosted remote connectors."
  - id: 84
    text: "Claude web · Reviewed 2027-01-01. Claude web connects to remote MCP services from Anthropic’s cloud. An organizational tunnel can make a private service available."
  - id: 83
    text: "ChatGPT web · Reviewed 2027-01-01. ChatGPT web can connect to an MCP-backed app or plugin and use authorized tools in a conversation."
  - id: 82
    text: "Evidence checked 2026-09-01: Vibe Work can connect to Mistral's featured and custom third-party MCP services. An administrator adds the connector, while each user can choose per-function approval or pre-authorization; Mistral warns that it does not control third-party MCP servers."
  - id: 81
    text: "Evidence checked 2026-08-29: OpenWork Desktop connects authorized external services through local or organization-provided MCP connections and bundles a Google Workspace connector for Gmail, Calendar, Drive, and Chat actions."
  - id: 8
    text: "Evidence checked 2026-08-29: the current desktop product connects to authorized external APIs, databases, issue trackers, and services through local or remote MCP servers with documented authentication and organization controls."
  - id: 7
    text: "Evidence checked 2026-08-29: Amp documents preconfigured and custom hosted MCP connections for the TUI, with Streamable HTTP, OAuth or bearer-token authentication, and personal or workspace configuration."
  - id: 1
    text: "Evidence checked 2026-08-28: xAI documents a Grok connector catalog for services such as Box, GitHub, Notion, and Vercel, plus custom remote MCP connectors for publicly reachable servers."
  - id: 2
    text: "Evidence checked 2026-08-28: Grok Bot installs supported connectors from Settings → Plugins, authenticates them in the browser when required, and makes installed connectors available account-wide; organization policy can require, restrict, or disable them."
  - id: 3
    text: "Evidence checked 2026-08-28: OpenAI documents plugin connectors on ChatGPT web and desktop, plus direct MCP support in the ChatGPT desktop app and Codex CLI."
  - id: 4
    text: "Evidence checked 2026-08-28: Anthropic documents remote connectors across Claude web, Claude Desktop, and Claude Code, with separate local desktop extensions for Claude Desktop and Claude Code."
  - id: 5
    text: "Evidence checked 2026-08-28: Cursor, Gemini CLI, VS Code Copilot, GitHub Copilot CLI, Cline, Continue, OpenCode, Zed Agent, and Warp each document MCP-based external tools or data sources on their local agent surfaces."
  - id: 6
    text: "Evidence checked 2026-08-28: Gemini Apps documents Connected Apps on the web, while Devin and Replit Agent document hosted MCP catalogs and custom connector configuration."
  - id: 60
    text: "Evidence checked 2026-08-29: Preview Copilot Tasks can use user-authorized email or cloud-storage connectors and lets users link or unlink them, but the reviewed page does not enumerate a stable complete connector catalog."
issues: []
resources:
  - id: review-dlclic-2027-01
    title: "Cognition — Devin CLI MCP configuration"
    href: "https://docs.devin.ai/cli/extensibility/mcp/configuration"
    kind: docs
    publisher: "Cognition"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Transport selection, scope and OAuth"
  - id: review-dlcustom-2027-01
    title: "Cognition — Devin Local customizations"
    href: "https://docs.devin.ai/desktop/devin-local/customizations"
    kind: docs
    publisher: "Cognition"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Shared harness, rules, skills, plugins, MCP installation and permissions"
  - id: review-rhmcp-2027-01
    title: "Replit — Connect Replit to MCP servers"
    href: "https://docs.replit.com/build/connect-via-mcp"
    kind: docs
    publisher: "Replit"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Listed services, authorization and custom servers"
  - id: review-dhmcp-2027-01
    title: "Cognition — Devin MCP servers and plugin marketplace"
    href: "https://docs.devin.ai/work-with-devin/mcp"
    kind: docs
    publisher: "Cognition"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Customize, OAuth and supported transports"
  - id: review-phremote-2027-01
    title: "Perplexity — Custom remote connectors"
    href: "https://www.perplexity.ai/help-center/en/articles/13915507-adding-custom-remote-connectors"
    kind: docs
    publisher: "Perplexity"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Account and organization setup, authorization and adding a plugin"
  - id: review-phfiles-2027-01
    title: "Perplexity — File connectors on Perplexity Pro"
    href: "https://www.perplexity.ai/help-center/en/articles/11185411-faq-file-app-connectors-for-pro-subscribers"
    kind: docs
    publisher: "Perplexity"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Selecting files and refreshing attachments"
  - id: review-ohdir-2027-01
    title: "OpenAI — Find and connect ChatGPT plugins"
    href: "https://help.openai.com/en/articles/20001256-plugins-in-chatgpt"
    kind: docs
    publisher: "OpenAI"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Directory, workspace permissions and connected apps"
  - id: review-gccsession-2027-01
    title: "GitHub — Use Copilot in the cloud on GitHub.com"
    href: "https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-on-github"
    kind: docs
    publisher: "GitHub"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Session settings, tool permissions, model selection and pull requests"
  - id: review-gccclient-2027-01
    title: "GitHub — Model Context Protocol for GitHub Copilot"
    href: "https://docs.github.com/en/copilot/concepts/customizations/mcp"
    kind: docs
    publisher: "GitHub"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "MCP in Copilot cloud sandboxes and GitHub Actions sessions"
  - id: review-mspjoin-2027-01
    title: "Microsoft — Connect services to personal Microsoft Copilot"
    href: "https://support.microsoft.com/en-us/microsoft-copilot/connecting-microsoft-copilot-to-other-services"
    kind: docs
    publisher: "Microsoft"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "How to enable or disable Copilot connectors and how Copilot connects"
  - id: review-gmc-2027-01
    title: "Google — Custom connected apps in Gemini"
    href: "https://support.google.com/gemini/answer/17209137?hl=en"
    kind: docs
    publisher: "Google"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Availability, personal account, adding a server URL and registration"
  - id: review-gmwork-2027-01
    title: "Google — Gemini for work or school accounts"
    href: "https://support.google.com/gemini/answer/14959807?hl=en"
    kind: docs
    publisher: "Google"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Workspace editions, admin settings and Chat access"
  - id: review-gmws-2027-01
    title: "Google — Google Workspace in Gemini Apps"
    href: "https://support.google.com/gemini/answer/15229592?hl=en"
    kind: docs
    publisher: "Google"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Gmail, Drive, Calendar and other connections"
  - id: review-cld-2027-01
    title: "Anthropic — Local MCP servers on Claude Desktop"
    href: "https://support.claude.com/en/articles/10949351-getting-started-with-local-mcp-servers-on-claude-desktop"
    kind: docs
    publisher: "Anthropic"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Desktop extensions and managed access"
  - id: review-clm-2027-01
    title: "Anthropic — Remote MCP connectors"
    href: "https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp"
    kind: docs
    publisher: "Anthropic"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Availability, free plan limit and organization permissions"
  - id: review-opm-2027-01
    title: "OpenAI — Custom MCP servers in ChatGPT"
    href: "https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt"
    kind: docs
    publisher: "OpenAI"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Availability, creation permissions, plugin setup and tool discovery"
  - id: mistral-vibe-work-mcp-connectors
    title: "Mistral Docs — MCP Connectors"
    href: https://docs.mistral.ai/vibe/work/web/connectors/mcp-connectors
    kind: docs
    publisher: Mistral AI
    evidenceType: documented
    reviewedAt: 2026-09-01
    locator: "MCP Connectors; Browsing the directory; Configuring a custom Connector; Per-function permissions"
  - id: openwork-v01839-connectors-doc
    title: "OpenWork v0.18.39 — connectors, skills, and plugins"
    href: "https://github.com/different-ai/openwork/blob/63625a4be566256370eebb84ad91b020a0f6cf06/packages/docs/start-here/do-work-with-it/skills-plugins-and-mcp.mdx#L6-L24"
    kind: docs
    publisher: OpenWork
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Choose the right unit and Connect the system first, lines 6–24"
  - id: openwork-v01839-google-workspace
    title: "OpenWork v0.18.39 — Google Workspace desktop extension"
    href: "https://github.com/different-ai/openwork/blob/63625a4be566256370eebb84ad91b020a0f6cf06/apps/server/src/extensions/google-workspace.ts#L11-L46"
    kind: docs
    publisher: OpenWork
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "OAuth scopes and optional features at lines 11–46; Calendar, Gmail, Drive, and Chat actions begin at lines 54–240"
  - id: xai-grok-connectors
    title: xAI — Grok connectors
    href: https://docs.grok.com/grok/connectors
    kind: docs
    publisher: xAI
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: xai-grok-bot-computer-apps
    title: xAI — Grok Bot computer and apps
    href: https://docs.grok.com/grok-bot/computer-and-apps
    kind: docs
    publisher: xAI
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Connect an app
  - id: openai-codex-mcp
    title: OpenAI — Model Context Protocol
    href: https://learn.chatgpt.com/docs/extend/mcp
    kind: docs
    publisher: OpenAI
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Supported surfaces; Connect Codex to an MCP server
  - id: anthropic-connectors-surfaces
    title: Anthropic — When to use desktop and web connectors
    href: https://support.claude.com/en/articles/11725091-when-to-use-desktop-and-web-connectors
    kind: docs
    publisher: Anthropic
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: cursor-mcp
    title: Cursor — Model Context Protocol
    href: https://docs.cursor.com/context/model-context-protocol
    kind: docs
    publisher: Cursor
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: google-gemini-cli-mcp
    title: Google — MCP servers with Gemini CLI
    href: https://geminicli.com/docs/tools/mcp-server/
    kind: docs
    publisher: Google
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: google-gemini-connected-apps
    title: Google — Use apps connected to Gemini
    href: https://support.google.com/gemini/answer/14959807?co=GENIE.Platform%3DDesktop&hl=en
    kind: docs
    publisher: Google
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: microsoft-vscode-mcp
    title: Microsoft — Add and manage MCP servers in VS Code
    href: https://code.visualstudio.com/docs/agent-customization/mcp-servers
    kind: docs
    publisher: Microsoft
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: github-copilot-cli-mcp
    title: GitHub — Add MCP servers for Copilot CLI
    href: https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers
    kind: docs
    publisher: GitHub
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: cline-mcp
    title: Cline — MCP overview
    href: https://docs.cline.bot/mcp/mcp-overview
    kind: docs
    publisher: Cline
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: continue-mcp
    title: Continue — MCP servers
    href: https://docs.continue.dev/customize/mcp-tools
    kind: docs
    publisher: Continue
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: opencode-mcp
    title: OpenCode — MCP servers
    href: https://opencode.ai/docs/mcp-servers/
    kind: docs
    publisher: OpenCode
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: zed-mcp
    title: Zed — Model Context Protocol
    href: https://zed.dev/docs/ai/mcp
    kind: docs
    publisher: Zed
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: warp-mcp
    title: Warp — MCP servers
    href: https://docs.warp.dev/agents/cli/oz-cli/mcp-servers/
    kind: docs
    publisher: Warp
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: amp-mcp-connections
    title: Amp — MCP in Orbs
    href: https://ampcode.com/news/mcp-in-orbs
    kind: docs
    publisher: Amp
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Hosted MCP connections, supported surfaces, authentication, and scopes"
  - id: cognition-desktop-local-mcp
    title: Cognition — MCP Overview
    href: https://docs.devin.ai/cli/extensibility/mcp/overview
    kind: docs
    publisher: Cognition
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "How It Works; Quick Example; Authentication"
  - id: cognition-desktop-mcp-config
    title: Cognition — MCP Configuration
    href: https://docs.devin.ai/cli/extensibility/mcp/configuration
    kind: docs
    publisher: Cognition
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Examples; Authentication; organization restrictions"
  - id: microsoft-copilot-tasks
    title: "Microsoft — Using Copilot Tasks"
    href: https://support.microsoft.com/en-us/microsoft-copilot/using-copilot-tasks
    kind: docs
    publisher: Microsoft
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "How Tasks works; What data Tasks uses — Connectors"
support:
  - harness: devin-cli
    versions:
      - track: current
        status: yes
        noteIds: [94]
        target:
          kind: dated-documentation
          revision: "Devin CLI MCP configuration"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "New servers default to .devin/mcp_config.local.json. Project scope writes .devin/mcp_config.json."
        evidence:
          - resourceId: review-dlclic-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: replit-agent
    versions:
      - track: current
        status: yes
        noteIds: [92]
        target:
          kind: dated-documentation
          revision: "Connect Replit to MCP servers"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: policy
            value: "Workspace configuration and permissions determine whether custom or personal servers appear."
        evidence:
          - resourceId: review-rhmcp-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: devin-web
    versions:
      - track: current
        status: yes
        noteIds: [91]
        target:
          kind: dated-documentation
          revision: "Devin MCP servers and plugin marketplace"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: policy
            value: "Check the access scope before authorizing a service. Organization connections can be used across members’ sessions."
        evidence:
          - resourceId: review-dhmcp-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: perplexity-web
    versions:
      - track: current
        status: yes
        noteIds: [90]
        target:
          kind: dated-documentation
          revision: "File connectors on Perplexity Pro"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: plan
            value: "Perplexity Pro users must upload a file again after editing the original. A remote connector follows its own authorization rules."
        evidence:
          - resourceId: review-phfiles-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-phremote-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: chatgpt-desktop
    versions:
      - track: current
        status: yes
        noteIds: [89]
        target:
          kind: dated-documentation
          revision: "Find and connect ChatGPT plugins"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: "An installed plugin and an authorized account are distinct. The workspace and provider both control access."
        evidence:
          - resourceId: review-ohdir-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: github-copilot-cloud
    versions:
      - track: current
        status: partial
        noteIds: [88]
        target:
          kind: dated-documentation
          revision: "Model Context Protocol for GitHub Copilot"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: "These connectors are unavailable in sessions running on GitHub Actions. Repository-configured MCP tools follow their own setup rules."
        evidence:
          - resourceId: review-gccclient-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-gccsession-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: claude-desktop
    versions:
      - track: current
        status: yes
        noteIds: [85]
        target:
          kind: dated-documentation
          revision: "Local MCP servers on Claude Desktop"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Choose the connection path that can reach the service. An extension’s local access does not extend to a cloud connector."
        evidence:
          - resourceId: review-cld-2027-01
            type: documented
            observedAt: 2027-01-01
          - resourceId: review-clm-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: claude-web
    versions:
      - track: current
        status: yes
        noteIds: [84]
        target:
          kind: dated-documentation
          revision: "Remote MCP connectors"
          observedAt: 2027-01-01
        environmentProfile: hosted-default
        qualifiers:
          - type: plan
            value: "Free allows one custom connector. Teams can restrict which connectors members can use."
        evidence:
          - resourceId: review-clm-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: chatgpt-web
    versions:
      - track: current
        status: yes
        noteIds: [83]
        target:
          kind: dated-documentation
          revision: "Custom MCP servers in ChatGPT"
          observedAt: 2027-01-01
        environmentProfile: hosted-default
        qualifiers:
          - type: policy
            value: "Directory access and permission to create a custom plugin are separate. Check your workspace’s plugin policy."
        evidence:
          - resourceId: review-opm-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: le-chat
    versions:
      - track: current
        status: yes
        noteIds: [82]
        target:
          kind: hosted-observation
          revision: 2026-09-01 Vibe Work MCP Connector documentation observation
          observedAt: 2026-09-01
        environmentProfile: hosted-default
        qualifiers:
          - type: transport
            value: Vibe Work supports directory-provided and custom remotely hosted MCP servers, with no-auth, bearer or Basic authorization, or OAuth 2.1 paths detected from the server
          - type: policy
            value: connector setup requires an administrator; each user controls per-function approval versus pre-authorization
          - type: policy
            value: Mistral does not control third-party MCP-server behavior or data handling
        evidence:
          - resourceId: mistral-vibe-work-mcp-connectors
            type: documented
            observedAt: 2026-09-01
  - harness: openwork-desktop
    versions:
      - track: current
        status: yes
        noteIds: [81]
        target:
          kind: release
          revision: "OpenWork Desktop v0.18.39, commit 63625a4be566256370eebb84ad91b020a0f6cf06"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: auth
            value: "service OAuth and provider or workspace scopes determine available operations"
          - type: format
            value: "local Google Workspace connector plus arbitrary MCP services; organization connections can provide additional services"
        evidence:
          - resourceId: openwork-v01839-connectors-doc
            type: documented
            observedAt: 2026-08-29
          - resourceId: openwork-v01839-google-workspace
            type: documented
            observedAt: 2026-08-29
  - harness: copilot-web
    versions:
      - track: current
        status: yes
        noteIds: [87]
        target:
          kind: dated-documentation
          revision: "Connect services to personal Microsoft Copilot"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: auth
            value: "OneDrive and Outlook.com must use the same Microsoft account as Copilot. Google services require a separate grant. Each service enforces its own permissions."
        evidence:
          - resourceId: review-mspjoin-2027-01
            type: documented
            observedAt: 2027-01-02
      - track: preview
        status: partial
        noteIds: [60]
        target:
          kind: hosted-observation
          revision: "2026-08-29 Microsoft Copilot Tasks preview documentation observation"
          observedAt: 2026-08-29
        environmentProfile: preview-enabled
        qualifiers:
          - type: auth
            value: "each connected service is user authorized and can be unlinked"
          - type: runtime
            value: "examples include email and cloud storage; connector catalog and per-provider limits are not fully enumerated"
        evidence:
          - resourceId: microsoft-copilot-tasks
            type: documented
            observedAt: 2026-08-29
  - harness: windsurf
    versions:
      - track: current
        status: yes
        noteIds: [93]
        target:
          kind: dated-documentation
          revision: "Devin Local customizations"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "In the Agents window, open Customize and MCPs. Select a scope, install a server, then check This computer."
        evidence:
          - resourceId: review-dlcustom-2027-01
            type: documented
            observedAt: 2027-01-02
      - track: windsurf-2026
        status: yes
        noteIds: [8]
        target:
          kind: dated-documentation
          revision: current Devin Desktop documentation observed 2026-08-29
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: transport
            value: "default Devin Local supports stdio and Streamable HTTP with SSE fallback; legacy Cascade also documents explicit SSE configuration"
          - type: auth
            value: "remote services can use OAuth, headers, environment variables, or documented file-backed secret interpolation"
          - type: policy
            value: "enterprise teams can disable MCP or enforce registries and allowlists"
          - type: runtime
            value: "examples include GitHub, Notion, Linear, Atlassian, Slack, and PostgreSQL services"
          - type: host-role
            value: "default Devin Local and legacy Cascade maintain separate MCP configuration and OAuth state"
        evidence:
          - resourceId: cognition-desktop-local-mcp
            type: documented
            observedAt: 2026-08-29
          - resourceId: cognition-desktop-mcp-config
            type: documented
            observedAt: 2026-08-29
  - harness: amp-cli
    versions:
      - track: current
        status: yes
        noteIds: [7]
        target:
          kind: dated-documentation
          revision: Amp MCP in Orbs release dated 2026-08-19
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: transport
            value: "the reviewed connector path uses hosted MCP servers over Streamable HTTP"
          - type: auth
            value: "remote services can authenticate with OAuth or bearer tokens"
          - type: policy
            value: "personal, workspace, enterprise-registry, and workspace-policy settings can determine available servers"
          - type: runtime
            value: "service coverage depends on the selected preconfigured server or custom MCP endpoint rather than a fixed built-in app catalog"
        evidence:
          - resourceId: amp-mcp-connections
            type: documented
            observedAt: 2026-08-29
  - harness: claude-cli
    versions:
      - track: current
        status: yes
        noteIds: [4]
        target:
          kind: dated-documentation
          revision: current Claude Code connector documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: transport
            value: Claude Code can use remote connectors and local MCP servers or desktop extensions
        evidence:
          - resourceId: anthropic-connectors-surfaces
            type: documented
            observedAt: 2026-08-28
  - harness: cursor
    versions:
      - track: cursor-2026
        status: yes
        noteIds: [5]
        target:
          kind: dated-documentation
          revision: current Cursor MCP documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: transport
            value: local STDIO, SSE, and Streamable HTTP servers are supported; remote transports can use OAuth
          - type: protocol-revision
            value: documented MCP capabilities include tools, prompts, roots, and elicitation
        evidence:
          - resourceId: cursor-mcp
            type: documented
            observedAt: 2026-08-28
  - harness: codex-cli
    versions:
      - track: current
        status: yes
        noteIds: [3]
        target:
          kind: dated-documentation
          revision: current Codex MCP documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: transport
            value: Codex CLI supports local STDIO and remote Streamable HTTP MCP servers in user or trusted-project configuration
          - type: auth
            value: bearer-token and OAuth authentication are documented for remote servers
        evidence:
          - resourceId: openai-codex-mcp
            type: documented
            observedAt: 2026-08-28
  - harness: gemini-cli
    versions:
      - track: current
        status: yes
        noteIds: [5]
        target:
          kind: dated-documentation
          revision: current Gemini CLI MCP documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: transport
            value: STDIO, SSE, and Streamable HTTP servers can expose tools, resources, and prompts to Gemini CLI
          - type: policy
            value: tool confirmation and enterprise allowlist policy can constrain MCP execution
        evidence:
          - resourceId: google-gemini-cli-mcp
            type: documented
            observedAt: 2026-08-28
  - harness: gemini-web
    versions:
      - track: current
        status: yes
        noteIds: [86]
        target:
          kind: dated-documentation
          revision: "Google Workspace in Gemini Apps"
          observedAt: 2027-01-01
        environmentProfile: hosted-default
        qualifiers:
          - type: auth
            value: "The connected account and organization settings determine availability. A managed account can have Workspace apps without access to custom MCP connections."
        evidence:
          - resourceId: review-gmws-2027-01
            type: documented
            observedAt: 2027-01-01
          - resourceId: review-gmwork-2027-01
            type: documented
            observedAt: 2027-01-01
          - resourceId: review-gmc-2027-01
            type: documented
            observedAt: 2027-01-01
      - track: gemini-2026
        status: yes
        noteIds: [6]
        target:
          kind: hosted-observation
          revision: 2026-08-28 Gemini web Connected Apps documentation observation
          observedAt: 2026-08-28
        environmentProfile: hosted-default
        qualifiers:
          - type: plan
            value: Connected App availability varies by account type, Workspace edition, location, language, device, and Gemini app
          - type: policy
            value: Workspace administrators can enable or disable apps and exposed actions differ by service
        evidence:
          - resourceId: google-gemini-connected-apps
            type: documented
            observedAt: 2026-08-28
  - harness: vscode-copilot
    versions:
      - track: current
        status: yes
        noteIds: [5]
        target:
          kind: dated-documentation
          revision: current VS Code MCP documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: transport
            value: workspace or user MCP configuration supports local and remote servers; configurations can be forwarded to Agent Host sessions
          - type: policy
            value: server trust, tool approvals, enterprise policy, and optional sandboxing constrain use
        evidence:
          - resourceId: microsoft-vscode-mcp
            type: documented
            observedAt: 2026-08-28
  - harness: copilot-cli
    versions:
      - track: current
        status: yes
        noteIds: [5]
        target:
          kind: dated-documentation
          revision: current GitHub Copilot CLI MCP documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: transport
            value: local STDIO and remote HTTP or legacy SSE servers are supported; the GitHub MCP server is built in
          - type: policy
            value: organization registry and allowlist policy can restrict servers; MCP calls require permission
        evidence:
          - resourceId: github-copilot-cli-mcp
            type: documented
            observedAt: 2026-08-28
  - harness: cline
    versions:
      - track: current
        status: yes
        noteIds: [5]
        target:
          kind: dated-documentation
          revision: current Cline MCP documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: MCP servers work in the Cline editor extension and Cline CLI; no servers are preinstalled
          - type: policy
            value: MCP interactions require user approval
        evidence:
          - resourceId: cline-mcp
            type: documented
            observedAt: 2026-08-28
  - harness: continue
    versions:
      - track: current
        status: yes
        noteIds: [5]
        target:
          kind: dated-documentation
          revision: current Continue MCP documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: MCP servers connect Agent mode to external tools, systems, and databases
          - type: policy
            value: MCP tools are available only in Agent mode and follow tool-policy controls
        evidence:
          - resourceId: continue-mcp
            type: documented
            observedAt: 2026-08-28
  - harness: opencode
    versions:
      - track: current
        status: yes
        noteIds: [5]
        target:
          kind: dated-documentation
          revision: current OpenCode MCP documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: transport
            value: local and remote MCP servers are supported; remote servers can use headers or OAuth
        evidence:
          - resourceId: opencode-mcp
            type: documented
            observedAt: 2026-08-28
  - harness: zed-agent
    versions:
      - track: current
        status: yes
        noteIds: [5]
        target:
          kind: dated-documentation
          revision: current Zed MCP documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: transport
            value: Zed Agent supports configured local and remote MCP servers; remote servers can use standard MCP OAuth
          - type: protocol-revision
            value: tools and prompts are documented; other MCP capabilities are not claimed
        evidence:
          - resourceId: zed-mcp
            type: documented
            observedAt: 2026-08-28
  - harness: warp
    versions:
      - track: current
        status: yes
        noteIds: [5]
        target:
          kind: dated-documentation
          revision: current Warp Oz CLI MCP documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: transport
            value: Oz agent runs accept account-shared MCP UUIDs, inline JSON, or configuration file paths for local and cloud agents
        evidence:
          - resourceId: warp-mcp
            type: documented
            observedAt: 2026-08-28
  - harness: grok-web
    versions:
      - track: current
        status: yes
        noteIds: [1]
        target:
          kind: hosted-observation
          revision: 2026-08-28 Grok Web connector documentation observation
          observedAt: 2026-08-28
        environmentProfile: hosted-default
        qualifiers:
          - type: auth
            value: catalog and custom connectors can require provider authentication and permissions
          - type: transport
            value: custom MCP connectors must be remotely reachable; local-only servers require a separate tunnel
        evidence:
          - resourceId: xai-grok-connectors
            type: documented
            observedAt: 2026-08-28
  - harness: grok-bot-desktop
    versions:
      - track: current
        status: yes
        noteIds: [2]
        target:
          kind: hosted-observation
          revision: 2026-08-28 Grok Bot desktop documentation observation
          observedAt: 2026-08-28
        environmentProfile: hosted-default
        qualifiers:
          - type: auth
            value: installed connectors may require browser authentication
          - type: policy
            value: installed connectors are account-wide and may be required, restricted, or disabled by an organization administrator
        evidence:
          - resourceId: xai-grok-bot-computer-apps
            type: documented
            observedAt: 2026-08-28
---

### Which connection should I use?

If an app is already available in your workspace, start there. Choose the account that holds the data and check the requested permissions. If your service has its own MCP endpoint, look for a custom connection. If it needs files or programs on your laptop, check whether your desktop or terminal client supports a local process.

- **ChatGPT.** The [custom connection guide](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt) describes workspace permissions under Plugins. An administrator may need to publish the connection before members can use it. [Browse ChatGPT integrations](/chatgpt-integrations)
- **Claude.** A [custom remote connector](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) runs through Anthropic’s infrastructure. Free accounts can add one. For a local process on your computer, check [Claude Desktop extensions](https://support.claude.com/en/articles/10949351-getting-started-with-local-mcp-servers-on-claude-desktop). [Browse Claude integrations](/claude-integrations)
- **Terminal clients.** The service credentials available to a browser chat may differ from the ones available in a terminal. Review [Codex](/codex-integrations) and [Claude Code](/claude-code-integrations) separately.

### Why can the agent find a file but not edit it?

A service can restrict actions by account, folder, workspace policy or token scope. Check the same file with the connected account, then confirm that an edit tool is actually exposed. [Compare two apps](/compare-apps) to see which access routes and setup requirements differ.
