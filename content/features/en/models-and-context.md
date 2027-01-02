---
title: Models and context
description: "Check context usage, understand why a short chat can fill a model’s window, and compare automatic and manual compaction in coding agents."
slug: models-and-context
locale: en
seoTitle: "How much context is left in my AI coding agent?"
socialTitle: "How much context is left in my AI coding agent?"
socialDescription: "Check context usage, understand why a short chat can fill a model’s window, and compare automatic and manual compaction in coding agents."
llmSummary: "Messages, instructions, tool definitions and results all use context. Some agents can show remaining space and summarize earlier work."
audience: Engineers comparing the model and context envelope of agent harnesses.
contentKind: feature
status: published
tags: [models, context, tokens, caching]
updated: 2027-01-02
published: 2026-08-28
category: models-context
summary: "Messages, instructions, tool definitions and results all use context. Some agents can show remaining space and summarize earlier work."
specLabel: Catalog grouping
aliases: [model controls, context management, token budget, context length]
capabilityKind: family
highlight: true
resources:
  - title: Methodology
    href: /methodology
    kind: note
support: []
---

## Why is a short chat already near its limit?

A single test run can return thousands of lines. Those lines, earlier tool calls, instructions and tool definitions can all count toward the model’s input. In [Copilot CLI](https://docs.github.com/en/copilot/concepts/prompting-and-context/context-management), run `/context` before and after a large tool call to see what changed.

Compare [context window size](/features/context-window) with [usage visibility](/features/context-usage-visibility). A published limit tells you how much can fit. A usage view helps you decide whether another file will fit right now.

## What should I save before compacting a session?

Write down the task, key decisions, paths to changed files and the exact test that still fails. Ask the agent to keep those details in its summary and put durable project rules in the repository.

Copilot CLI can compact automatically or on demand with `/compact`. [Claude Code](https://code.claude.com/docs/en/how-claude-code-works) also summarizes long conversations and warns that early details may be lost. Compare [manual controls](/features/context-compaction-controls) and [automatic compaction](/features/automatic-context-compaction) separately.
