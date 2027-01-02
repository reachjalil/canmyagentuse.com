---
title: Subagent MCP access
description: "Check which MCP connections a child agent can use, how Claude Code scopes servers and why a Grok Build cloud subagent can lose access to a local tool."
slug: subagent-mcp-access
locale: en
seoTitle: "Can subagents use MCP tools? Claude Code and Grok Build"
socialTitle: Subagent MCP access
socialDescription: "Check which MCP connections a child agent can use, how Claude Code scopes servers and why a Grok Build cloud subagent can lose access to a local tool."
llmSummary: "A child agent can have different tools from its parent. Claude Code can scope servers to a child. Grok Build cloud children use the team’s server configuration."
audience: Engineers comparing agent harness capabilities.
contentKind: feature
status: published
tags: [runtime, subagents]
updated: 2027-01-01
published: 2026-08-28
category: runtime
summary: "A child agent can have different tools from its parent. Claude Code can scope servers to a child. Grok Build cloud children use the team’s server configuration."
specLabel: Common product term
aliases: ["child agent MCP"]
parent: subagents
related: []
highlight: false
notes:
  - id: 91
    text: "Claude Code · Reviewed 2027-01-01. A Claude Code child can reference an existing MCP server by name or declare a server inline through mcpServers."
  - id: 90
    text: "Grok Build desktop · Reviewed 2027-01-01. A local child inherits the parent’s MCP tools. Cloud children connect to the team servers configured on the web."
  - id: 89
    text: "Evidence checked 2026-09-02: Copilot CLI custom subagents declare specific MCP servers to connect via the mcp-servers block in agent configuration, using the ~/.copilot/mcp-config.json schema."
  - id: 88
    text: "Evidence checked 2026-09-02: Grok Bot supports tool and MCP connector invocation for Bots, subject to team MCP allowlists and policies."
  - id: 2
    text: "Evidence checked 2026-08-28: VS Code custom agents can include individual MCP tools or complete `<server>/*` tool groups, and custom tool settings override defaults when the agent runs as a child."
  - id: 53
    text: "Evidence checked 2026-08-29: Hosted Devin sessions can use installed MCP servers under a security-profile allowlist, and child sessions inherit the same profile chain as their parent."
  - id: 84
    text: "Evidence checked 2026-08-29: exhaustive review of Aider v0.86.0's complete stable production package, CLI arguments, chat commands, and runtime dependencies establishes no native child-agent spawning or delegated subagent lifecycle."
issues: []
resources:
  - id: review-cla-2027-01
    title: "Anthropic — Custom subagents in Claude Code"
    href: "https://code.claude.com/docs/en/sub-agents"
    kind: docs
    publisher: "Anthropic"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Scope MCP servers to a subagent"
  - id: grok-build-d-child
    title: "Grok Build — Agents Window subagents"
    href: https://docs.grok.com/build/agents-window/subagents
    kind: docs
    publisher: "SpaceXSI"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Context, execution modes, model selection and FAQ"
  - id: github-copilot-cli-custom-agents-mcp
    title: "GitHub Copilot CLI — CLI command reference"
    href: https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference#custom-agents
    kind: docs
    publisher: GitHub
    evidenceType: documented
    reviewedAt: 2026-09-02
    locator: "mcp-servers block in custom agent definition"
  - id: xai-grok-bot-teams-enterprise
    title: "xAI — Grok Bot for teams and enterprises"
    href: https://docs.grok.com/grok-bot/teams-and-enterprises
    kind: docs
    publisher: xAI
    evidenceType: documented
    reviewedAt: 2026-09-02
    locator: "Plugins: your team's Cursor MCP policy applies in full, allowing or blocking each connector"
  - title: Methodology
    href: /methodology
    kind: note
  - id: vscode-custom-agents
    title: Visual Studio Code — Custom agents
    href: https://code.visualstudio.com/docs/agent-customization/custom-agents
    kind: docs
    publisher: Microsoft
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Custom agent file structure; tools
  - id: vscode-subagents
    title: Visual Studio Code — Subagents in Visual Studio Code
    href: https://code.visualstudio.com/docs/agents/run/subagents
    kind: docs
    publisher: Microsoft
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Run a custom agent as a subagent
  - id: cognition-devin-security-profiles
    title: "Cognition — Security Profiles"
    href: https://docs.devin.ai/product-guides/security-profiles
    kind: docs
    publisher: Cognition
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "MCP access; profile bindings and child inheritance"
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
support:
  - harness: claude-cli
    versions:
      - track: current
        status: yes
        noteIds: [91]
        target:
          kind: dated-documentation
          revision: "Custom subagents in Claude Code"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Inline server connections follow the trust rules for the agent file and last for the child’s run."
        evidence:
          - resourceId: review-cla-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: cursor
    versions:
      - track: current
        status: partial
        noteIds: [90]
        target:
          kind: dated-documentation
          revision: "Grok Build — Agents Window subagents"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "A server configured only on your laptop does not follow a cloud child."
        evidence:
          - resourceId: grok-build-d-child
            type: documented
            observedAt: 2027-01-01
  - harness: devin-web
    versions:
      - track: current
        status: yes
        noteIds: [53]
        target:
          kind: hosted-observation
          revision: "2026-08-29 Devin hosted web documentation observation"
          observedAt: 2026-08-29
        environmentProfile: hosted-default
        qualifiers:
          - type: policy
            value: "MCP access is inherited through the parent security-profile chain; independent per-child MCP declarations are not established"
        evidence:
          - resourceId: cognition-devin-security-profiles
            type: documented
            observedAt: 2026-08-29
  - harness: vscode-copilot
    versions:
      - track: current
        status: yes
        noteIds: [2]
        target:
          kind: dated-documentation
          revision: current VS Code custom-agent and subagent documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: MCP access is restricted by the child agent's tool list and the enabled MCP servers in the local VS Code session
        evidence:
          - resourceId: vscode-custom-agents
            type: documented
            observedAt: 2026-08-28
          - resourceId: vscode-subagents
            type: documented
            observedAt: 2026-08-28
  - harness: aider
    versions:
      - track: current
        status: no
        noteIds: [84]
        target:
          kind: release
          revision: "Aider v0.86.0, tag commit a4be6ccd87ebaa59b361f3f028d116ce1761b626"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "claim is limited to native Aider CLI v0.86.0; external orchestration, community wrappers, model-side role prompts, AiderDesk, and unreleased proposals do not count"
          - type: host-role
            value: "Aider's architect/editor model handoff stays inside one CLI editing loop and is not a spawned child-agent lifecycle"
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
  - harness: grok-bot-desktop
    versions:
      - track: current
        status: yes
        noteIds: [88]
        target:
          kind: dated-documentation
          revision: current Grok Bot Teams and Enterprises documentation
          observedAt: 2026-09-02
        environmentProfile: hosted-default
        qualifiers:
          - type: policy
            value: "Bots invoke MCP tools subject to team MCP allowlist and policy controls"
        evidence:
          - resourceId: xai-grok-bot-teams-enterprise
            type: documented
            observedAt: 2026-09-02
  - harness: copilot-cli
    versions:
      - track: current
        status: yes
        noteIds: [89]
        target:
          kind: dated-documentation
          revision: GitHub Copilot CLI documentation observed 2026-09-02
          observedAt: 2026-09-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: custom subagents connect dedicated MCP servers via mcp-servers definition in agent configuration
        evidence:
          - resourceId: github-copilot-cli-custom-agents-mcp
            type: documented
            observedAt: 2026-09-02
---

### Does the child inherit my tools?

Check the execution location and the child’s configuration. An agent can pass a summary to a child without passing the same account, server process or permissions.

**Claude Code.** The [subagent guide](https://code.claude.com/docs/en/sub-agents) documents two options in `mcpServers`. Reference an existing server by name to reuse its configuration. Define a connection inline to scope its lifetime to the child. The trust rules for the agent file still apply.

**Grok Build desktop.** A local child inherits the parent’s tools, including configured MCP tools. A cloud child runs elsewhere and reads the servers configured for the team in the web app. A server available only on your laptop can disappear at handoff. [Grok Build delegation rules](https://docs.grok.com/build/agents-window/subagents)

### A read-only way to check

1. Choose a harmless lookup the parent can already perform, such as retrieving the title of a public issue.
2. Ask the child to report the tool name, the title and a source link. Check which account and runtime handled the request.
3. If the child lacks the tool, check the declared server, [approval rules](/features/subagent-approval-boundaries) and runtime before changing any permissions.

A successful lookup establishes access for that child and operation. Verify [write access](/features/subagent-write-access) and [result handoff](/features/subagent-result-handoff) separately.
