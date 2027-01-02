---
title: Project rules
description: "Load persistent or path-scoped instructions from a documented product rule format."
slug: native-rules
locale: en
seoTitle: "Project rules compatibility — Can My Agent Use"
socialTitle: Project rules
socialDescription: "Discover persistent or path-scoped instructions in the product's own rule format. Unreviewed product cells remain unknown."
llmSummary: "Product-native rules is atomic and does not follow automatically from broader instructions support."
audience: Engineers comparing agent harness capabilities.
contentKind: feature
status: published
tags: [interfaces, instructions]
updated: 2027-01-02
published: 2026-08-28
category: interfaces
summary: "Load persistent or path-scoped instructions from a documented product rule format."
specLabel: Common product term
aliases: ["agent rules"]
parent: instructions
related: []
highlight: false
notes:
  - id: 82
    text: "Devin CLI · Reviewed 2027-01-02. Native rule files let a project select guidance for all work or only for matching files."
  - id: 81
    text: "Devin Local in Devin Desktop · Reviewed 2027-01-02. Native rule files let a project select guidance for all work or only for matching files."
  - id: 80
    text: "GitHub Copilot cloud agent · Reviewed 2027-01-02. Use .github/copilot-instructions.md for repository guidance or .github/instructions/**/*.instructions.md for rules that apply to specific paths."
  - id: 79
    text: "Grok Build Terminal UI · Reviewed 2027-01-01. The terminal can include rule files alongside AGENTS.md and other project instructions."
  - id: 78
    text: "Grok Build desktop · Reviewed 2027-01-01. The editor supports project rules in .cursor/rules/ and user rules."
  - id: 77
    text: "Evidence checked 2026-08-29: the product-native Instructions surface in a Copilot Notebook stores persistent guidance that Copilot follows for that hosted workspace. It is a Microsoft-specific Notebook setting, not a repository rule file, path-scoped rule, or portable instruction format."
  - id: 76
    text: "Evidence checked 2026-08-29: Zed v1.17.2 documents .rules as the highest-priority compatible project instruction file for native Zed Agent, while reusable Rules have otherwise moved to Skills and always-on Rules to Instructions."
  - id: 75
    text: "Evidence checked 2026-08-29: Replit Agent automatically detects root replit.md and applies its coding patterns, style, package-manager choices, dependencies, constraints, and communication preferences in future project conversations."
  - id: 1
    text: "Evidence checked 2026-08-28: Claude Code loads persistent CLAUDE.md instructions and recursively discovers unconditional or path-scoped Markdown rules in .claude/rules."
  - id: 2
    text: "Evidence checked 2026-08-28: Cursor project rules are versioned .mdc files under .cursor/rules with always-on, relevance, glob, or manual activation."
  - id: 3
    text: "Evidence checked 2026-08-28: Gemini CLI automatically loads hierarchical GEMINI.md context files and discovers more-specific files just in time."
  - id: 4
    text: "Evidence checked 2026-08-28: VS Code supports workspace-wide copilot-instructions.md plus path- or task-scoped .instructions.md files."
  - id: 5
    text: "Evidence checked 2026-08-28: Copilot CLI supports repository-wide copilot-instructions.md and path-specific .instructions.md files."
  - id: 8
    text: "Evidence checked 2026-08-28: Windsurf loads workspace Markdown rules from .windsurf/rules with always-on, glob, model-decision, or manual activation."
  - id: 51
    text: "Evidence checked 2026-08-29: OpenCode v1.18.25 loads persistent local files, glob patterns, and remote instruction URLs through the product-native opencode.json instructions field."
  - id: 52
    text: "Evidence checked 2026-08-29: Warp provides persistent Global Rules and repository-scoped Project Rules with documented automatic injection and current-directory, root, and global precedence."
  - id: 53
    text: "Evidence checked 2026-08-29: Hosted Devin Review discovers path-scoped REVIEW.md instructions and administrator-configured review globs, but this native-rules behavior is not established for ordinary Agent sessions."
  - id: 83
    text: "Cline reads persistent project instructions in the root-level .clinerules/ and .cline/rules/ directories."
  - id: 84
    text: "Workspace rules live in .continue/rules under the project root. A rule can use matching conditions or apply throughout the project."
  - id: 85
    text: "Set up Markdown chat rules under .aiassistant/rules in the project root or use Settings → Tools → AI Assistant → Rules."
issues: []
resources:
  - id: review-dlclir-2027-01
    title: "Cognition — Devin CLI rules and AGENTS.md"
    href: "https://docs.devin.ai/cli/extensibility/rules"
    kind: docs
    publisher: "Cognition"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Project and user rules, nested discovery"
  - id: review-dlcustom-2027-01
    title: "Cognition — Devin Local customizations"
    href: "https://docs.devin.ai/desktop/devin-local/customizations"
    kind: docs
    publisher: "Cognition"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Shared harness, rules, skills, plugins, MCP installation and permissions"
  - id: review-gccrules-2027-01
    title: "GitHub — Custom instruction support across Copilot clients"
    href: "https://docs.github.com/en/copilot/reference/custom-instructions-support"
    kind: docs
    publisher: "GitHub"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "GitHub.com, Copilot cloud agent row"
  - id: grok-build-t-rule
    title: "Grok Build — Terminal project rules"
    href: https://docs.grok.com/build/features/project-rules
    kind: docs
    publisher: "SpaceXSI"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Instruction files and directory loading order"
  - id: grok-build-d-rule
    title: "Grok Build — Project instructions"
    href: https://docs.grok.com/build/agents-window/rules
    kind: docs
    publisher: "SpaceXSI"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Project and user rules, AGENTS.md and subdirectories"
  - id: zed-v1-17-2-instructions
    title: "Zed v1.17.2 — Agent Instructions"
    href: "https://github.com/zed-industries/zed/blob/c8e44cfa7bda9b2e22c8d6934d78969352e7f61a/docs/src/ai/instructions.md#L26-L40"
    kind: docs
    publisher: "Zed Industries"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Project Instructions, lines 26–40; Migrating from Rules, lines 60–66"
  - id: replit-dot-md-current
    title: "Replit — replit.md"
    href: "https://docs.replit.com/features/project-setup/replit-dot-md"
    kind: docs
    publisher: Replit
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "How replit.md works; Manual creation; Best practices; Root directory requirement; Context scope"
  - title: Methodology
    href: /methodology
    kind: note
  - id: microsoft-vscode-custom-instructions
    title: Visual Studio Code — Custom instructions
    href: https://code.visualstudio.com/docs/agent-customization/custom-instructions
    kind: docs
    publisher: Microsoft
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Types of instruction files and .instructions.md files
  - id: anthropic-claude-code-memory-rules
    title: Anthropic — How Claude remembers your project
    href: https://code.claude.com/docs/en/memory
    kind: docs
    publisher: Anthropic
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: CLAUDE.md files and organize rules with .claude/rules
  - id: cursor-project-rules
    title: Cursor — Rules
    href: https://prod.cursor.com/docs/rules
    kind: docs
    publisher: Cursor
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Project rules and rule anatomy
  - id: google-gemini-context-files
    title: Google — Provide context with GEMINI.md files
    href: https://geminicli.com/docs/cli/gemini-md/
    kind: docs
    publisher: Google
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Understand the context hierarchy
  - id: github-copilot-cli-custom-instructions
    title: GitHub — Adding custom instructions for Copilot CLI
    href: https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-custom-instructions
    kind: docs
    publisher: GitHub
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Supported instruction locations
  - id: windsurf-workspace-rules
    title: Windsurf — Memories and Rules
    href: https://docs.windsurf.com/windsurf/cascade/memories
    kind: docs
    publisher: Windsurf
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Rules scope table
  - id: opencode-v1-18-25-rules
    title: "OpenCode v1.18.25 — Rules"
    href: https://github.com/anomalyco/opencode/blob/cb7d8b2f5e44876ef98b661dc10590c915af3a9f/packages/web/src/content/docs/rules.mdx#L107-L147
    kind: docs
    publisher: "OpenCode"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Custom Instructions; Referencing External Files"
  - id: warp-rules
    title: "Warp — Rules for agents"
    href: https://docs.warp.dev/agents/capabilities/rules/
    kind: docs
    publisher: "Warp"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Global Rules; Project Rules; Rules precedence"
  - id: cognition-devin-review-rules
    title: "Cognition — Devin Review"
    href: https://docs.devin.ai/work-with-devin/devin-review
    kind: docs
    publisher: Cognition
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Instruction Files; Custom Review Rules; REVIEW.md"
  - id: microsoft-copilot-notebook-custom-instructions-2026-02
    title: "Provide custom instructions for your Microsoft Copilot Notebook"
    href: "https://support.microsoft.com/en-us/microsoft-365-copilot/provide-custom-instructions-for-your-microsoft-365-copilot-notebook"
    kind: docs
    publisher: "Microsoft"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Availability notes; Provide specific guidelines for Copilot"
  - id: review-clinerules-2027-01
    title: "Cline rules and shared instructions"
    href: "https://docs.cline.bot/customization/cline-rules"
    kind: docs
    publisher: "Cline"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Workspace rule directories and cross-tool AGENTS.md locations"
  - id: review-contrules-2027-01
    title: "Workspace rules for Continue"
    href: "https://docs.continue.dev/customize/deep-dives/rules"
    kind: docs
    publisher: "Continue"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Rule directory, file matching and alwaysApply"
  - id: review-jetrules-2027-01
    title: "Configure project rules in JetBrains AI Assistant"
    href: "https://www.jetbrains.com/help/ai-assistant/configure-project-rules.html"
    kind: docs
    publisher: "JetBrains"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Chat rules and the project directory"
support:
  - harness: devin-cli
    versions:
      - track: current
        status: yes
        noteIds: [82]
        target:
          kind: dated-documentation
          revision: "Devin CLI rules and AGENTS.md"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: format
            value: "Use .devin/rules/*.md and choose a trigger in the file metadata."
        evidence:
          - resourceId: review-dlclir-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: github-copilot-cloud
    versions:
      - track: current
        status: yes
        noteIds: [80]
        target:
          kind: dated-documentation
          revision: "Custom instruction support across Copilot clients"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: format
            value: "Use the paths supported by the GitHub.com cloud agent and check for conflicting project instructions."
        evidence:
          - resourceId: review-gccrules-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: grok-build-tui
    versions:
      - track: current
        status: yes
        noteIds: [79]
        target:
          kind: dated-documentation
          revision: "Grok Build — Terminal project rules"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: format
            value: "The file type and search path determine which rules load."
        evidence:
          - resourceId: grok-build-t-rule
            type: documented
            observedAt: 2027-01-01
  - harness: copilot-web
    versions:
      - track: current
        status: partial
        noteIds: [77]
        target:
          kind: dated-documentation
          revision: "Microsoft Copilot Notebook instruction documentation, last updated February 2026"
          observedAt: 2026-08-29
        environmentProfile: hosted-default
        qualifiers:
          - type: plan
            value: "Microsoft 365 Personal, Family, or Premium subscription"
          - type: auth
            value: "signed-in personal Microsoft account"
          - type: runtime
            value: "product-native Notebook Instructions UI only; no file discovery, path matching, or precedence contract"
          - type: feature-flag
            value: "some Notebook capabilities are rolling out gradually"
        evidence:
          - resourceId: microsoft-copilot-notebook-custom-instructions-2026-02
            type: documented
            observedAt: 2026-08-29
        assessmentBasis: official-documentation
        confidence: high
        assessedAt: 2026-08-29
        humanVerificationDesired: false
  - harness: zed-agent
    versions:
      - track: current
        status: yes
        noteIds: [76]
        target:
          kind: release
          revision: "Zed v1.17.2, tag commit c8e44cfa7bda9b2e22c8d6934d78969352e7f61a"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: format
            value: "support is the compatibility .rules project-instruction format; Zed uses only the first matching project instruction file"
          - type: host-role
            value: "applies to native Zed Agent; External Agents and Terminal Threads own their instruction behavior"
        evidence:
          - resourceId: zed-v1-17-2-instructions
            type: documented
            observedAt: 2026-08-29
  - harness: replit-agent
    versions:
      - track: current
        status: yes
        noteIds: [75]
        target:
          kind: hosted-observation
          revision: "2026-08-29 Replit Agent web documentation observation"
          observedAt: 2026-08-29
        environmentProfile: hosted-default
        qualifiers:
          - type: format
            value: "the product-native rule format is replit.md at the project root"
          - type: runtime
            value: "subdirectory replit.md files are not automatically detected; the format is persistent project-wide rather than path-scoped"
        evidence:
          - resourceId: replit-dot-md-current
            type: documented
            observedAt: 2026-08-29
  - harness: devin-web
    versions:
      - track: current
        status: partial
        noteIds: [53]
        target:
          kind: hosted-observation
          revision: "2026-08-29 Devin hosted web documentation observation"
          observedAt: 2026-08-29
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: "Devin Review only; not established for general hosted Agent sessions"
          - type: format
            value: "directory-scoped **/REVIEW.md plus administrator-configured review-context globs"
        evidence:
          - resourceId: cognition-devin-review-rules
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
          - type: format
            value: "Global Rules in Warp Drive or Settings; Project Rules in AGENTS.md or legacy WARP.md"
          - type: policy
            value: "current-subdirectory rules override root rules, which override Global Rules"
        evidence:
          - resourceId: warp-rules
            type: documented
            observedAt: 2026-08-29
  - harness: opencode
    versions:
      - track: current
        status: yes
        noteIds: [51]
        target:
          kind: release
          revision: "OpenCode v1.18.25, tag commit cb7d8b2f5e44876ef98b661dc10590c915af3a9f"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: format
            value: "project or global opencode.json instructions array with local paths, globs, or HTTPS URLs"
        evidence:
          - resourceId: opencode-v1-18-25-rules
            type: documented
            observedAt: 2026-08-29
  - harness: jetbrains-ai
    versions:
      - track: current
        status: yes
        noteIds: [85]
        target:
          kind: dated-documentation
          revision: "Configure project rules in JetBrains AI Assistant"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "A file-pattern rule applies when the referenced file matches. Check the selected rule type and whether it is active."
        evidence:
          - resourceId: review-jetrules-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: claude-cli
    versions:
      - track: current
        status: yes
        noteIds: [1]
        target:
          kind: dated-documentation
          revision: current Claude Code memory documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers: []
        evidence:
          - resourceId: anthropic-claude-code-memory-rules
            type: documented
            observedAt: 2026-08-28
  - harness: cursor
    versions:
      - track: current
        status: yes
        noteIds: [78]
        target:
          kind: dated-documentation
          revision: "Grok Build — Project instructions"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: format
            value: "The editor expects .mdc files for project rules. Plain .md files in this folder are ignored."
        evidence:
          - resourceId: grok-build-d-rule
            type: documented
            observedAt: 2027-01-01
      - track: cursor-2026
        status: yes
        noteIds: [2]
        target:
          kind: dated-documentation
          revision: current Cursor Rules documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: claim is scoped to Cursor Agent in the desktop workbench
        evidence:
          - resourceId: cursor-project-rules
            type: documented
            observedAt: 2026-08-28
  - harness: gemini-cli
    versions:
      - track: current
        status: yes
        noteIds: [3]
        target:
          kind: dated-documentation
          revision: current Gemini CLI context-file documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers: []
        evidence:
          - resourceId: google-gemini-context-files
            type: documented
            observedAt: 2026-08-28
  - harness: vscode-copilot
    versions:
      - track: current
        status: yes
        noteIds: [4]
        target:
          kind: dated-documentation
          revision: current VS Code custom-instructions documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers: []
        evidence:
          - resourceId: microsoft-vscode-custom-instructions
            type: documented
            observedAt: 2026-08-28
  - harness: copilot-cli
    versions:
      - track: current
        status: yes
        noteIds: [5]
        target:
          kind: dated-documentation
          revision: current GitHub Copilot CLI custom-instructions documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers: []
        evidence:
          - resourceId: github-copilot-cli-custom-instructions
            type: documented
            observedAt: 2026-08-28
  - harness: cline
    versions:
      - track: current
        status: yes
        noteIds: [83]
        target:
          kind: dated-documentation
          revision: "Cline rules and shared instructions"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "In the editor extension, check which workspace is open before editing a rule file."
        evidence:
          - resourceId: review-clinerules-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: continue
    versions:
      - track: current
        status: yes
        noteIds: [84]
        target:
          kind: dated-documentation
          revision: "Workspace rules for Continue"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Check the rule description and alwaysApply setting when the expected guidance is missing."
        evidence:
          - resourceId: review-contrules-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: windsurf
    versions:
      - track: current
        status: yes
        noteIds: [81]
        target:
          kind: dated-documentation
          revision: "Devin Local customizations"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: format
            value: "Use .devin/rules/*.md and choose a trigger in the file metadata."
        evidence:
          - resourceId: review-dlcustom-2027-01
            type: documented
            observedAt: 2027-01-02
      - track: windsurf-2026
        status: yes
        noteIds: [8]
        target:
          kind: dated-documentation
          revision: current Windsurf Rules documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers: []
        evidence:
          - resourceId: windsurf-workspace-rules
            type: documented
            observedAt: 2026-08-28
---

Load persistent or path-scoped instructions from a documented product rule format.

Support is recorded only when exact, dated evidence covers this behavior.
