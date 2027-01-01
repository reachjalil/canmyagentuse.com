---
title: Grok Build (formerly Cursor)
description: Compare Grok Build desktop support for MCP tools, interactive apps, skills and subagents. Find the right config after the Cursor rename.
slug: cursor
locale: en
seoTitle: Grok Build desktop (Cursor) MCP, skills and plugin support
socialTitle: Grok Build desktop compatibility
socialDescription: Find the desktop config files, supported MCP transports and differences from the Grok Build terminal.
llmSummary: The Grok Build Agents Window succeeds Cursor desktop. It reads mcp.json and supports MCP Apps. The cursor-2026 track preserves pre-rename Cursor assessments.
audience: Developers migrating from Cursor or choosing between the editor and terminal.
contentKind: harness
status: published
tags: [desktop, cursor, grok, grok-build, agents-window, mcp, skills]
updated: 2027-01-01
published: 2026-08-28
family: Grok Build
vendor: SpaceXSI
surface: desktop
summary: The Grok Build desktop editor and Agents Window, formerly Cursor.
tracks:
  - current
  - cursor-2026
  - preview
order: 120
homepage: https://docs.grok.com/build/agents-window/help/getting-started/install
---

[Cursor became Grok Build desktop](https://forum.cursor.com/t/cursor-is-now-grok-build/179623/1). The editor still uses several `.cursor` paths. Start with the window you actually use.

- **Connect a tool.** In the Agents Window, open Customize or configure `.cursor/mcp.json`. The [MCP guide](https://docs.grok.com/build/agents-window/mcp) lists local stdio, SSE and Streamable HTTP. The desktop can also display [interactive MCP Apps](/features/mcp-apps).
- **Install a skill.** Put a project skill in `.cursor/skills/` or `.agents/skills/`. To share a personal skill with the [Terminal UI](/harnesses/grok-build-tui), use `~/.agents/skills/`. The [skill search paths](https://docs.grok.com/build/agents-window/skills) differ for local and hosted work.
- **Delegate work.** Local [subagents inherit MCP tools](/features/subagent-mcp-access). A cloud child uses the team's configured servers, so a local-only server can disappear when you delegate.

This page keeps the stable `cursor` address. **Current** means Grok Build desktop. **Cursor 2026** preserves earlier assessments under the old product name. Unknown means the current evidence is incomplete.
