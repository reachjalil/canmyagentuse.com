---
title: Claude Code
description: Check Claude Code in the terminal for MCP tools, project skills, subagents and permissions. See supported features, limits and setup sources.
slug: claude-cli
locale: en
seoTitle: Claude Code CLI support for MCP, skills and subagents
socialTitle: Claude Code in the terminal
socialDescription: Find the right skill directory, MCP connection type and child agent permissions for the claude command.
llmSummary: This profile covers the Claude Code terminal client. It keeps web chat, the desktop client and hosted sessions separate.
audience: Engineers setting up Claude Code in a terminal.
contentKind: harness
status: published
tags: [cli, claude, claude-code, terminal, anthropic]
updated: 2027-01-01
published: 2026-08-28
family: Claude
vendor: Anthropic
surface: cli
summary: Anthropic’s Claude Code CLI reads a project, edits files and runs commands from the terminal.
tracks: [current, preview]
order: 210
homepage: https://code.claude.com/docs/en/overview
---

This profile covers the [Claude Code terminal client](https://code.claude.com/docs/en/overview), launched with `claude`. For a browser chat, use [Claude on the web](/harnesses/claude-web). For the desktop app, see [Claude desktop](/harnesses/claude-desktop).

- **Connect a service.** Browse [Claude Code integrations](/claude-code-integrations) to see concrete tasks and the account or token each one requires.
- **Make a personal skill available in every local project.** Create `~/.claude/skills/<name>/SKILL.md`. Use `.claude/skills/` in the project for team instructions. The [skills guide](https://code.claude.com/docs/en/skills) describes how scope changes across environments.
- **Delegate a task.** Check [subagent MCP access](/features/subagent-mcp-access#cell-claude-cli-current) and [tool approvals](/features/human-approval#cell-claude-cli-current) before assuming a child can use the same tools as the parent.
