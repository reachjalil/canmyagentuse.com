---
title: JetBrains AI
description: "Connect an MCP server in JetBrains AI Assistant, inspect available tools, and choose whether a skill applies in one project or across the IDE."
slug: jetbrains-ai
locale: en
seoTitle: "JetBrains AI Assistant MCP setup and agent skills"
socialTitle: "JetBrains AI Assistant MCP setup and agent skills"
socialDescription: "Connect an MCP server in JetBrains AI Assistant, inspect available tools, and choose whether a skill applies in one project or across the IDE."
llmSummary: "JetBrains AI Assistant can connect local and remote MCP servers. The selected coding agent determines which skills and instruction files it can use."
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: harness
status: published
tags:
  - desktop
  - jetbrains-ai
updated: 2027-01-02
published: 2026-08-28
family: JetBrains AI
vendor: JetBrains
surface: desktop
summary: "JetBrains AI Assistant can connect local and remote MCP servers. The selected coding agent determines which skills and instruction files it can use."
tracks:
  - current
  - preview
order: 190
homepage: https://www.jetbrains.com/ai/
---

## How do I check which MCP tools are available?

Go to **Settings → Tools → AI Assistant → Model Context Protocol**. Add the configuration, click **Apply**, then open the icon in the **Status** column to inspect the tools. Use **Level** to choose the current project or a global connection.

In chat, type `/` to find a command. [JetBrains’ MCP guide](https://www.jetbrains.com/help/ai-assistant/mcp.html) covers a local process, Streamable HTTP and legacy SSE. Compare [MCP clients](/features/mcp-tools#cell-jetbrains-ai-current) if the same server behaves differently in another editor.

## Why is a skill missing when I switch agents?

[JetBrains lists Claude Agent and Codex](https://www.jetbrains.com/help/ai-assistant/agent-skills.html) for skill support. Check that the skill is enabled, then look at its installation level. A Project installation uses `.agents/skills/`. Agent-specific installations can use `.codex/skills/` or `.claude/skills/`.

For a rule that should apply in AI Assistant chat, use [project rules](https://www.jetbrains.com/help/ai-assistant/configure-project-rules.html) under `.aiassistant/rules/`. For a coding agent, check [which instruction file it reads](/features/agents-md#cell-jetbrains-ai-current).
