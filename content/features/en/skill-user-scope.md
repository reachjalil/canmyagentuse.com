---
title: User-scoped Agent Skills
description: "Find user-level SKILL.md paths for Codex, Claude Code, Gemini CLI, Copilot CLI and Grok Build. See which folders carry across projects and machines."
slug: skill-user-scope
locale: en
seoTitle: "Where to install personal skills for Codex and Claude Code"
socialTitle: User-scoped Agent Skills
socialDescription: "Find user-level SKILL.md paths for Codex, Claude Code, Gemini CLI, Copilot CLI and Grok Build. See which folders carry across projects and machines."
llmSummary: "Codex reads personal skills from ~/.agents/skills/. Claude Code uses ~/.claude/skills/. Each skill goes in its own folder with a SKILL.md file."
audience: Engineers comparing agent harness capabilities.
contentKind: feature
status: published
tags: [runtime, agent-skills]
updated: 2027-01-02
published: 2026-08-28
category: runtime
summary: "Codex reads personal skills from ~/.agents/skills/. Claude Code uses ~/.claude/skills/. Each skill goes in its own folder with a SKILL.md file."
specLabel: Agent Skills specification
specification:
  id: agent-skills
  revision: "living"
  maturity: published convention
  role: "scope"
  authority: specification maintainers
  canonicalUrl: https://agentskills.io/specification
aliases: ["personal skills"]
parent: agent-skills
related: []
highlight: false
notes:
  - id: 97
    text: "Devin CLI · Reviewed 2027-01-02. A user can make the same skill available across projects on one computer."
  - id: 96
    text: "Devin Local in Devin Desktop · Reviewed 2027-01-02. A user can make the same skill available across projects on one computer."
  - id: 95
    text: "GitHub Copilot cloud agent · Reviewed 2027-01-02. Personal skills can reach cloud sandbox sessions through the .copilot/skills folder in a user’s dotfiles repository."
  - id: 94
    text: "Gemini web · Reviewed 2027-01-01. A person can create or import a reusable skill on the Skills page, then use it across chats and tasks."
  - id: 92
    text: "Gemini CLI · Reviewed 2027-01-01. Gemini CLI discovers personal skills in its user directory and the shared Agent Skills location."
  - id: 91
    text: "Codex CLI · Reviewed 2027-01-01. Install a personal skill under the home directory to make it available across repositories."
  - id: 90
    text: "Claude Code · Reviewed 2027-01-01. Put SKILL.md inside a personal skill folder to make it available across projects on this machine."
  - id: 89
    text: "Grok Build Terminal UI · Reviewed 2027-01-01. The terminal loads personal skills from the user's Grok home directory."
  - id: 88
    text: "Grok Build desktop · Reviewed 2027-01-01. Desktop discovers personal skills in ~/.cursor/skills/ and ~/.agents/skills/. Only the second path is shared with the Terminal UI by default."
  - id: 87
    text: "Evidence checked 2026-09-02: Vibe Work provides personal Skills created under Context > Skills that are private to the individual user and accessible across tasks."
  - id: 86
    text: "Evidence checked 2026-09-02: Devin Desktop Cascade discovers and manages global skills from ~/.codeium/windsurf/skills/<skill-name>/, making them available across all projects and workspaces."
  - id: 85
    text: "Evidence checked 2026-08-29: A personal Gemini Spark skill is saved on the account's Skills page and can be reused across any Gemini Spark task rather than being limited to one task or project."
  - id: 81
    text: "Evidence checked 2026-08-29: OpenWork Desktop optionally discovers global skills from the user's OpenCode, Claude, .agents, and legacy .agent directories and labels them separately from project skills."
  - id: 75
    text: "Evidence checked 2026-08-29: Replit's Workspace Skill library makes reusable Skills available outside one project and permits a new Skill to remain private to its creator and Workspace administrators, but the page does not establish one personal library spanning all Workspaces."
  - id: 70
    text: "Evidence checked 2026-08-29: Perplexity Computer stores user-created or uploaded skills under My Skills and makes those custom skills available for automatic activation in future conversations."
  - id: 2
    text: "Evidence checked 2026-08-28: Cursor discovers user-level skills from `~/.agents/skills/`, `~/.cursor/skills/`, and compatible Claude or Codex directories on the machine where the agent runs."
  - id: 4
    text: "Evidence checked 2026-08-28: VS Code discovers personal skills from `~/.copilot/skills/`, `~/.claude/skills/`, and `~/.agents/skills/`."
  - id: 5
    text: "Evidence checked 2026-08-29: Amp CLI discovers machine-local, personal, and workspace skill sources outside the current project with explicit precedence."
  - id: 6
    text: "Evidence checked 2026-08-29: OpenCode CLI discovers global skills from user-level OpenCode, Claude-compatible, and portable directories."
  - id: 7
    text: "Evidence checked 2026-08-29: Goose CLI discovers global skills under `~/.agents/skills/` and documented compatibility paths."
  - id: 9
    text: "Evidence checked 2026-08-29: Claude.ai supports personal uploaded skills and Team or Enterprise organization-wide provisioning, subject to code-execution and policy controls."
  - id: 10
    text: "Evidence checked 2026-08-29: ChatGPT desktop exposes Personal and System skills in its Skills sidebar beyond a single project."
  - id: 84
    text: "Evidence checked 2026-08-29: exhaustive review of Aider v0.86.0's complete stable production package, CLI arguments, chat commands, and runtime dependencies establishes no native Agent Skills package or SKILL.md discovery and execution surface."
  - id: 98
    text: "Copilot CLI looks for personal skills in ~/.copilot/skills and ~/.agents/skills, with one folder containing SKILL.md for each skill."
  - id: 99
    text: "Zed loads skills from the user’s home directory across projects. The User tab in settings shows the global collection."
  - id: 100
    text: "On macOS and Linux the user directory is ~/.cline/skills/. Windows uses .cline under the user’s home folder."
  - id: 101
    text: "The IDE can register a Global skill directory across projects. An IDE-level installation is also shared across projects in that IDE."
issues: []
resources:
  - id: review-dlclis-2027-01
    title: "Cognition — Devin CLI skills"
    href: "https://docs.devin.ai/cli/extensibility/skills/overview"
    kind: docs
    publisher: "Cognition"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Invoking skills, permissions and scope"
  - id: review-dlcustom-2027-01
    title: "Cognition — Devin Local customizations"
    href: "https://docs.devin.ai/desktop/devin-local/customizations"
    kind: docs
    publisher: "Cognition"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Shared harness, rules, skills, plugins, MCP installation and permissions"
  - id: review-gccskills-2027-01
    title: "GitHub — GitHub Copilot agent skills"
    href: "https://docs.github.com/en/copilot/concepts/customizations/agent-skills"
    kind: docs
    publisher: "GitHub"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Where you can use agent skills, finding and storing skills"
  - id: review-gmgems-2027-01
    title: "Google — Transition from Gems to skills"
    href: "https://support.google.com/gemini/answer/18560919?hl=en"
    kind: docs
    publisher: "Google"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Personal accounts, rollout and invocation"
  - id: review-gmskill-2027-01
    title: "Google — Create and manage skills for Gemini Apps"
    href: "https://support.google.com/gemini/answer/17094296?hl=en"
    kind: docs
    publisher: "Google"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Supported files and folders, scripts and invoking skills in chat"
  - id: review-gk-2027-01
    title: "Google — Agent Skills in Gemini CLI"
    href: "https://geminicli.com/docs/cli/skills/"
    kind: docs
    publisher: "Google"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Discovery tiers and path aliases"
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
  - id: grok-build-t-skill
    title: "Grok Build — Terminal skills and plugins"
    href: https://docs.grok.com/build/features/skills-plugins-marketplaces
    kind: docs
    publisher: "SpaceXSI"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Skills, plugins, paths and marketplace sources"
  - id: grok-build-d-skill
    title: "Grok Build — Agents Window skills"
    href: https://docs.grok.com/build/agents-window/skills
    kind: docs
    publisher: "SpaceXSI"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Skill discovery, search paths, slash menu and supporting files"
  - id: cognition-devin-desktop-skills
    title: "Cognition — Devin Desktop Skills"
    href: https://docs.devin.ai/desktop/cascade/skills
    kind: docs
    publisher: Cognition
    evidenceType: documented
    reviewedAt: 2026-09-02
    locator: "Manual Creation — Global Skill; Skill Scopes"
  - id: mistral-vibe-work-skills-user
    title: "Mistral Docs — Reuse work with Skills"
    href: https://docs.mistral.ai/vibe/work/web/skills
    kind: docs
    publisher: Mistral AI
    evidenceType: documented
    reviewedAt: 2026-09-02
    locator: "Personal and workspace Skills — Personal"
  - id: openwork-v01839-global-skills
    title: "OpenWork v0.18.39 — project and global skill discovery"
    href: "https://github.com/different-ai/openwork/blob/63625a4be566256370eebb84ad91b020a0f6cf06/apps/server/src/skills.ts#L188-L209"
    kind: docs
    publisher: OpenWork
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "global directories and scope labels, lines 188–209"
  - id: replit-agent-skills-current
    title: "Replit — Agent Skills"
    href: "https://docs.replit.com/features/agent/skills"
    kind: docs
    publisher: Replit
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Skill scope; Create a custom Skill; Set Workspace member access"
  - id: perplexity-computer-skills
    title: "Perplexity — How to use Computer Skills"
    href: https://www.perplexity.ai/help-center/en/articles/13914413-how-to-use-computer-skills
    kind: docs
    publisher: Perplexity
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Managing Skills; How Skills Work During a Conversation"
  - title: User-scoped Agent Skills reference
    href: https://agentskills.io/specification
    kind: spec
  - id: cursor-agent-skills
    title: Cursor — Agent Skills
    href: https://prod.cursor.com/docs/skills
    kind: docs
    publisher: Cursor
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Skill directories
  - id: vscode-agent-skills
    title: Visual Studio Code — Use Agent Skills
    href: https://code.visualstudio.com/docs/agent-customization/agent-skills
    kind: docs
    publisher: Microsoft
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Create a skill
  - id: amp-agent-skills
    title: Amp — Skills
    href: https://ampcode.com/docs/customize/skills
    kind: docs
    publisher: Amp
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Creating and Installing Skills; Skill Sources and Precedence; Skill Repositories"
  - id: opencode-agent-skills
    title: OpenCode — Agent Skills
    href: https://opencode.ai/docs/skills/
    kind: docs
    publisher: OpenCode
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Place files; Understand discovery"
  - id: goose-agent-skills
    title: Goose — Agent Skills
    href: https://github.com/aaif-goose/goose/blob/8ae4e4ba02836529790f47109b8785e8b42843a7/documentation/docs/guides/context-engineering/using-skills.md
    kind: docs
    publisher: goose maintainers
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: Skill Locations
  - id: anthropic-use-skills-current
    title: Anthropic — Use skills in Claude
    href: https://support.claude.com/en/articles/12512180-use-skills-in-claude
    kind: docs
    publisher: Anthropic
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Prerequisites; Provision skills organization-wide; Add and use custom skills"
  - id: openai-build-skills
    title: OpenAI — Build skills
    href: https://learn.chatgpt.com/docs/build-skills
    kind: docs
    publisher: OpenAI
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "ChatGPT desktop Skills sidebar; Where Codex loads local skills"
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
    locator: "Overview; Create a skill; Use skills for a task; Manage your skills"
  - id: review-cskills23-2027-01
    title: "Adding skills for GitHub Copilot CLI"
    href: "https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills"
    kind: docs
    publisher: "GitHub"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Personal and repository skill directories"
  - id: review-zedskill-2027-01
    title: "Skills in Zed"
    href: "https://zed.dev/docs/ai/skills"
    kind: docs
    publisher: "Zed"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Installation, permission prompts, manual invocation and package structure"
  - id: review-clineskill-2027-01
    title: "Installing and invoking Cline skills"
    href: "https://docs.cline.bot/customization/skills"
    kind: docs
    publisher: "Cline"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Slash commands, discovery, precedence and bundled files"
  - id: review-jetskill-2027-01
    title: "Agent skills in JetBrains AI Assistant"
    href: "https://www.jetbrains.com/help/ai-assistant/agent-skills.html"
    kind: docs
    publisher: "JetBrains"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Supported agents, project installs and global directories"
support:
  - harness: devin-cli
    versions:
      - track: current
        status: yes
        noteIds: [97]
        target:
          kind: dated-documentation
          revision: "Devin CLI skills"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Use ~/.config/devin/skills/<name>/SKILL.md. The ~/.agents/skills directory is also recognized."
        evidence:
          - resourceId: review-dlclis-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: github-copilot-cloud
    versions:
      - track: current
        status: partial
        noteIds: [95]
        target:
          kind: dated-documentation
          revision: "GitHub Copilot agent skills"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: "GitHub excludes Actions-based sessions from this dotfiles behavior. A skill installed only on your laptop will not follow you automatically."
        evidence:
          - resourceId: review-gccskills-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: copilot-cli
    versions:
      - track: current
        status: yes
        noteIds: [98]
        target:
          kind: dated-documentation
          revision: "Adding skills for GitHub Copilot CLI"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "A personal skill can be used across projects for the same local user."
        evidence:
          - resourceId: review-cskills23-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: gemini-cli
    versions:
      - track: current
        status: yes
        noteIds: [92]
        target:
          kind: dated-documentation
          revision: "Agent Skills in Gemini CLI"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Use ~/.gemini/skills/ or the ~/.agents/skills/ alias."
        evidence:
          - resourceId: review-gk-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: codex-cli
    versions:
      - track: current
        status: yes
        noteIds: [91]
        target:
          kind: dated-documentation
          revision: "Build skills"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Use ~/.agents/skills/<name>/SKILL.md. Skills with identical names can appear separately."
        evidence:
          - resourceId: review-opk-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: claude-cli
    versions:
      - track: current
        status: yes
        noteIds: [90]
        target:
          kind: dated-documentation
          revision: "Extend Claude Code with skills"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Use ~/.claude/skills/<name>/SKILL.md. Local files do not automatically appear in Cowork or cloud sessions."
        evidence:
          - resourceId: review-clk-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: grok-build-tui
    versions:
      - track: current
        status: yes
        noteIds: [89]
        target:
          kind: dated-documentation
          revision: "Grok Build — Terminal skills and plugins"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Use ~/.grok/skills/ for terminal-specific skills. Additional paths can be configured."
        evidence:
          - resourceId: grok-build-t-skill
            type: documented
            observedAt: 2027-01-01
  - harness: gemini-web
    versions:
      - track: current
        status: yes
        noteIds: [94]
        target:
          kind: dated-documentation
          revision: "Create and manage skills for Gemini Apps"
          observedAt: 2027-01-01
        environmentProfile: hosted-default
        qualifiers:
          - type: auth
            value: "Google documents this for adults using a personal Google account. The move from Gems is rolling out separately for work and school accounts."
        evidence:
          - resourceId: review-gmskill-2027-01
            type: documented
            observedAt: 2027-01-01
          - resourceId: review-gmgems-2027-01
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
            value: "personal Google Account only, age 18 or over, with Keep Activity enabled"
          - type: region
            value: "unavailable in the EEA, Nigeria, Switzerland, and the UK"
          - type: policy
            value: "account-persistent personal scope; organization or project installation is not established"
        evidence:
          - resourceId: google-gemini-web-skills
            type: documented
            observedAt: 2026-08-29
        assessmentBasis: official-documentation
        confidence: high
        assessedAt: 2026-08-29
        humanVerificationDesired: false
  - harness: openwork-desktop
    versions:
      - track: current
        status: yes
        noteIds: [81]
        target:
          kind: release
          revision: "OpenWork Desktop v0.18.39, commit 63625a4be566256370eebb84ad91b020a0f6cf06"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: format
            value: "~/.config/opencode/skills, ~/.claude/skills, ~/.agents/skills, and ~/.agent/skills; global discovery is controlled by includeGlobal"
        evidence:
          - resourceId: openwork-v01839-global-skills
            type: documented
            observedAt: 2026-08-29
  - harness: replit-agent
    versions:
      - track: current
        status: partial
        noteIds: [75]
        target:
          kind: hosted-observation
          revision: "2026-08-29 Replit Agent web documentation observation"
          observedAt: 2026-08-29
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: "the documented non-project scope is a Workspace library, not an account-global library across every Workspace"
          - type: policy
            value: "a new custom Skill begins Private; only its creator and Workspace administrators can use it until sharing changes"
          - type: plan
            value: "who can manage Workspace Skills depends on plan; the page does not enumerate the complete matrix"
        evidence:
          - resourceId: replit-agent-skills-current
            type: documented
            observedAt: 2026-08-29
  - harness: perplexity-web
    versions:
      - track: current
        status: yes
        noteIds: [70]
        target:
          kind: hosted-observation
          revision: "2026-08-29 Perplexity web documentation observation"
          observedAt: 2026-08-29
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: "My Skills is separate from the built-in skill library"
          - type: policy
            value: "users can delete their own skills but not built-in Perplexity skills"
        evidence:
          - resourceId: perplexity-computer-skills
            type: documented
            observedAt: 2026-08-29
  - harness: jetbrains-ai
    versions:
      - track: current
        status: partial
        noteIds: [101]
        target:
          kind: dated-documentation
          revision: "Agent skills in JetBrains AI Assistant"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Only supported agents can use these skills. Configuring a global directory does not imply all installed IDEs share it."
        evidence:
          - resourceId: review-jetskill-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: cursor
    versions:
      - track: current
        status: yes
        noteIds: [88]
        target:
          kind: dated-documentation
          revision: "Grok Build — Agents Window skills"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Local skills are not automatically copied to remote SSH sessions or cloud workers."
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
          - type: runtime
            value: local user-scope folders are read from the machine where Cursor Agent runs and are not copied to Cloud Agents, remote SSH sessions, or managed workers
        evidence:
          - resourceId: cursor-agent-skills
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
        qualifiers: []
        evidence:
          - resourceId: vscode-agent-skills
            type: documented
            observedAt: 2026-08-28
  - harness: amp-cli
    versions:
      - track: current
        status: yes
        noteIds: [5]
        target:
          kind: dated-documentation
          revision: current Amp CLI Skills documentation observed 2026-08-29
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: "machine-local, personal-repository, and administrator-managed workspace sources have distinct precedence"
        evidence:
          - resourceId: amp-agent-skills
            type: documented
            observedAt: 2026-08-29
  - harness: opencode
    versions:
      - track: current
        status: yes
        noteIds: [6]
        target:
          kind: dated-documentation
          revision: current OpenCode Agent Skills documentation observed 2026-08-29
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "global discovery includes OpenCode, Claude-compatible, and portable home-directory paths"
        evidence:
          - resourceId: opencode-agent-skills
            type: documented
            observedAt: 2026-08-29
  - harness: goose
    versions:
      - track: current
        status: yes
        noteIds: [7]
        target:
          kind: release
          revision: "goose v1.48.0 documentation source at commit 8ae4e4ba02836529790f47109b8785e8b42843a7"
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "user-level Claude-compatible and Goose-specific compatibility paths are also discovered"
        evidence:
          - resourceId: goose-agent-skills
            type: documented
            observedAt: 2026-08-29
  - harness: claude-web
    versions:
      - track: current
        status: partial
        noteIds: [9]
        target:
          kind: hosted-observation
          revision: 2026-08-29 Claude.ai Skills documentation observation
          observedAt: 2026-08-29
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: "personal skills are uploaded separately to Claude.ai and require code execution"
          - type: policy
            value: "organization-wide provisioning requires Team or Enterprise owner controls"
        evidence:
          - resourceId: anthropic-use-skills-current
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
        qualifiers: []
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
  - harness: windsurf
    versions:
      - track: current
        status: yes
        noteIds: [96]
        target:
          kind: dated-documentation
          revision: "Devin Local customizations"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Use ~/.config/devin/skills/<name>/SKILL.md. The ~/.agents/skills directory is also recognized."
        evidence:
          - resourceId: review-dlcustom-2027-01
            type: documented
            observedAt: 2027-01-02
      - track: windsurf-2026
        status: yes
        noteIds: [86]
        target:
          kind: dated-documentation
          revision: 2026-09-02 Devin Desktop Cascade documentation
          observedAt: 2026-09-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "global skills located at ~/.codeium/windsurf/skills/ are available across all workspaces"
        evidence:
          - resourceId: cognition-devin-desktop-skills
            type: documented
            observedAt: 2026-09-02
  - harness: le-chat
    versions:
      - track: current
        status: yes
        noteIds: [87]
        target:
          kind: hosted-observation
          revision: 2026-09-02 Vibe Work documentation observation
          observedAt: 2026-09-02
        environmentProfile: hosted-default
        qualifiers:
          - type: policy
            value: "personal skills are visible and active only for the creating user account across all tasks"
        evidence:
          - resourceId: mistral-vibe-work-skills-user
            type: documented
            observedAt: 2026-09-02
  - harness: zed-agent
    versions:
      - track: current
        status: yes
        noteIds: [99]
        target:
          kind: dated-documentation
          revision: "Skills in Zed"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Place the skill directory under ~/.agents/skills/ or create the skill under User in settings."
        evidence:
          - resourceId: review-zedskill-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: cline
    versions:
      - track: current
        status: yes
        noteIds: [100]
        target:
          kind: dated-documentation
          revision: "Installing and invoking Cline skills"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "A global skill with the same name takes precedence over the project version."
        evidence:
          - resourceId: review-clineskill-2027-01
            type: documented
            observedAt: 2027-01-02
---

### Where should a personal skill go?

For a skill called `review-notes`, put its instructions in a folder named `review-notes` under one of these user directories. The tilde means the home directory of the user running the client.

- **Codex CLI** reads `~/.agents/skills/review-notes/SKILL.md`. Check for another skill with the same name before assuming one copy overrides the other. [Codex skill locations](https://learn.chatgpt.com/docs/build-skills)
- **Claude Code** reads `~/.claude/skills/review-notes/SKILL.md` across projects on that machine. Cowork and cloud sessions can have different files. [Claude Code skill locations](https://code.claude.com/docs/en/skills)
- **Gemini CLI** accepts `~/.gemini/skills/` and the `~/.agents/skills/` alias. [Gemini discovery order](https://geminicli.com/docs/cli/skills/)
- **GitHub Copilot CLI** reads `~/.copilot/skills/` and `~/.agents/skills/`. [Copilot CLI setup](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills)
- **Grok Build** shares `~/.agents/skills/` across the Agents Window and Terminal UI. For one interface only, use `~/.cursor/skills/` in the editor or `~/.grok/skills/` in the terminal. [Grok Build search paths](https://docs.grok.com/build/agents-window/skills)
- **Zed Agent** reads `~/.agents/skills/`. Use the User tab to see what is available across projects. [Zed skill settings](https://zed.dev/docs/ai/skills)
- **Cline** uses `~/.cline/skills/` on macOS and Linux. Check for a name conflict if a local copy seems to be ignored. [Cline skill locations](https://docs.cline.bot/customization/skills)

### Why does it appear in only one project?

A relative path such as `.agents/skills/` can belong to a repository. The leading home directory in `~/.agents/skills/` changes its scope. Open the client in a different repository on the same machine and look for the skill in its picker. If it disappears, check the directory, the name in the file and any organization restrictions.

For instructions the whole team should share, compare [project skill folders](/features/skill-project-scope). Then check [manual invocation](/features/skill-manual-invocation) if the skill appears but the client does not select it automatically.
