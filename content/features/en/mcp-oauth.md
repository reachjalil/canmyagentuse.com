---
title: MCP OAuth authorization
description: "Compare OAuth for remote MCP servers in Codex, Claude Code, VS Code and ChatGPT. Check registration, sign-in and access to the action you need."
slug: mcp-oauth
locale: en
seoTitle: "Which MCP clients support OAuth sign-in?"
socialTitle: MCP OAuth authorization
socialDescription: "Compare OAuth for remote MCP servers in Codex, Claude Code, VS Code and ChatGPT. Check registration, sign-in and access to the action you need."
llmSummary: "Codex, Claude Code and VS Code support OAuth for compatible remote MCP servers. ChatGPT availability depends on the connection and workspace permissions."
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: feature
status: published
tags: [interfaces, mcp]
updated: 2027-01-02
published: 2026-08-28
category: interfaces
summary: "Codex, Claude Code and VS Code support OAuth for compatible remote MCP servers. ChatGPT availability depends on the connection and workspace permissions."
specLabel: MCP 2026-07-28
specification:
  id: mcp
  revision: "2026-07-28"
  maturity: published
  role: "authorization"
  authority: MCP project / AAIF ecosystem
  canonicalUrl: https://modelcontextprotocol.io/specification/2026-07-28
aliases: ["MCP OAuth"]
parent: mcp
related: []
highlight: false
notes:
  - id: 102
    text: "Devin CLI · Reviewed 2027-01-02. Remote MCP servers can ask for OAuth authorization."
  - id: 101
    text: "Devin Local in Devin Desktop · Reviewed 2027-01-02. Remote MCP servers can ask for OAuth authorization."
  - id: 100
    text: "Devin web · Reviewed 2027-01-02. Devin can direct the user to a sign-in page to authorize an MCP connector."
  - id: 99
    text: "Perplexity web · Reviewed 2027-01-02. The remote connector setup accepts OAuth. When a server cannot register a client dynamically, the external service needs a registered client and the Perplexity redirect URL."
  - id: 98
    text: "Claude desktop · Reviewed 2027-01-02. For a compatible remote MCP connector, Claude offers OAuth sign-in with a client identity document, automatic registration or a separately registered client."
  - id: 97
    text: "Claude web · Reviewed 2027-01-02. For a compatible remote MCP connector, Claude offers OAuth sign-in with a client identity document, automatic registration or a separately registered client."
  - id: 96
    text: "GitHub Copilot cloud agent · Reviewed 2027-01-02. GitHub excludes remote OAuth for MCP servers configured in repository settings or custom agent profiles."
  - id: 95
    text: "Gemini web · Reviewed 2027-01-01. Google documents OAuth 2.1 for connected MCP apps. The setup flow also covers servers without dynamic registration."
  - id: 94
    text: "ChatGPT web · Reviewed 2027-01-01. The ChatGPT custom MCP flow can authenticate to an OAuth-protected server while discovering tools."
  - id: 93
    text: "Claude Code · Reviewed 2027-01-01. Claude Code can sign in to supported remote servers with OAuth. The /mcp menu shows the available login flow."
  - id: 92
    text: "Codex CLI · Reviewed 2027-01-01. Codex supports OAuth for protected Streamable HTTP connections, including dynamic registration and client ID metadata."
  - id: 91
    text: "VS Code Copilot · Reviewed 2027-01-01. A connected VS Code client can handle OAuth for an MCP server that requires authorization."
  - id: 90
    text: "Grok Build Terminal UI · Reviewed 2027-01-01. For a protected remote server, the terminal can start a browser sign-in on first use."
  - id: 89
    text: "Grok Build desktop · Reviewed 2027-01-01. The Agents Window supports OAuth for its URL-based MCP connections."
  - id: 88
    text: "Evidence checked 2026-09-02: Grok on the web and Grok Bot support OAuth authorization for remote MCP connectors, with backend token management preventing token exposure to models."
  - id: 86
    text: "Evidence checked 2026-09-02: Devin Desktop Cascade documents OAuth support across all supported MCP transport types (stdio, Streamable HTTP, SSE)."
  - id: 83
    text: "Evidence checked 2026-08-29: exhaustive stable-source review establishes that Aider v0.86.0 has no MCP remote-server authorization, protected-resource discovery, or dynamic client-registration flow."
  - id: 81
    text: "Evidence checked 2026-08-29: OpenWork Desktop's opt-in managed remote-MCP path implements OAuth discovery, dynamic registration when available, PKCE, loopback callback, token exchange, authenticated validation, refresh recovery, and disconnect."
  - id: 75
    text: "Evidence checked 2026-08-29: Replit Agent guides users through OAuth when signing in to a pre-listed MCP server and when a custom MCP endpoint requires an OAuth flow."
  - id: 73
    text: "Evidence checked 2026-08-29: Amp automatically initiates supported remote MCP OAuth flows and documents manual client registration, secure token storage, refresh, and logout."
  - id: 2
    text: "Evidence checked 2026-08-28: Gemini CLI documents OAuth 2.0 for remote SSE and HTTP MCP servers, automatic discovery, browser authorization, token storage and refresh, and `/mcp auth` management."
  - id: 3
    text: "Evidence checked 2026-08-28: Cursor documents OAuth for remote MCP servers, dynamic or static client registration, fixed redirect URLs, and CLI login with automatic callback handling."
  - id: 4
    text: "Evidence checked 2026-08-28: Cline's pinned desktop implementation performs MCP OAuth discovery, client registration, browser authorization, callback validation, code exchange, token storage, and refresh for remote SSE and Streamable HTTP servers."
  - id: 5
    text: "Evidence checked 2026-08-28: Continue's pinned desktop implementation includes the MCP OAuth authorization-code flow, but its connection path states that native OAuth is currently supported only for the legacy SSE transport."
  - id: 6
    text: "Evidence checked 2026-08-28: Zed documents prompting the user through the standard MCP OAuth flow when a remote server has no configured Authorization header."
  - id: 7
    text: "Evidence checked 2026-08-29: goose v1.48.0 implements OAuth for protected Streamable HTTP servers, including challenge detection, refresh, browser fallback, PKCE, registration, and pre-registered clients."
  - id: 51
    text: "Evidence checked 2026-08-29: OpenCode v1.18.25 handles OAuth for protected remote MCP servers, including browser authorization, dynamic client registration, configured credentials, token storage, and logout."
  - id: 103
    text: "Warp opens a browser for OAuth sign-in and saves the connection on the device. A file-based server can prompt on its first launch."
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
  - id: review-ahremote-2027-01
    title: "Anthropic — Custom connectors using remote MCP"
    href: "https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp"
    kind: docs
    publisher: "Anthropic"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Availability, plan limits and remote connections"
  - id: review-gccconfig-2027-01
    title: "GitHub — Configure MCP servers for Copilot cloud agent"
    href: "https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/configure-mcp-servers"
    kind: docs
    publisher: "GitHub"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Tool access, limitations and required keys for local and remote servers"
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
  - id: review-gmauth-2027-01
    title: "Google — OAuth for connected apps"
    href: "https://developers.google.com/connected-apps/mcp/oauth"
    kind: docs
    publisher: "Google"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Authorization flow for Connected Apps Platform MCP integrations"
  - id: review-opm-2027-01
    title: "OpenAI — Custom MCP servers in ChatGPT"
    href: "https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt"
    kind: docs
    publisher: "OpenAI"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Availability, creation permissions, plugin setup and tool discovery"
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
  - id: review-vsconf-2027-01
    title: "Microsoft — Native MCP configuration reference"
    href: "https://code.visualstudio.com/docs/agents/reference/mcp-configuration"
    kind: docs
    publisher: "Microsoft"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Destination, transport, authentication and configuration fields"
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
  - id: xai-grok-custom-mcp-tunneling
    title: "xAI — Custom MCP Server Tunneling"
    href: https://docs.grok.com/grok/connectors/custom-mcp-tunneling
    kind: docs
    publisher: xAI
    evidenceType: documented
    reviewedAt: 2026-09-02
    locator: "Authentication still applies; OAuth or API keys flow"
  - id: xai-grok-bot-teams-enterprise
    title: "xAI — Grok Bot for teams and enterprises"
    href: https://docs.grok.com/grok-bot/teams-and-enterprises
    kind: docs
    publisher: xAI
    evidenceType: documented
    reviewedAt: 2026-09-02
    locator: "Plugins: OAuth tokens stay on Cursor's connector backend, and Bots invoke tools without receiving them"
  - id: cognition-devin-desktop-mcp
    title: "Cognition — Model Context Protocol (MCP)"
    href: https://docs.devin.ai/desktop/cascade/mcp
    kind: docs
    publisher: Cognition
    evidenceType: documented
    reviewedAt: 2026-09-02
    locator: "One-Click Install via Deeplink"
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
  - id: openwork-v01839-local-mcp-oauth
    title: "OpenWork v0.18.39 — Local managed MCP OAuth"
    href: "https://github.com/different-ai/openwork/blob/63625a4be566256370eebb84ad91b020a0f6cf06/docs/features/local-managed-mcp-oauth/README.md#L1-L44"
    kind: docs
    publisher: OpenWork
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "User flow, Persistence and lifecycle, and Network boundary, lines 1–44"
  - id: replit-agent-mcp-current
    title: "Replit — Connect via MCP"
    href: "https://docs.replit.com/build/connect-via-mcp"
    kind: docs
    publisher: Replit
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Connect a pre-listed MCP server — Sign in; Add a custom MCP server — Test & save"
  - id: amp-2026-08-mcp-oauth
    title: "Amp — MCP"
    href: https://ampcode.com/docs/customize/mcp
    kind: docs
    publisher: Amp
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "OAuth for Remote MCP Servers"
  - title: Model Context Protocol specification
    href: https://modelcontextprotocol.io/specification/2026-07-28
    kind: spec
  - id: google-gemini-cli-mcp-docs
    title: Google — MCP servers with Gemini CLI
    href: https://geminicli.com/docs/tools/mcp-server/
    kind: docs
    publisher: Google
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: OAuth support for remote MCP servers
  - id: cursor-mcp-docs
    title: Cursor — Model Context Protocol
    href: https://prod.cursor.com/docs/mcp
    kind: docs
    publisher: Cursor
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Static OAuth for remote servers; Authentication
  - id: cline-mcp-oauth-source
    title: Cline source — MCP OAuth manager at 27350f2
    href: https://github.com/cline/cline/blob/27350f243c2a31c97b4e38fa700e009a2f61adae/apps/vscode/src/services/mcp/McpOAuthManager.ts
    kind: docs
    publisher: Cline
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: ClineOAuthClientProvider and startOAuthFlow
  - id: cline-mcp-client-source
    title: Cline source — MCP desktop client at 27350f2
    href: https://github.com/cline/cline/blob/27350f243c2a31c97b4e38fa700e009a2f61adae/apps/vscode/src/services/mcp/McpHub.ts
    kind: docs
    publisher: Cline
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: remote transport authProvider
  - id: continue-mcp-oauth-source
    title: Continue source — MCP OAuth client at 5522c6f
    href: https://github.com/continuedev/continue/blob/5522c6f44ca0ac3528b37244818fbfa39b5af470/core/context/mcp/MCPOauth.ts
    kind: docs
    publisher: Continue
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: MCPConnectionOauthProvider and OAuth callback flow
  - id: continue-mcp-client-source
    title: Continue source — MCP desktop client at 5522c6f
    href: https://github.com/continuedev/continue/blob/5522c6f44ca0ac3528b37244818fbfa39b5af470/core/context/mcp/MCPConnection.ts
    kind: docs
    publisher: Continue
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: native OAuth transport scope
  - id: zed-mcp-docs
    title: Zed — Model Context Protocol
    href: https://zed.dev/docs/ai/mcp
    kind: docs
    publisher: Zed Industries
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: custom remote server OAuth note
  - id: goose-v1-48-extension-manager-source
    title: goose v1.48.0 — MCP extension manager
    href: https://github.com/aaif-goose/goose/blob/25021517f12cab87c94bed0874fe7d28168dc264/crates/goose/src/agents/extension_manager.rs
    kind: docs
    publisher: Agentic AI Foundation
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "OAuth challenge, refresh, fallback, and step-up, lines 488-535 and 1105-1299"
  - id: opencode-v1-18-25-mcp-oauth
    title: "OpenCode v1.18.25 — MCP servers"
    href: https://github.com/anomalyco/opencode/blob/cb7d8b2f5e44876ef98b661dc10590c915af3a9f/packages/web/src/content/docs/mcp-servers.mdx#L167-L275
    kind: docs
    publisher: "OpenCode"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "OAuth; Automatic; Pre-registered; Authenticating; Disabling OAuth"
  - id: review-wtools23-2027-01
    title: "MCP servers for local Warp agents"
    href: "https://docs.warp.dev/agents/capabilities/mcp/"
    kind: docs
    publisher: "Warp"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Managing project servers, authentication and configuration examples"
support:
  - harness: devin-cli
    versions:
      - track: current
        status: yes
        noteIds: [102]
        target:
          kind: dated-documentation
          revision: "Devin CLI MCP configuration"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: auth
            value: "Use devin mcp login with the configured server name. Remote sign-in is separate from CLI sign-in."
        evidence:
          - resourceId: review-dlclic-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: devin-web
    versions:
      - track: current
        status: yes
        noteIds: [100]
        target:
          kind: dated-documentation
          revision: "Devin MCP servers and plugin marketplace"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: auth
            value: "A personal connection uses individual sign-ins. A shared organization connection uses a common service identity."
        evidence:
          - resourceId: review-dhmcp-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: perplexity-web
    versions:
      - track: current
        status: yes
        noteIds: [99]
        target:
          kind: dated-documentation
          revision: "Custom remote connectors"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: auth
            value: "The exact OAuth setup depends on the server. Complete account sign-in for a connector that requires it."
        evidence:
          - resourceId: review-phremote-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: claude-desktop
    versions:
      - track: current
        status: yes
        noteIds: [98]
        target:
          kind: dated-documentation
          revision: "Custom connectors using remote MCP"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: auth
            value: "Use the method the server supports. Free users have one custom connector. Managed workspaces can restrict who adds it."
        evidence:
          - resourceId: review-ahremote-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: claude-web
    versions:
      - track: current
        status: yes
        noteIds: [97]
        target:
          kind: dated-documentation
          revision: "Custom connectors using remote MCP"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: auth
            value: "Use the method the server supports. Free users have one custom connector. Managed workspaces can restrict who adds it."
        evidence:
          - resourceId: review-ahremote-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: github-copilot-cloud
    versions:
      - track: current
        status: no
        noteIds: [96]
        target:
          kind: dated-documentation
          revision: "Configure MCP servers for Copilot cloud agent"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: auth
            value: "This finding is limited to those two configuration paths. A GitHub-verified connector has its own sign-in process."
        evidence:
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
          revision: "OAuth for connected apps"
          observedAt: 2027-01-01
        environmentProfile: hosted-default
        qualifiers:
          - type: auth
            value: "Requires a personal Google Account, History on, age 18 or older, English and a location in the United States. Set up the connection on the web."
        evidence:
          - resourceId: review-gmauth-2027-01
            type: documented
            observedAt: 2027-01-01
          - resourceId: review-gmc-2027-01
            type: documented
            observedAt: 2027-01-01
          - resourceId: review-gmdev-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: chatgpt-web
    versions:
      - track: current
        status: partial
        noteIds: [94]
        target:
          kind: dated-documentation
          revision: "Custom MCP servers in ChatGPT"
          observedAt: 2027-01-01
        environmentProfile: hosted-default
        qualifiers:
          - type: auth
            value: "Custom connections depend on plan and workspace permissions. Reauthorization may be necessary when credentials expire."
        evidence:
          - resourceId: review-opm-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: claude-cli
    versions:
      - track: current
        status: yes
        noteIds: [93]
        target:
          kind: dated-documentation
          revision: "MCP in Claude Code"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: auth
            value: "Callback, registration and scope requirements vary by server."
        evidence:
          - resourceId: review-clc-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: codex-cli
    versions:
      - track: current
        status: yes
        noteIds: [92]
        target:
          kind: dated-documentation
          revision: "MCP connections in Codex CLI"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: auth
            value: "OAuth options depend on the server and its registration flow."
        evidence:
          - resourceId: review-opc-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: vscode-copilot
    versions:
      - track: current
        status: yes
        noteIds: [91]
        target:
          kind: dated-documentation
          revision: "Copilot MCP capability table"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: auth
            value: "The native configuration uses oauthClientId for a pre-registered client. Check the server’s registration requirements."
        evidence:
          - resourceId: review-vs-2027-01
            type: documented
            observedAt: 2027-01-01
          - resourceId: review-vsconf-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: grok-build-tui
    versions:
      - track: current
        status: yes
        noteIds: [90]
        target:
          kind: dated-documentation
          revision: "Grok Build — Terminal UI MCP servers"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: auth
            value: "The HTTP endpoint must support OAuth and a browser must be available."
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
          - type: auth
            value: "no MCP authorization flow"
          - type: transport
            value: "model-provider credentials and OAuth are outside MCP"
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
          - type: auth
            value: "opt-in per remote MCP; a pre-registered client ID, secret, and scopes may be required when dynamic registration is unavailable"
          - type: transport
            value: "desktop-managed remote MCP through an authenticated loopback gateway"
          - type: policy
            value: "outside explicit local development, providers must use HTTPS and public addresses; redirects are revalidated and HTTPS downgrade is blocked"
        evidence:
          - resourceId: openwork-v01839-local-mcp-oauth
            type: documented
            observedAt: 2026-08-29
  - harness: replit-agent
    versions:
      - track: current
        status: yes
        noteIds: [75]
        target:
          kind: hosted-observation
          revision: "2026-08-29 Replit Agent MCP documentation observation"
          observedAt: 2026-08-29
        environmentProfile: hosted-default
        qualifiers:
          - type: auth
            value: "OAuth is server-dependent; custom-header authentication is also available for custom endpoints"
          - type: transport
            value: "custom MCP servers are added by HTTPS endpoint"
        evidence:
          - resourceId: replit-agent-mcp-current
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
          - type: auth
            value: "automatic registration where supported or manual client ID, secret, scopes, and localhost callback"
          - type: runtime
            value: "browser OAuth is unavailable inside orbs unless using managed MCP"
        evidence:
          - resourceId: amp-2026-08-mcp-oauth
            type: documented
            observedAt: 2026-08-29
  - harness: warp
    versions:
      - track: current
        status: yes
        noteIds: [103]
        target:
          kind: dated-documentation
          revision: "MCP servers for local Warp agents"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: auth
            value: "Sign in again on a different machine. Project-scoped servers also need to be turned back on after restarting Warp."
        evidence:
          - resourceId: review-wtools23-2027-01
            type: documented
            observedAt: 2027-01-02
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
          - type: auth
            value: "browser authorization with dynamic registration or configured client credentials"
          - type: policy
            value: "OAuth may be disabled per server"
        evidence:
          - resourceId: opencode-v1-18-25-mcp-oauth
            type: documented
            observedAt: 2026-08-29
  - harness: goose
    versions:
      - track: current
        status: yes
        noteIds: [7]
        target:
          kind: release
          revision: goose CLI v1.48.0 commit 25021517f12cab87c94bed0874fe7d28168dc264
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: transport
            value: "OAuth applies to normal Streamable HTTP connections; the Unix-domain-socket HTTP path does not support it"
          - type: auth
            value: "metadata, scopes, callback reachability, and optional pre-registered credentials determine completion"
        evidence:
          - resourceId: goose-v1-48-extension-manager-source
            type: documented
            observedAt: 2026-08-29
  - harness: cursor
    versions:
      - track: current
        status: yes
        noteIds: [89]
        target:
          kind: dated-documentation
          revision: "Grok Build — Desktop MCP"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: auth
            value: "The server must offer a compatible flow over SSE or Streamable HTTP."
        evidence:
          - resourceId: grok-build-d-mcp
            type: documented
            observedAt: 2027-01-01
      - track: cursor-2026
        status: yes
        noteIds: [3]
        target:
          kind: dated-documentation
          revision: current Cursor MCP documentation observed 2026-08-28
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: auth
            value: remote servers may use dynamic registration or configured static credentials, and redirect URLs differ between web/agents and desktop surfaces
        evidence:
          - resourceId: cursor-mcp-docs
            type: documented
            observedAt: 2026-08-28
  - harness: gemini-cli
    versions:
      - track: current
        status: yes
        noteIds: [2]
        target:
          kind: dated-documentation
          revision: Gemini CLI MCP documentation updated 2026-06-18
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: auth
            value: browser-based OAuth requires local callback access; headless, remote SSH, and container environments need an alternative authentication arrangement
        evidence:
          - resourceId: google-gemini-cli-mcp-docs
            type: documented
            observedAt: 2026-08-28
  - harness: cline
    versions:
      - track: current
        status: yes
        noteIds: [4]
        target:
          kind: dated-documentation
          revision: Cline source commit 27350f243c2a observed 2026-08-28
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: auth
            value: browser authorization requires a working local callback path; manually configured authorization headers remain a separate option
        evidence:
          - resourceId: cline-mcp-oauth-source
            type: documented
            observedAt: 2026-08-28
          - resourceId: cline-mcp-client-source
            type: documented
            observedAt: 2026-08-28
  - harness: continue
    versions:
      - track: current
        status: partial
        noteIds: [5]
        target:
          kind: dated-documentation
          revision: Continue source commit 5522c6f44ca0 observed 2026-08-28
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: transport
            value: the reviewed desktop connection path limits native MCP OAuth handling to legacy SSE servers
          - type: auth
            value: a browser callback is required; API keys and configured headers are separate authentication paths
        evidence:
          - resourceId: continue-mcp-oauth-source
            type: documented
            observedAt: 2026-08-28
          - resourceId: continue-mcp-client-source
            type: documented
            observedAt: 2026-08-28
  - harness: zed-agent
    versions:
      - track: current
        status: yes
        noteIds: [6]
        target:
          kind: dated-documentation
          revision: current Zed MCP documentation observed 2026-08-28
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: auth
            value: automatic OAuth prompting applies when a remote server has no configured Authorization header
        evidence:
          - resourceId: zed-mcp-docs
            type: documented
            observedAt: 2026-08-28
  - harness: windsurf
    versions:
      - track: current
        status: yes
        noteIds: [101]
        target:
          kind: dated-documentation
          revision: "Devin Local customizations"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: auth
            value: "When a server needs authentication, use Authenticate in the server details to repeat the browser flow."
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
          - type: auth
            value: "Devin Desktop supports OAuth authorization for each transport type (stdio, Streamable HTTP, SSE)"
        evidence:
          - resourceId: cognition-devin-desktop-mcp
            type: documented
            observedAt: 2026-09-02
  - harness: grok-web
    versions:
      - track: current
        status: yes
        noteIds: [88]
        target:
          kind: dated-documentation
          revision: current Grok Connectors documentation
          observedAt: 2026-09-02
        environmentProfile: hosted-default
        qualifiers:
          - type: auth
            value: "OAuth authentication supported for remote MCP servers and connectors"
        evidence:
          - resourceId: xai-grok-custom-mcp-tunneling
            type: documented
            observedAt: 2026-09-02
  - harness: grok-bot-desktop
    versions:
      - track: current
        status: yes
        noteIds: [88]
        target:
          kind: dated-documentation
          revision: current Grok Bot documentation
          observedAt: 2026-09-02
        environmentProfile: local-default
        qualifiers:
          - type: auth
            value: "OAuth tokens managed by backend connector infrastructure for MCP plugins"
        evidence:
          - resourceId: xai-grok-bot-teams-enterprise
            type: documented
            observedAt: 2026-09-02
---

### The server asks me to sign in

Start with the client’s connection settings. [Claude Code](https://code.claude.com/docs/en/mcp) offers sign-in through `/mcp`. [Codex](https://learn.chatgpt.com/docs/extend/mcp?surface=cli) supports OAuth for Streamable HTTP connections. A server with a pre-registered client can require an extra setting such as [VS Code’s OAuth client ID](https://code.visualstudio.com/docs/agents/reference/mcp-configuration).

### Sign-in succeeds but an action is missing

Check which account authorized the connection and which workspace contains the item. Look for the [tool](/features/mcp-tools) in the connected client, then try reading one item you can already open. A successful read only establishes access to that item.

For [custom connections in ChatGPT](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt), also check who can create a connection and which actions the workspace permits. See [ChatGPT workflows](/chatgpt-integrations) for examples by service.
