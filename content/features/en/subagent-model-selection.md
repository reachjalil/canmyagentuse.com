---
title: Per-subagent model selection
description: Choose or constrain the model used by an individual child agent independently of its parent.
slug: subagent-model-selection
locale: en
seoTitle: Per-subagent model selection compatibility — Can My Agent Use
socialTitle: Per-subagent model selection
socialDescription: Compare model choice, defaults, and routing for individual child agents.
llmSummary: Per-subagent model selection means a child can use a documented model choice or constraint distinct from its parent; a global conversation model picker is insufficient.
audience: Engineers balancing subagent cost, speed, specialization, and quality.
contentKind: feature
status: published
tags: [runtime, subagents, models, routing]
updated: 2027-01-02
published: 2026-08-28
category: runtime
summary: Choose or constrain each child agent's model independently of the parent.
specLabel: Common product term
aliases: [child model choice, subagent model, delegated model routing]
parent: subagents
related: [model-selection, reasoning-effort-controls, subagent-delegation]
notes:
  - id: 92
    text: "Devin CLI · Reviewed 2027-01-02. A custom subagent profile can specify a model. General subagents normally use the parent model."
  - id: 91
    text: "Devin Local in Devin Desktop · Reviewed 2027-01-02. A custom subagent profile can specify a model. General subagents normally use the parent model."
  - id: 90
    text: "Grok Build desktop · Reviewed 2027-01-01. A custom child can inherit the parent model or request its own model ID."
  - id: 88
    text: "Evidence checked 2026-09-02: Each Bot participating in a Grok Bot multi-agent group chat is configured with its own model and instructions, operating independently from other Bots in the thread."
  - id: 89
    text: "Evidence checked 2026-09-02: Amp specialist subagents define their own model and reasoning dial independently of the parent agent thread."
  - id: 76
    text: "Evidence checked 2026-08-29: Zed v1.17.2 exposes agent.subagent_model, allowing subagents to use a configured model distinct from the parent thread, but does not establish a separate choice per child invocation."
  - id: 1
    text: "Evidence checked 2026-08-28: Claude Code subagent definitions accept a `model` field with aliases or a full model ID and can separately set child reasoning `effort`; omitted values inherit session defaults."
  - id: 2
    text: "Evidence checked 2026-08-28: Local Codex supports explicit spawn values, global subagent model/reasoning defaults, and per-custom-agent model and reasoning settings with documented precedence."
  - id: 3
    text: "Evidence checked 2026-08-28: Gemini CLI custom subagents accept an independent model setting; the main /model selection does not override subagent models."
  - id: 4
    text: "Evidence checked 2026-08-28: Cursor subagents accept inherit or an explicit model ID plus per-model parameters such as speed, reasoning effort, and context window."
  - id: 5
    text: "Evidence checked 2026-08-28: GitHub Copilot CLI resolves subagent model and reasoning values from per-call overrides, subagent settings, agent definitions, then the parent session."
  - id: 6
    text: "Evidence checked 2026-08-28: VS Code resolves a child model from an explicit invocation parameter, a custom agent's model or fallback list, or the parent model, in that priority order."
  - id: 52
    text: "Evidence checked 2026-08-29: Warp can assign an individual child a model different from its parent and exposes inherited and per-child model configuration before launch."
  - id: 84
    text: "Evidence checked 2026-08-29: exhaustive review of Aider v0.86.0's complete stable production package, CLI arguments, chat commands, and runtime dependencies establishes no native child-agent spawning or delegated subagent lifecycle."
issues: []
resources:
  - id: review-dlsub-2027-01
    title: "Cognition — Devin CLI subagents"
    href: "https://docs.devin.ai/cli/subagents"
    kind: docs
    publisher: "Cognition"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Profiles, parent handoff, permissions and lifecycle"
  - id: review-dlmain-2027-01
    title: "Cognition — Devin Local overview"
    href: "https://docs.devin.ai/desktop/devin-local/overview"
    kind: docs
    publisher: "Cognition"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Local tools, subagents, Quick Review, restricted mode and agent availability"
  - id: grok-build-d-child
    title: "Grok Build — Agents Window subagents"
    href: https://docs.grok.com/build/agents-window/subagents
    kind: docs
    publisher: "SpaceXSI"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Context, execution modes, model selection and FAQ"
  - id: zed-v1-17-2-agent-settings
    title: "Zed v1.17.2 — Agent Settings"
    href: "https://github.com/zed-industries/zed/blob/c8e44cfa7bda9b2e22c8d6934d78969352e7f61a/docs/src/ai/agent-settings.md#L34-L45"
    kind: docs
    publisher: "Zed Industries"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Feature-Specific Settings, lines 34–45; Feature-Specific Models, lines 153–157"
  - title: Methodology
    href: /methodology
    kind: note
  - id: anthropic-claude-code-subagents
    title: Anthropic — Create custom subagents
    href: https://code.claude.com/docs/en/sub-agents
    kind: docs
    publisher: Anthropic
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Supported frontmatter fields; choose a model
  - id: openai-subagents
    title: OpenAI — Subagents in ChatGPT and Codex
    href: https://learn.chatgpt.com/docs/agent-configuration/subagents
    kind: docs
    publisher: OpenAI
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: google-gemini-cli-subagents
    title: Google — Gemini CLI subagents
    href: https://geminicli.com/docs/core/subagents/
    kind: docs
    publisher: Google
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: cursor-subagents
    title: Cursor — Subagents
    href: https://cursor.com/docs/subagents
    kind: docs
    publisher: Cursor
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: github-copilot-cli-reference
    title: GitHub — Copilot CLI command reference
    href: https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference
    kind: docs
    publisher: GitHub
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: vscode-subagents
    title: Visual Studio Code — Subagents in Visual Studio Code
    href: https://code.visualstudio.com/docs/agents/run/subagents
    kind: docs
    publisher: Microsoft
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Select the model for a subagent
  - id: warp-orchestration
    title: "Warp — Multi-agent orchestration"
    href: https://docs.warp.dev/platform/orchestration/
    kind: docs
    publisher: "Warp"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Parent/child model; Approval mode"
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
  - id: xai-grok-bot-group-chat
    title: "xAI — Grok Bot Chat and Collaboration"
    href: "https://docs.grok.com/grok-bot/chat-and-collaboration"
    kind: docs
    publisher: xAI
    evidenceType: documented
    reviewedAt: 2026-09-02
    locator: "Group chat; Bot collaboration; per-Bot model configuration"
  - id: amp-2026-08-specialist-parallelism
    title: "Amp — Modes and Models"
    href: "https://ampcode.com/docs/models-and-subagents"
    kind: docs
    publisher: Amp
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Specialist Subagents; model assignment"
support:
  - harness: devin-cli
    versions:
      - track: current
        status: yes
        noteIds: [92]
        target:
          kind: dated-documentation
          revision: "Devin CLI subagents"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: "The selected model must be permitted by the organization."
        evidence:
          - resourceId: review-dlsub-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: windsurf
    versions:
      - track: current
        status: partial
        noteIds: [91]
        target:
          kind: dated-documentation
          revision: "Devin Local overview"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: "The selected model must be permitted by the organization."
        evidence:
          - resourceId: review-dlmain-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-dlsub-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: grok-bot-desktop
    versions:
      - track: current
        status: yes
        noteIds: [88]
        target:
          kind: dated-documentation
          revision: "2026-09-02 Grok Bot chat documentation observation"
          observedAt: 2026-09-02
          url: "https://docs.grok.com/grok-bot/chat-and-collaboration"
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "each Bot in a group chat operates with its own assigned model and instructions"
        evidence:
          - resourceId: xai-grok-bot-group-chat
            type: documented
            observedAt: 2026-09-02
  - harness: amp-cli
    versions:
      - track: current
        status: yes
        noteIds: [89]
        target:
          kind: dated-documentation
          revision: "2026-08-29 Amp documentation observation"
          observedAt: 2026-08-29
          url: "https://ampcode.com/docs/models-and-subagents"
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "specialist subagents declare their own model and reasoning dials"
        evidence:
          - resourceId: amp-2026-08-specialist-parallelism
            type: documented
            observedAt: 2026-08-29
  - harness: zed-agent
    versions:
      - track: current
        status: partial
        noteIds: [76]
        target:
          kind: release
          revision: "Zed v1.17.2, tag commit c8e44cfa7bda9b2e22c8d6934d78969352e7f61a"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "one configured agent.subagent_model applies to subagents as a feature class; no per-spawn model argument is documented"
          - type: auth
            value: "the selected subagent model must be available through a configured provider"
        evidence:
          - resourceId: zed-v1-17-2-agent-settings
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
          - type: runtime
            value: "run-wide model configuration is inherited unless overridden per child"
          - type: policy
            value: "availability remains subject to plan and team controls"
        evidence:
          - resourceId: warp-orchestration
            type: documented
            observedAt: 2026-08-29
  - harness: chatgpt-desktop
    versions:
      - track: current
        status: yes
        noteIds: [2]
        target:
          kind: dated-documentation
          revision: current ChatGPT desktop documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: local Codex allows explicit child model/reasoning values, agents defaults, or custom-agent file settings; explicit values have highest precedence
        evidence:
          - resourceId: openai-subagents
            type: documented
            observedAt: 2026-08-28
  - harness: codex-cli
    versions:
      - track: current
        status: yes
        noteIds: [2]
        target:
          kind: dated-documentation
          revision: current Codex CLI documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: explicit child values override agents defaults, which override inherited parent values; custom-agent files can then set model and reasoning effort
        evidence:
          - resourceId: openai-subagents
            type: documented
            observedAt: 2026-08-28
  - harness: gemini-cli
    versions:
      - track: current
        status: yes
        noteIds: [3]
        target:
          kind: dated-documentation
          revision: current Gemini CLI documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: agent definitions and overrides can select a child model; /model and --model do not override child models
        evidence:
          - resourceId: google-gemini-cli-subagents
            type: documented
            observedAt: 2026-08-28
  - harness: cursor
    versions:
      - track: current
        status: yes
        noteIds: [90]
        target:
          kind: dated-documentation
          revision: "Grok Build — Agents Window subagents"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "The requested model must be available to the session."
        evidence:
          - resourceId: grok-build-d-child
            type: documented
            observedAt: 2027-01-01
      - track: cursor-2026
        status: yes
        noteIds: [4]
        target:
          kind: dated-documentation
          revision: current Cursor subagent documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: plan
            value: team policy, plan eligibility, or legacy Max Mode requirements may override an explicit child model
        evidence:
          - resourceId: cursor-subagents
            type: documented
            observedAt: 2026-08-28
  - harness: copilot-cli
    versions:
      - track: current
        status: yes
        noteIds: [5]
        target:
          kind: dated-documentation
          revision: current GitHub Copilot CLI documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: per-call values override subagents settings, agent model/reasoning fields, and finally the parent session
        evidence:
          - resourceId: github-copilot-cli-reference
            type: documented
            observedAt: 2026-08-28
  - harness: claude-cli
    versions:
      - track: current
        status: yes
        noteIds: [1]
        target:
          kind: dated-documentation
          revision: current Claude Code subagent documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: available model aliases and effort levels depend on the account and current model catalog
        evidence:
          - resourceId: anthropic-claude-code-subagents
            type: documented
            observedAt: 2026-08-28
  - harness: vscode-copilot
    versions:
      - track: current
        status: yes
        noteIds: [6]
        target:
          kind: dated-documentation
          revision: current VS Code subagent documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: plan
            value: the requested child model cannot exceed the cost tier of the parent model and must be available to the current Copilot plan
        evidence:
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
          - resourceId: aider-v0860-dependencies
            type: documented
            observedAt: 2026-08-29
---

This row requires a per-child model selection, role default, or enforceable model constraint. A model chosen once for the whole conversation does not establish independent sub-agent choice.

Evidence should record which actors can select the model, allowed models and reasoning modes, fallbacks, plan restrictions, tool and media compatibility, cost attribution, and whether nested agents inherit or override the selection.
