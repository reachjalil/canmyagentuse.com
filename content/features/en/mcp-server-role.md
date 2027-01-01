---
title: MCP server role
description: "Claude Code can serve tools over stdio. OpenAI removed the Codex MCP server command. Compare the current client and server roles before migrating."
slug: mcp-server-role
locale: en
seoTitle: "Can Codex or Claude Code run as an MCP server?"
socialTitle: MCP server role
socialDescription: "Claude Code can serve tools over stdio. OpenAI removed the Codex MCP server command. Compare the current client and server roles before migrating."
llmSummary: "Claude Code can run as an MCP server with claude mcp serve. OpenAI removed the Codex server command. Codex still connects to external MCP servers."
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: feature
status: published
tags: [interfaces, mcp]
updated: 2027-01-01
published: 2026-08-28
category: interfaces
summary: "Claude Code can run as an MCP server with claude mcp serve. OpenAI removed the Codex server command. Codex still connects to external MCP servers."
specLabel: MCP 2026-07-28
specification:
  id: mcp
  revision: "2026-07-28"
  maturity: published
  role: "server role"
  authority: MCP project / AAIF ecosystem
  canonicalUrl: https://modelcontextprotocol.io/specification/2026-07-28
aliases: ["MCP server"]
parent: mcp
related: []
highlight: false
notes:
  - id: 85
    text: "Claude Code · Reviewed 2027-01-01. Run claude mcp serve to expose Claude Code to another MCP client over stdio."
  - id: 84
    text: "Codex CLI · Reviewed 2027-01-01. OpenAI removed codex mcp-server and the codex-mcp-server binary. The Codex app server uses a separate JSON-RPC interface."
  - id: 83
    text: "Evidence checked 2026-08-29: exhaustive stable-source review establishes that Aider v0.86.0 has no native MCP server, server entrypoint, initialize handler, or exposed MCP capability list."
  - id: 81
    text: "Evidence checked 2026-08-29: OpenWork Desktop exposes semantic UI control through the separately launched openwork-ui-mcp server, providing status, snapshot, action-list, and action-execution tools to external MCP clients."
  - id: 2
    text: "Evidence checked 2026-08-29: goose CLI v1.48.0 exposes bundled Auto Visualiser, Computer Controller, Memory, and Tutorial capabilities as MCP servers through `goose mcp`."
  - id: 50
    text: "Evidence checked 2026-08-29: JetBrains AI Assistant 2026.2 includes an IDE MCP Server plugin that exposes a documented set of IDE capabilities to external MCP clients."
issues: []
resources:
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
  - id: openwork-v01839-ui-mcp
    title: "OpenWork v0.18.39 — Control OpenWork from any MCP client"
    href: "https://github.com/different-ai/openwork/blob/63625a4be566256370eebb84ad91b020a0f6cf06/docs/mcp-ui-control-profile.md#L1-L35"
    kind: docs
    publisher: OpenWork
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "UI server overview and tools, install and client configuration, and requirements at lines 1–35, 54–135, and 233–237"
  - title: Model Context Protocol specification
    href: https://modelcontextprotocol.io/specification/2026-07-28
    kind: spec
  - id: goose-v1-48-using-extensions
    title: goose v1.48.0 — Using Extensions
    href: https://github.com/aaif-goose/goose/blob/25021517f12cab87c94bed0874fe7d28168dc264/documentation/docs/getting-started/using-extensions.md
    kind: docs
    publisher: Agentic AI Foundation
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "goose mcp command and bundled servers, lines 57-103"
  - id: jetbrains-ai-mcp-2026-2
    title: JetBrains AI Assistant — Model Context Protocol
    href: https://www.jetbrains.com/help/ai-assistant/mcp.html
    kind: docs
    publisher: JetBrains
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: IDE as an MCP server; supported IDE tools
support:
  - harness: claude-cli
    versions:
      - track: current
        status: yes
        noteIds: [85]
        target:
          kind: dated-documentation
          revision: "MCP in Claude Code"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: transport
            value: "The parent client starts the process and talks to it through standard input and output."
        evidence:
          - resourceId: review-clc-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: codex-cli
    versions:
      - track: current
        status: no
        noteIds: [84]
        target:
          kind: dated-documentation
          revision: "Codex MCP server removal"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: "This finding is about hosting Codex as an MCP server. Codex still connects to external MCP servers."
        evidence:
          - resourceId: review-ops-2027-01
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
            value: "no MCP server role"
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
        status: partial
        noteIds: [81]
        target:
          kind: release
          revision: "OpenWork Desktop v0.18.39, commit 63625a4be566256370eebb84ad91b020a0f6cf06"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: "requires the separate openwork-ui-mcp companion process connected to the Desktop app's local bridge"
          - type: transport
            value: "stdio MCP server"
          - type: runtime
            value: "OpenWork Desktop must be running; macOS is the primary supported platform in the reviewed release documentation"
        evidence:
          - resourceId: openwork-v01839-ui-mcp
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
            value: support is scoped to the bundled IDE MCP Server plugin and its documented IDE tools
        evidence:
          - resourceId: jetbrains-ai-mcp-2026-2
            type: documented
            observedAt: 2026-08-29
  - harness: goose
    versions:
      - track: current
        status: yes
        noteIds: [2]
        target:
          kind: release
          revision: goose CLI v1.48.0 commit 25021517f12cab87c94bed0874fe7d28168dc264
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: "the server role covers bundled Goose extension servers; the full Goose agent is exposed separately through ACP"
        evidence:
          - resourceId: goose-v1-48-using-extensions
            type: documented
            observedAt: 2026-08-29
---

### Which side of the connection do you need?

If your agent needs to call a ticket tracker or fetch documentation, start with the [MCP client role](/features/mcp-client-role). This page asks the reverse question. Can a separate application call the agent through MCP?

### Claude Code can act as a server

The [Claude Code MCP guide](https://code.claude.com/docs/en/mcp) documents `claude mcp serve`. The calling application starts the process and exchanges messages over [standard input and output](/features/mcp-stdio). Check the tools available to that process and the permissions in its working directory before connecting it to another application.

### What changed in Codex?

[OpenAI’s migration notice](https://learn.chatgpt.com/docs/mcp-server) says the `codex mcp-server` command and the separate `codex-mcp-server` executable were removed. Existing integrations that need to drive Codex programmatically must adapt to the app server’s own JSON-RPC protocol. Changing only the launch command will leave an MCP client expecting a different message format.

For the other direction, `codex mcp` still manages connections to external servers. Check [Codex CLI tool support](/features/mcp-tools#cell-codex-cli-current) or browse [services that work with Codex](/codex-integrations).
