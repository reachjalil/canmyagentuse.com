---
title: Model fallback
description: "Compare automatic fallback in Claude Code and Warp with Gemini CLI prompts, VS Code model lists, and ChatGPT options after a usage limit."
slug: model-fallback
locale: en
seoTitle: "Which AI agents switch models after a failure?"
socialTitle: "Which AI agents switch models after a failure?"
socialDescription: "Compare automatic fallback in Claude Code and Warp with Gemini CLI prompts, VS Code model lists, and ChatGPT options after a usage limit."
llmSummary: "Warp can switch models during an outage. Claude Code supports an ordered list of alternatives. Some agents ask you to choose how to continue."
audience: Engineers who need predictable model behavior and reproducible runs.
contentKind: feature
status: published
tags: [models, routing, reliability, observability]
updated: 2027-01-02
published: 2026-08-28
category: models-context
summary: "Warp can switch models during an outage. Claude Code supports an ordered list of alternatives. Some agents ask you to choose how to continue."
specLabel: Common product term
aliases: [model failover, automatic model routing, fallback model]
parent: models-and-context
related: [model-selection, resumable-runs]
notes:
  - id: 4
    text: "Evidence checked 2026-08-28: Cursor documents that Auto detects degraded output performance and automatically switches models. This is Auto-routing behavior rather than fallback for an explicitly pinned model."
  - id: 90
    text: "OpenAI describes selecting another available model or waiting for a reset. For shared limits, a new Instant chat may work when the existing chat cannot continue. Neither route confirms an automatic retry on a different model."
  - id: 91
    text: "A custom agent can list models in order. VS Code picks the first available entry when the user selects the agent. This documents selection time only."
  - id: 92
    text: "A Google AI subscriber may continue a Gemini Apps conversation with Flash-Lite after reaching a limit. The help page does not promise an automatic switch for every request."
  - id: 93
    text: "Claude Code can try a sequence of models when the primary model is overloaded or unavailable. The order matters, and the alternatives must be available to the account."
  - id: 94
    text: "An outage or lack of capacity can move a Warp conversation to a predefined alternative. Warp switches back once the original selection is available again."
  - id: 95
    text: "AI Assistant checks available models for a feature. Some features include another list to try if the assigned choices are unavailable."
  - id: 96
    text: "Grok Bot controls model selection for each task. Its usage view does not identify the serving model. For an overloaded provider, the troubleshooting guide recommends waiting and resending the message."
  - id: 97
    text: "Gemini CLI starts fallback by default after errors such as an exhausted quota or a service failure. The normal flow asks the user to switch."
issues: []
resources:
  - title: Methodology
    href: /methodology
    kind: note
  - id: cursor-auto-model-switching
    title: Cursor — Models
    href: https://docs.cursor.com/advanced/models
    kind: docs
    publisher: Cursor
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Auto
  - id: review-oalimits23-2027-01
    title: "Choosing a model in ChatGPT"
    href: "https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt"
    kind: docs
    publisher: "OpenAI"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "What happens at a model or shared usage limit"
  - id: review-oaswitch23-2027-01
    title: "Bringing Chat and Work together in ChatGPT"
    href: "https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt"
    kind: docs
    publisher: "OpenAI"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Switching back to Instant and starting a new chat"
  - id: review-vsfallback23-2027-01
    title: "VS Code custom agent file reference"
    href: "https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference"
    kind: docs
    publisher: "Microsoft"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "The ordered alternatives for the model property"
  - id: review-gemapp23-2027-01
    title: "Gemini Apps usage limits"
    href: "https://support.google.com/gemini/answer/16275805?hl=en"
    kind: docs
    publisher: "Google"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Options for Google AI subscribers at a limit"
  - id: review-antfallback23-2027-01
    title: "Claude Code CLI reference"
    href: "https://code.claude.com/docs/en/cli-reference"
    kind: docs
    publisher: "Anthropic"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "The --fallback-model flag and fallbackModel setting"
  - id: review-wmodel23-2027-01
    title: "Warp agent model choice"
    href: "https://docs.warp.dev/agents/inference/model-choice/"
    kind: docs
    publisher: "Warp"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Model fallback and per-profile defaults"
  - id: review-jetfallback23-2027-01
    title: "AI Assistant model assignment"
    href: "https://www.jetbrains.com/help/ai-assistant/use-custom-models.html"
    kind: docs
    publisher: "JetBrains"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Feature-specific assigned and fallback lists"
  - id: review-grokchoice23-2027-01
    title: "Grok Bot frequently asked questions"
    href: "https://docs.grok.com/grok-bot/faq"
    kind: docs
    publisher: "SpaceXSI"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Model selection and what appears in usage views"
  - id: review-grokretry23-2027-01
    title: "Troubleshooting Grok Bot"
    href: "https://docs.grok.com/grok-bot/troubleshooting"
    kind: docs
    publisher: "SpaceXSI"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Overloaded providers and retrying a message"
  - id: review-gemfallback23-2027-01
    title: "Gemini CLI model routing"
    href: "https://geminicli.com/docs/cli/model-routing/"
    kind: docs
    publisher: "Google"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Failure, consent and exceptions for internal calls"
support:
  - harness: chatgpt-web
    versions:
      - track: current
        status: unknown
        noteIds: [90]
        target:
          kind: dated-documentation
          revision: "Choosing a model in ChatGPT"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: plan
            value: "Check the limit message. On Plus, Pro and eligible Business seats, Instant text chat can remain available after the shared allowance runs out."
        evidence:
          - resourceId: review-oalimits23-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-oaswitch23-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: chatgpt-desktop
    versions:
      - track: current
        status: unknown
        noteIds: [90]
        target:
          kind: dated-documentation
          revision: "Choosing a model in ChatGPT"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: plan
            value: "Check the limit message. On Plus, Pro and eligible Business seats, Instant text chat can remain available after the shared allowance runs out."
        evidence:
          - resourceId: review-oalimits23-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-oaswitch23-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: vscode-copilot
    versions:
      - track: current
        status: partial
        noteIds: [91]
        target:
          kind: dated-documentation
          revision: "VS Code custom agent file reference"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "An ordered model list covers initial availability. Retrying an interrupted response on another model remains unverified."
        evidence:
          - resourceId: review-vsfallback23-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: gemini-web
    versions:
      - track: current
        status: partial
        noteIds: [92]
        target:
          kind: dated-documentation
          revision: "Gemini Apps usage limits"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: plan
            value: "Applies to eligible Google AI subscriptions. The limit notice may also require a reset."
        evidence:
          - resourceId: review-gemapp23-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: warp
    versions:
      - track: current
        status: yes
        noteIds: [94]
        target:
          kind: dated-documentation
          revision: "Warp agent model choice"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Warp selects the alternative and returns to the original model after recovery. Auto selection is a separate setting."
        evidence:
          - resourceId: review-wmodel23-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: jetbrains-ai
    versions:
      - track: current
        status: partial
        noteIds: [95]
        target:
          kind: dated-documentation
          revision: "AI Assistant model assignment"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Availability depends on the feature and provider. If neither list contains an available model, the feature is unavailable."
        evidence:
          - resourceId: review-jetfallback23-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: claude-cli
    versions:
      - track: current
        status: yes
        noteIds: [93]
        target:
          kind: dated-documentation
          revision: "Claude Code CLI reference"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Use --fallback-model with a comma-separated list for one invocation or save the chain in fallbackModel."
        evidence:
          - resourceId: review-antfallback23-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: cursor
    versions:
      - track: cursor-2026
        status: yes
        noteIds: [4]
        target:
          kind: dated-documentation
          revision: current Cursor Models documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: automatic switching is documented for Auto when it detects degraded output performance, not for an explicitly pinned model
          - type: policy
            value: the operator must select Auto to delegate model selection and switching to Cursor
        evidence:
          - resourceId: cursor-auto-model-switching
            type: documented
            observedAt: 2026-08-28
  - harness: grok-bot-desktop
    versions:
      - track: current
        status: unknown
        noteIds: [96]
        target:
          kind: dated-documentation
          revision: "Grok Bot frequently asked questions"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: "The provider can vary between requests. Automatic recovery of the same request on another model is unconfirmed."
        evidence:
          - resourceId: review-grokchoice23-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-grokretry23-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: gemini-cli
    versions:
      - track: current
        status: yes
        noteIds: [97]
        target:
          kind: dated-documentation
          revision: "Gemini CLI model routing"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: "Model policy affects the prompt. Some internal calls, including classification and completion, have their own silent chain."
        evidence:
          - resourceId: review-gemfallback23-2027-01
            type: documented
            observedAt: 2027-01-02
---

## Which agents can keep working during an outage?

[Warp](https://docs.warp.dev/agents/inference/model-choice/) can switch to a predefined alternative when a model is unavailable and switch back when it recovers. In [Claude Code](https://code.claude.com/docs/en/cli-reference), pass `--fallback-model` with a comma-separated list of available models in the order you want them tried. Save the same choice in `fallbackModel` for later sessions.

[Gemini CLI](https://geminicli.com/docs/cli/model-routing/) usually asks before switching on a quota or service error. Certain internal requests have their own automatic rules. If you need a run to finish unattended, check whether it can continue without your reply.

## Will ChatGPT automatically retry on another model?

[OpenAI’s limit guidance](https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt) describes waiting or choosing an available model. Depending on the plan and limit, [starting a new Instant chat](https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt) can also work. We could not confirm an automatic retry of the same request across these cases.

A list of alternatives can also apply only when a task starts. [VS Code](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference) checks a custom agent’s model list when you select the agent. See [model selection](/features/model-selection) if you want control over that initial choice.
