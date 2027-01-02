---
title: Agent Skills core and discovery
description: Discover and load standard SKILL.md packages, with current-track evidence for selected chat and coding harnesses.
slug: skills
locale: en
seoTitle: Agent Skills core and discovery compatibility — Can My Agent Use
socialTitle: Can my agent discover Agent Skills?
socialDescription: Current-track Agent Skills core discovery by exact harness surface, with dated public evidence.
llmSummary: This atomic row covers recognizing, discovering, and loading standard SKILL.md packages. Scripts, assets, invocation, and scopes have separate sibling rows.
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: feature
status: published
tags: [runtime, skills, instructions, packaging]
updated: 2027-01-02
published: 2026-08-28
category: runtime
summary: Recognize, discover, and load reusable instruction packages centered on SKILL.md.
specLabel: Agent Skills specification
specification:
  id: agent-skills
  revision: living
  maturity: open standard
  role: consuming agent or host
  authority: Agent Skills maintainers
  canonicalUrl: https://agentskills.io/specification
aliases: [SKILL.md, skill packs, reusable workflows]
parent: agent-skills
related: [custom-instructions, plugins]
highlight: true
notes:
  - id: 95
    text: "Devin CLI · Reviewed 2027-01-02. An agent can select a SKILL.md workflow when a request matches its description."
  - id: 94
    text: "Devin Local in Devin Desktop · Reviewed 2027-01-02. An agent can select a SKILL.md workflow when a request matches its description."
  - id: 93
    text: "GitHub Copilot cloud agent · Reviewed 2027-01-02. Copilot cloud agent can load a reusable skill for a matching task. A skill folder may include instructions, scripts and related resources."
  - id: 92
    text: "Gemini web · Reviewed 2027-01-01. Gemini web accepts a SKILL.md file, a folder or a ZIP with SKILL.md at the root. Relevant skills can be used across chats and tasks."
  - id: 91
    text: "Codex CLI · Reviewed 2027-01-01. Codex reads the skill’s name and description and loads its SKILL.md when selected."
  - id: 90
    text: "Claude Code · Reviewed 2027-01-01. Claude Code discovers reusable workflows from SKILL.md files. The skill description guides automatic selection."
  - id: 89
    text: "Grok Build Terminal UI · Reviewed 2027-01-01. The terminal reads skill folders with SKILL.md metadata and instructions."
  - id: 88
    text: "Grok Build desktop · Reviewed 2027-01-01. Desktop scans skill folders, reads the skill description and can apply the SKILL.md workflow when relevant."
  - id: 87
    text: "Evidence checked 2026-09-02: Vibe Work adopts the open Agent Skills standard centered on SKILL.md folders with instructions and supporting assets, provides built-in productivity skills, supports custom personal and workspace skills, and invokes skills automatically or via slash command."
  - id: 86
    text: "Evidence checked 2026-08-29: Claude Desktop discovers enabled Skills, can load provider and custom reusable packages centered on a skill.md file, and supports uploaded custom Skill archives across Claude plans when code execution is enabled."
  - id: 85
    text: "Evidence checked 2026-08-29: Gemini Spark at gemini.google.com imports reusable Agent Skills packages centered on a root SKILL.md, discovers enabled skills by name and description, and loads a relevant skill automatically or by explicit selection."
  - id: 76
    text: "Evidence checked 2026-08-29: Zed v1.17.2 discovers global and project-local SKILL.md packages, catalogs names and descriptions, loads full instructions on demand, and supports model-driven, slash-command, and @-mention invocation."
  - id: 75
    text: "Evidence checked 2026-08-29: Replit Agent discovers standard Agent Skills centered on SKILL.md, offers predefined Skills, supports custom and imported Skills, and stores project Skills under /.agents/skills."
  - id: 74
    text: "Evidence checked 2026-08-29: Cline v4.1.16 discovers SKILL.md packages from project and global locations, loads metadata at startup and instructions on demand, and supports automatic matching or explicit slash-command activation."
  - id: 72
    text: "Evidence checked 2026-08-29: Continue v2.0.0 discovers SKILL.md packages from workspace, global, and compatible locations, exposes skill metadata, and loads selected instructions plus supporting-file paths through its Agent tool."
  - id: 70
    text: "Evidence checked 2026-08-29: Perplexity Computer imports reusable packages centered on SKILL.md, maintains built-in and user-created skills, and automatically activates relevant skills from their descriptions."
  - id: 11
    text: "Evidence checked 2026-08-29: the current Devin Desktop product discovers and invokes SKILL.md packages for Cascade and default Devin Local, with automatic or explicit invocation and project, global, compatible, and enterprise scopes."
  - id: 10
    text: "Evidence checked 2026-08-29: Amp CLI discovers reusable skill directories containing SKILL.md, applies a documented source-precedence order, exposes skill metadata to the model, and loads the remaining instructions when a skill is invoked."
  - id: 1
    text: "Evidence checked 2026-08-28: ChatGPT supports OpenAI Skills following the Agent Skills open standard, but personal skill availability and administration vary by plan, workspace, and surface."
  - id: 2
    text: "Evidence checked 2026-08-28: Claude can dynamically load Agent Skills across plans when code execution is enabled; organization controls and feature prerequisites still apply."
  - id: 4
    text: "Evidence checked 2026-08-28: Cursor documents automatic discovery, manual invocation, progressive loading, and project or user skill directories."
  - id: 6
    text: "Evidence checked 2026-08-28: Gemini CLI documents skill discovery tiers, installation, activation, and the Agent Skills directory structure."
  - id: 7
    text: "Evidence checked 2026-08-28: VS Code documents Agent Skills as generally available for GitHub Copilot in VS Code with project and personal directories and progressive loading."
  - id: 8
    text: "OpenWork documents local workspace skills and a separate signed-in Library flow that creates a private cloud plugin. The user chooses where the skill should live."
  - id: 9
    text: "Evidence checked 2026-08-28: xAI documents saved and packaged skills in Grok Bot, and the Agent Plugins compatible-client registry lists Grok Bot as loading Agent Skills. The cell establishes core discovery and loading, not every optional Agent Skills behavior."
  - id: 12
    text: "Evidence checked 2026-08-29: OpenCode CLI discovers reusable SKILL.md packages from project and user directories and loads them on demand through its permission-governed skill tool."
  - id: 13
    text: "Evidence checked 2026-08-29: Goose CLI's default-enabled Skills extension discovers standard SKILL.md packages, exposes their metadata, and loads matching or explicitly selected skills."
  - id: 15
    text: "Evidence checked 2026-08-29: the ChatGPT desktop app supports standalone and plugin-bundled Agent Skills and exposes them in its Skills sidebar."
  - id: 50
    text: "Evidence checked 2026-08-29: JetBrains AI Assistant 2026.2 discovers Agent Skills for its integrated Claude Agent and Codex agent, with project, IDE, global, and custom local directories."
  - id: 84
    text: "Evidence checked 2026-08-29: exhaustive review of Aider v0.86.0's complete stable production package, CLI arguments, chat commands, and runtime dependencies establishes no native Agent Skills package or SKILL.md discovery and execution surface."
  - id: 96
    text: "A skill has a SKILL.md file with instructions and can include reference files or scripts. Copilot CLI loads skills from both repository and personal directories."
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
  - id: mistral-vibe-work-skills
    title: "Mistral Docs — Reuse work with Skills"
    href: https://docs.mistral.ai/vibe/work/web/skills
    kind: docs
    publisher: Mistral AI
    evidenceType: documented
    reviewedAt: 2026-09-02
    locator: "Reuse work with Skills; Built-in Skills; Personal and workspace Skills"
  - id: zed-v1-17-2-skills
    title: "Zed v1.17.2 — Agent Skills"
    href: "https://github.com/zed-industries/zed/blob/c8e44cfa7bda9b2e22c8d6934d78969352e7f61a/docs/src/ai/skills.md#L6-L22"
    kind: docs
    publisher: "Zed Industries"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Overview and adding skills, lines 6–22; Using Skills, lines 57–75; locations and limitations, lines 166–200"
  - id: replit-agent-skills-current
    title: "Replit — Agent Skills"
    href: "https://docs.replit.com/features/agent/skills"
    kind: docs
    publisher: Replit
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "What is a Skill?; Pre-defined Skills; Skill scope; Create a custom Skill; Import Skills from GitHub; How Agent loads skills"
  - id: cline-v4-1-16-skills
    title: "Cline v4.1.16 — Skills"
    href: "https://github.com/cline/cline/blob/ebee8ca912a3fd6a4aa97ae615b88f60f8d8ef20/docs/customization/skills.mdx#L7-L35"
    kind: docs
    publisher: "Cline Bot Inc."
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "How skills work and Invoking a skill; discovery and precedence at lines 89–97 and 149–164"
  - id: continue-v2-skill-loader
    title: "Continue v2.0.0 — SKILL.md loader"
    href: https://github.com/continuedev/continue/blob/03b05ef60c378ff06f9e39ada2e22c95fe9ef6ad/core/config/markdown/loadMarkdownSkills.ts
    kind: docs
    publisher: "Continue"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Skill locations, validation, and supporting-file discovery, lines 18–111"
  - id: continue-v2-read-skill
    title: "Continue v2.0.0 — read-skill tool"
    href: https://github.com/continuedev/continue/blob/03b05ef60c378ff06f9e39ada2e22c95fe9ef6ad/core/tools/implementations/readSkill.ts
    kind: docs
    publisher: "Continue"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Skill lookup, content loading, and supporting-file instructions, lines 6–42"
  - id: perplexity-computer-skills
    title: "Perplexity — How to use Computer Skills"
    href: https://www.perplexity.ai/help-center/en/articles/13914413-how-to-use-computer-skills
    kind: docs
    publisher: Perplexity
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "What Are Skills?; Upload a Skill; How Skills Work During a Conversation"
  - id: openai-chatgpt-skills
    title: OpenAI — Skills in ChatGPT
    href: https://help.openai.com/en/articles/20001066-skills-in-chatgpt
    kind: docs
    publisher: OpenAI
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: anthropic-skills
    title: Anthropic — What are skills?
    href: https://support.claude.com/en/articles/12512176-what-are-skills
    kind: docs
    publisher: Anthropic
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: anthropic-use-skills
    title: Anthropic — Use skills in Claude
    href: https://support.claude.com/en/articles/12512180-use-skills-in-claude
    kind: docs
    publisher: Anthropic
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: Plan availability; discover and enable Skills; upload custom Skills
  - id: anthropic-create-custom-skills
    title: Anthropic — How to create custom Skills
    href: https://support.claude.com/en/articles/12512198-how-to-create-custom-skills
    kind: docs
    publisher: Anthropic
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: Create a skill.md file; package and upload a custom Skill
  - id: cursor-skills
    title: Cursor — Agent Skills
    href: https://prod.cursor.com/docs/skills
    kind: docs
    publisher: Cursor
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: gemini-skills
    title: Gemini CLI — Managing Agent Skills
    href: https://geminicli.com/docs/cli/using-agent-skills/
    kind: docs
    publisher: Google
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: vscode-skills
    title: Visual Studio Code — Use Agent Skills
    href: https://code.visualstudio.com/docs/agent-customization/agent-skills
    kind: docs
    publisher: Microsoft
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: openwork-skills
    title: OpenWork — Create a skill from chat
    href: https://github.com/different-ai/openwork/blob/1a9a6f5fcbde57d4bcef41184dcd87db28dda8fa/packages/docs/start-here/do-work-with-it/create-a-skill-from-chat.mdx
    kind: docs
    publisher: OpenWork
    evidenceType: documented
    reviewedAt: 2027-01-01
  - id: xai-grok-bot-skills
    title: xAI — Grok Bot skills and routines
    href: https://docs.grok.com/grok-bot/skills-routines-and-automations
    kind: docs
    publisher: xAI
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: agent-plugins-grok-bot-client
    title: Agent Plugins — Compatible clients
    href: https://agent-plugins.org/compatible-clients
    kind: spec
    publisher: Agent Plugins
    evidenceType: listed
    reviewedAt: 2026-08-28
    locator: Grok Bot
  - id: amp-skills
    title: Amp — Skills
    href: https://ampcode.com/docs/customize/skills
    kind: docs
    publisher: Amp
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Creating and Installing Skills; Skill Sources and Precedence; Skill Format"
  - id: cognition-desktop-cascade-skills
    title: Cognition — Desktop Skills
    href: https://docs.devin.ai/desktop/cascade/skills
    kind: docs
    publisher: Cognition
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "SKILL.md format, supporting resources, invocation, and scopes"
  - id: cognition-desktop-local-skills
    title: Cognition — Skills Overview
    href: https://docs.devin.ai/cli/extensibility/skills/overview
    kind: docs
    publisher: Cognition
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Skill triggers, compatible skills, and locations"
  - id: opencode-agent-skills
    title: OpenCode — Agent Skills
    href: https://opencode.ai/docs/skills/
    kind: docs
    publisher: OpenCode
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Overview; Place files; Understand discovery"
  - id: goose-agent-skills
    title: Goose — Agent Skills
    href: https://github.com/aaif-goose/goose/blob/8ae4e4ba02836529790f47109b8785e8b42843a7/documentation/docs/guides/context-engineering/using-skills.md
    kind: docs
    publisher: goose maintainers
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Introduction; Skill Locations; Creating a Skill"
  - id: openai-build-skills-current
    title: OpenAI — Build skills
    href: https://learn.chatgpt.com/docs/build-skills
    kind: docs
    publisher: OpenAI
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Availability paragraphs; Skills sidebar"
  - id: jetbrains-ai-agent-skills
    title: JetBrains AI Assistant — Agent Skills
    href: https://www.jetbrains.com/help/ai-assistant/agent-skills.html
    kind: docs
    publisher: JetBrains
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: Supported agents; skill locations; use skills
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
    locator: "Overview; What you need; Create a skill; Upload a file; Use skills for a task"
  - id: review-cskills23-2027-01
    title: "Adding skills for GitHub Copilot CLI"
    href: "https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills"
    kind: docs
    publisher: "GitHub"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Personal and repository skill directories"
support:
  - harness: devin-cli
    versions:
      - track: current
        status: yes
        noteIds: [95]
        target:
          kind: dated-documentation
          revision: "Devin CLI skills"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: format
            value: "Check the skill name, description and installation scope if the agent misses it."
        evidence:
          - resourceId: review-dlclis-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: github-copilot-cloud
    versions:
      - track: current
        status: yes
        noteIds: [93]
        target:
          kind: dated-documentation
          revision: "GitHub Copilot agent skills"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: format
            value: "Put shared skills in the repository for repeatable use across sessions."
        evidence:
          - resourceId: review-gccskills-2027-01
            type: documented
            observedAt: 2027-01-02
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
          - type: format
            value: "Use a directory with SKILL.md and the required metadata fields."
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
          - type: format
            value: "Skill discovery depends on project, personal, managed or plugin scope."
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
          - type: format
            value: "The desktop and terminal discovery paths differ. Some optional frontmatter keys have no effect."
        evidence:
          - resourceId: grok-build-t-skill
            type: documented
            observedAt: 2027-01-01
  - harness: claude-desktop
    versions:
      - track: current
        status: yes
        noteIds: [86]
        target:
          kind: dated-documentation
          revision: current official Claude Skills documentation reviewed 2026-08-29
          observedAt: 2026-08-29
        environmentProfile: hosted-default
        qualifiers:
          - type: format
            value: reusable provider and custom Skills centered on a skill.md instruction file
          - type: runtime
            value: code execution must be enabled for Skills to run
          - type: policy
            value: organization owners can control Skill availability and custom uploads
        evidence:
          - resourceId: anthropic-use-skills
            type: documented
            observedAt: 2026-08-29
          - resourceId: anthropic-create-custom-skills
            type: documented
            observedAt: 2026-08-29
        assessmentBasis: official-documentation
        confidence: high
        assessedAt: 2026-08-29
        humanVerificationDesired: false
  - harness: gemini-web
    versions:
      - track: current
        status: yes
        noteIds: [92]
        target:
          kind: dated-documentation
          revision: "Create and manage skills for Gemini Apps"
          observedAt: 2027-01-01
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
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
            value: "skills are currently available only in Gemini Spark"
          - type: plan
            value: "requires Google AI Pro or Ultra"
          - type: auth
            value: "requires age 18 or over, a personal Google Account, and Keep Activity; unavailable to work or school accounts"
          - type: region
            value: "available where Gemini Apps are supported except the EEA, Nigeria, Switzerland, and the UK"
          - type: format
            value: "a root SKILL.md is required and the total uploaded package cannot exceed 100 MB"
        evidence:
          - resourceId: google-gemini-web-skills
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
            value: "folder-centered SKILL.md with required name and description frontmatter and optional scripts, references, and assets"
          - type: runtime
            value: "loads direct children of ~/.agents/skills and <worktree>/.agents/skills; nested skill folders and custom search paths are unsupported"
          - type: policy
            value: "project-local skills require a trusted worktree; model invocation follows tool permissions; catalog metadata is capped at 50KB"
          - type: host-role
            value: "Zed Skills apply to native Zed Agent, not automatically to External Agents or Terminal Threads"
        evidence:
          - resourceId: zed-v1-17-2-skills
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
            value: "a Skill is a folder containing SKILL.md plus optional supporting files; project Skills live under /.agents/skills and conform to the Agent Skills specification"
          - type: policy
            value: "predefined, project, Workspace, and Enterprise sources have different installation, sharing, and access controls"
        evidence:
          - resourceId: replit-agent-skills-current
            type: documented
            observedAt: 2026-08-29
  - harness: cline
    versions:
      - track: current
        status: yes
        noteIds: [74]
        target:
          kind: release
          revision: "Cline VS Code extension v4.1.16, tag commit ebee8ca912a3fd6a4aa97ae615b88f60f8d8ef20"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: format
            value: "SKILL.md with YAML frontmatter"
          - type: runtime
            value: "automatically selected from metadata or invoked with /skill-name"
          - type: policy
            value: "project skills override same-named global skills"
        evidence:
          - resourceId: cline-v4-1-16-skills
            type: documented
            observedAt: 2026-08-29
  - harness: continue
    versions:
      - track: current
        status: yes
        noteIds: [72]
        target:
          kind: release
          revision: "Continue VS Code v2.0.0, tag commit 03b05ef60c378ff06f9e39ada2e22c95fe9ef6ad"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: format
            value: "SKILL.md with required name and description frontmatter"
          - type: runtime
            value: "workspace and global .continue/skills plus workspace .claude/skills; supporting files are read separately on demand"
        evidence:
          - resourceId: continue-v2-skill-loader
            type: documented
            observedAt: 2026-08-29
          - resourceId: continue-v2-read-skill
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
          - type: format
            value: "upload a Markdown file or a ZIP with SKILL.md at its root; YAML name and description are required and uploads are limited to 10 MB"
          - type: plan
            value: "Computer requires an active subscription and available credits"
        evidence:
          - resourceId: perplexity-computer-skills
            type: documented
            observedAt: 2026-08-29
  - harness: jetbrains-ai
    versions:
      - track: current
        status: partial
        noteIds: [50]
        target:
          kind: dated-documentation
          revision: JetBrains AI Assistant 2026.2 Help observed 2026-08-29
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: support is documented for integrated Claude Agent and Codex, not every JetBrains AI Assistant mode
        evidence:
          - resourceId: jetbrains-ai-agent-skills
            type: documented
            observedAt: 2026-08-29
  - harness: windsurf
    versions:
      - track: current
        status: yes
        noteIds: [94]
        target:
          kind: dated-documentation
          revision: "Devin Local customizations"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: format
            value: "Check the skill name, description and installation scope if the agent misses it."
        evidence:
          - resourceId: review-dlcustom-2027-01
            type: documented
            observedAt: 2027-01-02
      - track: windsurf-2026
        status: yes
        noteIds: [11]
        target:
          kind: dated-documentation
          revision: current Devin Desktop documentation observed 2026-08-29
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: "legacy Cascade uses progressive disclosure and mention invocation; default Devin Local uses the CLI skills format with model or slash-command invocation"
          - type: runtime
            value: "project and global discovery includes .agents/skills, .devin/skills, and backward-compatible .windsurf/skills paths"
          - type: format
            value: "each skill is a directory centered on SKILL.md and can include supporting files"
          - type: policy
            value: "enterprise system-level skills can be deployed read-only by administrators"
          - type: vendor-extension
            value: "the current documentation maps legacy Windsurf skill paths into the rebranded desktop product"
        evidence:
          - resourceId: cognition-desktop-cascade-skills
            type: documented
            observedAt: 2026-08-29
          - resourceId: cognition-desktop-local-skills
            type: documented
            observedAt: 2026-08-29
  - harness: amp-cli
    versions:
      - track: current
        status: yes
        noteIds: [10]
        target:
          kind: dated-documentation
          revision: current Amp Skills documentation observed 2026-08-29
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "project, personal, Amp-specific, compatible, configured, built-in, and hosted skill sources participate in documented precedence"
          - type: runtime
            value: "the first matching frontmatter name wins according to source precedence"
          - type: runtime
            value: "only skill name and description load initially; the rest of SKILL.md loads on invocation"
          - type: runtime
            value: "existing sessions require a skills reload to rescan local and hosted sources"
        evidence:
          - resourceId: amp-skills
            type: documented
            observedAt: 2026-08-29
  - harness: opencode
    versions:
      - track: current
        status: yes
        noteIds: [12]
        target:
          kind: dated-documentation
          revision: current OpenCode Agent Skills documentation observed 2026-08-29
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: "skill access can be allowed, denied, or approval-gated and can be disabled per agent"
        evidence:
          - resourceId: opencode-agent-skills
            type: documented
            observedAt: 2026-08-29
  - harness: goose
    versions:
      - track: current
        status: yes
        noteIds: [13]
        target:
          kind: release
          revision: "goose v1.48.0 documentation source at commit 8ae4e4ba02836529790f47109b8785e8b42843a7"
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "the built-in Skills platform extension is enabled by default"
          - type: format
            value: ".agents/skills is recommended; Goose also discovers documented compatibility paths"
        evidence:
          - resourceId: goose-agent-skills
            type: documented
            observedAt: 2026-08-29
  - harness: copilot-cli
    versions:
      - track: current
        status: yes
        noteIds: [96]
        target:
          kind: dated-documentation
          revision: "Adding skills for GitHub Copilot CLI"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Choose a project directory to share the skill with contributors or a personal directory for reuse across repositories."
        evidence:
          - resourceId: review-cskills23-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: chatgpt-desktop
    versions:
      - track: current
        status: yes
        noteIds: [15]
        target:
          kind: dated-documentation
          revision: current ChatGPT desktop Skills documentation observed 2026-08-29
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: format
            value: "standalone skills are desktop-local; plugin packaging distributes skills to additional ChatGPT surfaces"
        evidence:
          - resourceId: openai-build-skills-current
            type: documented
            observedAt: 2026-08-29
  - harness: chatgpt-web
    versions:
      - track: current
        status: partial
        noteIds: [1]
        target:
          kind: hosted-observation
          revision: 2026-08-28 hosted documentation observation
          observedAt: 2026-08-28
        environmentProfile: hosted-default
        qualifiers:
          - type: plan
            value: personal availability is limited to eligible plans
          - type: policy
            value: workspace administrators control enablement and sharing
        evidence:
          - resourceId: openai-chatgpt-skills
            type: documented
            observedAt: 2026-08-28
  - harness: claude-web
    versions:
      - track: current
        status: partial
        noteIds: [2]
        target:
          kind: hosted-observation
          revision: 2026-08-28 hosted documentation observation
          observedAt: 2026-08-28
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: code execution must be enabled
          - type: policy
            value: organization controls can govern availability
        evidence:
          - resourceId: anthropic-skills
            type: documented
            observedAt: 2026-08-28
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
          - type: format
            value: "Use a supported project or personal skills directory."
        evidence:
          - resourceId: grok-build-d-skill
            type: documented
            observedAt: 2027-01-01
      - track: cursor-2026
        status: yes
        noteIds: [4]
        target:
          kind: dated-documentation
          revision: current Cursor Agent Skills documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers: []
        evidence:
          - resourceId: cursor-skills
            type: documented
            observedAt: 2026-08-28
  - harness: gemini-cli
    versions:
      - track: current
        status: yes
        noteIds: [6]
        target:
          kind: dated-documentation
          revision: current Gemini CLI Agent Skills documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers: []
        evidence:
          - resourceId: gemini-skills
            type: documented
            observedAt: 2026-08-28
  - harness: vscode-copilot
    versions:
      - track: current
        status: yes
        noteIds: [7]
        target:
          kind: dated-documentation
          revision: current VS Code Agent Skills documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers: []
        evidence:
          - resourceId: vscode-skills
            type: documented
            observedAt: 2026-08-28
  - harness: openwork-desktop
    versions:
      - track: current
        status: yes
        noteIds: [8]
        target:
          kind: dated-documentation
          revision: current OpenWork skill documentation
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: local workspace skills can be used without cloud sign-in
          - type: policy
            value: creating a private plugin from the Desktop Library requires OpenWork Cloud sign-in
        evidence:
          - resourceId: openwork-skills
            type: documented
            observedAt: 2027-01-01
  - harness: grok-bot-desktop
    versions:
      - track: current
        status: yes
        noteIds: [9]
        target:
          kind: hosted-observation
          revision: 2026-08-28 Grok Bot desktop documentation and compatible-client listing
          observedAt: 2026-08-28
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: saved skills are available across Bots and packaged or private skills are managed through the desktop Plugins area
          - type: policy
            value: connector or login prerequisites and per-Bot enablement can limit a skill at runtime
        evidence:
          - resourceId: xai-grok-bot-skills
            type: documented
            observedAt: 2026-08-28
          - resourceId: agent-plugins-grok-bot-client
            type: listed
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
  - harness: le-chat
    versions:
      - track: current
        status: yes
        noteIds: [87]
        target:
          kind: hosted-observation
          revision: 2026-09-02 Vibe Work skills documentation observation
          observedAt: 2026-09-02
        environmentProfile: hosted-default
        qualifiers:
          - type: format
            value: "adopts open Agent Skills standard centered on SKILL.md with frontmatter metadata, instructions, and supporting assets"
          - type: runtime
            value: "ships with built-in productivity skills, supports custom personal and workspace skills, and supports automatic invocation or explicit slash commands"
        evidence:
          - resourceId: mistral-vibe-work-skills
            type: documented
            observedAt: 2026-09-02
---

Agent Skills are reusable directories centered on `SKILL.md`, with optional scripts, references, and assets. The catalog treats basic discovery as narrower than full support for progressive loading, script execution, every install scope, or every extension field.

Sourced cells therefore retain beta, plan, policy, code-execution, and surface conditions. A skill package can contain executable code; documented loading does not imply that Can My Agent Use executed or security-reviewed third-party skills.
