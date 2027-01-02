---
title: Local models
description: Run against a model hosted on the operator's machine.
slug: local-models
locale: en
seoTitle: "Local models — Can My Agent Use"
socialTitle: Local models
socialDescription: Compare connections to locally hosted models.
llmSummary: Local model support lets a product use a model hosted on the operator's machine. Model servers, formats, authentication, and feature limitations are qualifiers.
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: feature
status: published
tags:
  - runtime
updated: 2027-01-02
published: 2026-08-28
category: models-context
summary: Run against a model hosted on the operator's machine.
specLabel: Common product term
aliases: [self-hosted model, local inference, on-device model]
parent: models-and-context
related: [model-selection]
highlight: false
notes:
  - id: 88
    text: "Evidence checked 2026-09-03: Goose CLI supports locally hosted models through its Ollama provider, which defaults to http://localhost:11434 when no host is supplied."
  - id: 1
    text: Product cells without reviewed public evidence remain unknown; a configurable remote API endpoint alone is not treated as proof of on-device inference.
  - id: 2
    text: "Evidence checked 2026-08-28: VS Code documents BYOK support for fully offline local models such as Ollama and an experimental setting that enables BYOK models in Agent Host sessions."
  - id: 4
    text: "Evidence checked 2026-08-28: aider documents connecting directly to a local Ollama endpoint and selecting local models from the CLI."
  - id: 6
    text: "Evidence checked 2026-08-28: OpenCode documents local Ollama discovery and explicit configuration for Ollama, vLLM, and other locally hosted OpenAI-compatible servers."
  - id: 50
    text: "Evidence checked 2026-08-29: JetBrains AI Assistant 2026.2 connects to local models through Ollama, LM Studio, and OpenAI-compatible endpoints and permits assigning them to supported AI features."
  - id: 90
    text: "The built-in Zed Agent can use local models provided by Ollama or LM Studio."
  - id: 91
    text: "Cline’s VS Code extension can use a local runtime such as Ollama or LM Studio. It can recommend a model based on hardware."
  - id: 92
    text: "A local Ollama server can supply models for the Continue extension."
issues: []
resources:
  - title: Methodology
    href: /methodology
    kind: note
  - title: Ollama — Quickstart
    href: https://docs.ollama.com/quickstart
    kind: docs
    publisher: Ollama
    reviewedAt: 2026-08-28
  - id: microsoft-vscode-local-language-models
    title: Microsoft — AI language models in VS Code
    href: https://code.visualstudio.com/docs/agent-customization/language-models
    kind: docs
    publisher: Microsoft
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Bring your own language model key and local Ollama models
  - id: aider-local-ollama-models
    title: aider — Ollama
    href: https://aider.chat/docs/llms/ollama.html
    kind: docs
    publisher: aider
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Local Ollama endpoint and model selection
  - id: opencode-local-models
    title: OpenCode — Models
    href: https://opencode.ai/v2/docs/models
    kind: docs
    publisher: OpenCode
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Local models
  - id: jetbrains-ai-custom-models
    title: JetBrains AI Assistant — Use third-party and local models
    href: https://www.jetbrains.com/help/ai-assistant/use-custom-models.html
    kind: docs
    publisher: JetBrains
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: Connect a third-party or local provider; assign models to features
  - id: goose-ollama-docs
    title: "Goose — Configure LLM Provider"
    href: "https://goose-docs.ai/docs/getting-started/providers/"
    kind: docs
    publisher: "Agentic AI Foundation"
    evidenceType: documented
    reviewedAt: 2026-09-03
    locator: "Ollama (Local open source models); endpoint defaults to localhost:11434"
  - id: review-zedlocal-2027-01
    title: "Local models in Zed"
    href: "https://zed.dev/docs/ai/use-a-local-model"
    kind: docs
    publisher: "Zed"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Ollama, LM Studio and separate agent configuration"
  - id: review-clinelocal-2027-01
    title: "Using a local model in Cline"
    href: "https://docs.cline.bot/running-models-locally/overview"
    kind: docs
    publisher: "Cline"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Local model settings in VS Code"
  - id: review-contlocal-2027-01
    title: "Use Ollama with Continue"
    href: "https://docs.continue.dev/guides/ollama-guide"
    kind: docs
    publisher: "Continue"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Local model selection and configuration"
support:
  - harness: goose
    versions:
      - track: current
        status: yes
        noteIds: [88]
        target:
          kind: dated-documentation
          revision: "2026-09-03 Goose provider documentation observation"
          observedAt: 2026-09-03
          url: "https://goose-docs.ai/docs/getting-started/providers/"
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Ollama local-model provider defaults to localhost:11434 when no host is supplied"
        evidence:
          - resourceId: goose-ollama-docs
            type: documented
            observedAt: 2026-09-03
  - harness: zed-agent
    versions:
      - track: current
        status: yes
        noteIds: [90]
        target:
          kind: dated-documentation
          revision: "Local models in Zed"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "External agents need their own configuration. Verify that the selected model supports the tools your task uses."
        evidence:
          - resourceId: review-zedlocal-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: jetbrains-ai
    versions:
      - track: current
        status: yes
        noteIds: [50]
        target:
          kind: dated-documentation
          revision: JetBrains AI Assistant 2026.2 Help observed 2026-08-29
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: local provider and model must be installed, running, and assigned to a supported AI feature
        evidence:
          - resourceId: jetbrains-ai-custom-models
            type: documented
            observedAt: 2026-08-29
  - harness: vscode-copilot
    versions:
      - track: current
        status: yes
        stage: experimental
        noteIds: [2]
        target:
          kind: dated-documentation
          revision: current VS Code language-model documentation
          observedAt: 2026-08-28
        environmentProfile: preview-enabled
        qualifiers:
          - type: experimental
            value: using BYOK models in Agent Host sessions requires chat.agentHost.byokModels.enabled and an Agent Host restart
          - type: runtime
            value: local Ollama use now requires the official Ollama extension; some VS Code features such as semantic search and embeddings can still require a GitHub account or external service
        evidence:
          - resourceId: microsoft-vscode-local-language-models
            type: documented
            observedAt: 2026-08-28
  - harness: continue
    versions:
      - track: current
        status: yes
        noteIds: [92]
        target:
          kind: dated-documentation
          revision: "Use Ollama with Continue"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "The available model and its capabilities depend on the local installation. Check tool support separately when using Agent mode."
        evidence:
          - resourceId: review-contlocal-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: aider
    versions:
      - track: current
        status: yes
        noteIds: [4]
        target:
          kind: dated-documentation
          revision: current aider Ollama documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: weaker local models may fail aider's code-edit protocol; the documented default endpoint is the operator's local Ollama server
        evidence:
          - resourceId: aider-local-ollama-models
            type: documented
            observedAt: 2026-08-28
  - harness: cline
    versions:
      - track: current
        status: yes
        noteIds: [91]
        target:
          kind: dated-documentation
          revision: "Using a local model in Cline"
          observedAt: 2027-01-02
        environmentProfile: air-gapped
        qualifiers:
          - type: runtime
            value: "In the VS Code extension, open Settings → Local Models. Local availability depends on the installed runtime and hardware."
        evidence:
          - resourceId: review-clinelocal-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: opencode
    versions:
      - track: current
        status: yes
        noteIds: [6]
        target:
          kind: dated-documentation
          revision: current OpenCode local-model documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: OpenCode can discover local Ollama models and configure local Ollama, vLLM, or OpenAI-compatible servers; declared capabilities and limits must match the actual model
        evidence:
          - resourceId: opencode-local-models
            type: documented
            observedAt: 2026-08-28
---

This row asks whether the exact harness can send model requests to an operator-controlled local inference runtime. A cloud model with a desktop client is not a local model, and a configurable remote API base URL does not prove on-device execution.

Evidence should identify the supported runtimes or protocols, model-discovery behavior, tool-calling and multimodal constraints, authentication, and whether any prompts, telemetry, or embeddings still leave the device.

The matrix below lists published **web**, **desktop**, and **CLI** surfaces. Unreviewed cells remain **unknown** until a dated note and public source support a more specific status.

Use the Markdown and JSON twins if you are an agent reading this site.
