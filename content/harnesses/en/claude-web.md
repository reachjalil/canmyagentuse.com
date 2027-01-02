---
title: Claude
description: "Find out how Claude on the web connects to online services, when you need a remote MCP server, and what to use for a local file or database."
slug: claude-web
locale: en
seoTitle: "Claude web connectors, MCP tools and account access"
socialTitle: "Claude (Web)"
socialDescription: "Find out how Claude on the web connects to online services, when you need a remote MCP server, and what to use for a local file or database."
llmSummary: "Claude on the web uses remote connectors for services running online. For tools that need a local process or a file on your machine, check Claude Desktop or Claude Code."
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: harness
status: published
tags:
  - web
  - claude
updated: 2027-01-02
published: 2026-08-28
family: Claude
vendor: Anthropic
surface: web
summary: "Claude on the web uses remote connectors for services running online. For tools that need a local process or a file on your machine, check Claude Desktop or Claude Code."
tracks:
  - current
  - preview
order: 20
homepage: https://claude.ai
---

## Is the service online or on your computer?

If an app has a hosted connector, start with [Claude integrations](/claude-integrations). Connect the right account and ask Claude to find one known item. Check the linked result to confirm which workspace it used.

If the provider gives you an MCP URL, check [MCP tools in Claude on the web](/features/mcp-tools#cell-claude-web-current) for the plan requirements. A command that starts a process on your laptop needs a local client.

Anthropic’s [connector guide](https://support.claude.com/en/articles/11725091-when-to-use-desktop-and-web-connectors) explains the difference. [Compare Claude web and desktop](/compare?a=claude-web&b=claude-desktop) or see [Claude Code](/harnesses/claude-cli) for terminal work.

## Should I attach a PDF to a chat or a Project?

A [75 MB PDF](/features/upload-limits#file=pdf&size=75&unit=MB) is under Claude’s standard chat limit but exceeds the per-file limit for Project storage. Check the page count too, especially if you need Claude to read charts.
