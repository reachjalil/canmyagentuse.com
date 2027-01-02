---
title: Agent Plugins portable manifest
description: "Load the published portable plugin.json manifest and its core components. This is tracked as an independent compatibility claim."
slug: agent-plugin-core
locale: en
seoTitle: "Agent Plugins portable manifest compatibility — Can My Agent Use"
socialTitle: Agent Plugins portable manifest
socialDescription: "Load the published portable plugin.json manifest and its core components. Unreviewed product cells remain unknown."
llmSummary: "Agent Plugins portable manifest is atomic and does not follow automatically from broader plugins support."
audience: Engineers comparing agent harness capabilities.
contentKind: feature
status: published
tags: [interfaces, plugins]
updated: 2027-01-02
published: 2026-08-28
category: interfaces
summary: "Load the published portable plugin.json manifest and its core components."
specLabel: Agent Plugins 1.0
specification:
  id: agent-plugins
  revision: "1.0.0"
  maturity: published convention
  role: "portable manifest"
  authority: specification maintainers
  canonicalUrl: https://github.com/agentplugins/agent-plugins-spec/blob/main/spec/1.0.0.md
aliases: ["plugin.json"]
parent: plugins
related: []
highlight: false
notes:
  - id: 6
    text: "Devin CLI · Reviewed 2027-01-02. The CLI loads the root plugin.json layout specified in Agent Plugins 1.0.0."
  - id: 5
    text: "Grok Build desktop · Reviewed 2027-01-01. The Agents Window identifies portable packages by a root plugin.json with the standard schema identifier."
  - id: 1
    text: "Evidence checked 2026-08-28: the Agent Plugins compatible-client registry lists Grok Bot among clients that support the portable Agent Plugins format. This is registry evidence, not an independent runtime conformance test."
  - id: 2
    text: "Evidence checked 2026-08-29: Cursor's first-party documentation explicitly says spec-conformant Agent Plugins with a root plugin.json load without changes."
  - id: 3
    text: "The Agent Plugins registry lists portable manifest for VS Code, GitHub Copilot and ChatGPT & Codex. The listing does not certify every installation method or plan. No absence from this list is evidence of non-support."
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
  - title: Agent Plugins portable manifest reference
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
  - id: cursor-agent-plugins
    title: Cursor — Plugins
    href: https://cursor.com/docs/plugins
    kind: docs
    publisher: Cursor
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: The Agent Plugins standard
  - id: agent-plugins-compatible-clients-2027-01-01
    title: Agent Plugins — Compatible clients
    href: https://agent-plugins.org/compatible-clients
    kind: spec
    publisher: Agent Plugins
    evidenceType: listed
    reviewedAt: 2027-01-01
    locator: Complete compatible-client list and per-client component summary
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
            value: "A native manifest takes priority, followed by a Claude manifest and then the root manifest."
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
            value: "Keep the portable manifest at the package root."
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
            value: Cursor documents a spec-conformant root plugin.json and says conforming Agent Plugins load without changes
          - type: runtime
            value: Agent Plugins are supported alongside the separate Cursor Plugins format and share Cursor's installation flow
        evidence:
          - resourceId: cursor-agent-plugins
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
            value: The maintained registry lists ChatGPT desktop under the registry's ChatGPT & Codex entry for portable Agent Plugins manifest; this is listing evidence rather than independent runtime conformance testing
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
            value: The maintained registry lists ChatGPT web under the registry's ChatGPT & Codex entry for portable Agent Plugins manifest; this is listing evidence rather than independent runtime conformance testing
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
            value: The maintained registry lists Codex CLI under the registry's ChatGPT & Codex entry for portable Agent Plugins manifest; this is listing evidence rather than independent runtime conformance testing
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
            value: The maintained registry lists GitHub Copilot CLI under the registry's GitHub Copilot entry for portable Agent Plugins manifest; this is listing evidence rather than independent runtime conformance testing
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
            value: "Devin loads the portable root plugin.json when no higher-priority native or Claude manifest exists. The documented revision is 1.0.0."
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
            value: The maintained registry lists VS Code with Copilot under the registry's VS Code entry for portable Agent Plugins manifest; this is listing evidence rather than independent runtime conformance testing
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
            value: "Devin loads the portable root plugin.json when no higher-priority native or Claude manifest exists. The documented revision is 1.0.0."
        evidence:
          - resourceId: devin-portable-plugins
            type: documented
            observedAt: 2027-01-01
---

Load the published portable plugin.json manifest and its core components.

The Grok Bot cell is based on the Agent Plugins project's dated compatible-client registry. Unreviewed clients remain unknown, and the listing does not prove every optional client extension.
