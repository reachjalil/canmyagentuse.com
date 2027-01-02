---
title: Workspace files
description: Read or edit files in a user-selected project workspace.
slug: workspace-files
locale: en
seoTitle: Workspace file compatibility — Can My Agent Use
socialTitle: Can my agent use workspace files?
socialDescription: Compare workspace file access by exact product surface.
llmSummary: Workspace file access means reading or changing files inside a user-selected project. Local or hosted scope, permissions, sandboxing, and persistence are qualifiers.
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: feature
status: published
tags:
  - workspace
  - files
updated: 2027-01-02
published: 2026-08-28
category: tools
summary: Read or edit files inside a user-selected project.
specLabel: Common product term
highlight: true
notes:
  - id: 89
    text: "Devin CLI · Reviewed 2027-01-02. Start the CLI in a project and use @ to add a file or directory as context."
  - id: 88
    text: "Devin Local in Devin Desktop · Reviewed 2027-01-02. Devin Local operates on local project files. Code mode can edit files in the workspace."
  - id: 87
    text: "Perplexity web · Reviewed 2027-01-02. Perplexity Projects can hold persistent files, folders and connected imports. Computer can create and update project files with appropriate access."
  - id: 86
    text: "GitHub Copilot cloud agent · Reviewed 2027-01-02. Choose a repository to work on. The cloud agent can inspect project files and make changes in its development environment."
  - id: 85
    text: "Microsoft Copilot (work) · Reviewed 2027-01-02. Add a file to a prompt or choose an accessible work item as context. Broader organizational grounding depends on the license."
  - id: 84
    text: "Gemini web · Reviewed 2027-01-01. Gemini task threads show files read or updated during a task. A GitHub repository attached to a chat is a separate read-only snapshot."
  - id: 83
    text: "Evidence checked 2026-09-01: Vibe Work Projects store shared uploaded files as Project context, and every chat in the Project can reference those files without re-uploading. The reviewed material does not establish file editing or arbitrary local-file access."
  - id: 82
    text: "Evidence checked 2026-08-31: Devin Desktop Code Mode can create, edit, and delete files in a selected local workspace; agent operations are unavailable while the workspace is in Restricted Mode."
  - id: 81
    text: "Evidence checked 2026-08-29: The Gemini web app accepts a selected code folder or GitHub repository as chat context, while Gemini Spark tasks can read and update hosted task files and create or edit connected Drive documents, spreadsheets, and presentations."
  - id: 80
    text: "Evidence checked 2026-08-29: consumer Copilot provides hosted file workspaces in Cowork tasks and Copilot Notebooks. Cowork accepts uploaded or OneDrive files, manages authorized OneDrive files, and separates task Input and Output folders; Notebooks let Personal, Family, or Premium subscribers curate uploaded files, OneDrive files or folders, and other references for grounded work. Cowork cannot access arbitrary files that remain only on the local device."
  - id: 79
    text: "Evidence checked 2026-08-29: ChatGPT Desktop Work can open an existing Project or a local folder, accept selected files and context, and use local files after the user grants access."
  - id: 77
    text: "Evidence checked 2026-08-29: ChatGPT web Projects accept user-selected PDFs, spreadsheets, documents, images, and pasted text as persistent project sources that can be previewed, downloaded, deleted, and used as model context."
  - id: 73
    text: "Evidence checked 2026-08-29: Amp CLI works in the current repository, reads and edits workspace files, and exposes file discovery, read, create, edit, glob, and grep tools."
  - id: 19
    text: "Evidence checked 2026-08-29: Goose CLI v1.48.0 enables its Developer extension by default and provides file-write and exact-text-edit tools for accessible local files; permission mode controls whether operations require approval."
  - id: 18
    text: "Evidence checked 2026-08-29: JetBrains AI Assistant Chat mode reads user-selected project files and folders as context, applies a generated suggestion to the open file, and creates a new file from a generated snippet."
  - id: 1
    text: "Evidence checked 2026-08-28: Claude Desktop extensions can bundle local MCP servers that expose files or applications, but access depends on the installed extension and its permissions."
  - id: 2
    text: "Evidence checked 2026-08-28: Claude Code is documented as an agentic coding tool that works in a codebase and includes file editing in its permission surface."
  - id: 3
    text: "Evidence checked 2026-08-28: Cursor Agent documents autonomous codebase exploration and file editing in the opened project."
  - id: 4
    text: "Evidence checked 2026-08-28: OpenAI documents Codex CLI as a local coding agent that can read, change, and run code in the selected directory."
  - id: 5
    text: "Evidence checked 2026-08-28: Gemini CLI documents file-system tools for listing, reading, searching, writing, and patching files within the workspace."
  - id: 6
    text: "Evidence checked 2026-08-28: VS Code agent tools include workspace search and file editing in the open workspace."
  - id: 7
    text: "Evidence checked 2026-08-28: OpenWork Desktop selects a project folder, runs its host stack against that workspace, and routes workspace file access through the OpenWork server and OpenCode runtime."
  - id: 8
    text: "Evidence checked 2026-08-28: Grok Bot provides a durable `/workspace` directory on its hosted computer and lets Bots read files saved there by other Bots. The directory and its contents are shared across all Bots on the account, not selected as an isolated local project."
  - id: 9
    text: "Evidence checked 2026-08-28: GitHub Copilot CLI reads files in the current repository or directory and can edit them, with writes governed by its tool-permission system."
  - id: 10
    text: "Evidence checked 2026-08-28: Cline provides built-in tools for reading files, searching a workspace, editing or writing files, and applying patches."
  - id: 12
    text: "Evidence checked 2026-08-28: OpenCode's built-in tools read codebase files and edit, create, overwrite, or patch files relative to the project."
  - id: 14
    text: "Evidence checked 2026-08-28: Aider accepts source files or a repository as its working context, reads related code, and edits or creates files requested in the session."
  - id: 15
    text: "Evidence checked 2026-08-28: Warp Agent writes and refactors code across the local codebase and includes a file tree and code editor for reviewing changes."
  - id: 16
    text: "Evidence checked 2026-08-28: Devin works in a hosted VS Code environment loaded with the user's repositories and performs code edits there; this is not direct access to an arbitrary local folder."
  - id: 17
    text: "Evidence checked 2026-08-28: Replit Agent writes code and sets up a hosted project in the Project Editor, including projects imported from GitHub or uploaded files; the workspace is Replit-hosted rather than an arbitrary local directory."
  - id: 90
    text: "Zed’s built-in tools can list directories and read a file from the project for the current discussion."
  - id: 91
    text: "Plan can read files from the project. Agent mode adds tools to create files and edit existing ones."
issues: []
resources:
  - id: review-dlcli-2027-01
    title: "Cognition — Devin CLI quickstart"
    href: "https://docs.devin.ai/cli/index"
    kind: docs
    publisher: "Cognition"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Start a local coding session"
  - id: review-dlcmd-2027-01
    title: "Cognition — Devin CLI essential commands"
    href: "https://docs.devin.ai/cli/essential-commands"
    kind: docs
    publisher: "Cognition"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Session management, shell commands, modes and actions"
  - id: review-dlmodes-2027-01
    title: "Cognition — Devin Local modes"
    href: "https://docs.devin.ai/desktop/devin-local/modes"
    kind: docs
    publisher: "Cognition"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Code, Ask, Plan and Smart behavior"
  - id: review-dlmain-2027-01
    title: "Cognition — Devin Local overview"
    href: "https://docs.devin.ai/desktop/devin-local/overview"
    kind: docs
    publisher: "Cognition"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Local tools, subagents, Quick Review, restricted mode and agent availability"
  - id: review-phfiles-2027-01
    title: "Perplexity — File connectors on Perplexity Pro"
    href: "https://www.perplexity.ai/help-center/en/articles/11185411-faq-file-app-connectors-for-pro-subscribers"
    kind: docs
    publisher: "Perplexity"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Selecting files and refreshing attachments"
  - id: review-phproject-2027-01
    title: "Perplexity — Projects and file permissions"
    href: "https://www.perplexity.ai/help-center/en/articles/10352961-what-are-projects"
    kind: docs
    publisher: "Perplexity"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Share a Project, contributor limits and Project files"
  - id: review-gccsession-2027-01
    title: "GitHub — Use Copilot in the cloud on GitHub.com"
    href: "https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-on-github"
    kind: docs
    publisher: "GitHub"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Session settings, tool permissions, model selection and pull requests"
  - id: review-gccenv-2027-01
    title: "GitHub — Development environment for Copilot cloud agent"
    href: "https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/customize-the-agent-environment"
    kind: docs
    publisher: "GitHub"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Environment choices and test execution"
  - id: review-mspupload-2027-01
    title: "Microsoft — Add content to Copilot Chat prompts"
    href: "https://support.microsoft.com/en-us/microsoft-365-copilot/add-content-to-microsoft-365-copilot-chat-prompts"
    kind: docs
    publisher: "Microsoft"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Select content, upload files and ask about images"
  - id: review-mspwork-2027-01
    title: "Microsoft — Microsoft Copilot overview and licensing"
    href: "https://learn.microsoft.com/en-us/copilot/plan/copilot-overview"
    kind: docs
    publisher: "Microsoft"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "License comparison and organizational grounding"
  - id: review-gmhub-2027-01
    title: "Google — Import a GitHub repository into Gemini"
    href: "https://support.google.com/gemini/answer/16176929?hl=en"
    kind: docs
    publisher: "Google"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Repository attachment constraints on the web"
  - id: review-gmtask-2027-01
    title: "Google — Tasks and workflows in Gemini Apps"
    href: "https://support.google.com/gemini/answer/17094507?co=GENIE.Platform%3DDesktop&hl=en"
    kind: docs
    publisher: "Google"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Eligibility, browser control, files and confirmation"
  - id: mistral-vibe-work-projects
    title: "Mistral Docs — Group tasks with Projects"
    href: https://docs.mistral.ai/vibe/work/web/projects
    kind: docs
    publisher: Mistral AI
    evidenceType: documented
    reviewedAt: 2026-09-01
    locator: "Additional context — Files"
  - id: cognition-devin-desktop-modes-files
    title: "Cognition — Cascade modes"
    href: https://docs.devin.ai/desktop/cascade/modes
    kind: docs
    publisher: Cognition
    evidenceType: documented
    reviewedAt: 2026-08-31
    locator: "Code Mode; Restricted Mode"
  - id: openai-chatgpt-desktop-work-files
    title: "OpenAI — ChatGPT Work and Codex"
    href: https://help.openai.com/en/articles/20001275-agentic-tools-in-chatgpt
    kind: docs
    publisher: OpenAI
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Where Work and Codex are available; Start on desktop; FAQ — Can Work use files on my computer?"
  - id: openai-chatgpt-web-project-files
    title: "OpenAI — Projects in ChatGPT"
    href: https://help.openai.com/en/articles/10169521-projects-in-chatgpt
    kind: docs
    publisher: OpenAI
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Add context to guide responses — Add files; Plans and limits"
  - id: amp-2026-08-workspace-files
    title: "Amp — Getting Started"
    href: https://ampcode.com/docs/cli
    kind: docs
    publisher: Amp
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "CLI repository and editor integration"
  - id: amp-2026-08-file-inventory
    title: "Amp — Streaming JSON"
    href: https://ampcode.com/docs/cli/streaming-json
    kind: docs
    publisher: Amp
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Init tool inventory"
  - id: anthropic-desktop-files
    title: Anthropic — Local MCP servers on Claude Desktop
    href: https://support.anthropic.com/en/articles/10949351-getting-started-with-local-mcp-servers-on-claude-desktop
    kind: docs
    publisher: Anthropic
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: anthropic-cli-files
    title: Anthropic — Claude Code CLI reference
    href: https://docs.anthropic.com/en/docs/claude-code/cli-usage
    kind: docs
    publisher: Anthropic
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: cursor-agent-files
    title: Cursor — Agent overview
    href: https://cursor.com/docs/agent/overview
    kind: docs
    publisher: Cursor
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: openai-codex-files
    title: OpenAI — Get started with Codex CLI
    href: https://help.openai.com/en/articles/11096431
    kind: docs
    publisher: OpenAI
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: gemini-files
    title: Gemini CLI — Tool reference
    href: https://github.com/google-gemini/gemini-cli/blob/main/docs/reference/tools.md
    kind: docs
    publisher: Google
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: vscode-files
    title: Visual Studio Code — Tools in agents
    href: https://code.visualstudio.com/docs/copilot/concepts/tools
    kind: docs
    publisher: Microsoft
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: openwork-workspace-files
    title: OpenWork — Architecture
    href: https://github.com/different-ai/openwork/blob/72010fb3992c648bf388626d3d54652db80134e3/ARCHITECTURE.md
    kind: docs
    publisher: OpenWork
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: xai-grok-bot-workspace
    title: xAI — Grok Bot files and results
    href: https://docs.grok.com/grok-bot/files-and-results
    kind: docs
    publisher: xAI
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Shared computer files
  - id: github-copilot-cli-files
    title: GitHub — Allowing and denying tool use in Copilot CLI
    href: https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/allowing-tools
    kind: docs
    publisher: GitHub
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: cline-tools-files
    title: Cline — Tools reference
    href: https://docs.cline.bot/tools-reference/all-cline-tools
    kind: docs
    publisher: Cline
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: editor, read_files, and apply_patch
  - id: opencode-tools-files
    title: OpenCode — Tools
    href: https://opencode.ai/docs/tools/
    kind: docs
    publisher: OpenCode
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: edit, write, read, and apply_patch
  - id: aider-workspace-files
    title: Aider — Usage
    href: https://aider.chat/docs/usage.html
    kind: docs
    publisher: Aider
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Adding files and making changes
  - id: warp-agent-files
    title: Warp — Getting started with Warp
    href: https://docs.warp.dev/
    kind: docs
    publisher: Warp
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: In the Warp app
  - id: devin-session-files
    title: Devin — Session tools
    href: https://docs.devin.ai/work-with-devin/devin-session-tools
    kind: docs
    publisher: Cognition
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Devin IDE
  - id: replit-project-editor-files
    title: Replit — Project Editor
    href: https://docs.replit.com/learn/projects-and-artifacts/project-editor
    kind: docs
    publisher: Replit
    evidenceType: documented
    reviewedAt: 2026-08-28
  - id: jetbrains-ai-chat-mode
    title: JetBrains — Chat with AI
    href: https://www.jetbrains.com/help/ai-assistant/chat-mode.html
    kind: docs
    publisher: JetBrains
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Codebase Mode; Add Attachment; response actions"
  - id: goose-developer-v1-48
    title: Goose — Developer Extension at v1.48.0
    href: https://github.com/aaif-goose/goose/blob/25021517f12cab87c94bed0874fe7d28168dc264/documentation/docs/mcp/developer-mcp.md
    kind: docs
    publisher: Goose
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Developer tools; write; edit; access control"
  - id: microsoft-copilot-cowork-personal-preview-2026-08
    title: "Get started with Cowork (preview)"
    href: "https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-with-cowork"
    kind: docs
    publisher: "Microsoft"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "For personal accounts (preview); What you can do with Cowork; Review files and results; Limitations"
  - id: microsoft-copilot-notebook-references-2026-06
    title: "Add references to your Microsoft Copilot Notebook"
    href: "https://support.microsoft.com/en-us/microsoft-365-copilot/add-references-to-your-microsoft-365-copilot-notebook"
    kind: docs
    publisher: "Microsoft"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Availability note; How to add references to your notebook; About references in a shared notebook"
  - id: google-gemini-web-file-upload
    title: "Google Gemini Apps Help — Upload & analyze files in Gemini Apps"
    href: "https://support.google.com/gemini/answer/14903178?co=GENIE.Platform%3DDesktop&hl=en"
    kind: docs
    publisher: "Google"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Upload files & code — In the Gemini web app; File types & upload limits"
  - id: google-gemini-web-spark-tasks
    title: "Google Gemini Apps Help — Use Gemini Spark to manage your tasks & workflows in Gemini Apps"
    href: "https://support.google.com/gemini/answer/17094507?co=GENIE.Platform%3DDesktop&hl=en"
    kind: docs
    publisher: "Google"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Create a task; Check files Gemini read or updated; What Workspace actions can Gemini Spark perform?"
  - id: review-zedtools-2027-01
    title: "Tools for Zed Agent"
    href: "https://zed.dev/docs/ai/tools"
    kind: docs
    publisher: "Zed"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Built-in file, search and terminal tools"
  - id: review-contmode-2027-01
    title: "Getting started with Continue Agent mode"
    href: "https://docs.continue.dev/ide-extensions/agent/quick-start"
    kind: docs
    publisher: "Continue"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Mode selector and model support"
  - id: review-conttools-2027-01
    title: "How Continue calls tools"
    href: "https://docs.continue.dev/ide-extensions/agent/how-it-works"
    kind: docs
    publisher: "Continue"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Mode-specific tools and per-tool approval"
support:
  - harness: devin-cli
    versions:
      - track: current
        status: yes
        noteIds: [89]
        target:
          kind: dated-documentation
          revision: "Devin CLI essential commands"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Use /workspace to list the working directories. Permissions and the selected mode still apply."
        evidence:
          - resourceId: review-dlcmd-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-dlcli-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: perplexity-web
    versions:
      - track: current
        status: yes
        noteIds: [87]
        target:
          kind: dated-documentation
          revision: "Projects and file permissions"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: policy
            value: "Viewers can read shared files. Editors can upload and change them. A selected Pro attachment may need a fresh upload after the source changes."
        evidence:
          - resourceId: review-phproject-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-phfiles-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: github-copilot-cloud
    versions:
      - track: current
        status: yes
        noteIds: [86]
        target:
          kind: dated-documentation
          revision: "Development environment for Copilot cloud agent"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: "The selected repository must be accessible to the agent. Files on your laptop are outside that environment."
        evidence:
          - resourceId: review-gccenv-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-gccsession-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: microsoft-365-copilot
    versions:
      - track: current
        status: partial
        noteIds: [85]
        target:
          kind: dated-documentation
          revision: "Microsoft Copilot overview and licensing"
          observedAt: 2027-01-02
        environmentProfile: enterprise-managed
        qualifiers:
          - type: auth
            value: "A user-selected attachment is a narrower source than an entire project directory. Use a signed-in work account with access to the selected content."
        evidence:
          - resourceId: review-mspwork-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-mspupload-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: le-chat
    versions:
      - track: current
        status: partial
        noteIds: [83]
        target:
          kind: hosted-observation
          revision: 2026-09-01 Vibe Work Projects documentation observation
          observedAt: 2026-09-01
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: Project-uploaded files provide persistent shared context to every chat in the hosted Vibe Work Project
          - type: format
            value: the reviewed documentation does not establish editing those files or arbitrary local-workspace access
        evidence:
          - resourceId: mistral-vibe-work-projects
            type: documented
            observedAt: 2026-09-01
  - harness: windsurf
    versions:
      - track: current
        status: yes
        noteIds: [88]
        target:
          kind: dated-documentation
          revision: "Devin Local overview"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Agents are disabled for a workspace opened in Restricted Mode."
        evidence:
          - resourceId: review-dlmain-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-dlmodes-2027-01
            type: documented
            observedAt: 2027-01-02
      - track: windsurf-2026
        status: yes
        noteIds: [82]
        target:
          kind: dated-documentation
          revision: current Devin Desktop documentation for the product formerly named Windsurf
          observedAt: 2026-08-31
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: agents are unavailable in Restricted Mode; Code Mode operates on the selected local workspace
        evidence:
          - resourceId: cognition-devin-desktop-modes-files
            type: documented
            observedAt: 2026-08-31
  - harness: gemini-web
    versions:
      - track: current
        status: yes
        noteIds: [84]
        target:
          kind: dated-documentation
          revision: "Tasks and workflows in Gemini Apps"
          observedAt: 2027-01-01
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: "The GitHub attachment accepts one repository up to 5,000 files and 100 MB per chat. New commits require a fresh import."
        evidence:
          - resourceId: review-gmtask-2027-01
            type: documented
            observedAt: 2027-01-01
          - resourceId: review-gmhub-2027-01
            type: documented
            observedAt: 2027-01-01
      - track: gemini-2026
        status: yes
        noteIds: [81]
        target:
          kind: hosted-observation
          revision: "2026-08-29 Gemini web file and Spark documentation observation"
          observedAt: 2026-08-29
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: "hosted or imported task files and connected Google Drive content; no local filesystem synchronization is established"
          - type: format
            value: "one code folder or GitHub repository can contain up to 5,000 files and total 100 MB"
          - type: plan
            value: "the write and update path is Gemini Spark and requires Google AI Pro or Ultra"
          - type: auth
            value: "Spark requires a personal account, age 18 or over, and Keep Activity; the Workspace Connected App must be connected for Drive actions"
          - type: experimental
            value: "the read and update task workflow is provided by experimental Gemini Spark"
        evidence:
          - resourceId: google-gemini-web-file-upload
            type: documented
            observedAt: 2026-08-29
          - resourceId: google-gemini-web-spark-tasks
            type: documented
            observedAt: 2026-08-29
        assessmentBasis: official-documentation
        confidence: high
        assessedAt: 2026-08-29
        humanVerificationDesired: false
  - harness: copilot-web
    versions:
      - track: current
        status: partial
        noteIds: [80]
        target:
          kind: hosted-observation
          revision: "Microsoft Copilot web personal-account Cowork and Notebooks documentation observed 2026-08-29"
          observedAt: 2026-08-29
        environmentProfile: hosted-default
        qualifiers:
          - type: plan
            value: "Cowork requires an eligible Microsoft 365 subscription; Notebooks require Microsoft 365 Personal, Family, or Premium and the applicable OneDrive service"
          - type: auth
            value: "personal Microsoft account"
          - type: runtime
            value: "hosted task or Notebook workspace backed by uploads, OneDrive, and connected cloud services; Cowork cannot directly access local-only files"
          - type: preview
            value: "Cowork for personal accounts is preview"
          - type: feature-flag
            value: "some documented Notebook capabilities are rolling out"
        evidence:
          - resourceId: microsoft-copilot-cowork-personal-preview-2026-08
            type: documented
            observedAt: 2026-08-29
          - resourceId: microsoft-copilot-notebook-references-2026-06
            type: documented
            observedAt: 2026-08-29
        assessmentBasis: official-documentation
        confidence: high
        assessedAt: 2026-08-29
        humanVerificationDesired: false
  - harness: chatgpt-desktop
    versions:
      - track: current
        status: yes
        noteIds: [79]
        target:
          kind: dated-documentation
          revision: "ChatGPT Desktop documentation reviewed 2026-08-29"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: plan
            value: "Desktop Work availability depends on the eligible paid plan and workspace permissions"
          - type: runtime
            value: "local-folder access is confined to the desktop app and user-granted files; local files and outputs stay on that computer unless explicitly moved or shared"
        evidence:
          - resourceId: openai-chatgpt-desktop-work-files
            type: documented
            observedAt: 2026-08-29
  - harness: chatgpt-web
    versions:
      - track: current
        status: yes
        noteIds: [77]
        target:
          kind: hosted-observation
          revision: "ChatGPT web documentation observed 2026-08-29"
          observedAt: 2026-08-29
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: "hosted project-source storage on ChatGPT web, not direct access to arbitrary files on the user's computer"
          - type: format
            value: "PDFs, spreadsheets, documents, images, and pasted text; uploaded sources can be previewed, downloaded, or deleted"
        evidence:
          - resourceId: openai-chatgpt-web-project-files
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
            value: "local-default uses the current checkout; CLI-launched orbs use a separate project working copy"
        evidence:
          - resourceId: amp-2026-08-workspace-files
            type: documented
            observedAt: 2026-08-29
          - resourceId: amp-2026-08-file-inventory
            type: documented
            observedAt: 2026-08-29
  - harness: goose
    versions:
      - track: current
        status: yes
        noteIds: [19]
        target:
          kind: release
          revision: Goose v1.48.0 release commit 25021517f12cab87c94bed0874fe7d28168dc264
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "local files accessible to the user running Goose; access is not confined to an isolated hosted workspace"
          - type: policy
            value: "the Developer extension is enabled by default and approval behavior depends on Goose permission mode"
          - type: policy
            value: "Autonomous mode can modify accessible files without per-action approval"
        evidence:
          - resourceId: goose-developer-v1-48
            type: documented
            observedAt: 2026-08-29
  - harness: jetbrains-ai
    versions:
      - track: current
        status: yes
        noteIds: [18]
        target:
          kind: dated-documentation
          revision: JetBrains AI Assistant 2026.2 Help observed 2026-08-29
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "scoped to AI Assistant Chat mode in the currently open JetBrains IDE project"
          - type: policy
            value: "Codebase Mode omits .gitignore and .aiignore paths; manually attaching a restricted file bypasses .aiignore"
          - type: runtime
            value: "large attached files or folders can be trimmed to fit the model context window"
          - type: policy
            value: "applying edits and creating files are explicit operator actions in Chat mode"
        evidence:
          - resourceId: jetbrains-ai-chat-mode
            type: documented
            observedAt: 2026-08-29
  - harness: claude-desktop
    versions:
      - track: current
        status: partial
        noteIds: [1]
        target:
          kind: dated-documentation
          revision: current Claude Desktop documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: separately installed extension and permissions required
        evidence:
          - resourceId: anthropic-desktop-files
            type: documented
            observedAt: 2026-08-28
  - harness: claude-cli
    versions:
      - track: current
        status: yes
        noteIds: [2]
        target:
          kind: dated-documentation
          revision: current Claude Code CLI documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers: []
        evidence:
          - resourceId: anthropic-cli-files
            type: documented
            observedAt: 2026-08-28
  - harness: cursor
    versions:
      - track: cursor-2026
        status: yes
        noteIds: [3]
        target:
          kind: dated-documentation
          revision: current Cursor documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers: []
        evidence:
          - resourceId: cursor-agent-files
            type: documented
            observedAt: 2026-08-28
  - harness: codex-cli
    versions:
      - track: current
        status: yes
        noteIds: [4]
        target:
          kind: dated-documentation
          revision: current Codex CLI documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers: []
        evidence:
          - resourceId: openai-codex-files
            type: documented
            observedAt: 2026-08-28
  - harness: gemini-cli
    versions:
      - track: current
        status: yes
        noteIds: [5]
        target:
          kind: dated-documentation
          revision: current Gemini CLI documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers: []
        evidence:
          - resourceId: gemini-files
            type: documented
            observedAt: 2026-08-28
  - harness: vscode-copilot
    versions:
      - track: current
        status: yes
        noteIds: [6]
        target:
          kind: dated-documentation
          revision: current VS Code documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers: []
        evidence:
          - resourceId: vscode-files
            type: documented
            observedAt: 2026-08-28
  - harness: copilot-cli
    versions:
      - track: current
        status: yes
        noteIds: [9]
        target:
          kind: dated-documentation
          revision: current GitHub Copilot CLI documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: access is scoped to the current repository or directory, and file writes require approval unless a matching permission is saved or pre-granted
        evidence:
          - resourceId: github-copilot-cli-files
            type: documented
            observedAt: 2026-08-28
  - harness: cline
    versions:
      - track: current
        status: yes
        noteIds: [10]
        target:
          kind: dated-documentation
          revision: current Cline documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: tool availability and approval behavior depend on settings and policy
        evidence:
          - resourceId: cline-tools-files
            type: documented
            observedAt: 2026-08-28
  - harness: continue
    versions:
      - track: current
        status: yes
        noteIds: [91]
        target:
          kind: dated-documentation
          revision: "Getting started with Continue Agent mode"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Make sure the selected model and provider support tools. Chat mode can accept supplied context but has no tools."
        evidence:
          - resourceId: review-contmode-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-conttools-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: opencode
    versions:
      - track: current
        status: yes
        noteIds: [12]
        target:
          kind: dated-documentation
          revision: current OpenCode documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: read and edit behavior can be allowed, approval-gated, or denied through permission rules
        evidence:
          - resourceId: opencode-tools-files
            type: documented
            observedAt: 2026-08-28
  - harness: zed-agent
    versions:
      - track: current
        status: yes
        noteIds: [90]
        target:
          kind: dated-documentation
          revision: "Tools for Zed Agent"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Check that the intended project is open in the editor. External agents may provide different tools."
        evidence:
          - resourceId: review-zedtools-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: aider
    versions:
      - track: current
        status: yes
        noteIds: [14]
        target:
          kind: dated-documentation
          revision: current Aider documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: files can be named explicitly, added during chat, or discovered from the repository; Aider recommends limiting explicitly added files
        evidence:
          - resourceId: aider-workspace-files
            type: documented
            observedAt: 2026-08-28
  - harness: warp
    versions:
      - track: current
        status: yes
        noteIds: [15]
        target:
          kind: dated-documentation
          revision: current Warp documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: the local Agent documents review and approval controls before actions execute
        evidence:
          - resourceId: warp-agent-files
            type: documented
            observedAt: 2026-08-28
  - harness: devin-web
    versions:
      - track: current
        status: yes
        noteIds: [16]
        target:
          kind: hosted-observation
          revision: 2026-08-28 Devin documentation observation
          observedAt: 2026-08-28
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: Devin edits repositories loaded into its hosted VS Code environment, not arbitrary local folders on the operator's computer
        evidence:
          - resourceId: devin-session-files
            type: documented
            observedAt: 2026-08-28
  - harness: replit-agent
    versions:
      - track: current
        status: yes
        noteIds: [17]
        target:
          kind: hosted-observation
          revision: 2026-08-28 Replit Agent documentation observation
          observedAt: 2026-08-28
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: Agent operates in a Replit-hosted project; local code must be imported from GitHub or uploaded before Agent can use it
        evidence:
          - resourceId: replit-project-editor-files
            type: documented
            observedAt: 2026-08-28
  - harness: openwork-desktop
    versions:
      - track: current
        status: yes
        noteIds: [7]
        target:
          kind: dated-documentation
          revision: current OpenWork architecture documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: access is limited by the selected workspace and OpenWork approval rules
        evidence:
          - resourceId: openwork-workspace-files
            type: documented
            observedAt: 2026-08-28
  - harness: grok-bot-desktop
    versions:
      - track: current
        status: partial
        noteIds: [8]
        target:
          kind: hosted-observation
          revision: 2026-08-28 Grok Bot desktop documentation observation
          observedAt: 2026-08-28
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: the documented workspace is a durable hosted `/workspace` shared across all Bots on one account, not an isolated user-selected local project
          - type: policy
            value: access to the operator's local files is separately controlled and requires local-computer permission
        evidence:
          - resourceId: xai-grok-bot-workspace
            type: documented
            observedAt: 2026-08-28
---

This row asks whether a product can directly read or change files inside a project workspace that the user selected or the product provisioned. It does not imply unrestricted access to the whole computer, cloud drives, or files outside the tool's permission boundary.

Local versus hosted storage, separately installed extensions, MCP-backed access, read-only behavior, and permission boundaries are recorded as qualifiers.
