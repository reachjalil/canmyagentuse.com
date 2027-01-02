---
title: MCP Streamable HTTP
description: "Find clients that support Streamable HTTP, compare local and remote MCP connections and check when an older SSE endpoint needs different settings."
slug: mcp-streamable-http
locale: en
seoTitle: "MCP Streamable HTTP support in Codex, Claude Code and VS Code"
socialTitle: MCP Streamable HTTP
socialDescription: "Find clients that support Streamable HTTP, compare local and remote MCP connections and check when an older SSE endpoint needs different settings."
llmSummary: "Codex CLI, Claude Code, VS Code Copilot and Grok Build desktop support Streamable HTTP. Use the publisher’s MCP endpoint and check authorization separately."
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: feature
status: published
tags: [interfaces, mcp]
updated: 2027-01-02
published: 2026-08-28
category: interfaces
summary: "Codex CLI, Claude Code, VS Code Copilot and Grok Build desktop support Streamable HTTP. Use the publisher’s MCP endpoint and check authorization separately."
specLabel: MCP 2026-07-28
specification:
  id: mcp
  revision: "2026-07-28"
  maturity: published
  role: "transport"
  authority: MCP project / AAIF ecosystem
  canonicalUrl: https://modelcontextprotocol.io/specification/2026-07-28
aliases: ["Streamable HTTP"]
parent: mcp
related: []
highlight: false
notes:
  - id: 97
    text: "Devin CLI · Reviewed 2027-01-02. A remote server URL can use Streamable HTTP."
  - id: 96
    text: "Devin Local in Devin Desktop · Reviewed 2027-01-02. A remote server URL can use Streamable HTTP."
  - id: 95
    text: "Devin web · Reviewed 2027-01-02. The HTTP option in Devin’s custom server setup uses Streamable HTTP. Add the server URL, save and use Test tools."
  - id: 94
    text: "Gemini web · Reviewed 2027-01-01. Google’s Connected Apps Platform requires a publicly reachable HTTPS server using Streamable HTTP."
  - id: 93
    text: "Claude Code · Reviewed 2027-01-01. Claude Code accepts http and streamable-http as configuration names for the same MCP transport."
  - id: 92
    text: "Codex CLI · Reviewed 2027-01-01. Codex CLI supports URL-based Streamable HTTP servers. For protected endpoints it can use a bearer token or OAuth."
  - id: 91
    text: "VS Code Copilot · Reviewed 2027-01-01. Set the server type to http for Streamable HTTP. Both Copilot user and workspace forms support it."
  - id: 90
    text: "Grok Build desktop · Reviewed 2027-01-01. The desktop transport table explicitly lists Streamable HTTP for local and remote MCP endpoints."
  - id: 88
    text: "Evidence checked 2026-09-02: Grok on the web supports custom remote MCP connectors connecting over the Streamable HTTP transport."
  - id: 89
    text: "Evidence checked 2026-09-02: GitHub Copilot CLI supports remote MCP servers over the Streamable HTTP transport via the http transport option in ~/.copilot/mcp-config.json or /mcp add."
  - id: 86
    text: "Evidence checked 2026-09-02: Devin Desktop Cascade documents Streamable HTTP as a supported transport for remote MCP servers using serverUrl or url endpoint configuration."
  - id: 83
    text: "Evidence checked 2026-08-29: exhaustive stable-source review establishes that Aider v0.86.0 has no MCP Streamable HTTP client or server transport."
  - id: 81
    text: "Evidence checked 2026-08-29: OpenWork Desktop's managed-MCP client instantiates Streamable HTTP toward protected remote servers and its local gateway exposes Streamable HTTP to the bundled engine."
  - id: 73
    text: "Evidence checked 2026-08-29: Amp supports hosted remote MCP servers over Streamable HTTP with OAuth or bearer-token authentication."
  - id: 1
    text: "Evidence checked 2026-08-28: the Agent Plugins compatible-client registry explicitly lists MCP Streamable HTTP for Grok Bot. This is registry evidence, not an independent transport test."
  - id: 3
    text: "Evidence checked 2026-08-28: Gemini CLI documents Streamable HTTP as a supported MCP transport using HTTP streaming."
  - id: 4
    text: "Evidence checked 2026-08-28: Cursor documents Streamable HTTP as a supported local or remote MCP transport using an HTTP endpoint."
  - id: 5
    text: "Evidence checked 2026-08-28: Cline documents Streamable HTTP as its recommended remote MCP transport and provides an explicit `streamableHttp` configuration."
  - id: 6
    text: "Evidence checked 2026-08-28: Continue documents `streamable-http` remote MCP configuration and its pinned desktop client constructs the MCP SDK Streamable HTTP client transport."
  - id: 7
    text: "Evidence checked 2026-08-28: Zed documents a single remote MCP endpoint, while its pinned HTTP transport sends JSON-RPC with POST and accepts JSON or request-scoped SSE responses."
  - id: 8
    text: "Evidence checked 2026-08-29: goose CLI v1.48.0 offers remote Streamable HTTP extensions and constructs a Streamable HTTP MCP client for the configured URI."
  - id: 50
    text: "Evidence checked 2026-08-29: JetBrains AI Assistant 2026.2 supports connecting remote MCP servers through Streamable HTTP."
  - id: 51
    text: "Evidence checked 2026-08-29: OpenCode v1.18.25 attempts Streamable HTTP first for configured remote MCP servers, carrying configured headers and OAuth state."
  - id: 52
    text: "Evidence checked 2026-08-29: Warp local agents connect to MCP servers over Streamable HTTP with optional custom headers."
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
  - id: review-gmc-2027-01
    title: "Google — Custom connected apps in Gemini"
    href: "https://support.google.com/gemini/answer/17209137?hl=en"
    kind: docs
    publisher: "Google"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Availability, personal account, adding a server URL and registration"
  - id: review-gmhttp-2027-01
    title: "Google — Connected Apps Platform prerequisites"
    href: "https://developers.google.com/connected-apps/gpc/prerequisites"
    kind: docs
    publisher: "Google"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Public HTTPS endpoint using Streamable HTTP"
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
  - id: review-vs-2027-01
    title: "Microsoft — Copilot MCP capability table"
    href: "https://code.visualstudio.com/api/extension-guides/ai/mcp"
    kind: docs
    publisher: "Microsoft"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Native configuration and supported protocol capabilities"
  - id: review-vsconf-2027-01
    title: "Microsoft — Native MCP configuration reference"
    href: "https://code.visualstudio.com/docs/agents/reference/mcp-configuration"
    kind: docs
    publisher: "Microsoft"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Destination, transport, authentication and configuration fields"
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
    locator: "Setting up a tunnel; Cloudflare Tunnel; Servers using the newer Streamable HTTP transport"
  - id: github-copilot-cli-mcp-servers
    title: "GitHub — Adding MCP servers for GitHub Copilot CLI"
    href: https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers
    kind: docs
    publisher: GitHub
    evidenceType: documented
    reviewedAt: 2026-09-02
    locator: "HTTP or SSE: connects to a remote MCP server; HTTP uses the Streamable HTTP transport"
  - id: cognition-devin-desktop-mcp
    title: "Cognition — Model Context Protocol (MCP)"
    href: https://docs.devin.ai/desktop/cascade/mcp
    kind: docs
    publisher: Cognition
    evidenceType: documented
    reviewedAt: 2026-09-02
    locator: "One-Click Install via Deeplink; Remote HTTP MCPs"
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
  - id: openwork-v01839-streamable-client
    title: "OpenWork v0.18.39 — Streamable HTTP MCP client"
    href: "https://github.com/different-ai/openwork/blob/63625a4be566256370eebb84ad91b020a0f6cf06/packages/enterprise-mcp-client/src/enterprise-mcp-client.ts#L1-L6"
    kind: docs
    publisher: OpenWork
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "StreamableHTTPClientTransport import and construction at lines 1–6 and 287–302"
  - id: openwork-v01839-streamable-gateway
    title: "OpenWork v0.18.39 — Desktop managed MCP gateway"
    href: "https://github.com/different-ai/openwork/blob/63625a4be566256370eebb84ad91b020a0f6cf06/apps/server/src/local-managed-mcp.ts#L1247-L1292"
    kind: docs
    publisher: OpenWork
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "tools-only Server and WebStandardStreamableHTTPServerTransport, lines 1247–1292"
  - id: amp-2026-08-mcp-streamable
    title: "Amp — MCP in Orbs"
    href: https://ampcode.com/news/mcp-in-orbs
    kind: docs
    publisher: Amp
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Streamable HTTP with OAuth or bearer tokens"
  - id: amp-2026-08-mcp-remote
    title: "Amp — MCP"
    href: https://ampcode.com/docs/customize/mcp
    kind: docs
    publisher: Amp
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Remote URL and headers configuration"
  - title: Model Context Protocol specification
    href: https://modelcontextprotocol.io/specification/2026-07-28
    kind: spec
  - id: agent-plugins-grok-bot-client
    title: Agent Plugins — Compatible clients
    href: https://agent-plugins.org/compatible-clients
    kind: spec
    publisher: Agent Plugins
    evidenceType: listed
    reviewedAt: 2026-08-28
    locator: Grok Bot
  - id: google-gemini-cli-mcp-docs
    title: Google — MCP servers with Gemini CLI
    href: https://geminicli.com/docs/tools/mcp-server/
    kind: docs
    publisher: Google
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Transport mechanisms — Streamable HTTP Transport
  - id: cursor-mcp-docs
    title: Cursor — Model Context Protocol
    href: https://prod.cursor.com/docs/mcp
    kind: docs
    publisher: Cursor
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Transport table — Streamable HTTP
  - id: cline-mcp-docs
    title: Cline — Model Context Protocol
    href: https://docs.cline.bot/mcp/mcp-overview
    kind: docs
    publisher: Cline
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Remote server (Streamable HTTP); transport types
  - id: continue-mcp-docs
    title: Continue — Model Context Protocol
    href: https://docs.continue.dev/customize/deep-dives/mcp
    kind: docs
    publisher: Continue
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: How to use Streamable HTTP transport
  - id: continue-mcp-client-source
    title: Continue source — MCP desktop client at 5522c6f
    href: https://github.com/continuedev/continue/blob/5522c6f44ca0ac3528b37244818fbfa39b5af470/core/context/mcp/MCPConnection.ts
    kind: docs
    publisher: Continue
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: StreamableHTTPClientTransport
  - id: zed-mcp-docs
    title: Zed — Model Context Protocol
    href: https://zed.dev/docs/ai/mcp
    kind: docs
    publisher: Zed Industries
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: custom remote server configuration
  - id: zed-mcp-http-source
    title: Zed source — MCP HTTP transport at e3adf43
    href: https://github.com/zed-industries/zed/blob/e3adf43f37d7a2a9c165a78b255d293b0848d2d0/crates/context_server/src/transport/http.rs
    kind: docs
    publisher: Zed Industries
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: POST request and JSON or SSE response handling
  - id: goose-v1-48-using-extensions
    title: goose v1.48.0 — Using Extensions
    href: https://github.com/aaif-goose/goose/blob/25021517f12cab87c94bed0874fe7d28168dc264/documentation/docs/getting-started/using-extensions.md
    kind: docs
    publisher: Agentic AI Foundation
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Remote Extension Streamable HTTP choice and configuration, lines 149-164 and 266-365"
  - id: jetbrains-ai-mcp-2026-2
    title: JetBrains AI Assistant — Model Context Protocol
    href: https://www.jetbrains.com/help/ai-assistant/mcp.html
    kind: docs
    publisher: JetBrains
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: Supported transports; HTTP stream server configuration
  - id: opencode-v1-18-25-mcp-http
    title: "OpenCode v1.18.25 — MCP client implementation"
    href: https://github.com/anomalyco/opencode/blob/cb7d8b2f5e44876ef98b661dc10590c915af3a9f/packages/opencode/src/mcp/index.ts#L236-L284
    kind: docs
    publisher: "OpenCode"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "connectRemote; StreamableHTTP transport"
  - id: warp-mcp
    title: "Warp — Model Context Protocol"
    href: https://docs.warp.dev/agents/capabilities/mcp/
    kind: docs
    publisher: "Warp"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Adding an MCP Server; Streamable HTTP configuration examples"
support:
  - harness: devin-cli
    versions:
      - track: current
        status: yes
        noteIds: [97]
        target:
          kind: dated-documentation
          revision: "Devin CLI MCP configuration"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "The CLI defaults to Streamable HTTP for a URL. It can retry legacy SSE on compatible non-authentication errors."
        evidence:
          - resourceId: review-dlclic-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: devin-web
    versions:
      - track: current
        status: yes
        noteIds: [95]
        target:
          kind: dated-documentation
          revision: "Devin MCP servers and plugin marketplace"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: transport
            value: "Use the configured remote endpoint and any required authorization. Select SSE only for a server using the older transport."
        evidence:
          - resourceId: review-dhmcp-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: gemini-web
    versions:
      - track: current
        status: partial
        noteIds: [94]
        target:
          kind: dated-documentation
          revision: "Connected Apps Platform prerequisites"
          observedAt: 2027-01-01
        environmentProfile: hosted-default
        qualifiers:
          - type: transport
            value: "Requires a personal Google Account, History on, age 18 or older, English and a location in the United States. Set up the connection on the web."
        evidence:
          - resourceId: review-gmhttp-2027-01
            type: documented
            observedAt: 2027-01-01
          - resourceId: review-gmc-2027-01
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
          - type: transport
            value: "A URL-based configuration needs a type. Use http for a Streamable HTTP endpoint."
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
          - type: transport
            value: "Set a server URL for HTTP. The command field is for a local stdio process."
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
          revision: "Native MCP configuration reference"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: transport
            value: "Use ~/.copilot/mcp-config.json in the default Copilot home or .mcp.json at the workspace root."
        evidence:
          - resourceId: review-vsconf-2027-01
            type: documented
            observedAt: 2027-01-01
          - resourceId: review-vs-2027-01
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
          - type: transport
            value: "no MCP Streamable HTTP transport"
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
            value: "Streamable HTTP on both the provider-facing client leg and authenticated loopback gateway leg"
        evidence:
          - resourceId: openwork-v01839-streamable-client
            type: documented
            observedAt: 2026-08-29
          - resourceId: openwork-v01839-streamable-gateway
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
          - type: transport
            value: "Streamable HTTP for hosted remote servers"
          - type: auth
            value: "OAuth, bearer-token headers, or managed remote authentication"
        evidence:
          - resourceId: amp-2026-08-mcp-streamable
            type: documented
            observedAt: 2026-08-29
          - resourceId: amp-2026-08-mcp-remote
            type: documented
            observedAt: 2026-08-29
  - harness: warp
    versions:
      - track: current
        status: yes
        noteIds: [52]
        target:
          kind: dated-documentation
          revision: "current Warp documentation, last updated through 2026-08-27"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: transport
            value: "Streamable HTTP URL with optional headers"
        evidence:
          - resourceId: warp-mcp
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
          - type: transport
            value: "Streamable HTTP"
          - type: auth
            value: "configured headers or the OpenCode MCP OAuth provider may be attached"
        evidence:
          - resourceId: opencode-v1-18-25-mcp-http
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
          - type: transport
            value: Streamable HTTP remote server endpoint
        evidence:
          - resourceId: jetbrains-ai-mcp-2026-2
            type: documented
            observedAt: 2026-08-29
  - harness: goose
    versions:
      - track: current
        status: yes
        noteIds: [8]
        target:
          kind: release
          revision: goose CLI v1.48.0 commit 25021517f12cab87c94bed0874fe7d28168dc264
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: transport
            value: "remote servers require a reachable endpoint; headers, timeouts, and optional Unix-socket routing are configuration-dependent"
          - type: auth
            value: "protected endpoints can invoke Goose's MCP OAuth flow"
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
          - type: transport
            value: "Use the server’s HTTP endpoint. OAuth is available for protected connections."
        evidence:
          - resourceId: grok-build-d-mcp
            type: documented
            observedAt: 2027-01-01
      - track: cursor-2026
        status: yes
        noteIds: [4]
        target:
          kind: dated-documentation
          revision: current Cursor MCP documentation observed 2026-08-28
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: transport
            value: the configured HTTP endpoint must be reachable and may be restricted by authentication, enterprise MCP policy, and URL/network allowlists
        evidence:
          - resourceId: cursor-mcp-docs
            type: documented
            observedAt: 2026-08-28
  - harness: gemini-cli
    versions:
      - track: current
        status: yes
        noteIds: [3]
        target:
          kind: dated-documentation
          revision: Gemini CLI MCP documentation updated 2026-06-18
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: transport
            value: the configured endpoint must be reachable and can require headers, OAuth, or other documented authentication providers
        evidence:
          - resourceId: google-gemini-cli-mcp-docs
            type: documented
            observedAt: 2026-08-28
  - harness: grok-bot-desktop
    versions:
      - track: current
        status: yes
        noteIds: [1]
        target:
          kind: hosted-observation
          revision: 2026-08-28 Agent Plugins compatible-client listing
          observedAt: 2026-08-28
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: transport support is registry-listed and was not independently tested by Can My Agent Use
          - type: policy
            value: organization server and network allowlists can block a remote server
        evidence:
          - resourceId: agent-plugins-grok-bot-client
            type: listed
            observedAt: 2026-08-28
  - harness: cline
    versions:
      - track: current
        status: yes
        noteIds: [5]
        target:
          kind: dated-documentation
          revision: current Cline MCP documentation observed 2026-08-28
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: transport
            value: the endpoint must be reachable and `type` must be set to `streamableHttp`; omitted remote types retain legacy SSE behavior for compatibility
        evidence:
          - resourceId: cline-mcp-docs
            type: documented
            observedAt: 2026-08-28
  - harness: continue
    versions:
      - track: current
        status: yes
        noteIds: [6]
        target:
          kind: dated-documentation
          revision: Continue source commit 5522c6f44ca0 and current documentation observed 2026-08-28
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: transport
            value: the configured endpoint must be reachable and may require API-key or custom-header configuration; native desktop OAuth is separately limited
        evidence:
          - resourceId: continue-mcp-docs
            type: documented
            observedAt: 2026-08-28
          - resourceId: continue-mcp-client-source
            type: documented
            observedAt: 2026-08-28
  - harness: zed-agent
    versions:
      - track: current
        status: yes
        noteIds: [7]
        target:
          kind: dated-documentation
          revision: Zed source commit e3adf43f37d7 and current documentation observed 2026-08-28
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: protocol-revision
            value: the pinned source negotiates MCP through revision 2025-11-25; it does not yet advertise the catalog's 2026-07-28 revision
          - type: transport
            value: the remote endpoint must be reachable and may require configured headers or Zed's OAuth flow
        evidence:
          - resourceId: zed-mcp-docs
            type: documented
            observedAt: 2026-08-28
          - resourceId: zed-mcp-http-source
            type: documented
            observedAt: 2026-08-28
  - harness: windsurf
    versions:
      - track: current
        status: yes
        noteIds: [96]
        target:
          kind: dated-documentation
          revision: "Devin Local customizations"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Install the server at the appropriate project or user scope."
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
          - type: transport
            value: "supports Streamable HTTP transport for remote MCP endpoints configured with serverUrl or url"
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
          - type: transport
            value: "Streamable HTTP for custom remote MCP servers"
        evidence:
          - resourceId: xai-grok-custom-mcp-tunneling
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
          - type: transport
            value: "Streamable HTTP transport for remote MCP servers"
        evidence:
          - resourceId: github-copilot-cli-mcp-servers
            type: documented
            observedAt: 2026-09-02
---

### Which URL belongs in the client?

Look for the MCP endpoint in the publisher’s instructions. Its path often ends in `/mcp`, but a server can choose a different path. A browser visit alone does not establish compatibility. The [July 2026 transport specification](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports) sends requests by HTTP POST and allows a JSON response or a stream of events for that request.

### How to recognize the setting

- **Codex CLI** accepts a URL for a [Streamable HTTP connection](https://learn.chatgpt.com/docs/extend/mcp?surface=cli). A server configured with a command starts a local process instead.
- **Claude Code** accepts `http` and `streamable-http` as equivalent configuration types. [Claude Code transport options](https://code.claude.com/docs/en/mcp)
- **GitHub Copilot in VS Code** uses `http` for Streamable HTTP. Its user setup form can also configure a separate legacy SSE server. [Copilot configuration](https://code.visualstudio.com/docs/agents/reference/mcp-configuration)
- **Grok Build desktop** lists Streamable HTTP, legacy SSE and stdio independently. The Terminal UI has its own setup. [Grok Build MCP guide](https://docs.grok.com/build/agents-window/mcp)

### What if an older integration stops working?

Seeing `text/event-stream` in a response does not identify the legacy transport. Confirm whether the client expects a single MCP URL or the [older SSE connection](/features/mcp-legacy-sse). Also check the protocol revision. The [2026-07-28 changes](https://modelcontextprotocol.io/specification/2026-07-28/changelog) removed protocol sessions and the session ID header for that revision. Deployments using earlier revisions can behave differently.

A successful network connection can still require [OAuth](/features/mcp-oauth) or permission to call an individual [tool](/features/mcp-tools).
