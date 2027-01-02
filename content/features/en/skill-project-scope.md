---
title: Project-scoped Agent Skills
description: "Compare project skill paths for Claude Code, Codex, GitHub Copilot CLI and Gemini CLI. Find which folders work across tools and in nested projects."
slug: skill-project-scope
locale: en
seoTitle: "Where does SKILL.md go in a Git repository?"
socialTitle: Project-scoped Agent Skills
socialDescription: "Compare project skill paths for Claude Code, Codex, GitHub Copilot CLI and Gemini CLI. Find which folders work across tools and in nested projects."
llmSummary: "Use .claude/skills/ for Claude Code and .agents/skills/ for Codex. Gemini CLI and GitHub Copilot CLI also recognize .agents/skills/ in a repository."
audience: Engineers comparing agent harness capabilities.
contentKind: feature
status: published
tags: [runtime, agent-skills]
updated: 2027-01-02
published: 2026-08-28
category: runtime
summary: "Use .claude/skills/ for Claude Code and .agents/skills/ for Codex. Gemini CLI and GitHub Copilot CLI also recognize .agents/skills/ in a repository."
specLabel: Agent Skills specification
specification:
  id: agent-skills
  revision: "living"
  maturity: published convention
  role: "scope"
  authority: specification maintainers
  canonicalUrl: https://agentskills.io/specification
aliases: ["project skills"]
parent: agent-skills
related: []
highlight: false
notes:
  - id: 96
    text: "Devin CLI · Reviewed 2027-01-02. A project can store a skill beside its code and share it through version control."
  - id: 95
    text: "Devin Local in Devin Desktop · Reviewed 2027-01-02. A project can store a skill beside its code and share it through version control."
  - id: 94
    text: "GitHub Copilot cloud agent · Reviewed 2027-01-02. A skill under .github/skills in the repository can be reused by the cloud agent on GitHub.com."
  - id: 92
    text: "Gemini CLI · Reviewed 2027-01-01. Workspace skills in Gemini CLI can be shared through the repository."
  - id: 91
    text: "Codex CLI · Reviewed 2027-01-01. Codex walks from the working directory to the repository root looking for project skills."
  - id: 90
    text: "Claude Code · Reviewed 2027-01-01. A skill committed to the project’s .claude/skills directory is available to Claude Code in that project."
  - id: 89
    text: "Grok Build Terminal UI · Reviewed 2027-01-01. The terminal searches for project skills while walking up to the repository root."
  - id: 88
    text: "Grok Build desktop · Reviewed 2027-01-01. Project skills can travel with an editor workspace under either supported project directory."
  - id: 87
    text: "Evidence checked 2026-09-02: Vibe Work supports Workspace Skills that are shared across an organization workspace, with admin capabilities to force-enable specific skills for all members."
  - id: 86
    text: "Evidence checked 2026-09-02: Devin Desktop Cascade discovers and manages project-specific workspace skills from .windsurf/skills/, .devin/skills/, and portable .agents/skills/ directories."
  - id: 81
    text: "Evidence checked 2026-08-29: OpenWork Desktop discovers workspace skills from .opencode/skills and .claude/skills while walking to the Git root; local SKILL.md skills require no Cloud account."
  - id: 75
    text: "Evidence checked 2026-08-29: Replit Agent discovers project-specific Skills versioned under /.agents/skills, keeps them available across Agent sessions, and allows them to be committed for team sharing."
  - id: 70
    text: "Evidence checked 2026-08-29: Perplexity Project settings let owners upload and manage reusable skills scoped to that Project while retaining separately available personal and organization skills."
  - id: 2
    text: "Evidence checked 2026-08-28: Cursor discovers project skills from `.agents/skills/`, `.cursor/skills/`, and compatible Claude or Codex project directories."
  - id: 4
    text: "Evidence checked 2026-08-28: VS Code discovers project skills from `.github/skills/`, `.claude/skills/`, and `.agents/skills/`, with optional additional project locations."
  - id: 5
    text: "Evidence checked 2026-08-29: Amp CLI discovers project skills from `.agents/skills/` in the project and searched parent directories, with documented compatibility paths."
  - id: 6
    text: "Evidence checked 2026-08-29: OpenCode CLI walks from the working directory to the Git worktree root and discovers project skills in OpenCode, Claude-compatible, and portable paths."
  - id: 7
    text: "Evidence checked 2026-08-29: Goose CLI discovers project-level skills under `.agents/skills/` and documented legacy compatibility paths."
  - id: 84
    text: "Evidence checked 2026-08-29: exhaustive review of Aider v0.86.0's complete stable production package, CLI arguments, chat commands, and runtime dependencies establishes no native Agent Skills package or SKILL.md discovery and execution surface."
  - id: 97
    text: "Put SKILL.md in its own directory under .github/skills, .claude/skills or .agents/skills at the repository level."
  - id: 98
    text: "A project skill belongs in .agents/skills/ under the project root. The corresponding Project tab lists those skills."
  - id: 99
    text: "Use .cline/skills/ at the workspace root to share skills with the team. Cline also recognizes .clinerules/skills/ and .claude/skills/."
  - id: 100
    text: "The Project installation level makes a skill available to supported agents in the current project. JetBrains also offers agent-specific project locations."
issues: []
resources:
  - id: review-dlclia-2027-01
    title: "Cognition — Creating Devin skills"
    href: "https://docs.devin.ai/cli/extensibility/skills/creating-skills"
    kind: docs
    publisher: "Cognition"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "SKILL.md, file locations and subagent permissions"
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
    locator: "Manual Creation — Workspace Skill; Skill Scopes"
  - id: mistral-vibe-work-skills-workspace
    title: "Mistral Docs — Reuse work with Skills"
    href: https://docs.mistral.ai/vibe/work/web/skills
    kind: docs
    publisher: Mistral AI
    evidenceType: documented
    reviewedAt: 2026-09-02
    locator: "Personal and workspace Skills — Workspace"
  - id: openwork-v01839-project-skills
    title: "OpenWork v0.18.39 — project and global skill discovery"
    href: "https://github.com/different-ai/openwork/blob/63625a4be566256370eebb84ad91b020a0f6cf06/apps/server/src/skills.ts#L145-L209"
    kind: docs
    publisher: OpenWork
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "listSkillsInDir and listSkills, lines 145–209"
  - id: openwork-v01839-local-skill-doc
    title: "OpenWork v0.18.39 — Create a skill from chat"
    href: "https://github.com/different-ai/openwork/blob/63625a4be566256370eebb84ad91b020a0f6cf06/packages/docs/start-here/do-work-with-it/create-a-skill-from-chat.mdx#L57-L59"
    kind: docs
    publisher: OpenWork
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Keep a skill local to one workspace, lines 57–59"
  - id: replit-agent-skills-current
    title: "Replit — Agent Skills"
    href: "https://docs.replit.com/features/agent/skills"
    kind: docs
    publisher: Replit
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Skill scope; How Agent loads skills"
  - id: perplexity-projects
    title: "Perplexity — What are Projects?"
    href: https://www.perplexity.ai/help-center/en/articles/10352961-what-are-projects
    kind: docs
    publisher: Perplexity
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Project settings — Skills; Collaboration and sharing — Roles"
  - title: Project-scoped Agent Skills reference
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
    locator: "Creating and Installing Skills; Skill Sources and Precedence"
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
        noteIds: [96]
        target:
          kind: dated-documentation
          revision: "Creating Devin skills"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Use .devin/skills/<name>/SKILL.md in the project. Check the active working directory."
        evidence:
          - resourceId: review-dlclia-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: github-copilot-cloud
    versions:
      - track: current
        status: yes
        noteIds: [94]
        target:
          kind: dated-documentation
          revision: "GitHub Copilot agent skills"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: format
            value: "The skill must be present in the repository available to that session."
        evidence:
          - resourceId: review-gccskills-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: copilot-cli
    versions:
      - track: current
        status: yes
        noteIds: [97]
        target:
          kind: dated-documentation
          revision: "Adding skills for GitHub Copilot CLI"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Use a project skill for repository-specific instructions, such as how to run that project’s tests."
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
            value: "Use .gemini/skills/ or .agents/skills/ in a trusted workspace."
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
            value: "Use .agents/skills/<name>/SKILL.md in the repository or a relevant subdirectory."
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
            value: "Use .claude/skills/<name>/SKILL.md. Trust and managed settings can restrict project instructions."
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
            value: "Use .grok/skills/ in the project or configure additional paths."
        evidence:
          - resourceId: grok-build-t-skill
            type: documented
            observedAt: 2027-01-01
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
            value: "flat <skills>/<name>/SKILL.md and one-level namespaced <skills>/<domain>/<name>/SKILL.md layouts"
        evidence:
          - resourceId: openwork-v01839-project-skills
            type: documented
            observedAt: 2026-08-29
          - resourceId: openwork-v01839-local-skill-doc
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
            value: "project-level Skills are stored with project files in /.agents/skills"
          - type: runtime
            value: "installed project Skills persist across Agent sessions"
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
            value: "Project skills coexist with personal and organization skills"
          - type: policy
            value: "Project edit permissions govern skill management"
        evidence:
          - resourceId: perplexity-projects
            type: documented
            observedAt: 2026-08-29
  - harness: jetbrains-ai
    versions:
      - track: current
        status: partial
        noteIds: [100]
        target:
          kind: dated-documentation
          revision: "Agent skills in JetBrains AI Assistant"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Project installs use .agents/skills/. Selecting a Codex or Claude Agent project target restricts the installation to that agent."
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
            value: "Use .cursor/skills/ or .agents/skills/ at the project root."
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
        qualifiers: []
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
          - type: runtime
            value: "project sources participate in precedence and same-name skills can be masked by a higher-precedence source"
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
            value: "discovery includes matching project locations along the path up to the worktree root"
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
            value: "legacy .goose/skills and .claude/skills paths are also supported"
        evidence:
          - resourceId: goose-agent-skills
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
        noteIds: [95]
        target:
          kind: dated-documentation
          revision: "Devin Local customizations"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Place the file at .devin/skills/<name>/SKILL.md. Legacy .windsurf/skills folders are also read."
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
            value: "workspace skills located under .windsurf/skills/, .devin/skills/, or .agents/skills/ are discovered for the active project"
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
            value: "workspace skills are shared across the organization workspace, and admins can force-enable skills for all users"
        evidence:
          - resourceId: mistral-vibe-work-skills-workspace
            type: documented
            observedAt: 2026-09-02
  - harness: zed-agent
    versions:
      - track: current
        status: yes
        noteIds: [98]
        target:
          kind: dated-documentation
          revision: "Skills in Zed"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Use a folder containing SKILL.md. In settings, confirm which project is selected before saving."
        evidence:
          - resourceId: review-zedskill-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: cline
    versions:
      - track: current
        status: yes
        noteIds: [99]
        target:
          kind: dated-documentation
          revision: "Installing and invoking Cline skills"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "A global skill wins if the name collides with a project skill."
        evidence:
          - resourceId: review-clineskill-2027-01
            type: documented
            observedAt: 2027-01-02
---

### A project skill your team can find

For a skill called `review`, choose a path the team’s client reads and commit that directory with the project.

- [Claude Code](https://code.claude.com/docs/en/skills) reads `.claude/skills/review/SKILL.md`.
- [Codex](https://learn.chatgpt.com/docs/build-skills) reads `.agents/skills/review/SKILL.md`. It looks from the working directory up to the repository root.
- [Gemini CLI](https://geminicli.com/docs/cli/skills/) recognizes `.gemini/skills/` and `.agents/skills/` in a trusted workspace.
- [GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills) recognizes `.github/skills/`, `.claude/skills/` and `.agents/skills/`.
- [Zed Agent](https://zed.dev/docs/ai/skills) and the [JetBrains Project level](https://www.jetbrains.com/help/ai-assistant/agent-skills.html) use `.agents/skills/`. In JetBrains, check the selected agent and installation level.
- [Cline](https://docs.cline.bot/customization/skills) recommends `.cline/skills/` and also checks `.claude/skills/` and `.clinerules/skills/`. A global skill wins a name conflict.

### Choosing a shared location

For a team using Codex, Gemini CLI and Copilot CLI, try one copy under `.agents/skills/`. Check discovery from the directory each person actually opens. If a skill should follow you across unrelated repositories, use a [personal skill folder](/features/skill-user-scope).
