---
title: MCP client role
description: "Compare MCP clients for local commands and hosted servers. Pick a connection for Codex, Claude Code, VS Code or a web chat and check the tools it can use."
slug: mcp-client-role
locale: en
seoTitle: "Which AI agents can connect to an MCP server?"
socialTitle: MCP client role
socialDescription: "Compare MCP clients for local commands and hosted servers. Pick a connection for Codex, Claude Code, VS Code or a web chat and check the tools it can use."
llmSummary: "Codex CLI, Claude Code and VS Code can connect to MCP servers. Start with what the provider gives you, either a command to run or a URL to connect to."
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: feature
status: published
tags: [interfaces, mcp]
updated: 2027-01-02
published: 2026-08-28
category: interfaces
summary: "Codex CLI, Claude Code and VS Code can connect to MCP servers. Start with what the provider gives you, either a command to run or a URL to connect to."
specLabel: MCP 2026-07-28
specification:
  id: mcp
  revision: "2026-07-28"
  maturity: published
  role: "client, host role"
  authority: MCP project / AAIF ecosystem
  canonicalUrl: https://modelcontextprotocol.io/specification/2026-07-28
aliases: ["MCP client"]
parent: mcp
related: []
highlight: false
notes:
  - id: 105
    text: "Devin CLI · Reviewed 2027-01-02. Devin connects to MCP servers and discovers their tools."
  - id: 104
    text: "Devin Local in Devin Desktop · Reviewed 2027-01-02. Devin connects to MCP servers and discovers their tools."
  - id: 103
    text: "Replit Agent · Reviewed 2027-01-02. Replit Agent acts as an MCP client for an available service. For a custom server, enter the base URL and choose the account and access settings."
  - id: 102
    text: "Devin web · Reviewed 2027-01-02. Devin can connect to a configured MCP server as a client. Install a plugin or add a server under Customize."
  - id: 101
    text: "Perplexity web · Reviewed 2027-01-02. The web client can add a remote MCP connector for a personal account or for an organization."
  - id: 100
    text: "Claude desktop · Reviewed 2027-01-02. Claude Desktop can reach a hosted MCP server with a remote connector or use an extension that runs locally."
  - id: 99
    text: "Claude web · Reviewed 2027-01-02. Claude web connects to remote MCP servers. A tool that launches a local process needs a different connection path."
  - id: 98
    text: "ChatGPT desktop · Reviewed 2027-01-02. Installed plugins can bring MCP tools into new conversations in the ChatGPT desktop app."
  - id: 97
    text: "ChatGPT web · Reviewed 2027-01-02. ChatGPT can use a remote server as an MCP client through a connected plugin or an eligible workspace’s custom connection."
  - id: 96
    text: "GitHub Copilot cloud agent · Reviewed 2027-01-02. On GitHub.com, a repository can configure MCP servers for the cloud agent. The agent acts as the client of the enabled servers."
  - id: 95
    text: "Gemini web · Reviewed 2027-01-01. Gemini web can connect to a remote MCP server from Connected Apps. A person adds the server URL and selects the app in a conversation."
  - id: 94
    text: "Claude Code · Reviewed 2027-01-01. Claude Code can connect to local or hosted MCP servers and use their tools."
  - id: 93
    text: "Codex CLI · Reviewed 2027-01-01. Codex still connects to external MCP servers as a client. The removal of its own MCP server command did not remove this behavior."
  - id: 92
    text: "VS Code Copilot · Reviewed 2027-01-01. Copilot in VS Code can connect to MCP servers configured for the host running the session."
  - id: 91
    text: "Grok Build Terminal UI · Reviewed 2027-01-01. The grok client loads configured MCP servers and makes their tools available in a terminal session."
  - id: 90
    text: "Grok Build desktop · Reviewed 2027-01-01. The Agents Window connects to configured local and remote servers and presents their capabilities to the agent."
  - id: 89
    text: "Evidence checked 2026-09-02: GitHub Copilot CLI operates as an MCP client, connecting to local and remote MCP servers configured via ~/.copilot/mcp-config.json or /mcp add to discover and invoke tools."
  - id: 86
    text: "Evidence checked 2026-09-02: Devin Desktop Cascade acts as an MCP client, connecting to configured MCP servers to request and execute tools, access resources, and consume prompts."
  - id: 83
    text: "Evidence checked 2026-08-29: exhaustive stable-source review establishes that Aider v0.86.0 has no native MCP client implementation or MCP server-configuration surface."
  - id: 81
    text: "Evidence checked 2026-08-29: OpenWork Desktop acts as an MCP client for configured remote servers, negotiating Streamable HTTP, listing and calling tools, and listing or reading resources through its adopted first-party client runtime."
  - id: 73
    text: "Evidence checked 2026-08-29: Amp CLI connects to local or remote MCP servers, discovers their tools, and invokes those tools from agent threads."
  - id: 1
    text: "Evidence checked 2026-08-28: xAI documents Grok Bot connecting to tools through MCP servers and following Cursor team MCP policy; the Agent Plugins compatible-client registry independently lists Grok Bot's supported MCP transports."
  - id: 2
    text: "Evidence checked 2026-08-28: xAI documents custom MCP connectors in Grok Web, including server URL and authentication setup, tool discovery, and making the server's tools available in conversations."
  - id: 4
    text: "Evidence checked 2026-08-28: Google documents Gemini CLI connecting to configured MCP servers as a client, discovering tools, prompts, and resources, and executing server-provided tools."
  - id: 5
    text: "Evidence checked 2026-08-28: Cursor documents its editor and CLI connecting to MCP servers and consuming protocol capabilities exposed by those servers."
  - id: 6
    text: "Evidence checked 2026-08-28: Cline documents its desktop extension connecting to configured local or remote MCP servers and using their exposed capabilities."
  - id: 7
    text: "Evidence checked 2026-08-28: Continue documents MCP servers as an Agent-mode integration for connecting the editor extension to external tools, systems, databases, and context."
  - id: 8
    text: "Evidence checked 2026-08-28: Zed documents that Zed Agent uses Zed-configured MCP servers directly and currently consumes their Tools and Prompts capabilities."
  - id: 9
    text: "Evidence checked 2026-08-29: goose CLI v1.48.0 configures local or remote MCP servers as extensions, negotiates client connections, and consumes their tools, prompts, resources, instructions, and client-directed capabilities."
  - id: 50
    text: "Evidence checked 2026-08-29: JetBrains AI Assistant 2026.2 connects local or remote MCP servers, discovers their available tools, and exposes those capabilities to supported AI agents."
  - id: 51
    text: "Evidence checked 2026-08-29: OpenCode v1.18.25 instantiates the official MCP SDK Client and connects configured local or remote servers for tools, prompts, resources, and server metadata."
issues: []
resources:
  - id: review-dlclim-2027-01
    title: "Cognition — Devin CLI MCP overview"
    href: "https://docs.devin.ai/cli/extensibility/mcp/overview"
    kind: docs
    publisher: "Cognition"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Tool discovery, permissions and slash command prompts"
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
  - id: review-rhclient-2027-01
    title: "Replit — Model Context Protocol in Replit"
    href: "https://docs.replit.com/learn/model-context-protocol"
    kind: docs
    publisher: "Replit"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Examples of MCP clients"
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
  - id: review-ahdesk-2027-01
    title: "Anthropic — Choosing a desktop extension or a web connector"
    href: "https://support.claude.com/en/articles/11725091-when-to-use-desktop-and-web-connectors"
    kind: docs
    publisher: "Anthropic"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Connecting to a local tool and using plugins"
  - id: review-ahremote-2027-01
    title: "Anthropic — Custom connectors using remote MCP"
    href: "https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp"
    kind: docs
    publisher: "Anthropic"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Availability, plan limits and remote connections"
  - id: review-ohplugins-2027-01
    title: "OpenAI — Plugins in ChatGPT and Codex"
    href: "https://learn.chatgpt.com/docs/plugins"
    kind: docs
    publisher: "OpenAI"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Supported surfaces, plugin components and MCP tools"
  - id: review-ohmcp-2027-01
    title: "OpenAI — Connect a custom MCP server in ChatGPT"
    href: "https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt"
    kind: docs
    publisher: "OpenAI"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Web availability and workspace permissions"
  - id: review-gccconfig-2027-01
    title: "GitHub — Configure MCP servers for Copilot cloud agent"
    href: "https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/configure-mcp-servers"
    kind: docs
    publisher: "GitHub"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Tool access, limitations and required keys for local and remote servers"
  - id: review-gccclient-2027-01
    title: "GitHub — Model Context Protocol for GitHub Copilot"
    href: "https://docs.github.com/en/copilot/concepts/customizations/mcp"
    kind: docs
    publisher: "GitHub"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "MCP in Copilot cloud sandboxes and GitHub Actions sessions"
  - id: review-gmdev-2027-01
    title: "Google — Gemini Apps Developer Mode"
    href: "https://developers.google.com/connected-apps/mcp/dev-mode?hl=en"
    kind: docs
    publisher: "Google"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Live tool testing and authentication"
  - id: review-gmc-2027-01
    title: "Google — Custom connected apps in Gemini"
    href: "https://support.google.com/gemini/answer/17209137?hl=en"
    kind: docs
    publisher: "Google"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Availability, personal account, adding a server URL and registration"
  - id: review-clc-2027-01
    title: "Anthropic — MCP in Claude Code"
    href: "https://code.claude.com/docs/en/mcp"
    kind: docs
    publisher: "Anthropic"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Adding MCP servers, OAuth and running Claude Code as a server"
  - id: review-opc-2027-01
    title: "OpenAI — MCP connections in Codex CLI"
    href: "https://learn.chatgpt.com/docs/extend/mcp?surface=cli"
    kind: docs
    publisher: "OpenAI"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Supported transports, authentication and CLI configuration"
  - id: review-ops-2027-01
    title: "OpenAI — Codex MCP server removal"
    href: "https://learn.chatgpt.com/docs/mcp-server"
    kind: docs
    publisher: "OpenAI"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Removed commands, migration to the app server and continuing MCP client support"
  - id: review-vs-2027-01
    title: "Microsoft — Copilot MCP capability table"
    href: "https://code.visualstudio.com/api/extension-guides/ai/mcp"
    kind: docs
    publisher: "Microsoft"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Native configuration and supported protocol capabilities"
  - id: grok-build-t-mcp
    title: "Grok Build — Terminal UI MCP servers"
    href: https://docs.grok.com/build/features/mcp-servers
    kind: docs
    publisher: "SpaceXSI"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Local and remote servers, OAuth, project scope and compatibility"
  - id: grok-build-d-mcp
    title: "Grok Build — Desktop MCP"
    href: https://docs.grok.com/build/agents-window/mcp
    kind: docs
    publisher: "SpaceXSI"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "How it works, protocol support, available tools and approvals"
  - id: github-copilot-cli-mcp-servers
    title: "GitHub — Adding MCP servers for GitHub Copilot CLI"
    href: https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers
    kind: docs
    publisher: GitHub
    evidenceType: documented
    reviewedAt: 2026-09-02
    locator: "Adding MCP servers for GitHub Copilot CLI; /mcp add and ~/.copilot/mcp-config.json"
  - id: cognition-devin-desktop-mcp
    title: "Cognition — Model Context Protocol (MCP)"
    href: https://docs.devin.ai/desktop/cascade/mcp
    kind: docs
    publisher: Cognition
    evidenceType: documented
    reviewedAt: 2026-09-02
    locator: "Model Context Protocol (MCP) overview; General Information"
  - id: aider-v0860-production-tree
    title: "Aider v0.86.0 — complete production package"
    href: "https://github.com/Aider-AI/aider/tree/a4be6ccd87ebaa59b361f3f028d116ce1761b626/aider"
    kind: docs
    publisher: Aider-AI
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "complete aider package at the stable release commit"
  - id: aider-v0860-args-source
    title: "Aider v0.86.0 — complete CLI argument parser"
    href: "https://github.com/Aider-AI/aider/blob/a4be6ccd87ebaa59b361f3f028d116ce1761b626/aider/args.py"
    kind: docs
    publisher: Aider-AI
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "complete get_parser option declarations"
  - id: aider-v0860-commands-source
    title: "Aider v0.86.0 — complete in-chat command implementation"
    href: "https://github.com/Aider-AI/aider/blob/a4be6ccd87ebaa59b361f3f028d116ce1761b626/aider/commands.py"
    kind: docs
    publisher: Aider-AI
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "complete command implementation"
  - id: aider-v0860-dependencies
    title: "Aider v0.86.0 — stable runtime dependencies"
    href: "https://github.com/Aider-AI/aider/blob/a4be6ccd87ebaa59b361f3f028d116ce1761b626/requirements.txt"
    kind: docs
    publisher: Aider-AI
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "complete stable runtime dependency manifest"
  - id: openwork-v01839-local-mcp-oauth-client
    title: "OpenWork v0.18.39 — Local managed MCP OAuth"
    href: "https://github.com/different-ai/openwork/blob/63625a4be566256370eebb84ad91b020a0f6cf06/docs/features/local-managed-mcp-oauth/README.md#L1-L22"
    kind: docs
    publisher: OpenWork
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Desktop client and gateway flow, lines 1–22"
  - id: openwork-v01839-enterprise-mcp-client
    title: "OpenWork v0.18.39 — adopted MCP client runtime"
    href: "https://github.com/different-ai/openwork/blob/63625a4be566256370eebb84ad91b020a0f6cf06/packages/enterprise-mcp-client/src/enterprise-mcp-client.ts#L287-L336"
    kind: docs
    publisher: OpenWork
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Streamable HTTP connection and Client negotiation at lines 287–336; tools and resources methods at lines 617–725"
  - id: amp-2026-08-mcp-client
    title: "Amp — MCP"
    href: https://ampcode.com/docs/customize/mcp
    kind: docs
    publisher: Amp
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Add local and remote servers; loading order"
  - title: Model Context Protocol specification
    href: https://modelcontextprotocol.io/specification/2026-07-28
    kind: spec
  - id: xai-grok-bot-team-mcp
    title: xAI — Grok Bot for teams and enterprises
    href: https://docs.grok.com/grok-bot/teams-and-enterprises
    kind: docs
    publisher: xAI
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Plugins and MCP policy
  - id: agent-plugins-grok-bot-client
    title: Agent Plugins — Compatible clients
    href: https://agent-plugins.org/compatible-clients
    kind: spec
    publisher: Agent Plugins
    evidenceType: listed
    reviewedAt: 2026-08-28
    locator: Grok Bot
  - id: xai-grok-web-mcp
    title: xAI — Grok connectors
    href: https://docs.grok.com/grok/connectors
    kind: docs
    publisher: xAI
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Custom MCP connectors
  - id: google-gemini-cli-mcp-docs
    title: Google — MCP servers with Gemini CLI
    href: https://geminicli.com/docs/tools/mcp-server/
    kind: docs
    publisher: Google
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: What is an MCP server; core integration architecture
  - id: cursor-mcp-docs
    title: Cursor — Model Context Protocol
    href: https://prod.cursor.com/docs/mcp
    kind: docs
    publisher: Cursor
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: What is MCP; how it works
  - id: cline-mcp-docs
    title: Cline — Model Context Protocol
    href: https://docs.cline.bot/mcp/mcp-overview
    kind: docs
    publisher: Cline
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: What MCP gives you; add servers
  - id: continue-mcp-docs
    title: Continue — Model Context Protocol
    href: https://docs.continue.dev/customize/deep-dives/mcp
    kind: docs
    publisher: Continue
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: How MCP works in Continue
  - id: zed-mcp-docs
    title: Zed — Model Context Protocol
    href: https://zed.dev/docs/ai/mcp
    kind: docs
    publisher: Zed Industries
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Supported Features; Agent Path Support
  - id: goose-v1-48-using-extensions
    title: goose v1.48.0 — Using Extensions
    href: https://github.com/aaif-goose/goose/blob/25021517f12cab87c94bed0874fe7d28168dc264/documentation/docs/getting-started/using-extensions.md
    kind: docs
    publisher: Agentic AI Foundation
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "MCP extension model; MCP server installation and transports"
  - id: jetbrains-ai-mcp-2026-2
    title: JetBrains AI Assistant — Model Context Protocol
    href: https://www.jetbrains.com/help/ai-assistant/mcp.html
    kind: docs
    publisher: JetBrains
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: Connect to an MCP server; available tools
  - id: opencode-v1-18-25-mcp-client
    title: "OpenCode v1.18.25 — MCP client implementation"
    href: https://github.com/anomalyco/opencode/blob/cb7d8b2f5e44876ef98b661dc10590c915af3a9f/packages/opencode/src/mcp/index.ts#L1-L17
    kind: docs
    publisher: "OpenCode"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "MCP SDK Client and transport imports; createClient; connectTransport"
support:
  - harness: devin-cli
    versions:
      - track: current
        status: yes
        noteIds: [105]
        target:
          kind: dated-documentation
          revision: "Devin CLI MCP overview"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: "The session is the client. A configured server must be available to that session."
        evidence:
          - resourceId: review-dlclim-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: replit-agent
    versions:
      - track: current
        status: yes
        noteIds: [103]
        target:
          kind: dated-documentation
          revision: "Model Context Protocol in Replit"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: policy
            value: "Managing a workspace server requires permission. Personal options vary by account."
        evidence:
          - resourceId: review-rhclient-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-rhmcp-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: devin-web
    versions:
      - track: current
        status: yes
        noteIds: [102]
        target:
          kind: dated-documentation
          revision: "Devin MCP servers and plugin marketplace"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: "This profile covers hosted Devin sessions. The terminal client and Devin Bot have their own settings."
        evidence:
          - resourceId: review-dhmcp-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: perplexity-web
    versions:
      - track: current
        status: yes
        noteIds: [101]
        target:
          kind: dated-documentation
          revision: "Custom remote connectors"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: policy
            value: "Use a reachable HTTPS server. A member of an organization needs permission to add a personal connector. Only an administrator can add the organization’s connector."
        evidence:
          - resourceId: review-phremote-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: claude-desktop
    versions:
      - track: current
        status: yes
        noteIds: [100]
        target:
          kind: dated-documentation
          revision: "Choosing a desktop extension or a web connector"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Choose the connection according to where the tool runs. A plugin with a local server can require Cowork or Claude Code."
        evidence:
          - resourceId: review-ahdesk-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-ahremote-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: claude-web
    versions:
      - track: current
        status: partial
        noteIds: [99]
        target:
          kind: dated-documentation
          revision: "Custom connectors using remote MCP"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: plan
            value: "Free accounts have one custom connector. On a managed account, the organization must allow the connection."
        evidence:
          - resourceId: review-ahremote-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-ahdesk-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: chatgpt-desktop
    versions:
      - track: current
        status: yes
        noteIds: [98]
        target:
          kind: dated-documentation
          revision: "Plugins in ChatGPT and Codex"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: "This result covers use through an installed plugin. A custom server connection has separate creation and workspace requirements."
        evidence:
          - resourceId: review-ohplugins-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: chatgpt-web
    versions:
      - track: current
        status: partial
        noteIds: [97]
        target:
          kind: dated-documentation
          revision: "Connect a custom MCP server in ChatGPT"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: plan
            value: "For the documented custom-server workflow use ChatGPT web. Creation, testing and publication rights vary by workspace and role."
        evidence:
          - resourceId: review-ohmcp-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-ohplugins-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: github-copilot-cloud
    versions:
      - track: current
        status: yes
        noteIds: [96]
        target:
          kind: dated-documentation
          revision: "Model Context Protocol for GitHub Copilot"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: policy
            value: "Repository settings, environment and organization policy determine which servers can be used."
        evidence:
          - resourceId: review-gccclient-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-gccconfig-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: gemini-web
    versions:
      - track: current
        status: partial
        noteIds: [95]
        target:
          kind: dated-documentation
          revision: "Custom connected apps in Gemini"
          observedAt: 2027-01-01
        environmentProfile: hosted-default
        qualifiers:
          - type: auth
            value: "Requires a personal Google Account, History on, age 18 or older, English and a location in the United States. Set up the connection on the web."
        evidence:
          - resourceId: review-gmc-2027-01
            type: documented
            observedAt: 2027-01-01
          - resourceId: review-gmdev-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: claude-cli
    versions:
      - track: current
        status: yes
        noteIds: [94]
        target:
          kind: dated-documentation
          revision: "MCP in Claude Code"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "The active project, configuration scope and policy determine which servers load."
        evidence:
          - resourceId: review-clc-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: codex-cli
    versions:
      - track: current
        status: yes
        noteIds: [93]
        target:
          kind: dated-documentation
          revision: "Codex MCP server removal"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: "Manage connections with codex mcp."
        evidence:
          - resourceId: review-ops-2027-01
            type: documented
            observedAt: 2027-01-01
          - resourceId: review-opc-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: vscode-copilot
    versions:
      - track: current
        status: yes
        noteIds: [92]
        target:
          kind: dated-documentation
          revision: "Copilot MCP capability table"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: "Choose the current Copilot runtime. The older Local runtime has its own configuration."
        evidence:
          - resourceId: review-vs-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: grok-build-tui
    versions:
      - track: current
        status: yes
        noteIds: [91]
        target:
          kind: dated-documentation
          revision: "Grok Build — Terminal UI MCP servers"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: "Use grok mcp list to see the configured servers."
        evidence:
          - resourceId: grok-build-t-mcp
            type: documented
            observedAt: 2027-01-01
  - harness: aider
    versions:
      - track: current
        status: no
        noteIds: [83]
        target:
          kind: release
          revision: "Aider v0.86.0, tag commit a4be6ccd87ebaa59b361f3f028d116ce1761b626"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "claim is limited to native Aider CLI v0.86.0; community MCP wrappers, external programs invoked through /run, AiderDesk, and unreleased proposals do not count"
          - type: host-role
            value: "no MCP client role"
        evidence:
          - resourceId: aider-v0860-production-tree
            type: documented
            observedAt: 2026-08-29
          - resourceId: aider-v0860-args-source
            type: documented
            observedAt: 2026-08-29
          - resourceId: aider-v0860-commands-source
            type: documented
            observedAt: 2026-08-29
          - resourceId: aider-v0860-dependencies
            type: documented
            observedAt: 2026-08-29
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
          - type: transport
            value: "remote Streamable HTTP; direct remote MCP and local command MCP paths also remain available"
          - type: host-role
            value: "OpenWork can proxy credentials through an authenticated loopback gateway before its bundled engine consumes tools"
        evidence:
          - resourceId: openwork-v01839-local-mcp-oauth-client
            type: documented
            observedAt: 2026-08-29
          - resourceId: openwork-v01839-enterprise-mcp-client
            type: documented
            observedAt: 2026-08-29
  - harness: amp-cli
    versions:
      - track: current
        status: yes
        noteIds: [73]
        target:
          kind: dated-documentation
          revision: "Amp rolling CLI documentation observed 2026-08-29"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: "Amp acts as the MCP client and tool consumer"
          - type: runtime
            value: "configuration can come from CLI flags, workspace settings, user settings, or Skills"
        evidence:
          - resourceId: amp-2026-08-mcp-client
            type: documented
            observedAt: 2026-08-29
  - harness: opencode
    versions:
      - track: current
        status: yes
        noteIds: [51]
        target:
          kind: release
          revision: "OpenCode v1.18.25, tag commit cb7d8b2f5e44876ef98b661dc10590c915af3a9f"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: "OpenCode acts as the MCP host/client connecting to external servers"
        evidence:
          - resourceId: opencode-v1-18-25-mcp-client
            type: documented
            observedAt: 2026-08-29
  - harness: jetbrains-ai
    versions:
      - track: current
        status: yes
        noteIds: [50]
        target:
          kind: dated-documentation
          revision: JetBrains AI Assistant 2026.2 Help observed 2026-08-29
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: JetBrains AI Assistant acts as an MCP host/client for configured servers
        evidence:
          - resourceId: jetbrains-ai-mcp-2026-2
            type: documented
            observedAt: 2026-08-29
  - harness: goose
    versions:
      - track: current
        status: yes
        noteIds: [9]
        target:
          kind: release
          revision: goose CLI v1.48.0 commit 25021517f12cab87c94bed0874fe7d28168dc264
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: "only configured and enabled extensions connect; tool filters and permission policy can restrict exposed operations"
        evidence:
          - resourceId: goose-v1-48-using-extensions
            type: documented
            observedAt: 2026-08-29
  - harness: cursor
    versions:
      - track: current
        status: yes
        noteIds: [90]
        target:
          kind: dated-documentation
          revision: "Grok Build — Desktop MCP"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: "Configure the server in Customize or mcp.json."
        evidence:
          - resourceId: grok-build-d-mcp
            type: documented
            observedAt: 2027-01-01
      - track: cursor-2026
        status: yes
        noteIds: [5]
        target:
          kind: dated-documentation
          revision: current Cursor MCP documentation observed 2026-08-28
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: configured server enablement, tool approval, enterprise allowlists, and server health determine which capabilities are available
        evidence:
          - resourceId: cursor-mcp-docs
            type: documented
            observedAt: 2026-08-28
  - harness: gemini-cli
    versions:
      - track: current
        status: yes
        noteIds: [4]
        target:
          kind: dated-documentation
          revision: Gemini CLI MCP documentation updated 2026-06-18
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: configured server enablement, workspace trust, tool confirmation, and server health determine which capabilities are available
        evidence:
          - resourceId: google-gemini-cli-mcp-docs
            type: documented
            observedAt: 2026-08-28
  - harness: grok-web
    versions:
      - track: current
        status: yes
        noteIds: [2]
        target:
          kind: hosted-observation
          revision: 2026-08-28 Grok Web connector documentation observation
          observedAt: 2026-08-28
        environmentProfile: hosted-default
        qualifiers:
          - type: transport
            value: custom servers must be reachable over the public internet; local-only servers require a separate tunnel
          - type: auth
            value: server authentication and provider permissions can be required
        evidence:
          - resourceId: xai-grok-web-mcp
            type: documented
            observedAt: 2026-08-28
  - harness: grok-bot-desktop
    versions:
      - track: current
        status: yes
        noteIds: [1]
        target:
          kind: hosted-observation
          revision: 2026-08-28 Grok Bot desktop documentation and compatible-client listing
          observedAt: 2026-08-28
        environmentProfile: hosted-default
        qualifiers:
          - type: policy
            value: team MCP allowlists, denylists, member-install policy, and network allowlists can disable a server
          - type: auth
            value: hosted MCP authentication is shared across Cursor and Grok Bot for the account
        evidence:
          - resourceId: xai-grok-bot-team-mcp
            type: documented
            observedAt: 2026-08-28
          - resourceId: agent-plugins-grok-bot-client
            type: listed
            observedAt: 2026-08-28
  - harness: cline
    versions:
      - track: current
        status: yes
        noteIds: [6]
        target:
          kind: dated-documentation
          revision: current Cline MCP documentation observed 2026-08-28
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: configured server enablement, tool approval, enterprise controls, and server health determine which capabilities are available
        evidence:
          - resourceId: cline-mcp-docs
            type: documented
            observedAt: 2026-08-28
  - harness: continue
    versions:
      - track: current
        status: yes
        noteIds: [7]
        target:
          kind: dated-documentation
          revision: current Continue MCP documentation observed 2026-08-28
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: MCP servers are available in Agent mode and depend on the active Continue configuration and server health
        evidence:
          - resourceId: continue-mcp-docs
            type: documented
            observedAt: 2026-08-28
  - harness: zed-agent
    versions:
      - track: current
        status: yes
        noteIds: [8]
        target:
          kind: dated-documentation
          revision: current Zed MCP documentation observed 2026-08-28
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: claim is scoped to Zed Agent using Zed-configured MCP servers directly, not external agents forwarded through ACP
        evidence:
          - resourceId: zed-mcp-docs
            type: documented
            observedAt: 2026-08-28
  - harness: windsurf
    versions:
      - track: current
        status: yes
        noteIds: [104]
        target:
          kind: dated-documentation
          revision: "Devin Local customizations"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: "The session is the client. A configured server must be available to that session."
        evidence:
          - resourceId: review-dlcustom-2027-01
            type: documented
            observedAt: 2027-01-02
      - track: windsurf-2026
        status: yes
        noteIds: [86]
        target:
          kind: dated-documentation
          revision: 2026-09-02 Devin Desktop Cascade documentation
          observedAt: 2026-09-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Cascade acts as an MCP client connecting to configured servers to invoke tools, read resources, and load prompts"
        evidence:
          - resourceId: cognition-devin-desktop-mcp
            type: documented
            observedAt: 2026-09-02
  - harness: copilot-cli
    versions:
      - track: current
        status: yes
        noteIds: [89]
        target:
          kind: dated-documentation
          revision: current GitHub Copilot CLI documentation
          observedAt: 2026-09-02
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: "Copilot CLI acts as an MCP client connecting local stdio and remote HTTP/SSE servers"
        evidence:
          - resourceId: github-copilot-cli-mcp-servers
            type: documented
            observedAt: 2026-09-02
---

### I have a command to run

Look for [stdio support](/features/mcp-stdio). The application needs to start the server where your project and its dependencies are available. [Codex](https://learn.chatgpt.com/docs/extend/mcp?surface=cli) and [Claude Code](https://code.claude.com/docs/en/mcp) both document this setup.

### I have a server URL

Check [Streamable HTTP](/features/mcp-streamable-http) and the service’s [sign-in method](/features/mcp-oauth). For a hosted chat, check the exact product and plan. A connector installed on a computer may be missing from a browser session. Start with the guides for [ChatGPT](/chatgpt-integrations) or [Claude](/claude-integrations).

### How can I tell it works?

Look for the particular [tool](/features/mcp-tools) you need, then try it on a public example or a document you own. A connection can work even if the connected account lacks permission to use one action. If another application needs to call the agent itself, check the [server role](/features/mcp-server-role).
