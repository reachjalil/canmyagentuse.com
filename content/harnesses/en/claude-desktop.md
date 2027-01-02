---
title: Claude
description: "Use Claude Desktop with local files or a service on your machine. Compare desktop extensions with remote connectors and check which tools work in Cowork."
slug: claude-desktop
locale: en
seoTitle: "Claude Desktop extensions, local MCP and remote connectors"
socialTitle: "Claude (Desktop)"
socialDescription: "Use Claude Desktop with local files or a service on your machine. Compare desktop extensions with remote connectors and check which tools work in Cowork."
llmSummary: "Claude Desktop can install a local extension for tools that run on your computer. Remote connectors can also be available when you open Claude on the web."
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: harness
status: published
tags:
  - desktop
  - claude
updated: 2027-01-02
published: 2026-08-28
family: Claude
vendor: Anthropic
surface: desktop
summary: "Claude Desktop can install a local extension for tools that run on your computer. Remote connectors can also be available when you open Claude on the web."
tracks:
  - current
  - preview
order: 110
homepage: https://claude.ai
---

## Which connection should I choose?

- **A hosted service.** Check [Claude integrations](/claude-integrations) for a remote connector. Sign in with the account that can see the item you need.
- **A database on localhost or a desktop application.** A desktop extension runs on your machine. Verify its access to the specific local resource. See [local MCP transport](/features/mcp-stdio#cell-claude-desktop-current).
- **A plugin that includes a local MCP server.** Check the mode where you open the plugin. Anthropic describes local plugin tools in Cowork and Claude Code, with different availability in ordinary chat.

The [connector and extension guide](https://support.claude.com/en/articles/11725091-when-to-use-desktop-and-web-connectors) explains which connections follow you to other devices. [Compare Claude Desktop with Claude Code](/compare?a=claude-desktop&b=claude-cli).
