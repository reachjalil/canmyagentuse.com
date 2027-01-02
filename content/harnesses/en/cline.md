---
title: Cline
description: "Use Plan to explore code, choose which actions need approval in Act, and check why Cline might load a personal skill before your project copy."
slug: cline
locale: en
seoTitle: "Cline Plan vs Act, tool approvals and skill locations"
socialTitle: "Cline Plan vs Act, tool approvals and skill locations"
socialDescription: "Use Plan to explore code, choose which actions need approval in Act, and check why Cline might load a personal skill before your project copy."
llmSummary: "Cline can inspect a project in Plan mode. Switch to Act to edit files or run commands, with approvals set separately for each action type."
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: harness
status: published
tags:
  - desktop
  - cline
updated: 2027-01-02
published: 2026-08-28
family: Cline
vendor: Cline
surface: desktop
summary: "Cline can inspect a project in Plan mode. Switch to Act to edit files or run commands, with approvals set separately for each action type."
tracks:
  - current
  - preview
order: 180
homepage: https://cline.bot
---

## Can Cline investigate a bug without editing files?

Start in [Plan mode](https://docs.cline.bot/core-workflows/plan-and-act). Ask “Find the function that parses the date and show which tests cover it.” Cline can read and search the workspace in this mode. Switch to Act for the change.

Before proceeding, check [Auto Approve](https://docs.cline.bot/features/auto-approve). File reads, edits and terminal commands have separate settings. For example, you can allow project reads and keep approval for edits. Compare [approval behavior](/features/human-approval#cell-cline-current) in other clients.

## Why did the wrong skill run?

In the chat box, type `/` and look for the enabled skill by name. [Cline’s skill guide](https://docs.cline.bot/customization/skills) recommends `.cline/skills/` in the project. If a global skill has the same name, Cline uses the global version first.

On macOS or Linux, check `~/.cline/skills/` for a duplicate. Give the project version a distinct name if you need both. See [project skill locations](/features/skill-project-scope) for shared repositories.
