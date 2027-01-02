---
title: Subagent context
description: Define which conversation, instructions, files, memory, and tools a child agent receives.
slug: subagent-context-isolation
locale: en
seoTitle: Subagent context compatibility — Can My Agent Use
socialTitle: Subagent context
socialDescription: Compare child-agent context, inheritance, isolation, and context-window behavior.
llmSummary: Subagent context describes what a child receives from its parent. Fresh context, copied history, selected files, shared memory, and task-only context are recorded as distinct qualifiers.
audience: Engineers evaluating multi-agent correctness, privacy, and token cost.
contentKind: feature
status: published
tags: [runtime, subagents, context, isolation, security]
updated: 2027-01-02
published: 2026-08-28
category: runtime
summary: Define which conversation, instructions, files, memory, and tools a child receives.
specLabel: Common product term
aliases: [child context, subagent isolation, context inheritance]
parent: subagents
related: [context-window, subagent-approval-boundaries, secrets-management]
notes:
  - id: 92
    text: "Devin CLI · Reviewed 2027-01-02. A child has a separate conversation while sharing project context and tools with the parent."
  - id: 91
    text: "Devin Local in Devin Desktop · Reviewed 2027-01-02. A child has a separate conversation while sharing project context and tools with the parent."
  - id: 90
    text: "Grok Build Terminal UI · Reviewed 2027-01-01. The terminal creates a separate session context for a child agent."
  - id: 89
    text: "Grok Build desktop · Reviewed 2027-01-01. A child starts in its own context and receives the task information provided in the parent’s prompt."
  - id: 88
    text: "Evidence checked 2026-09-02: Grok Bot provides hardware-level VM isolation per user, and isolates personalities and workspaces among Bots sharing the dedicated computer."
  - id: 76
    text: "Evidence checked 2026-08-29: Zed v1.17.2 gives each spawn_agent child its own context window and the same tools as its parent, but does not fully define history, instruction, memory, or file-context inheritance."
  - id: 75
    text: "Evidence checked 2026-08-29: each Replit background task runs in a separate conversation thread and isolated project copy, leaving the main version untouched until review, but precise instruction, memory, secret, and tool inheritance is not documented."
  - id: 73
    text: "Evidence checked 2026-08-29: Amp subagents have separate context windows and selected context rather than the full conversation; agent-to-agent threads additionally get separate workspaces."
  - id: 1
    text: "Evidence checked 2026-08-28: Claude Code runs each subagent in its own context window with a custom system prompt and tool set; the child receives its task rather than the parent conversation history and returns a summary."
  - id: 2
    text: "Evidence checked 2026-08-28: Gemini CLI subagents use an independent context loop, independent history, explicit tool sets, and recursion protection."
  - id: 3
    text: "Evidence checked 2026-08-28: Cursor subagents start with clean context, do not receive prior parent history, receive relevant information through the delegation prompt, and may use isolated project copies."
  - id: 4
    text: "Evidence checked 2026-08-28: GitHub Copilot CLI describes subagents as separate-context workers, allowing offloaded information to stay outside the main context window."
  - id: 5
    text: "Evidence checked 2026-08-28: VS Code documents a separate context window that excludes the parent conversation history and receives the child task, applicable instructions, and current agent configuration."
  - id: 52
    text: "Evidence checked 2026-08-29: Each local Warp child has an independent run, conversation, transcript, lifecycle, working directory, and credit usage, coordinating through explicit messages."
  - id: 53
    text: "Evidence checked 2026-08-29: Each Dynamic Workflow child runs in its own VM by default and cannot see orchestrator files, with an optional shared-VM mode for the working tree and uncommitted changes."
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
  - id: grok-build-t-child
    title: "Grok Build — Terminal UI subagents"
    href: https://docs.grok.com/build/features/subagents
    kind: docs
    publisher: "SpaceXSI"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Independent sessions, summaries and built-in agent types"
  - id: grok-build-d-child
    title: "Grok Build — Agents Window subagents"
    href: https://docs.grok.com/build/agents-window/subagents
    kind: docs
    publisher: "SpaceXSI"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Context, execution modes, model selection and FAQ"
  - id: xai-grok-bot-teams-enterprise
    title: "xAI — Grok Bot for teams and enterprises"
    href: https://docs.grok.com/grok-bot/teams-and-enterprises
    kind: docs
    publisher: xAI
    evidenceType: documented
    reviewedAt: 2026-09-02
    locator: "Each user gets a dedicated computer with hardware-level separation; Bots isolate personalities and workspaces"
  - id: zed-v1-17-2-tools
    title: "Zed v1.17.2 — Agent Tools"
    href: "https://github.com/zed-industries/zed/blob/c8e44cfa7bda9b2e22c8d6934d78969352e7f61a/docs/src/ai/tools.md#L108-L112"
    kind: docs
    publisher: "Zed Industries"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "spawn_agent, lines 108–112"
  - id: replit-agent-task-system-current
    title: "Replit — Task system"
    href: "https://docs.replit.com/core-concepts/agent/task-system"
    kind: docs
    publisher: Replit
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "What is the task system?; Tasks start running; Review and apply"
  - id: amp-2026-08-subagent-isolation
    title: "Amp — Modes and Models"
    href: https://ampcode.com/docs/models-and-subagents
    kind: docs
    publisher: Amp
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Specialist Subagents"
  - id: amp-2026-08-agent-thread-isolation
    title: "Amp — Agent to Agent"
    href: https://ampcode.com/docs/orbs/agent-to-agent
    kind: docs
    publisher: Amp
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Send Out a Side Quest"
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
    locator: How subagents work; manage subagent context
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
  - id: github-copilot-cli-custom-agents
    title: GitHub — Creating custom agents for Copilot CLI
    href: https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/create-custom-agents-for-cli
    kind: docs
    publisher: GitHub
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: vscode-agent-concepts
    title: Visual Studio Code — Agents concepts
    href: https://code.visualstudio.com/docs/agents/concepts/agents
    kind: docs
    publisher: Microsoft
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Subagents
  - id: warp-orchestration
    title: "Warp — Multi-agent orchestration"
    href: https://docs.warp.dev/platform/orchestration/
    kind: docs
    publisher: "Warp"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Parent/child model; where agents run; messaging"
  - id: cognition-devin-dynamic-workflows
    title: "Cognition — Devin Dynamic Workflows"
    href: https://docs.devin.ai/work-with-devin/dynamic-workflows
    kind: docs
    publisher: Cognition
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Where agents run; Separate VM; Shared VM"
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
          - type: runtime
            value: "Separate conversations can still access the same workspace."
        evidence:
          - resourceId: review-dlsub-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: windsurf
    versions:
      - track: current
        status: yes
        noteIds: [91]
        target:
          kind: dated-documentation
          revision: "Devin Local overview"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Separate conversations can still access the same workspace."
        evidence:
          - resourceId: review-dlmain-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-dlsub-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: grok-build-tui
    versions:
      - track: current
        status: yes
        noteIds: [90]
        target:
          kind: dated-documentation
          revision: "Grok Build — Terminal UI subagents"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Separate conversation context does not guarantee process or filesystem isolation."
        evidence:
          - resourceId: grok-build-t-child
            type: documented
            observedAt: 2027-01-01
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
            value: "own context window and parent tool set are explicit; initial history, instruction, memory, and file-context inheritance remain unspecified"
          - type: policy
            value: "effective tools depend on parent profile, model support, permissions, trust, and sandbox settings"
        evidence:
          - resourceId: zed-v1-17-2-tools
            type: documented
            observedAt: 2026-08-29
  - harness: replit-agent
    versions:
      - track: current
        status: partial
        noteIds: [75]
        target:
          kind: hosted-observation
          revision: "2026-08-29 Replit Agent task-system documentation observation"
          observedAt: 2026-08-29
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: "conversation and working-copy isolation are explicit; exact inherited instructions, memory, tools, secrets, and context-window behavior remain undocumented"
          - type: policy
            value: "changes merge into the main project only after operator review and Apply changes"
        evidence:
          - resourceId: replit-agent-task-system-current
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
          - type: runtime
            value: "native specialists are isolated; separate agent threads also have distinct conversations, working copies, and orbs"
        evidence:
          - resourceId: amp-2026-08-subagent-isolation
            type: documented
            observedAt: 2026-08-29
          - resourceId: amp-2026-08-agent-thread-isolation
            type: documented
            observedAt: 2026-08-29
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
          - type: runtime
            value: "separate VM is the default; shared VM is optional"
        evidence:
          - resourceId: cognition-devin-dynamic-workflows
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
            value: "agents do not read one another's transcripts or live working trees; local children are separate conversations on the same machine"
        evidence:
          - resourceId: warp-orchestration
            type: documented
            observedAt: 2026-08-29
  - harness: gemini-cli
    versions:
      - track: current
        status: yes
        noteIds: [2]
        target:
          kind: dated-documentation
          revision: current Gemini CLI documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: a child has independent history and only explicitly granted tools; it cannot invoke another subagent even when granted the all-tools wildcard
        evidence:
          - resourceId: google-gemini-cli-subagents
            type: documented
            observedAt: 2026-08-28
  - harness: cursor
    versions:
      - track: current
        status: yes
        noteIds: [89]
        target:
          kind: dated-documentation
          revision: "Grok Build — Agents Window subagents"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Conversation separation alone does not isolate files or tool permissions."
        evidence:
          - resourceId: grok-build-d-child
            type: documented
            observedAt: 2027-01-01
      - track: cursor-2026
        status: yes
        noteIds: [3]
        target:
          kind: dated-documentation
          revision: current Cursor subagent documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: clean child context receives a parent-composed task prompt; project files share the checkout by default but can be isolated in a worktree, branch, or cloud VM
        evidence:
          - resourceId: cursor-subagents
            type: documented
            observedAt: 2026-08-28
  - harness: copilot-cli
    versions:
      - track: current
        status: yes
        noteIds: [4]
        target:
          kind: dated-documentation
          revision: current GitHub Copilot CLI documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: each subagent receives its own context window; exact inheritance of credentials, instructions, files, and later parent changes remains separately qualified
        evidence:
          - resourceId: github-copilot-cli-custom-agents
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
            value: the child has a separate model context but normally shares the parent process's project files and environment unless worktree isolation is configured
        evidence:
          - resourceId: anthropic-claude-code-subagents
            type: documented
            observedAt: 2026-08-28
  - harness: vscode-copilot
    versions:
      - track: current
        status: yes
        noteIds: [5]
        target:
          kind: dated-documentation
          revision: current VS Code agent-concepts documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: the model context is isolated; project files and tools remain available according to the child agent configuration
        evidence:
          - resourceId: vscode-agent-concepts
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
          - type: runtime
            value: "each user receives a dedicated Firecracker microVM; Bots isolate personalities and workspaces within the user's VM"
        evidence:
          - resourceId: xai-grok-bot-teams-enterprise
            type: documented
            observedAt: 2026-09-02
---

This row asks whether the child-agent boundary has documented context semantics. A child may start fresh, receive the full parent transcript, inherit only a task prompt and selected files, share project memory, or receive a compacted summary. Those modes have different correctness, privacy, and token-cost consequences.

Evidence should record inherited system and project instructions, conversation turns, tool schemas, environment variables, files, long-term memory, credentials, approval state, and context budget. It should also say whether later parent changes propagate and whether the operator can inspect the exact handoff.
