---
title: Agent Skills manual invocation
description: "Use a slash command or @skill to load a skill directly, check which copy was selected, and keep control of when a Zed skill runs."
slug: skill-manual-invocation
locale: en
seoTitle: "How to run an agent skill by name in Zed and Cline"
socialTitle: "How to run an agent skill by name in Zed and Cline"
socialDescription: "Use a slash command or @skill to load a skill directly, check which copy was selected, and keep control of when a Zed skill runs."
llmSummary: "Zed and Cline support slash commands for skills. Zed also accepts @skill in its message editor."
audience: Engineers comparing agent harness capabilities.
contentKind: feature
status: published
tags: [runtime, agent-skills]
updated: 2027-01-02
published: 2026-08-28
category: runtime
summary: "Zed and Cline support slash commands for skills. Zed also accepts @skill in its message editor."
specLabel: Agent Skills specification
specification:
  id: agent-skills
  revision: "living"
  maturity: published convention
  role: "activation"
  authority: specification maintainers
  canonicalUrl: https://agentskills.io/specification
aliases: ["manual skill invocation"]
parent: agent-skills
related: []
highlight: false
notes:
  - id: 94
    text: "Devin CLI · Reviewed 2027-01-02. Type a slash followed by the skill name to request an installed workflow explicitly."
  - id: 93
    text: "Devin Local in Devin Desktop · Reviewed 2027-01-02. Type a slash followed by the skill name to request an installed workflow explicitly."
  - id: 92
    text: "Gemini web · Reviewed 2027-01-01. Type / in a chat or task and choose a saved skill. Accounts with the updated shortcut use @."
  - id: 91
    text: "Codex CLI · Reviewed 2027-01-01. A terminal user can explicitly select a Codex skill in a prompt."
  - id: 90
    text: "Claude Code · Reviewed 2027-01-01. Select a skill by entering its slash command in the Claude Code prompt."
  - id: 89
    text: "Grok Build Terminal UI · Reviewed 2027-01-01. The terminal exposes user-invocable skills as slash commands."
  - id: 88
    text: "Grok Build desktop · Reviewed 2027-01-01. In desktop chat, open the slash menu and choose a skill to attach it to one message."
  - id: 87
    text: "Evidence checked 2026-09-02: Vibe Work lets users explicitly invoke a skill by typing /{skill-name}, selecting from the / slash menu, or referencing the skill by name in the prompt."
  - id: 86
    text: "Evidence checked 2026-09-02: Devin Desktop Cascade lets users explicitly activate a skill by typing @skill-name in the chat input."
  - id: 85
    text: "Evidence checked 2026-08-29: A Gemini web user can explicitly invoke a named Gemini Spark skill in a task by entering slash and selecting the skill."
  - id: 81
    text: "Evidence checked 2026-08-29: OpenWork Desktop lets users choose a named local or OpenWork Connect skill from the composer or slash menu and inserts an explicit skill token that is expanded into the model prompt."
  - id: 75
    text: "Evidence checked 2026-08-29: a Replit Agent user can explicitly select a named Skill from the Use a skill picker or ask Agent to load a Skill; a chat-attached Skill applies to that message only."
  - id: 70
    text: "Evidence checked 2026-08-29: Perplexity Computer explicitly invokes an enabled named Skill by typing its slash command, selecting the Skill, and then entering the task."
  - id: 2
    text: "Evidence checked 2026-08-28: Cursor lets users invoke a discovered skill by selecting `/skill-name` in Agent chat and can disable automatic model invocation."
  - id: 3
    text: "Evidence checked 2026-08-28: Gemini CLI lets users list, enable, disable, reload, and link named skills, and requires user consent whenever a matched skill activates; the reviewed guide does not document a direct `/skill-name` invocation form."
  - id: 4
    text: "Evidence checked 2026-08-28: VS Code lists skills in the `/` menu, accepts `/skill-name` with optional context, and supports manual-only skills through `disable-model-invocation`."
  - id: 5
    text: "Evidence checked 2026-08-29: OpenCode's agent explicitly selects a named skill through its native, permission-governed skill tool."
  - id: 6
    text: "Evidence checked 2026-08-29: Goose CLI users can explicitly load one or more named skills with `/skills`."
  - id: 7
    text: "Evidence checked 2026-08-29: Copilot CLI accepts `/skill-name` in a prompt and exposes named enable or disable controls through `/skills`."
  - id: 8
    text: "Evidence checked 2026-08-29: Claude.ai lets users enable or disable named skills, but its documentation does not establish direct prompt-time slash invocation."
  - id: 9
    text: "Evidence checked 2026-08-29: ChatGPT web supports explicit `@` selection for plugin-bundled skills."
  - id: 10
    text: "Evidence checked 2026-08-29: ChatGPT desktop supports explicit named skill selection through `@`."
  - id: 50
    text: "Evidence checked 2026-08-29: JetBrains AI Assistant 2026.2 lets users invoke an installed Agent Skill explicitly by naming it as $skill-name in chat with a supported integrated agent."
  - id: 84
    text: "Evidence checked 2026-08-29: exhaustive review of Aider v0.86.0's complete stable production package, CLI arguments, chat commands, and runtime dependencies establishes no native Agent Skills package or SKILL.md discovery and execution surface."
  - id: 95
    text: "Select a skill from the message editor to load its instructions into the thread. Its entry in the conversation links back to the skill file."
  - id: 96
    text: "Enabled skills are available as slash commands in Cline’s chat input."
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
  - id: cognition-devin-desktop-skills
    title: "Cognition — Devin Desktop Skills"
    href: https://docs.devin.ai/desktop/cascade/skills
    kind: docs
    publisher: Cognition
    evidenceType: documented
    reviewedAt: 2026-09-02
    locator: "Invoking Skills — Manual Invocation"
  - id: mistral-vibe-work-skills-invocation
    title: "Mistral Docs — Reuse work with Skills"
    href: https://docs.mistral.ai/vibe/work/web/skills
    kind: docs
    publisher: Mistral AI
    evidenceType: documented
    reviewedAt: 2026-09-02
    locator: "Using Skills in a task — Slash command; Natural reference"
  - id: openwork-v01839-skill-selection
    title: "OpenWork v0.18.39 — composer skill selection"
    href: "https://github.com/different-ai/openwork/blob/63625a4be566256370eebb84ad91b020a0f6cf06/apps/app/src/react-app/domains/session/surface/composer/composer.tsx#L838-L893"
    kind: docs
    publisher: OpenWork
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "applyCommandSelection and applySkillSelection, lines 838–893"
  - id: openwork-v01839-connect-skill-token
    title: "OpenWork v0.18.39 — Connect skill invocation token"
    href: "https://github.com/different-ai/openwork/blob/63625a4be566256370eebb84ad91b020a0f6cf06/apps/app/src/react-app/domains/session/surface/composer/connect-skill-token.ts#L3-L51"
    kind: docs
    publisher: OpenWork
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "token fields, encoding, parsing, and prompt expansion, lines 3–51"
  - id: replit-agent-skills-current
    title: "Replit — Agent Skills"
    href: "https://docs.replit.com/features/agent/skills"
    kind: docs
    publisher: Replit
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Pre-defined Skills"
  - id: perplexity-guidepoint-mcp-skill
    title: "Perplexity — Connecting Perplexity with Guidepoint"
    href: https://www.perplexity.ai/help-center/en/articles/14818160-connecting-perplexity-with-guidepoint
    kind: docs
    publisher: Perplexity
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Using the Guidepoint MCP Skill — Add the Skill to Perplexity Computer"
  - title: Agent Skills manual invocation reference
    href: https://agentskills.io/specification
    kind: spec
  - id: cursor-agent-skills
    title: Cursor — Agent Skills
    href: https://prod.cursor.com/docs/skills
    kind: docs
    publisher: Cursor
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: How skills work; disabling automatic invocation
  - id: gemini-agent-skills
    title: Gemini CLI — Managing Agent Skills
    href: https://geminicli.com/docs/cli/using-agent-skills/
    kind: docs
    publisher: Google
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: In-session management; security and consent
  - id: vscode-agent-skills
    title: Visual Studio Code — Use Agent Skills
    href: https://code.visualstudio.com/docs/agent-customization/agent-skills
    kind: docs
    publisher: Microsoft
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Use skills as slash commands
  - id: opencode-agent-skills
    title: OpenCode — Agent Skills
    href: https://opencode.ai/docs/skills/
    kind: docs
    publisher: OpenCode
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Recognize tool description; Configure permissions"
  - id: goose-agent-skills
    title: Goose — Agent Skills
    href: https://github.com/aaif-goose/goose/blob/8ae4e4ba02836529790f47109b8785e8b42843a7/documentation/docs/guides/context-engineering/using-skills.md
    kind: docs
    publisher: goose maintainers
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Opening usage examples and /skills syntax"
  - id: github-copilot-cli-agent-skills
    title: GitHub — Adding agent skills for Copilot CLI
    href: https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills
    kind: docs
    publisher: GitHub
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Using agent skills; Skills commands in the CLI"
  - id: anthropic-use-skills-current
    title: Anthropic — Use skills in Claude
    href: https://support.claude.com/en/articles/12512180-use-skills-in-claude
    kind: docs
    publisher: Anthropic
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "How to enable skills; Add and use custom skills"
  - id: openai-build-skills
    title: OpenAI — Build skills
    href: https://learn.chatgpt.com/docs/build-skills
    kind: docs
    publisher: OpenAI
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "How ChatGPT and Codex use skills"
  - id: jetbrains-ai-agent-skills
    title: JetBrains AI Assistant — Agent Skills
    href: https://www.jetbrains.com/help/ai-assistant/agent-skills.html
    kind: docs
    publisher: JetBrains
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: Use an Agent Skill; manual invocation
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
    locator: "Use skills for a task; Manage Gemini's automatic use of a skill"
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
support:
  - harness: devin-cli
    versions:
      - track: current
        status: yes
        noteIds: [94]
        target:
          kind: dated-documentation
          revision: "Devin CLI skills"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "The skill must be loaded in this project or user session."
        evidence:
          - resourceId: review-dlclis-2027-01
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
            value: "Select an installed skill by its name, for example $skill-creator."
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
            value: "The skill must allow user invocation. The command name normally comes from its folder."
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
            value: "The user-invocable field can hide a skill from the user."
        evidence:
          - resourceId: grok-build-t-skill
            type: documented
            observedAt: 2027-01-01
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
            value: "Gemini Spark only"
          - type: plan
            value: "requires Google AI Pro or Ultra"
          - type: auth
            value: "requires age 18 or over, a personal account, and Keep Activity; unavailable to work or school accounts"
          - type: region
            value: "unavailable in the EEA, Nigeria, Switzerland, and the UK"
          - type: runtime
            value: "the documented web syntax is `/`; the `@` alternative documented for the Mac app is not transferred"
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
            value: "local [skill name] token; Connect token stores slug, name, marketplace, and capability"
        evidence:
          - resourceId: openwork-v01839-skill-selection
            type: documented
            observedAt: 2026-08-29
          - resourceId: openwork-v01839-connect-skill-token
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
          - type: runtime
            value: "a Skill selected from the chat picker is attached to one message and is not installed into the project"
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
          - type: format
            value: "the documented flow types and selects a named slash-command Skill"
          - type: auth
            value: "the example Guidepoint Skill requires its managed connector, entitlement, and authentication"
        evidence:
          - resourceId: perplexity-guidepoint-mcp-skill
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
            value: manual skill invocation is documented for integrated Claude Agent and Codex
          - type: format
            value: reference the skill as $skill-name in chat
        evidence:
          - resourceId: jetbrains-ai-agent-skills
            type: documented
            observedAt: 2026-08-29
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
            value: "A Custom Mode can keep the skill active across the session."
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
  - harness: gemini-cli
    versions:
      - track: current
        status: partial
        noteIds: [3]
        target:
          kind: dated-documentation
          revision: current Gemini CLI Agent Skills documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: named enable, disable, reload, and link controls plus per-activation consent are documented; direct `/skill-name` invocation was not established by the reviewed guide
        evidence:
          - resourceId: gemini-agent-skills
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
  - harness: opencode
    versions:
      - track: current
        status: yes
        noteIds: [5]
        target:
          kind: dated-documentation
          revision: current OpenCode Agent Skills documentation observed 2026-08-29
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: "selection is agent-driven and skill access can be allow, ask, or deny"
        evidence:
          - resourceId: opencode-agent-skills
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
          - type: runtime
            value: "implicit request matching remains available separately"
        evidence:
          - resourceId: goose-agent-skills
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
        qualifiers: []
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
          revision: 2026-08-29 Claude.ai Skills documentation observation
          observedAt: 2026-08-29
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: "users can select named on/off controls; direct prompt-time named invocation was not established"
          - type: runtime
            value: "code execution must be enabled"
        evidence:
          - resourceId: anthropic-use-skills-current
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
            value: "web support is limited to skills bundled in plugins"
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
        noteIds: [93]
        target:
          kind: dated-documentation
          revision: "Devin Local customizations"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "A skill installed through a plugin uses a plugin namespace."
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
            value: "explicitly activated by typing @skill-name in the Cascade input"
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
          - type: runtime
            value: "invoked via /{skill-name} slash command, selecting from / menu, or mentioning by name in prompt"
        evidence:
          - resourceId: mistral-vibe-work-skills-invocation
            type: documented
            observedAt: 2026-09-02
  - harness: zed-agent
    versions:
      - track: current
        status: yes
        noteIds: [95]
        target:
          kind: dated-documentation
          revision: "Skills in Zed"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Use / or @skill to find a skill. Setting disable-model-invocation to true keeps the slash command available."
        evidence:
          - resourceId: review-zedskill-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: cline
    versions:
      - track: current
        status: yes
        noteIds: [96]
        target:
          kind: dated-documentation
          revision: "Installing and invoking Cline skills"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Select the skill by name after typing / to load its full instructions."
        evidence:
          - resourceId: review-clineskill-2027-01
            type: documented
            observedAt: 2027-01-02
---

## How do I choose a skill without waiting for a match?

In [Zed](https://zed.dev/docs/ai/skills), type `/` or `@skill` and select the installed skill. Click its entry in the conversation to open the file and verify the instructions. To reserve a skill for manual use, put `disable-model-invocation: true` in the skill’s frontmatter.

In [Cline](https://docs.cline.bot/customization/skills), type `/` in chat and select an enabled skill. Try a read-only task first, such as “Use review-notes to summarize the test results.”

## Why can’t I find the skill?

Check the [project folder](/features/skill-project-scope) and your [personal folder](/features/skill-user-scope). Each skill needs its own directory containing `SKILL.md`. Cline uses a global skill first when two names match. A skill that loads successfully may still need [approval](/features/human-approval) to run a command.
