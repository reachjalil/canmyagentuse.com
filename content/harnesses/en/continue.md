---
title: Continue
description: "Find the right mode for a code search, a small edit or a terminal command. Check which model and MCP settings Continue needs inside the editor."
slug: continue
locale: en
seoTitle: "Continue Chat, Plan and Agent modes for MCP tools"
socialTitle: "Continue Chat, Plan and Agent modes for MCP tools"
socialDescription: "Find the right mode for a code search, a small edit or a terminal command. Check which model and MCP settings Continue needs inside the editor."
llmSummary: "Continue offers conversation in Chat, read-only tools in Plan and editing, terminal and MCP tools in Agent mode."
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: harness
status: published
tags:
  - desktop
  - continue
updated: 2027-01-02
published: 2026-08-28
family: Continue
vendor: Continue
surface: desktop
summary: "Continue offers conversation in Chat, read-only tools in Plan and editing, terminal and MCP tools in Agent mode."
tracks:
  - current
  - preview
order: 170
homepage: https://continue.dev
---

## Why can’t Continue use my MCP server?

Choose **Agent** below the chat input. Chat has no tools. Plan can read and search code, while [Continue’s MCP setup](https://docs.continue.dev/customize/deep-dives/mcp) requires Agent mode. If the selector shows “Not Supported,” check that the model and provider [support tool calls](https://docs.continue.dev/ide-extensions/agent/quick-start).

Look under `.continue/mcpServers/` in the workspace. Match the configuration to the service. A local command uses `stdio`. A modern remote endpoint uses `streamable-http`. An older endpoint may need `sse`. Compare [MCP tool support](/features/mcp-tools#cell-continue-current).

## Can I review changes before running anything?

Use Plan for “Find where the invoice total is calculated.” For a small change, highlight the block and start [Edit](https://docs.continue.dev/ide-extensions/edit/quick-start) with Cmd+I on Mac or Ctrl+I on Windows and Linux.

For a task that needs the terminal, use Agent mode and inspect the [tool policy](https://docs.continue.dev/ide-extensions/agent/how-it-works). A tool set to Automatic can run without a confirmation prompt.
