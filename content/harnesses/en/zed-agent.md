---
title: Zed Agent
description: "Check a server’s status in Zed, load a skill with @skill, and find out which project instructions take priority over AGENTS.md."
slug: zed-agent
locale: en
seoTitle: "Zed Agent setup for MCP servers, skills and instructions"
socialTitle: "Zed Agent setup for MCP servers, skills and instructions"
socialDescription: "Check a server’s status in Zed, load a skill with @skill, and find out which project instructions take priority over AGENTS.md."
llmSummary: "Zed Agent can connect to local and remote MCP servers and load skills from the project or your home directory. External agents have their own settings."
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: harness
status: published
tags:
  - desktop
  - zed
updated: 2027-01-02
published: 2026-08-28
family: Zed
vendor: Zed
surface: desktop
summary: "Zed Agent can connect to local and remote MCP servers and load skills from the project or your home directory. External agents have their own settings."
tracks:
  - current
  - preview
order: 160
homepage: https://zed.dev
---

## Why is a connected tool missing in Zed?

Choose **Zed Agent** in a new thread. In **Settings → AI → MCP Servers**, look for the “Server is active” indicator. Check that your agent profile includes the tool. Try a simple request that names the service, such as “Use GitHub to list open issues for this repository.”

[Zed reloads the tool list](https://zed.dev/docs/ai/mcp) when the server sends a change notification. If you selected an [external agent](https://zed.dev/docs/ai/external-agents), check that agent’s configuration as well.

## Why did Zed ignore my skill or AGENTS.md?

Type `@skill` in the message editor to choose a [skill](https://zed.dev/docs/ai/skills) directly. Check `.agents/skills/` for a project skill and `~/.agents/skills/` for a personal one.

For ongoing instructions, check [Zed’s file order](https://zed.dev/docs/ai/instructions). Zed uses the first matching project file. An earlier `.rules` file can take priority over `AGENTS.md`. Compare [instruction file support](/features/agents-md#cell-zed-agent-current) across editors.
