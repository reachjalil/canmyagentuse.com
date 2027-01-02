---
title: MCP tools
description: "Compare ChatGPT, Claude, Codex, VS Code and Grok Build support for MCP tools. Check free-plan limits, permissions, local servers and remote connections."
slug: mcp-tools
locale: en
seoTitle: "Which AI clients can use MCP tools? Support and setup"
socialTitle: Can my agent use MCP tools?
socialDescription: "Compare ChatGPT, Claude, Codex, VS Code and Grok Build support for MCP tools. Check free-plan limits, permissions, local servers and remote connections."
llmSummary: "An MCP tool lets an agent take an action such as finding a ticket. The right setup depends on where the server runs and which actions your account can approve."
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: feature
status: published
tags:
  - interfaces
  - mcp
updated: 2027-01-02
published: 2026-08-28
category: interfaces
summary: "An MCP tool lets an agent take an action such as finding a ticket. The right setup depends on where the server runs and which actions your account can approve."
specLabel: MCP 2026-07-28
specification:
  id: mcp
  revision: "2026-07-28"
  maturity: published
  role: host or client invoking server tools
  authority: MCP project / AAIF ecosystem
  canonicalUrl: https://modelcontextprotocol.io/specification/2026-07-28/server/tools
aliases: [MCP tool calling, tools/list, tools/call]
parent: mcp
related: [mcp-resources, mcp-prompts, mcp-apps]
highlight: true
notes:
  - id: 100
    text: "Devin CLI · Reviewed 2027-01-02. Devin discovers server tools and can call them through its normal permission system."
  - id: 99
    text: "Devin Local in Devin Desktop · Reviewed 2027-01-02. Devin discovers server tools and can call them through its normal permission system."
  - id: 98
    text: "Replit Agent · Reviewed 2027-01-02. Replit retrieves tools from a connected MCP server. Mention the service and task in chat to use them in a project."
  - id: 97
    text: "Devin web · Reviewed 2027-01-02. Use Test tools for a saved HTTP or SSE connection. For a stdio server, select Use MCP and check the available tools in a session."
  - id: 96
    text: "Perplexity web · Reviewed 2027-01-02. Open Plugins, choose Add custom and add a remote MCP connector. After authorization, the server’s tools can be available to Perplexity."
  - id: 95
    text: "ChatGPT desktop · Reviewed 2027-01-02. Open an installed plugin in a new desktop chat to use the MCP tools it provides. Some plugins contain skills alone."
  - id: 94
    text: "GitHub Copilot cloud agent · Reviewed 2027-01-02. Choose tools from a configured server for the cloud agent to call. GitHub documents autonomous invocation for these tools."
  - id: 93
    text: "Gemini web · Reviewed 2027-01-01. In Gemini web, add a custom MCP server and select the connected app with @ to use its tools in chat or tasks."
  - id: 92
    text: "Claude desktop · Reviewed 2027-01-01. Claude Desktop can run local MCP extensions and use remote connectors. Remote connections originate from Anthropic’s infrastructure."
  - id: 91
    text: "Claude web · Reviewed 2027-01-01. Claude web can call tools from a custom remote connector, including on a Free account."
  - id: 90
    text: "ChatGPT web · Reviewed 2027-01-01. In ChatGPT web, add a custom MCP server through Plugins and review the tools it exposes. The current setup no longer requires a separate Developer Mode switch."
  - id: 89
    text: "Claude Code · Reviewed 2027-01-01. Claude Code can call tools from local processes or remote servers. Use /mcp to check the configured connection."
  - id: 88
    text: "Codex CLI · Reviewed 2027-01-01. Codex CLI can use tools from configured external servers. A server supplies the functions and executes their requests."
  - id: 87
    text: "VS Code Copilot · Reviewed 2027-01-01. Copilot can discover and call server tools inside VS Code."
  - id: 86
    text: "Grok Build Terminal UI · Reviewed 2027-01-01. The terminal exposes server tools alongside built-in tools and prefixes names with the server identifier."
  - id: 85
    text: "Grok Build desktop · Reviewed 2027-01-01. Desktop sessions can select and invoke enabled MCP tools. Inspect the proposed arguments in the approval prompt."
  - id: 84
    text: "Evidence checked 2026-08-31: Chrome WebMCP is an MCP-inspired page API rather than an MCP client; it does not implement MCP tools/list or tools/call even though both systems expose structured tools."
  - id: 83
    text: "Evidence checked 2026-08-29: exhaustive stable-source review establishes that Aider v0.86.0 does not implement MCP tools/list or tools/call; shell commands and model-provider APIs are not MCP tools."
  - id: 28
    text: "Evidence checked 2026-08-29: current Devin Desktop documentation says both default Devin Local and legacy Cascade discover and invoke tools from configured MCP servers, with permission and organization controls."
  - id: 5
    text: "Evidence checked 2026-08-28: Cursor documents local and remote MCP transports and automatic use of discovered MCP tools by Agent."
  - id: 7
    text: "Evidence checked 2026-08-28: Gemini CLI documents configured MCP server discovery and invocation of the tools those servers expose."
  - id: 8
    text: "Evidence checked 2026-08-28: VS Code documents MCP tools as a supported agent tool type and supports local or remote MCP servers in Copilot agent mode."
  - id: 10
    text: "Evidence checked 2026-08-28: xAI documents that Grok Bot connects to tools through plugins and MCP servers, while hosted MCP tool calls are run on the Bot computer's behalf; team MCP policy can disable servers or member-added configurations."
  - id: 11
    text: "Evidence checked 2026-08-28: xAI documents that Grok Web discovers tools exposed by a custom remote MCP connector and makes them available in conversations."
  - id: 16
    text: "Evidence checked 2026-08-28: Gemini web can connect a custom app by its MCP server URL and use that app in prompts, but only through Gemini Spark under narrow account, age, language, and region eligibility."
  - id: 18
    text: "Evidence checked 2026-08-28: Mistral documents custom MCP connectors whose functions Work can call, and identifies Vibe as the successor name for Le Chat with settings and plans carried over."
  - id: 21
    text: "Evidence checked 2026-08-28: Amp CLI documents local and remote MCP servers as sources of additional tools, with CLI configuration, approval, and OAuth paths."
  - id: 23
    text: "Evidence checked 2026-08-29: goose CLI v1.48.0 documents MCP servers as extensions and its pinned client implementation performs paginated `tools/list` discovery and `tools/call` invocation."
  - id: 24
    text: "Evidence checked 2026-08-28: OpenCode documents local and remote MCP servers whose tools are made available to its agents."
  - id: 27
    text: "Evidence checked 2026-08-28: current Devin Desktop documentation preserves MCP tool consumption for the legacy Cascade agent, while new tabs default to Devin Local and use a separate configuration path."
  - id: 101
    text: "GitHub Copilot CLI includes the GitHub MCP server. Open the /mcp dashboard to review servers or use /mcp add for another one."
  - id: 102
    text: "Warp agents can call tools from enabled MCP servers. Check Settings → Agents → MCP servers to see which ones are enabled."
  - id: 103
    text: "In Settings → Library, expand Advanced settings and choose Add workspace MCP. Enter the name and server URL for the current workspace."
  - id: 104
    text: "Zed Agent can use an installed MCP server. In Settings → AI → MCP Servers, the indicator should show Server is active."
  - id: 105
    text: "Open MCP Servers in the Cline extension to add a local server or a remote URL. The Configure tab opens the extension’s MCP configuration."
  - id: 106
    text: "Continue can use tools from MCP servers in its editor extension. Workspace configuration can live under .continue/mcpServers/."
  - id: 107
    text: "Connect a server under Settings → Tools → AI Assistant → Model Context Protocol and click Apply. In chat, available tools can be invoked manually with a slash command."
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
  - id: review-rhcatalog-2027-01
    title: "Replit — Replit MCP server catalog"
    href: "https://docs.replit.com/features/mcp/overview"
    kind: docs
    publisher: "Replit"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Install an integration and authorize the project"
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
  - id: review-ohdir-2027-01
    title: "OpenAI — Find and connect ChatGPT plugins"
    href: "https://help.openai.com/en/articles/20001256-plugins-in-chatgpt"
    kind: docs
    publisher: "OpenAI"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Directory, workspace permissions and connected apps"
  - id: review-ohplugins-2027-01
    title: "OpenAI — Plugins in ChatGPT and Codex"
    href: "https://learn.chatgpt.com/docs/plugins"
    kind: docs
    publisher: "OpenAI"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Supported surfaces, plugin components and MCP tools"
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
  - id: review-clc-2027-01
    title: "Anthropic — MCP in Claude Code"
    href: "https://code.claude.com/docs/en/mcp"
    kind: docs
    publisher: "Anthropic"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Adding MCP servers, OAuth and running Claude Code as a server"
  - id: review-ops-2027-01
    title: "OpenAI — Codex MCP server removal"
    href: "https://learn.chatgpt.com/docs/mcp-server"
    kind: docs
    publisher: "OpenAI"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Removed commands, migration to the app server and continuing MCP client support"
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
  - id: chrome-webmcp-compare-mcp-tools
    title: "Google Chrome — When to use WebMCP and MCP"
    href: https://developer.chrome.com/docs/ai/webmcp/compare-mcp
    kind: docs
    publisher: Google Chrome
    evidenceType: documented
    reviewedAt: 2026-08-31
    locator: "Functions and purpose; MCP is for backend; WebMCP is for frontend"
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
  - id: cursor-mcp
    title: Cursor — Model Context Protocol
    href: https://docs.cursor.com/context/model-context-protocol
    kind: docs
    publisher: Cursor
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: gemini-cli-mcp
    title: Gemini CLI — MCP server documentation
    href: https://github.com/google-gemini/gemini-cli/blob/main/docs/tools/mcp-server.md
    kind: docs
    publisher: Google
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: vscode-agent-tools
    title: Visual Studio Code — Tools in agents
    href: https://code.visualstudio.com/docs/copilot/concepts/tools
    kind: docs
    publisher: Microsoft
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: xai-grok-bot-team-mcp
    title: xAI — Grok Bot for teams and enterprises
    href: https://docs.grok.com/grok-bot/teams-and-enterprises
    kind: docs
    publisher: xAI
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Plugins and MCP policy
  - id: xai-grok-web-mcp
    title: xAI — Grok connectors
    href: https://docs.grok.com/grok/connectors
    kind: docs
    publisher: xAI
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Custom MCP connectors
  - id: google-gemini-spark-custom-apps
    title: Google — Connect custom MCP apps for Gemini Spark
    href: https://support.google.com/gemini/answer/17209137
    kind: docs
    publisher: Google
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: What you need; connect a custom app
  - id: mistral-work-mcp-connectors
    title: Mistral — MCP connectors for Work
    href: https://docs.mistral.ai/vibe/work/web/connectors/mcp-connectors
    kind: docs
    publisher: Mistral AI
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Configuring a custom connector; per-function permissions
  - id: mistral-le-chat-vibe-rename
    title: Mistral — Vibe gets to work
    href: https://mistral.ai/news/vibe-agent/
    kind: note
    publisher: Mistral AI
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Le Chat is now Vibe; Vibe for work
  - id: amp-cli-mcp-tools
    title: Amp — MCP
    href: https://ampcode.com/docs/customize/mcp
    kind: docs
    publisher: Amp
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: MCP; workspace trust; OAuth
  - id: goose-mcp-extensions
    title: goose v1.48.0 — Using Extensions
    href: https://github.com/aaif-goose/goose/blob/25021517f12cab87c94bed0874fe7d28168dc264/documentation/docs/getting-started/using-extensions.md
    kind: docs
    publisher: Agentic AI Foundation
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "MCP extension model; MCP Servers; CLI command-line and Streamable HTTP extensions"
  - id: goose-v1-48-mcp-client-source
    title: goose v1.48.0 — MCP client implementation
    href: https://github.com/aaif-goose/goose/blob/25021517f12cab87c94bed0874fe7d28168dc264/crates/goose/src/agents/mcp_client.rs
    kind: docs
    publisher: Agentic AI Foundation
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "tools/list and tools/call, lines 867-958"
  - id: opencode-mcp-servers-v2
    title: OpenCode — MCP servers
    href: https://opencode.ai/docs/mcp-servers/
    kind: docs
    publisher: OpenCode
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Configure servers; local and remote servers
  - id: windsurf-cascade-mcp-current
    title: Devin Desktop — Model Context Protocol for Cascade
    href: https://docs.devin.ai/desktop/cascade/mcp
    kind: docs
    publisher: Cognition
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Cascade MCP scope; adding a new MCP; configuring MCP tools
  - id: cognition-desktop-local-mcp-tools
    title: Cognition — MCP Overview
    href: https://docs.devin.ai/cli/extensibility/mcp/overview
    kind: docs
    publisher: Cognition
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "How It Works; Tool discovery; Tool execution; Permission Control"
  - id: cognition-desktop-cascade-mcp-tools
    title: Cognition — Model Context Protocol for Cascade
    href: https://docs.devin.ai/desktop/cascade/mcp
    kind: docs
    publisher: Cognition
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Adding a new MCP; Configuring MCP tools; General Information"
  - id: review-cmcp23-2027-01
    title: "Adding MCP servers for GitHub Copilot CLI"
    href: "https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers"
    kind: docs
    publisher: "GitHub"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Built-in GitHub server and the interactive /mcp add transport choices"
  - id: review-wtools23-2027-01
    title: "MCP servers for local Warp agents"
    href: "https://docs.warp.dev/agents/capabilities/mcp/"
    kind: docs
    publisher: "Warp"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Managing project servers, authentication and configuration examples"
  - id: review-wpermit23-2027-01
    title: "Warp agent profiles and permissions"
    href: "https://docs.warp.dev/agents/capabilities/agent-profiles-permissions/"
    kind: docs
    publisher: "Warp"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Settings for commands and MCP server access"
  - id: review-owapp23-2027-01
    title: "Add a custom MCP server to OpenWork"
    href: "https://openworklabs.com/docs/start-here/connect-your-stack/add-an-mcp-server"
    kind: docs
    publisher: "OpenWork"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Settings, Library, workspace scope and device OAuth"
  - id: review-zedmcp-2027-01
    title: "MCP servers in Zed"
    href: "https://zed.dev/docs/ai/mcp"
    kind: docs
    publisher: "Zed"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Supported features, custom servers and the active indicator"
  - id: review-zedext-2027-01
    title: "External agents in Zed"
    href: "https://zed.dev/docs/ai/external-agents"
    kind: docs
    publisher: "Zed"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Agent Client Protocol and tool ownership"
  - id: review-clinemcp-2027-01
    title: "Adding MCP servers in Cline"
    href: "https://docs.cline.bot/mcp/mcp-overview"
    kind: docs
    publisher: "Cline"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "IDE configuration and local and remote server examples"
  - id: review-contmcp-2027-01
    title: "MCP servers in Continue"
    href: "https://docs.continue.dev/customize/deep-dives/mcp"
    kind: docs
    publisher: "Continue"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Agent mode, workspace YAML and transport options"
  - id: review-contmode-2027-01
    title: "Getting started with Continue Agent mode"
    href: "https://docs.continue.dev/ide-extensions/agent/quick-start"
    kind: docs
    publisher: "Continue"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Mode selector and model support"
  - id: review-jetmcp-2027-01
    title: "Connect JetBrains AI Assistant to an MCP server"
    href: "https://www.jetbrains.com/help/ai-assistant/mcp.html"
    kind: docs
    publisher: "JetBrains"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Transports, server levels, command selection and status"
support:
  - harness: devin-cli
    versions:
      - track: current
        status: yes
        noteIds: [100]
        target:
          kind: dated-documentation
          revision: "Devin CLI MCP overview"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: auth
            value: "Devin CLI names tools mcp__<server>__<tool>. Interactive permission rules still apply."
        evidence:
          - resourceId: review-dlclim-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: replit-agent
    versions:
      - track: current
        status: yes
        noteIds: [98]
        target:
          kind: dated-documentation
          revision: "Connect Replit to MCP servers"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: auth
            value: "Install or enable the server and sign in if prompted. Check which account the workspace uses."
        evidence:
          - resourceId: review-rhmcp-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-rhcatalog-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: devin-web
    versions:
      - track: current
        status: yes
        noteIds: [97]
        target:
          kind: dated-documentation
          revision: "Devin MCP servers and plugin marketplace"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: transport
            value: "A successful connection and a successful tool call are different checks. Verify the enabled tools using an account with the required access."
        evidence:
          - resourceId: review-dhmcp-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: perplexity-web
    versions:
      - track: current
        status: yes
        noteIds: [96]
        target:
          kind: dated-documentation
          revision: "Custom remote connectors"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: auth
            value: "An organization must enable its connector before members can connect it. Adding a plugin alone may leave the service disconnected."
        evidence:
          - resourceId: review-phremote-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: chatgpt-desktop
    versions:
      - track: current
        status: yes
        noteIds: [95]
        target:
          kind: dated-documentation
          revision: "Plugins in ChatGPT and Codex"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: auth
            value: "Check for the relevant tool in the chosen mode and connect the service account when required. The plugin cannot grant additional provider permissions."
        evidence:
          - resourceId: review-ohplugins-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-ohdir-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: github-copilot-cloud
    versions:
      - track: current
        status: yes
        noteIds: [94]
        target:
          kind: dated-documentation
          revision: "Configure MCP servers for Copilot cloud agent"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: policy
            value: "Review the repository’s tool allowlist. The separate code review feature has additional read-only requirements."
        evidence:
          - resourceId: review-gccconfig-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: claude-desktop
    versions:
      - track: current
        status: partial
        noteIds: [92]
        target:
          kind: dated-documentation
          revision: "Local MCP servers on Claude Desktop"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "A remote connector cannot reach a private localhost server by default. Local extensions have a distinct install and policy path."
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
        status: partial
        noteIds: [91]
        target:
          kind: dated-documentation
          revision: "Remote MCP connectors"
          observedAt: 2027-01-01
        environmentProfile: hosted-default
        qualifiers:
          - type: plan
            value: "Free users can add one custom remote connector. Team and Enterprise access depends on organization settings."
        evidence:
          - resourceId: review-clm-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: chatgpt-web
    versions:
      - track: current
        status: partial
        noteIds: [90]
        target:
          kind: dated-documentation
          revision: "Custom MCP servers in ChatGPT"
          observedAt: 2027-01-01
        environmentProfile: hosted-default
        qualifiers:
          - type: plan
            value: "Full custom MCP is documented for Business and Enterprise/Edu. Workspace owners control creation and access."
        evidence:
          - resourceId: review-opm-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: claude-cli
    versions:
      - track: current
        status: yes
        noteIds: [89]
        target:
          kind: dated-documentation
          revision: "MCP in Claude Code"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: "Authentication, project trust and tool permissions still apply."
        evidence:
          - resourceId: review-clc-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: codex-cli
    versions:
      - track: current
        status: yes
        noteIds: [88]
        target:
          kind: dated-documentation
          revision: "MCP connections in Codex CLI"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Confirm the server is enabled and available to the current CLI session."
        evidence:
          - resourceId: review-opc-2027-01
            type: documented
            observedAt: 2027-01-01
          - resourceId: review-ops-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: grok-build-tui
    versions:
      - track: current
        status: yes
        noteIds: [86]
        target:
          kind: dated-documentation
          revision: "Grok Build — Terminal UI MCP servers"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Check the source of each configuration with grok inspect."
        evidence:
          - resourceId: grok-build-t-mcp
            type: documented
            observedAt: 2027-01-01
  - harness: chrome-webmcp-preview
    versions:
      - track: current
        status: no
        stage: experimental
        noteIds: [84]
        target:
          kind: dated-documentation
          revision: Chrome 153 WebMCP origin-trial documentation
          observedAt: 2026-08-31
        environmentProfile: preview-enabled
        qualifiers:
          - type: origin-trial
            value: WebMCP is an experimental Chrome origin trial from Chrome 149; local development requires the enable-webmcp-testing flag
          - type: protocol-revision
            value: the cell covers MCP server tools/list and tools/call; WebMCP exposes its own page-local APIs instead
        evidence:
          - resourceId: chrome-webmcp-compare-mcp-tools
            type: documented
            observedAt: 2026-08-31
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
            value: "no MCP tool-consuming or tool-serving role"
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
  - harness: grok-web
    versions:
      - track: current
        status: yes
        noteIds: [11]
        target:
          kind: hosted-observation
          revision: 2026-08-28 Grok Web connector documentation observation
          observedAt: 2026-08-28
        environmentProfile: hosted-default
        qualifiers:
          - type: transport
            value: custom MCP servers must be remotely reachable; local-only servers require a separate tunnel
          - type: auth
            value: server authentication and provider permissions can be required
        evidence:
          - resourceId: xai-grok-web-mcp
            type: documented
            observedAt: 2026-08-28
  - harness: cursor
    versions:
      - track: current
        status: yes
        noteIds: [85]
        target:
          kind: dated-documentation
          revision: "Grok Build — Desktop MCP"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: "Tools follow Run Mode and server availability in Customize."
        evidence:
          - resourceId: grok-build-d-mcp
            type: documented
            observedAt: 2027-01-01
      - track: cursor-2026
        status: yes
        noteIds: [5]
        target:
          kind: dated-documentation
          revision: current Cursor documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers: []
        evidence:
          - resourceId: cursor-mcp
            type: documented
            observedAt: 2026-08-28
  - harness: gemini-cli
    versions:
      - track: current
        status: yes
        noteIds: [7]
        target:
          kind: dated-documentation
          revision: current Gemini CLI documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers: []
        evidence:
          - resourceId: gemini-cli-mcp
            type: documented
            observedAt: 2026-08-28
  - harness: vscode-copilot
    versions:
      - track: current
        status: yes
        noteIds: [87]
        target:
          kind: dated-documentation
          revision: "Copilot MCP capability table"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: "The server tool filter, session settings and approval rules determine which tools can run."
        evidence:
          - resourceId: review-vs-2027-01
            type: documented
            observedAt: 2027-01-01
      - track: vscode-2026
        status: yes
        noteIds: [8]
        target:
          kind: dated-documentation
          revision: current VS Code documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers: []
        evidence:
          - resourceId: vscode-agent-tools
            type: documented
            observedAt: 2026-08-28
  - harness: openwork-desktop
    versions:
      - track: current
        status: yes
        noteIds: [103]
        target:
          kind: dated-documentation
          revision: "Add a custom MCP server to OpenWork"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: auth
            value: "For servers that need OAuth, the documented device sign-in path expects dynamic client registration."
        evidence:
          - resourceId: review-owapp23-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: grok-bot-desktop
    versions:
      - track: current
        status: yes
        noteIds: [10]
        target:
          kind: hosted-observation
          revision: 2026-08-28 Grok Bot desktop documentation observation
          observedAt: 2026-08-28
        environmentProfile: hosted-default
        qualifiers:
          - type: policy
            value: team MCP allowlists, denylists, member-install policy, and network allowlists can disable a server
          - type: auth
            value: sign-in tokens for hosted MCP servers remain with the backend that runs tool calls on the computer's behalf
        evidence:
          - resourceId: xai-grok-bot-team-mcp
            type: documented
            observedAt: 2026-08-28
  - harness: cline
    versions:
      - track: current
        status: yes
        noteIds: [105]
        target:
          kind: dated-documentation
          revision: "Adding MCP servers in Cline"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Check the configuration used by the extension. The separate CLI can have a different settings file."
        evidence:
          - resourceId: review-clinemcp-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: continue
    versions:
      - track: current
        status: yes
        noteIds: [106]
        target:
          kind: dated-documentation
          revision: "MCP servers in Continue"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Select Agent mode with a model that supports tools. Chat mode has no tools and Plan limits operations to a read-only set."
        evidence:
          - resourceId: review-contmcp-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-contmode-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: zed-agent
    versions:
      - track: current
        status: yes
        noteIds: [104]
        target:
          kind: dated-documentation
          revision: "MCP servers in Zed"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "External agents can also have their own MCP configuration. Check which agent owns the thread."
        evidence:
          - resourceId: review-zedmcp-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-zedext-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: gemini-web
    versions:
      - track: current
        status: partial
        noteIds: [93]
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
      - track: gemini-2026
        status: partial
        noteIds: [16]
        target:
          kind: hosted-observation
          revision: 2026-08-28 Gemini Apps Help observation
          observedAt: 2026-08-28
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: custom MCP apps are available only in Gemini Spark
          - type: region
            value: limited to users age 18 or over in the United States and to English
          - type: policy
            value: requires a personal Google Account with Keep Activity enabled and is unavailable to work or school accounts
        evidence:
          - resourceId: google-gemini-spark-custom-apps
            type: documented
            observedAt: 2026-08-28
  - harness: le-chat
    versions:
      - track: current
        status: yes
        noteIds: [18]
        target:
          kind: hosted-observation
          revision: 2026-08-28 Mistral Work documentation observation
          observedAt: 2026-08-28
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: Mistral renamed Le Chat to Vibe and carries existing conversations settings and plans into the successor surface
          - type: policy
            value: an administrator must add the MCP connector and per-function approval rules can apply
          - type: transport
            value: custom servers must be reachable over HTTPS
        evidence:
          - resourceId: mistral-work-mcp-connectors
            type: documented
            observedAt: 2026-08-28
          - resourceId: mistral-le-chat-vibe-rename
            type: documented
            observedAt: 2026-08-28
  - harness: amp-cli
    versions:
      - track: current
        status: yes
        noteIds: [21]
        target:
          kind: dated-documentation
          revision: current Amp MCP documentation observed 2026-08-28
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: workspace MCP servers require explicit approval before running
        evidence:
          - resourceId: amp-cli-mcp-tools
            type: documented
            observedAt: 2026-08-28
  - harness: copilot-cli
    versions:
      - track: current
        status: yes
        noteIds: [101]
        target:
          kind: dated-documentation
          revision: "Adding MCP servers for GitHub Copilot CLI"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: "An organization can limit available servers to entries on its allowlist."
        evidence:
          - resourceId: review-cmcp23-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: goose
    versions:
      - track: current
        status: yes
        noteIds: [23]
        target:
          kind: release
          revision: goose CLI v1.48.0 commit 25021517f12cab87c94bed0874fe7d28168dc264
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: "extension enablement, available-tools filters, permission policy, server health, and timeout determine which tools can be invoked"
        evidence:
          - resourceId: goose-mcp-extensions
            type: documented
            observedAt: 2026-08-29
          - resourceId: goose-v1-48-mcp-client-source
            type: documented
            observedAt: 2026-08-29
  - harness: opencode
    versions:
      - track: current
        status: yes
        noteIds: [24]
        target:
          kind: dated-documentation
          revision: current OpenCode v2 documentation observed 2026-08-28
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: server and tool enablement and tool permissions determine agent access
        evidence:
          - resourceId: opencode-mcp-servers-v2
            type: documented
            observedAt: 2026-08-28
  - harness: jetbrains-ai
    versions:
      - track: current
        status: yes
        noteIds: [107]
        target:
          kind: dated-documentation
          revision: "Connect JetBrains AI Assistant to an MCP server"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Open the Status icon to review the available tools. The Level column determines whether the connection is project-specific or global."
        evidence:
          - resourceId: review-jetmcp-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: warp
    versions:
      - track: current
        status: yes
        noteIds: [102]
        target:
          kind: dated-documentation
          revision: "MCP servers for local Warp agents"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: "A profile can require approval for a server. Project servers must be enabled again after a restart."
        evidence:
          - resourceId: review-wtools23-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-wpermit23-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: windsurf
    versions:
      - track: current
        status: yes
        noteIds: [99]
        target:
          kind: dated-documentation
          revision: "Devin Local customizations"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: auth
            value: "By default, Devin Local asks before calling an MCP tool. An administrator or a saved permission can change that."
        evidence:
          - resourceId: review-dlcustom-2027-01
            type: documented
            observedAt: 2027-01-02
      - track: windsurf-2026
        status: yes
        noteIds: [28]
        target:
          kind: dated-documentation
          revision: current Devin Desktop MCP documentation observed 2026-08-29
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: default Devin Local and legacy Cascade both invoke MCP tools through separate configuration paths
          - type: transport
            value: Devin Local supports stdio and Streamable HTTP with documented SSE fallback; Cascade documents stdio, Streamable HTTP, and SSE
          - type: auth
            value: remote servers can use OAuth, with separate OAuth sessions for the two MCP clients
          - type: runtime
            value: Devin Local MCP tools participate in its allow, deny, and ask permission system
          - type: policy
            value: enterprise administrators can disable MCP or enforce registries and allowlists
        evidence:
          - resourceId: cognition-desktop-local-mcp-tools
            type: documented
            observedAt: 2026-08-29
          - resourceId: cognition-desktop-cascade-mcp-tools
            type: documented
            observedAt: 2026-08-29
---

### Can I use my existing server?

Start with the address or command the server publisher provides. A command usually starts a [local stdio server](/features/mcp-stdio). An HTTPS endpoint usually connects to a [Streamable HTTP server](/features/mcp-streamable-http). Some older servers provide [SSE](/features/mcp-legacy-sse) instead.

- **ChatGPT web.** Owners or authorized members can add a connection from Plugins in eligible workspaces. The current flow checks the server and discovers its tools. Business, Enterprise and Edu have different creation permissions. [OpenAI setup guide](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt)
- **Claude web and desktop.** Free accounts can add one custom remote connector. The request originates in Anthropic’s cloud, so a server available only on your laptop needs a different path. Claude Desktop also supports locally installed extensions. [Remote connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) and [local extensions](https://support.claude.com/en/articles/10949351-getting-started-with-local-mcp-servers-on-claude-desktop)
- **Codex CLI and Claude Code.** Both document command-based servers and remote HTTP. Check the exact environment running the command, especially in a container. [Codex configuration](https://learn.chatgpt.com/docs/extend/mcp?surface=cli) and [Claude Code configuration](https://code.claude.com/docs/en/mcp)
- **VS Code and Grok Build.** Both can use tools in the editor. [VS Code](https://code.visualstudio.com/docs/agents/reference/mcp-configuration) has different settings for native and older sessions. [Grok Build](https://docs.grok.com/build/agents-window/mcp) lets you inspect proposed arguments before approval in its default mode.

### Test one read before a write

Try a lookup whose answer you already know, such as reading the title of a public issue. Check the tool name, account, returned link and permissions. A successful read tells you little about permissions to create, edit or delete. [Compare app access](/compare-apps) to see what each service offers.

[MCP tools](https://modelcontextprotocol.io/specification/2026-07-28/server/tools) can return ordinary text or structured data. [Interactive apps](/features/mcp-apps) and [hosting an MCP server](/features/mcp-server-role) are independent checks.
