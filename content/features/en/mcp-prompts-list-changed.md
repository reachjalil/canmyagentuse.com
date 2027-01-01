---
title: MCP prompt-list notifications
description: "Check when an MCP client picks up a new prompt template. Claude Code refreshes prompts in interactive terminals and behaves differently in scripted runs."
slug: mcp-prompts-list-changed
locale: en
seoTitle: "Do new MCP prompts appear without reconnecting?"
socialTitle: MCP prompt-list notifications
socialDescription: "Check when an MCP client picks up a new prompt template. Claude Code refreshes prompts in interactive terminals and behaves differently in scripted runs."
llmSummary: "Claude Code can refresh prompts in an interactive terminal when a server announces a change. Scripted runs and the Agent SDK refresh only tools on these notifications."
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: feature
status: published
tags: [interfaces, mcp]
updated: 2027-01-01
published: 2026-08-28
category: interfaces
summary: "Claude Code can refresh prompts in an interactive terminal when a server announces a change. Scripted runs and the Agent SDK refresh only tools on these notifications."
specLabel: MCP 2026-07-28
specification:
  id: mcp
  revision: "2026-07-28"
  maturity: published
  role: "prompt notification"
  authority: MCP project / AAIF ecosystem
  canonicalUrl: https://modelcontextprotocol.io/specification/2026-07-28
aliases: ["prompts/list_changed"]
parent: mcp
related: []
highlight: false
notes:
  - id: 84
    text: "Claude Code · Reviewed 2027-01-01. Interactive sessions can reload the server’s prompt list after a list-change notification."
  - id: 83
    text: "Evidence checked 2026-08-29: exhaustive stable-source review establishes that Aider v0.86.0 does not implement notifications/prompts/list_changed or prompt-list refresh."
  - id: 76
    text: "Evidence checked 2026-08-29: Zed v1.17.2 loads prompts/list when a server starts, while the native registry's only change-notification subscription is tools/list_changed; no prompt reload trigger is registered."
  - id: 74
    text: "Evidence checked 2026-08-29: Cline v4.1.16 handles MCP prompts/list_changed notifications and refreshes the server's prompt list after notification."
  - id: 72
    text: "Evidence checked 2026-08-29: Continue v2.0.0 initially calls listPrompts while explicitly leaving server notification-handler registration as TODO; prompt templates are not refreshed after prompts/list_changed."
  - id: 2
    text: "Evidence checked 2026-08-29: goose v1.48.0's exhaustive MCP notification handler implements tool-list changes but has no prompt-list-change callback or prompt-registry refresh path."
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
  - id: zed-v1-17-2-mcp-registry-source
    title: "Zed v1.17.2 — native Agent MCP registry"
    href: "https://github.com/zed-industries/zed/blob/c8e44cfa7bda9b2e22c8d6934d78969352e7f61a/crates/agent/src/tools/context_server_registry.rs#L210-L249"
    kind: docs
    publisher: "Zed Industries"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "One-time prompt reload path, lines 210–249; sole tools change subscription, lines 124–168"
  - id: cline-v4-1-16-mcp-prompts-list-changed
    title: "Cline v4.1.16 — MCP prompt list-change handler"
    href: "https://github.com/cline/cline/blob/ebee8ca912a3fd6a4aa97ae615b88f60f8d8ef20/apps/vscode/src/services/mcp/McpHub.ts#L765-L775"
    kind: docs
    publisher: "Cline Bot Inc."
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "PromptListChangedNotificationSchema handler; prompt fetch at lines 973–1000"
  - id: continue-v2-mcp-client
    title: "Continue v2.0.0 — prompt discovery and notification TODO"
    href: https://github.com/continuedev/continue/blob/03b05ef60c378ff06f9e39ada2e22c95fe9ef6ad/core/context/mcp/MCPConnection.ts#L284-L355
    kind: docs
    publisher: "Continue"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Notification TODO and one-time listPrompts"
  - title: Model Context Protocol specification
    href: https://modelcontextprotocol.io/specification/2026-07-28
    kind: spec
  - id: goose-v1-48-mcp-client-source
    title: goose v1.48.0 — MCP client implementation
    href: https://github.com/aaif-goose/goose/blob/25021517f12cab87c94bed0874fe7d28168dc264/crates/goose/src/agents/mcp_client.rs
    kind: docs
    publisher: Agentic AI Foundation
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Exhaustive notification handler, lines 350-407"
support:
  - harness: claude-cli
    versions:
      - track: current
        status: partial
        noteIds: [84]
        target:
          kind: dated-documentation
          revision: "Claude Code MCP runtime and tasks"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Noninteractive runs refresh only the tool list."
        evidence:
          - resourceId: review-clv-2027-01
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
            value: "no MCP prompt-list notification handler"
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
          - type: runtime
            value: "prompt templates are initially listed and available, but dynamic prompt-list refresh is absent"
        evidence:
          - resourceId: zed-v1-17-2-mcp-registry-source
            type: documented
            observedAt: 2026-08-29
  - harness: cline
    versions:
      - track: current
        status: yes
        noteIds: [74]
        target:
          kind: release
          revision: "Cline VS Code extension v4.1.16, tag commit ebee8ca912a3fd6a4aa97ae615b88f60f8d8ef20"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: "MCP host/client"
          - type: runtime
            value: "notification schedules prompts/list refresh"
        evidence:
          - resourceId: cline-v4-1-16-mcp-prompts-list-changed
            type: documented
            observedAt: 2026-08-29
  - harness: continue
    versions:
      - track: current
        status: no
        noteIds: [72]
        target:
          kind: release
          revision: "Continue VS Code v2.0.0, tag commit 03b05ef60c378ff06f9e39ada2e22c95fe9ef6ad"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "prompts are discovered at connection and exposed as slash commands, but dynamic refresh is absent"
        evidence:
          - resourceId: continue-v2-mcp-client
            type: documented
            observedAt: 2026-08-29
  - harness: goose
    versions:
      - track: current
        status: no
        noteIds: [2]
        target:
          kind: release
          revision: goose CLI v1.48.0 commit 25021517f12cab87c94bed0874fe7d28168dc264
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "prompt templates can be listed and fetched, but dynamic prompt-list refresh is not implemented"
        evidence:
          - resourceId: goose-v1-48-mcp-client-source
            type: documented
            observedAt: 2026-08-29
---

### A team added a prompt to a shared server

Start with [prompt support](/features/mcp-prompts). A client needs to discover the template when it connects. Updating a template in a session that is already open also requires the server to signal the change and the client to fetch the new list.

### A quick way to check

With the same account, compare the prompt names in an existing session and a new one. If the prompt is visible only in the new session, check the client’s refresh behavior.

[Claude Code](https://code.claude.com/docs/en/mcp) handles prompt changes in the interactive terminal. A successful [tool refresh](/features/mcp-list-changed) in an unattended session does not tell you whether its templates changed.
