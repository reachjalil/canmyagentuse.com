---
title: Grok Build Terminal UI
description: Find Grok Build CLI settings for MCP servers and skills, check inherited Cursor configuration and compare terminal support with the desktop editor.
slug: grok-build-tui
locale: en
seoTitle: Grok Build CLI and Terminal UI MCP, skills and plugin support
socialTitle: Grok Build Terminal UI compatibility
socialDescription: Check what the grok command loads from a project, your home directory or an existing Cursor configuration.
llmSummary: Grok Build Terminal UI is the grok command. It configures MCP through config.toml or grok mcp add, and can import Cursor settings. The desktop Agents Window and cursor-agent are distinct.
audience: Developers bringing an existing project or tool server into the terminal.
contentKind: harness
status: published
tags: [cli, grok, grok-build, terminal, tui, mcp, skills]
updated: 2027-01-01
published: 2027-01-01
family: Grok Build
vendor: SpaceXSI
surface: cli
summary: The grok terminal client, with its own configuration and skill discovery.
tracks:
  - current
order: 255
homepage: https://docs.grok.com/build/cli/reference
---

Use this column for the `grok` command. The [desktop Agents Window](/harnesses/cursor), legacy `cursor-agent` command and [Grok Bot](/harnesses/grok-bot-desktop) run in different environments.

**Find a missing tool.** Run `grok mcp list` to see configured servers, `grok inspect` to identify their source and `grok mcp doctor` to check connectivity. The [Terminal UI MCP guide](https://docs.grok.com/build/features/mcp-servers) describes the precedence of project `.grok/config.toml`, personal `~/.grok/config.toml` and imported `.cursor/mcp.json` settings. A project server replaces a personal server with the same name.

**Find a missing skill.** Open `/skills`. The [terminal](https://docs.grok.com/build/features/skills-plugins-marketplaces) searches `.grok/skills/` in the project and `~/.grok/skills/` in your home directory. To use one personal installation in both the desktop and terminal, see the [shared skill directory](/features/skill-user-scope).

**Check the exact claim.** Calling tools, connecting over a particular protocol revision and rendering an [interactive MCP App](/features/mcp-apps) are separate capabilities. The desktop support table alone cannot establish terminal behavior.
