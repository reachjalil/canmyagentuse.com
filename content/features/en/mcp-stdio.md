---
title: MCP stdio transport
description: "Choose a client that can launch a local command. Check the executable, working directory and host when a stdio server runs in one app but fails in another."
slug: mcp-stdio
locale: en
seoTitle: "How to run a local MCP server in Codex, Claude Code or VS Code"
socialTitle: MCP stdio transport
socialDescription: "Choose a client that can launch a local command. Check the executable, working directory and host when a stdio server runs in one app but fails in another."
llmSummary: "Codex CLI, Claude Code and VS Code can start a local MCP server over stdio. The executable and its dependencies must be available to the process that launches it."
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: feature
status: published
tags: [interfaces, mcp]
updated: 2027-01-02
published: 2026-08-28
category: interfaces
summary: "Codex CLI, Claude Code and VS Code can start a local MCP server over stdio. The executable and its dependencies must be available to the process that launches it."
specLabel: MCP 2026-07-28
specification:
  id: mcp
  revision: "2026-07-28"
  maturity: published
  role: "transport"
  authority: MCP project / AAIF ecosystem
  canonicalUrl: https://modelcontextprotocol.io/specification/2026-07-28
aliases: ["stdio MCP"]
parent: mcp
related: []
highlight: false
notes:
  - id: 98
    text: "Devin CLI · Reviewed 2027-01-02. A command can start a local MCP server over standard input and output."
  - id: 97
    text: "Devin Local in Devin Desktop · Reviewed 2027-01-02. A command can start a local MCP server over standard input and output."
  - id: 96
    text: "Devin web · Reviewed 2027-01-02. Devin supports command-based MCP servers running inside a session. Configure the command and arguments, then start a session with Use MCP."
  - id: 95
    text: "GitHub Copilot cloud agent · Reviewed 2027-01-02. The cloud agent accepts a local or stdio server definition with a command and arguments."
  - id: 94
    text: "Claude Code · Reviewed 2027-01-01. Claude Code can launch a local command as an MCP server. The child process receives the project directory in its environment."
  - id: 93
    text: "Codex CLI · Reviewed 2027-01-01. Codex can launch a command-based MCP server and communicate with it over standard input and output."
  - id: 92
    text: "VS Code Copilot · Reviewed 2027-01-01. Choose a command-based server in VS Code to launch a local process over stdio."
  - id: 91
    text: "Grok Build Terminal UI · Reviewed 2027-01-01. The grok mcp add command can launch a local server over standard input and output."
  - id: 90
    text: "Grok Build desktop · Reviewed 2027-01-01. The desktop launches a single-user MCP process configured with a local command."
  - id: 89
    text: "Evidence checked 2026-09-02: GitHub Copilot CLI supports local stdio MCP servers via the --transport stdio option or configuration in ~/.copilot/mcp-config.json."
  - id: 81
    text: "Evidence checked 2026-09-02: OpenWork Desktop supports local command-line MCP servers over the standard stdio transport using its embedded OpenCode engine."
  - id: 86
    text: "Evidence checked 2026-09-02: Devin Desktop Cascade supports stdio transport for local MCP servers configured with command, args, and env in ~/.codeium/windsurf/mcp_config.json or installed through the marketplace."
  - id: 84
    text: "Evidence checked 2026-08-29: Claude Desktop extensions package and launch local MCP server processes with a bundled Node runtime. The standard local MCP process transport is assessed as stdio, although the reviewed help page does not literally name the wire transport."
  - id: 83
    text: "Evidence checked 2026-08-29: exhaustive stable-source review establishes that Aider v0.86.0 has no MCP stdio server configuration, subprocess-protocol client, or JSON-RPC transport."
  - id: 73
    text: "Evidence checked 2026-08-29: Amp CLI configures local MCP servers with command, args, and env and documents launching a server through amp mcp add."
  - id: 1
    text: "Evidence checked 2026-08-28: the Agent Plugins compatible-client registry explicitly lists MCP stdio for Grok Bot. This is registry evidence, not an independent transport test."
  - id: 3
    text: "Evidence checked 2026-08-28: Gemini CLI documents spawning local MCP subprocesses and communicating over stdin/stdout."
  - id: 4
    text: "Evidence checked 2026-08-28: Cursor documents stdio as a supported local MCP transport managed by Cursor and provides its command, arguments, and environment configuration fields."
  - id: 5
    text: "Evidence checked 2026-08-28: Cline documents local MCP servers using the stdio transport with command, arguments, environment, and optional working-directory configuration."
  - id: 6
    text: "Evidence checked 2026-08-28: Continue documents local MCP server configurations using a command and arguments, and its pinned desktop client constructs a Stdio client transport."
  - id: 7
    text: "Evidence checked 2026-08-28: Zed documents local custom MCP servers configured with a command, arguments, and environment, and its pinned client uses a dedicated stdio transport."
  - id: 8
    text: "Evidence checked 2026-08-29: goose CLI v1.48.0 supports command-line MCP extensions, spawns the configured child process, and connects through standard input/output."
  - id: 50
    text: "Evidence checked 2026-08-29: JetBrains AI Assistant 2026.2 supports local command-based MCP servers over stdio."
  - id: 51
    text: "Evidence checked 2026-08-29: OpenCode v1.18.25 creates the MCP SDK stdio client transport for enabled local server commands with project working directory and configured environment."
  - id: 52
    text: "Evidence checked 2026-08-29: Warp launches local command-based MCP servers over stdio, including documented npx and Docker configurations."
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
  - id: review-gccconfig-2027-01
    title: "GitHub — Configure MCP servers for Copilot cloud agent"
    href: "https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/configure-mcp-servers"
    kind: docs
    publisher: "GitHub"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Tool access, limitations and required keys for local and remote servers"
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
  - id: review-vsuser-2027-01
    title: "Microsoft — Add and use MCP servers in VS Code"
    href: "https://code.visualstudio.com/docs/agent-customization/mcp-servers"
    kind: docs
    publisher: "Microsoft"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Set up a server and select its host"
  - id: review-vsconf-2027-01
    title: "Microsoft — Native MCP configuration reference"
    href: "https://code.visualstudio.com/docs/agents/reference/mcp-configuration"
    kind: docs
    publisher: "Microsoft"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Destination, transport, authentication and configuration fields"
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
    locator: "Local or STDIO: starts a local process and communicates over standard input/output (stdin/stdout); --transport stdio"
  - id: openwork-v01839-stdio
    title: "OpenWork Desktop v0.18.39 — OpenCode MCP client"
    href: https://github.com/different-ai/openwork/blob/63625a4be566256370eebb84ad91b020a0f6cf06/packages/docs/start-here/do-work-with-it/create-a-skill-from-chat.mdx
    kind: docs
    publisher: OpenWork
    evidenceType: documented
    reviewedAt: 2026-09-02
    locator: "OpenCode engine stdio MCP configuration"
  - id: cognition-devin-desktop-mcp
    title: "Cognition — Model Context Protocol (MCP)"
    href: https://docs.devin.ai/desktop/cascade/mcp
    kind: docs
    publisher: Cognition
    evidenceType: documented
    reviewedAt: 2026-09-02
    locator: "One-Click Install via Deeplink; mcp_config.json"
  - id: anthropic-claude-desktop-extension-mcp-process
    title: Anthropic — Deploy enterprise-grade MCP servers with desktop extensions
    href: https://support.claude.com/en/articles/12702546-deploying-enterprise-grade-mcp-servers-with-desktop-extensions
    kind: docs
    publisher: Anthropic
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: Local MCP server packaging, runtime, authentication, and deployment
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
  - id: amp-2026-08-mcp-stdio
    title: "Amp — MCP"
    href: https://ampcode.com/docs/customize/mcp
    kind: docs
    publisher: Amp
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Local command, args, and env configuration"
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
    locator: Transport mechanisms — Stdio Transport
  - id: cursor-mcp-docs
    title: Cursor — Model Context Protocol
    href: https://prod.cursor.com/docs/mcp
    kind: docs
    publisher: Cursor
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Transport table and STDIO server configuration
  - id: cline-mcp-docs
    title: Cline — Model Context Protocol
    href: https://docs.cline.bot/mcp/mcp-overview
    kind: docs
    publisher: Cline
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Configuration examples — Local server (STDIO)
  - id: continue-mcp-docs
    title: Continue — Model Context Protocol
    href: https://docs.continue.dev/customize/deep-dives/mcp
    kind: docs
    publisher: Continue
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: local MCP server configuration
  - id: continue-mcp-client-source
    title: Continue source — MCP desktop client at 5522c6f
    href: https://github.com/continuedev/continue/blob/5522c6f44ca0ac3528b37244818fbfa39b5af470/core/context/mcp/MCPConnection.ts
    kind: docs
    publisher: Continue
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: constructStdioTransport
  - id: zed-mcp-docs
    title: Zed — Model Context Protocol
    href: https://zed.dev/docs/ai/mcp
    kind: docs
    publisher: Zed Industries
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: custom local server configuration
  - id: zed-mcp-client-source
    title: Zed source — MCP client at e3adf43
    href: https://github.com/zed-industries/zed/blob/e3adf43f37d7a2a9c165a78b255d293b0848d2d0/crates/context_server/src/client.rs
    kind: docs
    publisher: Zed Industries
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Client::stdio
  - id: goose-v1-48-using-extensions
    title: goose v1.48.0 — Using Extensions
    href: https://github.com/aaif-goose/goose/blob/25021517f12cab87c94bed0874fe7d28168dc264/documentation/docs/getting-started/using-extensions.md
    kind: docs
    publisher: Agentic AI Foundation
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Command-line and stdio extension configuration, lines 149-164 and 266-365"
  - id: jetbrains-ai-mcp-2026-2
    title: JetBrains AI Assistant — Model Context Protocol
    href: https://www.jetbrains.com/help/ai-assistant/mcp.html
    kind: docs
    publisher: JetBrains
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: Supported transports; Stdio server configuration
  - id: opencode-v1-18-25-mcp-stdio
    title: "OpenCode v1.18.25 — MCP client implementation"
    href: https://github.com/anomalyco/opencode/blob/cb7d8b2f5e44876ef98b661dc10590c915af3a9f/packages/opencode/src/mcp/index.ts#L340-L370
    kind: docs
    publisher: "OpenCode"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "connectLocal; StdioClientTransport"
  - id: warp-mcp
    title: "Warp — Model Context Protocol"
    href: https://docs.warp.dev/agents/capabilities/mcp/
    kind: docs
    publisher: "Warp"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Adding an MCP Server; command-based examples selecting stdio"
support:
  - harness: devin-cli
    versions:
      - track: current
        status: yes
        noteIds: [98]
        target:
          kind: dated-documentation
          revision: "Devin CLI MCP configuration"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "A command after the argument separator selects stdio. The CLI starts the program on its host."
        evidence:
          - resourceId: review-dlclic-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: devin-web
    versions:
      - track: current
        status: yes
        noteIds: [96]
        target:
          kind: dated-documentation
          revision: "Devin MCP servers and plugin marketplace"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: "Test tools is unavailable for stdio. The executable must be available inside the Devin environment."
        evidence:
          - resourceId: review-dhmcp-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: github-copilot-cloud
    versions:
      - track: current
        status: yes
        noteIds: [95]
        target:
          kind: dated-documentation
          revision: "Configure MCP servers for Copilot cloud agent"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: "The command must run in the cloud agent’s environment. A local server on your laptop is outside it."
        evidence:
          - resourceId: review-gccconfig-2027-01
            type: documented
            observedAt: 2027-01-02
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
          - type: transport
            value: "Install dependencies on the machine where Claude Code runs."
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
          revision: "MCP connections in Codex CLI"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: transport
            value: "The command, dependencies and necessary environment variables must be available where the process starts."
        evidence:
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
          revision: "Native MCP configuration reference"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: transport
            value: "Install the executable on the host running Copilot, including in remote or container sessions."
        evidence:
          - resourceId: review-vsconf-2027-01
            type: documented
            observedAt: 2027-01-01
          - resourceId: review-vsuser-2027-01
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
          - type: transport
            value: "Pass a local command and arguments after the separator."
        evidence:
          - resourceId: grok-build-t-mcp
            type: documented
            observedAt: 2027-01-01
  - harness: claude-desktop
    versions:
      - track: current
        status: yes
        noteIds: [84]
        target:
          kind: dated-documentation
          revision: current official Claude Desktop extension documentation reviewed 2026-08-29
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: transport
            value: local packaged MCP process; stdio is an editorial inference because the reviewed help page does not name the wire token
          - type: runtime
            value: desktop extensions can bundle and launch a local MCP server with Anthropic's bundled Node runtime
          - type: auth
            value: local servers can reuse desktop SSO or session credentials under the documented deployment model
        evidence:
          - resourceId: anthropic-claude-desktop-extension-mcp-process
            type: documented
            observedAt: 2026-08-29
        assessmentBasis: editorial-inference
        confidence: provisional
        assessedAt: 2026-08-29
        humanVerificationDesired: true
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
            value: "no MCP stdio transport"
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
            value: "local child-process command transport corresponding to MCP stdio"
          - type: policy
            value: "workspace-configured servers require explicit approval"
        evidence:
          - resourceId: amp-2026-08-mcp-stdio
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
            value: "local process over standard input and output"
          - type: runtime
            value: "Warp starts the command with the app and shuts it down on exit"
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
            value: "stdio"
          - type: runtime
            value: "OpenCode starts the configured server command in the project environment"
        evidence:
          - resourceId: opencode-v1-18-25-mcp-stdio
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
            value: local server command over standard input and output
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
          - type: runtime
            value: "the command must be locally available, pass extension checks, and initialize within the configured timeout"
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
            value: "Runs locally with the command and environment supplied to the editor."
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
            value: Cursor launches the configured local command; executable availability, environment, workspace trust, and enterprise policy can prevent connection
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
            value: stdio servers are started only for trusted folders and use the configured command, arguments, environment, and working directory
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
            value: Cline launches the configured command; executable availability, environment, working directory, and enterprise policy can prevent connection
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
            value: Continue launches the configured local command; executable availability, environment, working directory, and server health can prevent connection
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
          - type: transport
            value: Zed launches the configured local command; executable availability, environment, and server configuration determine connection success
        evidence:
          - resourceId: zed-mcp-docs
            type: documented
            observedAt: 2026-08-28
          - resourceId: zed-mcp-client-source
            type: documented
            observedAt: 2026-08-28
  - harness: windsurf
    versions:
      - track: current
        status: yes
        noteIds: [97]
        target:
          kind: dated-documentation
          revision: "Devin Local customizations"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "The server command must run on the computer hosting Devin Local."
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
            value: "Cascade connects to local MCP servers via stdio transport configured in mcp_config.json with command, args, and env"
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
          - type: transport
            value: "stdio process execution configured in ~/.copilot/mcp-config.json or /mcp add"
        evidence:
          - resourceId: github-copilot-cli-mcp-servers
            type: documented
            observedAt: 2026-09-02
  - harness: openwork-desktop
    versions:
      - track: current
        status: yes
        noteIds: [81]
        target:
          kind: release
          revision: "OpenWork Desktop v0.18.39, commit 63625a4be566256370eebb84ad91b020a0f6cf06"
          observedAt: 2026-09-02
        environmentProfile: local-default
        qualifiers:
          - type: transport
            value: "local stdio subprocess transport supported via OpenCode engine"
        evidence:
          - resourceId: openwork-v01839-stdio
            type: documented
            observedAt: 2026-09-02
---

### Where should the server be installed?

For a command-based connection, the agent launches a process and exchanges messages through its standard input and output. “Local” refers to the environment running the command. A [VS Code remote session](https://code.visualstudio.com/docs/agents/reference/mcp-configuration) may run on a different machine from your laptop.

### It works in my terminal. Why does the agent fail?

1. Check the configured command and its arguments against the provider’s instructions.
2. Confirm the runtime is installed on the same host. A command available through a shell alias may be unavailable to a desktop client.
3. Check the working directory and any environment settings the provider requires. Use the connection details in [Codex](https://learn.chatgpt.com/docs/extend/mcp?surface=cli) or the [Claude Code MCP menu](https://code.claude.com/docs/en/mcp) to confirm the tools appear.

If the provider gave you a hosted URL, check [remote MCP over HTTP](/features/mcp-streamable-http) instead.
