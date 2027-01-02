---
title: Agent Plugins packaged MCP
description: "Load MCP server configuration contained in an Agent Plugins package. This is tracked as an independent compatibility claim."
slug: agent-plugin-mcp
locale: en
seoTitle: "Agent Plugins packaged MCP compatibility — Can My Agent Use"
socialTitle: Agent Plugins packaged MCP
socialDescription: "Load MCP server configuration contained in an Agent Plugins package. Unreviewed product cells remain unknown."
llmSummary: "Agent Plugins packaged MCP is atomic and does not follow automatically from broader plugins support."
audience: Engineers comparing agent harness capabilities.
contentKind: feature
status: published
tags: [interfaces, plugins]
updated: 2027-01-02
published: 2026-08-28
category: interfaces
summary: "Load MCP server configuration contained in an Agent Plugins package."
specLabel: Agent Plugins 1.0
specification:
  id: agent-plugins
  revision: "1.0.0"
  maturity: published convention
  role: "packaged MCP configuration"
  authority: specification maintainers
  canonicalUrl: https://github.com/agentplugins/agent-plugins-spec/blob/main/spec/1.0.0.md
aliases: ["plugin mcp.json"]
parent: plugins
related: []
highlight: false
notes:
  - id: 6
    text: "Devin CLI · Reviewed 2027-01-02. For an Agent Plugins package, the CLI recognizes a root mcp.json as a conventional source for server definitions."
  - id: 5
    text: "Grok Build desktop · Reviewed 2027-01-01. The Agents Window can load MCP configuration from a portable Agent Plugin."
  - id: 1
    text: "Evidence checked 2026-08-28: the Agent Plugins compatible-client registry lists Grok Bot as a portable client with MCP stdio, Streamable HTTP, and legacy SSE transport support. This is registry evidence, not an independent runtime conformance test."
  - id: 2
    text: "Evidence checked 2026-08-29: Cursor's first-party documentation identifies MCP servers as available in Agent Plugins and shows the standard package containing mcp.json."
  - id: 3
    text: "The Agent Plugins registry lists packaged MCP configuration for VS Code, GitHub Copilot and ChatGPT & Codex. The listing does not certify every installation method or plan. No absence from this list is evidence of non-support."
  - id: 4
    text: "Devin documents the Agent Plugins 1.0 layout in both cloud and desktop sessions. The native Devin manifest takes priority over the Claude format, which in turn takes priority over a root plugin.json. Check organization policy and the selected session before relying on a plugin."
issues: []
resources:
  - id: review-dlplug-2027-01
    title: "Cognition — Devin CLI plugins"
    href: "https://docs.devin.ai/cli/extensibility/plugins/overview"
    kind: docs
    publisher: "Cognition"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Native plugins, Claude and Agent Plugins 1.0.0 layout precedence"
  - id: grok-build-d-plugin
    title: "Grok Build — Plugins for the Agents Window"
    href: https://docs.grok.com/build/agents-window/plugins
    kind: docs
    publisher: "SpaceXSI"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Supported formats, marketplace flow and manifest locations"
  - title: Agent Plugins packaged MCP reference
    href: https://github.com/agentplugins/agent-plugins-spec/blob/main/spec/1.0.0.md
    kind: spec
  - id: agent-plugins-grok-bot-client
    title: Agent Plugins — Compatible clients
    href: https://agent-plugins.org/compatible-clients
    kind: spec
    publisher: Agent Plugins
    evidenceType: listed
    reviewedAt: 2026-08-28
    locator: Grok Bot
  - id: cursor-agent-plugins-mcp
    title: Cursor — Plugins
    href: https://cursor.com/docs/plugins
    kind: docs
    publisher: Cursor
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: What plugins contain and Creating plugins
  - id: agent-plugins-compatible-clients-2027-01-01
    title: Agent Plugins — Compatible clients
    href: https://agent-plugins.org/compatible-clients
    kind: spec
    publisher: Agent Plugins
    evidenceType: listed
    reviewedAt: 2027-01-01
    locator: Complete compatible-client list and per-client MCP transports
  - id: devin-portable-plugins
    title: "Cognition — Devin plugin formats and support by surface"
    href: https://docs.devin.ai/cli/extensibility/plugins/overview
    kind: docs
    publisher: Cognition
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Plugin layouts and Agent Plugins 1.0.0"
support:
  - harness: devin-cli
    versions:
      - track: current
        status: yes
        noteIds: [6]
        target:
          kind: dated-documentation
          revision: "Devin CLI plugins"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: format
            value: "The CLI also supports other plugin layouts. Check which manifest wins if the package has more than one."
        evidence:
          - resourceId: review-dlplug-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: cursor
    versions:
      - track: current
        status: yes
        noteIds: [5]
        target:
          kind: dated-documentation
          revision: "Grok Build — Plugins for the Agents Window"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: format
            value: "Server authentication and tool availability still apply."
        evidence:
          - resourceId: grok-build-d-plugin
            type: documented
            observedAt: 2027-01-01
      - track: cursor-2026
        status: yes
        stage: stable
        noteIds: [2]
        target:
          kind: dated-documentation
          revision: current Cursor Agent Plugins documentation
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: format
            value: Cursor documents MCP Servers as available in the Agent Plugins format and shows mcp.json in the portable package layout
          - type: runtime
            value: individual MCP transports, authentication flows, and primitives remain separate compatibility claims
        evidence:
          - resourceId: cursor-agent-plugins-mcp
            type: documented
            observedAt: 2026-08-29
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
          - type: transport
            value: the listing names stdio, Streamable HTTP, and legacy SSE
          - type: runtime
            value: support is registry-listed and was not independently conformance-tested by Can My Agent Use
        evidence:
          - resourceId: agent-plugins-grok-bot-client
            type: listed
            observedAt: 2026-08-28
  - harness: chatgpt-desktop
    versions:
      - track: current
        status: yes
        noteIds: [3]
        target:
          kind: dated-documentation
          revision: 2027-01-01 Agent Plugins compatible-client registry
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: format
            value: The maintained registry lists ChatGPT desktop under the registry's ChatGPT & Codex entry for MCP configuration packaged by Agent Plugins; this is listing evidence rather than independent runtime conformance testing
        evidence:
          - resourceId: agent-plugins-compatible-clients-2027-01-01
            type: listed
            observedAt: 2027-01-01
  - harness: chatgpt-web
    versions:
      - track: current
        status: yes
        noteIds: [3]
        target:
          kind: hosted-observation
          revision: 2027-01-01 Agent Plugins compatible-client registry
          observedAt: 2027-01-01
        environmentProfile: hosted-default
        qualifiers:
          - type: format
            value: The maintained registry lists ChatGPT web under the registry's ChatGPT & Codex entry for MCP configuration packaged by Agent Plugins; this is listing evidence rather than independent runtime conformance testing
        evidence:
          - resourceId: agent-plugins-compatible-clients-2027-01-01
            type: listed
            observedAt: 2027-01-01
  - harness: codex-cli
    versions:
      - track: current
        status: yes
        noteIds: [3]
        target:
          kind: dated-documentation
          revision: 2027-01-01 Agent Plugins compatible-client registry
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: format
            value: The maintained registry lists Codex CLI under the registry's ChatGPT & Codex entry for MCP configuration packaged by Agent Plugins; this is listing evidence rather than independent runtime conformance testing
        evidence:
          - resourceId: agent-plugins-compatible-clients-2027-01-01
            type: listed
            observedAt: 2027-01-01
  - harness: copilot-cli
    versions:
      - track: current
        status: yes
        noteIds: [3]
        target:
          kind: dated-documentation
          revision: 2027-01-01 Agent Plugins compatible-client registry
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: format
            value: The maintained registry lists GitHub Copilot CLI under the registry's GitHub Copilot entry for MCP configuration packaged by Agent Plugins; this is listing evidence rather than independent runtime conformance testing
        evidence:
          - resourceId: agent-plugins-compatible-clients-2027-01-01
            type: listed
            observedAt: 2027-01-01
  - harness: devin-web
    versions:
      - track: current
        status: yes
        noteIds: [4]
        target:
          kind: dated-documentation
          revision: "Devin cloud plugin formats, Agent Plugins 1.0.0"
          observedAt: 2027-01-01
        environmentProfile: hosted-default
        qualifiers:
          - type: format
            value: "Root mcp.json supplies the server declarations. A matching server name in .mcp.json takes priority. Loading a declaration does not establish a connection."
        evidence:
          - resourceId: devin-portable-plugins
            type: documented
            observedAt: 2027-01-01
  - harness: vscode-copilot
    versions:
      - track: current
        status: yes
        noteIds: [3]
        target:
          kind: dated-documentation
          revision: 2027-01-01 Agent Plugins compatible-client registry
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: format
            value: The maintained registry lists VS Code with Copilot under the registry's VS Code entry for MCP configuration packaged by Agent Plugins; this is listing evidence rather than independent runtime conformance testing
        evidence:
          - resourceId: agent-plugins-compatible-clients-2027-01-01
            type: listed
            observedAt: 2027-01-01
  - harness: windsurf
    versions:
      - track: current
        status: yes
        noteIds: [4]
        target:
          kind: dated-documentation
          revision: "Devin Desktop plugin formats, Agent Plugins 1.0.0"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: format
            value: "Root mcp.json supplies the server declarations. A matching server name in .mcp.json takes priority. Loading a declaration does not establish a connection."
        evidence:
          - resourceId: devin-portable-plugins
            type: documented
            observedAt: 2027-01-01
---

Load MCP server configuration contained in an Agent Plugins package.

The Grok Bot cell is based on the Agent Plugins project's dated compatible-client registry. Individual MCP primitives, authentication flows, and extension fields remain separate claims.
