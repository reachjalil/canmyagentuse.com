---
title: Agent Plugins packaged skills
description: "Load portable Agent Skills contained in an Agent Plugins package. This is tracked as an independent compatibility claim."
slug: agent-plugin-skills
locale: en
seoTitle: "Agent Plugins packaged skills compatibility — Can My Agent Use"
socialTitle: Agent Plugins packaged skills
socialDescription: "Load portable Agent Skills contained in an Agent Plugins package. Unreviewed product cells remain unknown."
llmSummary: "Agent Plugins packaged skills is atomic and does not follow automatically from broader plugins support."
audience: Engineers comparing agent harness capabilities.
contentKind: feature
status: published
tags: [interfaces, plugins]
updated: 2027-01-02
published: 2026-08-28
category: interfaces
summary: "Load portable Agent Skills contained in an Agent Plugins package."
specLabel: Agent Plugins 1.0
specification:
  id: agent-plugins
  revision: "1.0.0"
  maturity: published convention
  role: "packaged skills"
  authority: specification maintainers
  canonicalUrl: https://github.com/agentplugins/agent-plugins-spec/blob/main/spec/1.0.0.md
aliases: ["plugin skills"]
parent: plugins
related: []
highlight: false
notes:
  - id: 6
    text: "Devin CLI · Reviewed 2027-01-02. Agent Plugins packages can include SKILL.md entries under the skills directory."
  - id: 5
    text: "Grok Build desktop · Reviewed 2027-01-01. Skills are supported components of portable Agent Plugins in the desktop client."
  - id: 1
    text: "Evidence checked 2026-08-28: the Agent Plugins compatible-client registry lists Grok Bot as a portable client that loads Agent Skills. This is registry evidence, not an independent runtime conformance test."
  - id: 2
    text: "Evidence checked 2026-08-29: Cursor's first-party documentation identifies skills as available in Agent Plugins and shows a standard package with a skills directory."
  - id: 3
    text: "The Agent Plugins registry lists packaged skills for VS Code, GitHub Copilot and ChatGPT & Codex. The listing does not certify every installation method or plan. No absence from this list is evidence of non-support."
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
  - title: Agent Plugins packaged skills reference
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
  - id: cursor-agent-plugins-skills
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
    locator: Complete compatible-client list and per-client Agent Skills support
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
            value: "Install the package and look for its namespaced skills in the CLI."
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
            value: "Use a valid portable manifest and package the skill files."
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
            value: Cursor documents Skills as available in the Agent Plugins format and shows a skills directory in the portable package layout
          - type: runtime
            value: skill script execution, references, progressive loading, and installation scopes remain separate compatibility claims
        evidence:
          - resourceId: cursor-agent-plugins-skills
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
            value: The maintained registry lists ChatGPT desktop under the registry's ChatGPT & Codex entry for Agent Skills packaged by Agent Plugins; this is listing evidence rather than independent runtime conformance testing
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
            value: The maintained registry lists ChatGPT web under the registry's ChatGPT & Codex entry for Agent Skills packaged by Agent Plugins; this is listing evidence rather than independent runtime conformance testing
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
            value: The maintained registry lists Codex CLI under the registry's ChatGPT & Codex entry for Agent Skills packaged by Agent Plugins; this is listing evidence rather than independent runtime conformance testing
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
            value: The maintained registry lists GitHub Copilot CLI under the registry's GitHub Copilot entry for Agent Skills packaged by Agent Plugins; this is listing evidence rather than independent runtime conformance testing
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
            value: "Devin discovers skills under skills/ and exposes installed skills as namespaced commands. Organization policy can affect availability."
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
            value: The maintained registry lists VS Code with Copilot under the registry's VS Code entry for Agent Skills packaged by Agent Plugins; this is listing evidence rather than independent runtime conformance testing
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
            value: "Devin discovers skills under skills/ and exposes installed skills as namespaced commands. Organization policy can affect availability."
        evidence:
          - resourceId: devin-portable-plugins
            type: documented
            observedAt: 2027-01-01
---

Load portable Agent Skills contained in an Agent Plugins package.

The Grok Bot cell is based on the Agent Plugins project's dated compatible-client registry. Scripts, references, progressive loading, and installation scopes remain separate Agent Skills claims.
