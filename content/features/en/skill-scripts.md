---
title: Agent Skills scripts
description: "Resolve and execute optional scripts included with an Agent Skill under explicit runtime policy. This is tracked as an independent compatibility claim."
slug: skill-scripts
locale: en
seoTitle: "Agent Skills scripts compatibility — Can My Agent Use"
socialTitle: Agent Skills scripts
socialDescription: "Resolve and execute optional scripts included with an Agent Skill under explicit runtime policy. Unreviewed product cells remain unknown."
llmSummary: "Agent Skills scripts is atomic and does not follow automatically from broader agent-skills support."
audience: Engineers comparing agent harness capabilities.
contentKind: feature
status: published
tags: [runtime, agent-skills]
updated: 2027-01-02
published: 2026-08-28
category: runtime
summary: "Resolve and execute optional scripts included with an Agent Skill under explicit runtime policy."
specLabel: Agent Skills specification
specification:
  id: agent-skills
  revision: "living"
  maturity: published convention
  role: "component"
  authority: specification maintainers
  canonicalUrl: https://agentskills.io/specification
aliases: ["skill scripts"]
parent: agent-skills
related: []
highlight: false
notes:
  - id: 89
    text: "Gemini web · Reviewed 2027-01-01. Gemini accepts Python, shell, notebook and JavaScript files in an imported skill."
  - id: 88
    text: "Codex CLI · Reviewed 2027-01-01. A Codex skill can include executable scripts in addition to its instructions."
  - id: 87
    text: "Claude Code · Reviewed 2027-01-01. A skill can instruct Claude Code to run a supporting script from the skill directory."
  - id: 86
    text: "Grok Build desktop · Reviewed 2027-01-01. The editor can run executable scripts referenced by relative path from SKILL.md."
  - id: 85
    text: "Evidence checked 2026-08-29: Gemini Spark skill packages accept Python and shell scripts under an explicit runtime policy that blocks scripts requiring Internet access and prevents external website actions or requests."
  - id: 2
    text: "Evidence checked 2026-08-28: Cursor documents executable `scripts/` contents in any language supported by the agent environment and shows the agent running referenced scripts."
  - id: 3
    text: "Evidence checked 2026-08-28: Gemini CLI documents bundled executable scripts, per-activation user consent, and a worked example that executes a skill's JavaScript helper."
  - id: 4
    text: "Evidence checked 2026-08-28: VS Code documents skills containing scripts and points to terminal approval and allow-list controls for script execution."
  - id: 5
    text: "Evidence checked 2026-08-29: Amp CLI skills may bundle path-addressable scripts, but the reviewed page does not establish execution or approval semantics."
  - id: 6
    text: "Evidence checked 2026-08-29: Goose CLI skills can bundle scripts executed through the default Developer extension under configurable permission modes."
  - id: 7
    text: "Evidence checked 2026-08-29: Copilot CLI discovers skill scripts, runs them with shell tools, and prompts unless the relevant tools were pre-approved."
  - id: 8
    text: "Evidence checked 2026-08-29: Claude.ai skills can execute bundled scripts through bash when code execution is enabled, with surface-dependent network access."
  - id: 9
    text: "Evidence checked 2026-08-29: ChatGPT web can use executable code packaged in plugin-bundled skills, subject to available tools and dependencies."
  - id: 10
    text: "Evidence checked 2026-08-29: ChatGPT desktop standalone skills may include executable scripts whose behavior depends on the active environment and permissions."
  - id: 84
    text: "Evidence checked 2026-08-29: exhaustive review of Aider v0.86.0's complete stable production package, CLI arguments, chat commands, and runtime dependencies establishes no native Agent Skills package or SKILL.md discovery and execution surface."
  - id: 90
    text: "A Cline skill can include executable helpers in scripts/ for repeatable work such as validating a configuration file."
  - id: 91
    text: "A Zed skill can include executable helpers under scripts/. The agent profile determines whether the tools needed to run the helper are available."
issues: []
resources:
  - id: review-gmskill-2027-01
    title: "Google — Create and manage skills for Gemini Apps"
    href: "https://support.google.com/gemini/answer/17094296?hl=en"
    kind: docs
    publisher: "Google"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Supported files and folders, scripts and invoking skills in chat"
  - id: review-opk-2027-01
    title: "OpenAI — Build skills"
    href: "https://learn.chatgpt.com/docs/build-skills"
    kind: docs
    publisher: "OpenAI"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Progressive disclosure, skill directory, repository and user locations"
  - id: review-clk-2027-01
    title: "Anthropic — Extend Claude Code with skills"
    href: "https://code.claude.com/docs/en/skills"
    kind: docs
    publisher: "Anthropic"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Skill discovery, invocation, supporting files and scope"
  - id: grok-build-d-skill
    title: "Grok Build — Agents Window skills"
    href: https://docs.grok.com/build/agents-window/skills
    kind: docs
    publisher: "SpaceXSI"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Skill discovery, search paths, slash menu and supporting files"
  - title: Agent Skills scripts reference
    href: https://agentskills.io/specification
    kind: spec
  - id: cursor-agent-skills
    title: Cursor — Agent Skills
    href: https://prod.cursor.com/docs/skills
    kind: docs
    publisher: Cursor
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Including scripts in skills
  - id: gemini-creating-agent-skills
    title: Gemini CLI — Creating Agent Skills
    href: https://geminicli.com/docs/cli/creating-skills/
    kind: docs
    publisher: Google
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Add the tool logic; test the skill
  - id: vscode-agent-skills
    title: Visual Studio Code — Use Agent Skills
    href: https://code.visualstudio.com/docs/agent-customization/agent-skills
    kind: docs
    publisher: Microsoft
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Agent Skills versus custom instructions; use shared skills
  - id: amp-agent-skills
    title: Amp — Skills
    href: https://ampcode.com/docs/customize/skills
    kind: docs
    publisher: Amp
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Skill Repositories; Skill Format"
  - id: goose-agent-skills
    title: Goose — Agent Skills
    href: https://github.com/aaif-goose/goose/blob/8ae4e4ba02836529790f47109b8785e8b42843a7/documentation/docs/guides/context-engineering/using-skills.md
    kind: docs
    publisher: goose maintainers
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Supporting Files; setup.sh example"
  - id: goose-developer-extension
    title: Goose — Developer Extension
    href: https://github.com/aaif-goose/goose/blob/8ae4e4ba02836529790f47109b8785e8b42843a7/documentation/docs/mcp/developer-mcp.md
    kind: docs
    publisher: goose maintainers
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Developer Extension Tools; Access Control Features"
  - id: github-copilot-cli-agent-skills
    title: GitHub — Adding agent skills for Copilot CLI
    href: https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills
    kind: docs
    publisher: GitHub
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: Enabling a skill to run a script
  - id: anthropic-agent-skills-overview
    title: Anthropic — Agent Skills
    href: https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview
    kind: docs
    publisher: Anthropic
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Level 3: Resources and code; claude.ai; Runtime environment constraints"
  - id: openai-build-skills
    title: OpenAI — Build skills
    href: https://learn.chatgpt.com/docs/build-skills
    kind: docs
    publisher: OpenAI
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Skill directory; Create a skill; Distribute skills with plugins"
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
  - id: google-gemini-web-skills
    title: "Google Gemini Apps Help — Create & manage skills for Gemini Apps"
    href: "https://support.google.com/gemini/answer/17094296?co=GENIE.Platform%3DDesktop&hl=en"
    kind: docs
    publisher: "Google"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Upload a file; Upload requirements — Supported file types; Security restrictions"
  - id: review-clineskill-2027-01
    title: "Installing and invoking Cline skills"
    href: "https://docs.cline.bot/customization/skills"
    kind: docs
    publisher: "Cline"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Slash commands, discovery, precedence and bundled files"
  - id: review-clineperm-2027-01
    title: "Approvals for Cline tools"
    href: "https://docs.cline.bot/features/auto-approve"
    kind: docs
    publisher: "Cline"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Per-call permissions and workspace boundaries"
  - id: review-zedskill-2027-01
    title: "Skills in Zed"
    href: "https://zed.dev/docs/ai/skills"
    kind: docs
    publisher: "Zed"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Installation, permission prompts, manual invocation and package structure"
  - id: review-zedtools-2027-01
    title: "Tools for Zed Agent"
    href: "https://zed.dev/docs/ai/tools"
    kind: docs
    publisher: "Zed"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Built-in file, search and terminal tools"
support:
  - harness: codex-cli
    versions:
      - track: current
        status: yes
        noteIds: [88]
        target:
          kind: dated-documentation
          revision: "Build skills"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: "A script still depends on the execution environment and tool permissions."
        evidence:
          - resourceId: review-opk-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: claude-cli
    versions:
      - track: current
        status: yes
        noteIds: [87]
        target:
          kind: dated-documentation
          revision: "Extend Claude Code with skills"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: "The runtime and permissions required to execute the script must be available."
        evidence:
          - resourceId: review-clk-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: gemini-web
    versions:
      - track: current
        status: partial
        noteIds: [89]
        target:
          kind: dated-documentation
          revision: "Create and manage skills for Gemini Apps"
          observedAt: 2027-01-01
        environmentProfile: hosted-default
        qualifiers:
          - type: policy
            value: "Scripts that require the internet or make requests to external websites are excluded. Check the uploaded file type and the available runtime."
        evidence:
          - resourceId: review-gmskill-2027-01
            type: documented
            observedAt: 2027-01-01
      - track: gemini-2026
        status: yes
        noteIds: [85]
        target:
          kind: hosted-observation
          revision: "2026-08-29 Gemini Spark Skills web documentation observation"
          observedAt: 2026-08-29
        environmentProfile: hosted-default
        qualifiers:
          - type: experimental
            value: "Gemini Spark only"
          - type: plan
            value: "requires Google AI Pro or Ultra"
          - type: auth
            value: "requires a personal account, age 18 or over, and Keep Activity; unavailable to work or school accounts"
          - type: region
            value: "unavailable in the EEA, Nigeria, Switzerland, and the UK"
          - type: format
            value: "documented script file types are .py and .sh"
          - type: policy
            value: "scripts requiring Internet access are unsupported and scripts cannot perform actions or requests on external websites; runtime versions and dependency installation are not documented"
        evidence:
          - resourceId: google-gemini-web-skills
            type: documented
            observedAt: 2026-08-29
        assessmentBasis: official-documentation
        confidence: high
        assessedAt: 2026-08-29
        humanVerificationDesired: false
  - harness: cursor
    versions:
      - track: current
        status: yes
        noteIds: [86]
        target:
          kind: dated-documentation
          revision: "Grok Build — Agents Window skills"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "A compatible interpreter, the files and permission to execute are required."
        evidence:
          - resourceId: grok-build-d-skill
            type: documented
            observedAt: 2027-01-01
      - track: cursor-2026
        status: yes
        noteIds: [2]
        target:
          kind: dated-documentation
          revision: current Cursor Agent Skills documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: actual execution depends on the agent's tool permissions and available language runtime
        evidence:
          - resourceId: cursor-agent-skills
            type: documented
            observedAt: 2026-08-28
  - harness: gemini-cli
    versions:
      - track: current
        status: yes
        noteIds: [3]
        target:
          kind: dated-documentation
          revision: current Gemini CLI Agent Skills documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: the user must approve each skill activation before the skill can execute scripts or access files
        evidence:
          - resourceId: gemini-creating-agent-skills
            type: documented
            observedAt: 2026-08-28
  - harness: vscode-copilot
    versions:
      - track: current
        status: yes
        noteIds: [4]
        target:
          kind: dated-documentation
          revision: current VS Code Agent Skills documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: script execution uses VS Code's terminal tool and remains subject to approval or configured allow-list controls
        evidence:
          - resourceId: vscode-agent-skills
            type: documented
            observedAt: 2026-08-28
  - harness: amp-cli
    versions:
      - track: current
        status: partial
        noteIds: [5]
        target:
          kind: dated-documentation
          revision: current Amp CLI Skills documentation observed 2026-08-29
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "scripts are accessible by paths relative to the skill directory"
          - type: policy
            value: "script execution and approval semantics were not established by the reviewed documentation"
        evidence:
          - resourceId: amp-agent-skills
            type: documented
            observedAt: 2026-08-29
  - harness: goose
    versions:
      - track: current
        status: yes
        noteIds: [6]
        target:
          kind: release
          revision: "goose v1.48.0 documentation source at commit 8ae4e4ba02836529790f47109b8785e8b42843a7"
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: "Autonomous, Manual Approval, Smart Approval, and Chat Only modes govern shell execution"
        evidence:
          - resourceId: goose-agent-skills
            type: documented
            observedAt: 2026-08-29
          - resourceId: goose-developer-extension
            type: documented
            observedAt: 2026-08-29
  - harness: copilot-cli
    versions:
      - track: current
        status: yes
        noteIds: [7]
        target:
          kind: dated-documentation
          revision: current GitHub Copilot CLI Agent Skills documentation observed 2026-08-29
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: "shell execution requires confirmation unless the tools are explicitly trusted"
        evidence:
          - resourceId: github-copilot-cli-agent-skills
            type: documented
            observedAt: 2026-08-29
  - harness: claude-web
    versions:
      - track: current
        status: partial
        noteIds: [8]
        target:
          kind: hosted-observation
          revision: 2026-08-29 Claude.ai Agent Skills documentation observation
          observedAt: 2026-08-29
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: "code execution and file creation must be enabled; network access depends on user or administrator settings"
        evidence:
          - resourceId: anthropic-agent-skills-overview
            type: documented
            observedAt: 2026-08-29
  - harness: chatgpt-web
    versions:
      - track: current
        status: partial
        noteIds: [9]
        target:
          kind: hosted-observation
          revision: 2026-08-29 ChatGPT web Skills documentation observation
          observedAt: 2026-08-29
        environmentProfile: hosted-default
        qualifiers:
          - type: format
            value: "web skills must be packaged in plugins"
          - type: runtime
            value: "execution depends on declared tools and the host environment"
        evidence:
          - resourceId: openai-build-skills
            type: documented
            observedAt: 2026-08-29
  - harness: chatgpt-desktop
    versions:
      - track: current
        status: yes
        noteIds: [10]
        target:
          kind: dated-documentation
          revision: current ChatGPT desktop Skills documentation observed 2026-08-29
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "script behavior depends on available tooling and declared dependencies"
        evidence:
          - resourceId: openai-build-skills
            type: documented
            observedAt: 2026-08-29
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
            value: "claim is limited to native Aider CLI v0.86.0; similarly named prompts, community wrappers, external programs invoked through /run, AiderDesk, and unreleased proposals do not count"
          - type: format
            value: "absence claim is specific to Agent Skills packages centered on SKILL.md and their standard discovery, loading, supporting-file, script, invocation, and scope behaviors"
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
  - harness: cline
    versions:
      - track: current
        status: yes
        noteIds: [90]
        target:
          kind: dated-documentation
          revision: "Installing and invoking Cline skills"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: "Check the command approval settings and the required local runtime before invoking the script."
        evidence:
          - resourceId: review-clineskill-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-clineperm-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: zed-agent
    versions:
      - track: current
        status: yes
        noteIds: [91]
        target:
          kind: dated-documentation
          revision: "Skills in Zed"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: "Execution remains subject to tool permissions, the local environment and any active sandbox restrictions."
        evidence:
          - resourceId: review-zedskill-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-zedtools-2027-01
            type: documented
            observedAt: 2027-01-02
---

Resolve and execute optional scripts included with an Agent Skill under explicit runtime policy.

Support is recorded only when exact, dated evidence covers this behavior.
