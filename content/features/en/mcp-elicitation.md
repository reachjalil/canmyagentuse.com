---
title: MCP elicitation
description: "See how an MCP server can request missing information during a tool call. Compare interactive Claude Code with cloud sessions and unattended runs."
slug: mcp-elicitation
locale: en
seoTitle: "Can an MCP tool ask me a follow-up question?"
socialTitle: MCP elicitation
socialDescription: "See how an MCP server can request missing information during a tool call. Compare interactive Claude Code with cloud sessions and unattended runs."
llmSummary: "An MCP tool can ask for missing input if the client handles elicitation. Claude Code can present a question in the interactive terminal during a supported task."
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: feature
status: published
tags: [interfaces, mcp]
updated: 2027-01-01
published: 2026-08-28
category: interfaces
summary: "An MCP tool can ask for missing input if the client handles elicitation. Claude Code can present a question in the interactive terminal during a supported task."
specLabel: MCP 2026-07-28
specification:
  id: mcp
  revision: "2026-07-28"
  maturity: published
  role: "client feature"
  authority: MCP project / AAIF ecosystem
  canonicalUrl: https://modelcontextprotocol.io/specification/2026-07-28
aliases: ["elicitation/create"]
parent: mcp
related: []
highlight: false
notes:
  - id: 92
    text: "Claude Code · Reviewed 2027-01-01. In an interactive terminal, a server can request human input during a task through elicitation/create."
  - id: 91
    text: "VS Code Copilot · Reviewed 2027-01-01. During an active turn, the connected client can display both form and URL elicitation requests."
  - id: 90
    text: "Grok Build desktop · Reviewed 2027-01-01. The desktop can answer requests for additional user input initiated by a connected MCP server."
  - id: 89
    text: "Evidence checked 2026-09-03 against the fixed VS Code 1.107 release notes: Visual Studio Code implements MCP Elicitation in Chat, including URL-mode elicitation and enum-choice enhancements for connected MCP servers."
  - id: 83
    text: "Evidence checked 2026-08-29: exhaustive stable-source review establishes that Aider v0.86.0 does not implement MCP elicitation/create or elicitation completion notifications."
  - id: 76
    text: "Evidence checked 2026-08-29: Zed v1.17.2 explicitly says current MCP coverage is Tools and Prompts and invites contributions for Elicitation; its stable client advertises no elicitation capability or handler."
  - id: 74
    text: "Evidence checked 2026-08-29: Cline v4.1.16's exact MCP client declares an empty capability object, while its resolved SDK 1.30.0 rejects elicitation handler registration unless the client advertises elicitation."
  - id: 72
    text: "Evidence checked 2026-08-29: Continue v2.0.0 constructs its MCP client with empty client capabilities, omitting SDK 1.29.0's explicit elicitation capability, and registers no server-initiated request handler."
  - id: 2
    text: "Evidence checked 2026-08-28: Gemini CLI v0.57.0's MCP client registers only the roots client capability and contains no elicitation request handler, so it does not advertise the classic `elicitation/create` capability."
  - id: 3
    text: "Evidence checked 2026-08-28: Cursor's protocol capability table explicitly lists MCP Elicitation as supported server-initiated requests for additional user information."
  - id: 4
    text: "Evidence checked 2026-08-29: goose v1.48.0 advertises MCP elicitation and documents form-mode structured input in the CLI, including accept or cancel behavior and a timeout."
  - id: 51
    text: "Evidence checked 2026-08-29: OpenCode v1.18.25 explicitly leaves the MCP elicitation client capability commented out in the released client options."
issues: []
resources:
  - id: review-clv-2027-01
    title: "Anthropic — Claude Code MCP runtime and tasks"
    href: "https://code.claude.com/docs/en/mcp"
    kind: docs
    publisher: "Anthropic"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "MCP 2026-07-28, compatibility mode, dynamic updates and task result handling"
  - id: review-vs-2027-01
    title: "Microsoft — Copilot MCP capability table"
    href: "https://code.visualstudio.com/api/extension-guides/ai/mcp"
    kind: docs
    publisher: "Microsoft"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Native configuration and supported protocol capabilities"
  - id: grok-build-d-mcp
    title: "Grok Build — Desktop MCP"
    href: https://docs.grok.com/build/agents-window/mcp
    kind: docs
    publisher: "SpaceXSI"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "How it works, protocol support, available tools and approvals"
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
  - id: zed-v1-17-2-mcp-docs
    title: "Zed v1.17.2 — Model Context Protocol"
    href: "https://github.com/zed-industries/zed/blob/c8e44cfa7bda9b2e22c8d6934d78969352e7f61a/docs/src/ai/mcp.md#L12-L25"
    kind: docs
    publisher: "Zed Industries"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Supported Features and Agent Path Support, lines 12–25"
  - id: zed-v1-17-2-mcp-protocol
    title: "Zed v1.17.2 — MCP protocol initialization"
    href: "https://github.com/zed-industries/zed/blob/c8e44cfa7bda9b2e22c8d6934d78969352e7f61a/crates/context_server/src/protocol.rs#L37-L50"
    kind: docs
    publisher: "Zed Industries"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "InitializeParams and exhaustive ClientCapabilities, lines 37–50"
  - id: cline-v4-1-16-mcp-elicitation
    title: "Cline v4.1.16 — MCP client capabilities"
    href: "https://github.com/cline/cline/blob/ebee8ca912a3fd6a4aa97ae615b88f60f8d8ef20/apps/vscode/src/services/mcp/McpHub.ts#L463-L472"
    kind: docs
    publisher: "Cline Bot Inc."
    evidenceType: listed
    reviewedAt: 2026-08-29
    locator: "new Client capabilities declaration"
  - id: cline-v4-1-16-mcp-elicitation-secondary
    title: "MCP TypeScript SDK 1.30.0 — client capability guards"
    href: "https://github.com/modelcontextprotocol/typescript-sdk/blob/2d889f2b329e46680ec9bdd565de4616c497825a/src/client/index.ts#L614-L637"
    kind: docs
    publisher: "Model Context Protocol Project"
    evidenceType: listed
    reviewedAt: 2026-08-29
    locator: "Elicitation and sampling capability guards"
  - id: continue-v2-mcp-client
    title: "Continue v2.0.0 — MCP client capabilities"
    href: https://github.com/continuedev/continue/blob/03b05ef60c378ff06f9e39ada2e22c95fe9ef6ad/core/context/mcp/MCPConnection.ts#L81-L98
    kind: docs
    publisher: "Continue"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Client construction with capabilities: {}"
  - id: mcp-sdk-v1-29-client-capabilities
    title: "MCP TypeScript SDK v1.29.0 — client capabilities"
    href: https://github.com/modelcontextprotocol/typescript-sdk/blob/e12cbd7078db388152f6e839abdbe09ba01f3f32/src/types.ts#L472-L519
    kind: docs
    publisher: "MCP project"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "ClientCapabilitiesSchema including elicitation"
  - title: Model Context Protocol specification
    href: https://modelcontextprotocol.io/specification/2026-07-28
    kind: spec
  - id: google-gemini-cli-mcp-client-source
    title: Google Gemini CLI v0.57.0 — MCP client implementation
    href: https://github.com/google-gemini/gemini-cli/blob/6b0ae9a6c37aa117cc8b070d8b41c5bb4fa6d253/packages/core/src/tools/mcp-client.ts
    kind: docs
    publisher: Google
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: connectToMcpServer client capability registration and request handlers
  - id: cursor-mcp-docs
    title: Cursor — Model Context Protocol
    href: https://prod.cursor.com/docs/mcp
    kind: docs
    publisher: Cursor
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Protocol and extension support — Elicitation
  - id: goose-v1-48-elicitation-docs
    title: goose v1.48.0 — MCP Elicitation
    href: https://github.com/aaif-goose/goose/blob/25021517f12cab87c94bed0874fe7d28168dc264/documentation/docs/guides/mcp-elicitation.md
    kind: docs
    publisher: Agentic AI Foundation
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Automatic form-mode elicitation and CLI interaction, lines 11-52"
  - id: opencode-v1-18-25-mcp-capabilities
    title: "OpenCode v1.18.25 — MCP client capabilities"
    href: https://github.com/anomalyco/opencode/blob/cb7d8b2f5e44876ef98b661dc10590c915af3a9f/packages/opencode/src/mcp/index.ts#L38-L50
    kind: docs
    publisher: "OpenCode"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "CLIENT_OPTIONS capabilities; commented elicitation entry"
  - id: microsoft-vscode-mcp-elicitation
    title: "Visual Studio Code 1.107 — MCP specification support"
    href: "https://code.visualstudio.com/updates/v1_107"
    kind: docs
    publisher: Microsoft
    evidenceType: documented
    reviewedAt: 2026-09-03
    locator: "MCP; Support for the latest MCP specification; URL mode elicitation; enum choices"
support:
  - harness: claude-cli
    versions:
      - track: current
        status: partial
        noteIds: [92]
        target:
          kind: dated-documentation
          revision: "Claude Code MCP runtime and tasks"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Human interaction depends on the session. Cloud and noninteractive contexts can behave differently."
        evidence:
          - resourceId: review-clv-2027-01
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
          - type: runtime
            value: "Requires a connected client that can present host-rendered input."
        evidence:
          - resourceId: review-vs-2027-01
            type: documented
            observedAt: 2027-01-01
      - track: vscode-2026
        status: yes
        noteIds: [89]
        target:
          kind: dated-documentation
          revision: "VS Code 1.107 release notes, published 2025-12-10"
          observedAt: 2026-09-03
          url: "https://code.visualstudio.com/updates/v1_107"
        environmentProfile: local-default
        qualifiers:
          - type: format
            value: "supports URL-mode elicitation and enhanced enum choices in elicitation"
        evidence:
          - resourceId: microsoft-vscode-mcp-elicitation
            type: documented
            observedAt: 2026-09-03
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
            value: "no MCP elicitation handler"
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
  - harness: zed-agent
    versions:
      - track: current
        status: no
        noteIds: [76]
        target:
          kind: release
          revision: "Zed v1.17.2, tag commit c8e44cfa7bda9b2e22c8d6934d78969352e7f61a"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: protocol-revision
            value: "native client latest revision is 2025-11-25 and no elicitation capability is advertised"
          - type: host-role
            value: "negative is native Zed Agent direct MCP client; forwarded External Agent behavior is excluded"
        evidence:
          - resourceId: zed-v1-17-2-mcp-docs
            type: documented
            observedAt: 2026-08-29
          - resourceId: zed-v1-17-2-mcp-protocol
            type: documented
            observedAt: 2026-08-29
  - harness: cline
    versions:
      - track: current
        status: no
        noteIds: [74]
        target:
          kind: release
          revision: "Cline VS Code extension v4.1.16, tag commit ebee8ca912a3fd6a4aa97ae615b88f60f8d8ef20 with MCP TypeScript SDK 1.30.0 commit 2d889f2b329e46680ec9bdd565de4616c497825a"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: "MCP host/client"
          - type: protocol-revision
            value: "SDK 1.30.0"
          - type: runtime
            value: "client capabilities are explicitly {}"
        evidence:
          - resourceId: cline-v4-1-16-mcp-elicitation
            type: listed
            observedAt: 2026-08-29
          - resourceId: cline-v4-1-16-mcp-elicitation-secondary
            type: listed
            observedAt: 2026-08-29
  - harness: continue
    versions:
      - track: current
        status: no
        noteIds: [72]
        target:
          kind: release
          revision: "Continue VS Code v2.0.0, tag commit 03b05ef60c378ff06f9e39ada2e22c95fe9ef6ad with MCP TypeScript SDK 1.29.0"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: "Continue desktop extension MCP client"
          - type: protocol-revision
            value: "SDK 1.29.0 declares elicitation optionally; Continue advertises an empty capability object"
        evidence:
          - resourceId: continue-v2-mcp-client
            type: documented
            observedAt: 2026-08-29
          - resourceId: mcp-sdk-v1-29-client-capabilities
            type: documented
            observedAt: 2026-08-29
  - harness: opencode
    versions:
      - track: current
        status: no
        noteIds: [51]
        target:
          kind: release
          revision: "OpenCode v1.18.25, tag commit cb7d8b2f5e44876ef98b661dc10590c915af3a9f"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: protocol-revision
            value: "elicitation capability is explicitly disabled in the released client options"
        evidence:
          - resourceId: opencode-v1-18-25-mcp-capabilities
            type: documented
            observedAt: 2026-08-29
  - harness: goose
    versions:
      - track: current
        status: yes
        noteIds: [4]
        target:
          kind: release
          revision: goose CLI v1.48.0 commit 25021517f12cab87c94bed0874fe7d28168dc264
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "the public CLI documentation establishes form-mode elicitation; URL-mode is not claimed for this surface"
        evidence:
          - resourceId: goose-v1-48-elicitation-docs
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
            value: "The capability table does not enumerate every elicitation mode."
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
          - type: runtime
            value: the documentation confirms elicitation generally but does not enumerate form-mode, URL-mode, or automation-hook behavior
        evidence:
          - resourceId: cursor-mcp-docs
            type: documented
            observedAt: 2026-08-28
  - harness: gemini-cli
    versions:
      - track: current
        status: no
        noteIds: [2]
        target:
          kind: release
          revision: Gemini CLI v0.57.0
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: protocol-revision
            value: this finding covers the classic elicitation/create client capability; MCP 2026-07-28 multi-round-trip semantics are not claimed
        evidence:
          - resourceId: google-gemini-cli-mcp-client-source
            type: documented
            observedAt: 2026-08-28
---

### When the tool needs a decision

A reporting tool might know which project you mean but still need a date range. With MCP elicitation, the server can ask the host to collect that missing information as part of the operation.

The [July 2026 protocol](https://modelcontextprotocol.io/specification/2026-07-28/changelog) lets a server return an input request while handling a call. During a [long-running task](/features/mcp-tasks), the client can also send a response through `tasks/update`.

### Where will the question appear?

[Claude Code](https://code.claude.com/docs/en/mcp) can present a task’s question in an interactive terminal. Check the session type before depending on a person to respond. For unattended work, supply required inputs at the start when the tool allows it. An [OAuth login](/features/mcp-oauth) is a separate step for connecting an account.
