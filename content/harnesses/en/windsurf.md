---
title: "Devin Desktop (formerly Windsurf)"
description: "Find MCP servers and skills after the Windsurf update. See what changed for Cascade and when to use Ask, Plan or Code in Devin Desktop."
slug: windsurf
locale: en
seoTitle: "Devin Desktop after Windsurf, Local modes, MCP and skills"
socialTitle: "Devin Desktop (formerly Windsurf)"
socialDescription: "Find MCP servers and skills after the Windsurf update. See what changed for Cascade and when to use Ask, Plan or Code in Devin Desktop."
llmSummary: "Devin Local works on your computer in Devin Desktop, formerly Windsurf. Use Ask to explore, Plan to review a proposal or Code to make edits."
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: harness
status: published
tags:
  - desktop
  - windsurf
  - devin
  - devin-local
  - cascade
  - skills
  - mcp
updated: 2027-01-02
published: 2026-08-28
family: Devin Desktop
vendor: Cognition
surface: desktop
summary: "Devin Local works on your computer in Devin Desktop, formerly Windsurf. Use Ask to explore, Plan to review a proposal or Code to make edits."
tracks:
  - current
  - windsurf-2026
  - preview
order: 150
homepage: https://devin.ai/desktop
---

## What happened to Windsurf and Cascade?

[Windsurf became Devin Desktop](https://devin.ai/desktop). Cognition says [Cascade is now a legacy agent](https://docs.devin.ai/desktop/cascade) and the app no longer opens its conversations. New local sessions use Devin Local when it is available. Select **Devin Desktop 2026** in the history for earlier behavior.

## How do I try a change without editing files?

Start in **Ask** and request “Trace where the sign-in button gets its label. List the files you inspected.” Choose **Plan** to review a proposal first. **Code** can apply edits in the workspace automatically. See [what each mode allows](https://docs.devin.ai/desktop/devin-local/modes).

## Where are my tools and skills?

- Open the Agents window, then **Customize → MCPs**. **This computer** shows what the local agent loaded. **Available** shows registry entries you can install. Check the project, account and [server transport](/features/mcp-streamable-http#cell-windsurf-current).
- Put a project skill in `.devin/skills/<name>/SKILL.md`. The [customization guide](https://docs.devin.ai/desktop/devin-local/customizations) also lists older `.windsurf/skills/` folders. To use one skill across projects, check the [user-level path](/features/skill-user-scope#cell-windsurf-current).
- If the agent is missing entirely, check the [workspace and team settings](https://docs.devin.ai/desktop/devin-local/overview). A workspace in Restricted Mode disables the agent.

[Compare Desktop and CLI](/compare?a=windsurf&b=devin-cli) or open [Devin in the cloud](/harnesses/devin-web).
