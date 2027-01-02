---
title: Warp
description: "Connect a local or remote MCP server in Warp, check which profile controls approval, and find out why a project server disappeared after a restart."
slug: warp
locale: en
seoTitle: "Warp MCP setup, approval prompts and model fallback"
socialTitle: "Warp MCP setup, approval prompts and model fallback"
socialDescription: "Connect a local or remote MCP server in Warp, check which profile controls approval, and find out why a project server disappeared after a restart."
llmSummary: "Warp can run a local MCP command or connect to a server URL. Project servers need to be enabled again when Warp restarts."
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: harness
status: published
tags:
  - desktop
  - warp
updated: 2027-01-02
published: 2026-08-28
family: Warp
vendor: Warp
surface: desktop
summary: "Warp can run a local MCP command or connect to a server URL. Project servers need to be enabled again when Warp restarts."
tracks:
  - current
  - preview
order: 200
homepage: https://www.warp.dev
---

## Why did my MCP server disappear after a restart?

Go to **Settings → Agents → MCP servers**. Warp asks you to enable project servers individually each session. If a server worked yesterday, check its toggle before repeating sign-in. [Warp’s setup guide](https://docs.warp.dev/agents/capabilities/mcp/) also covers importing configurations from other clients.

For a local server, choose the command option and supply the publisher’s executable and arguments. For a hosted one, use its [Streamable HTTP](/features/mcp-streamable-http#cell-warp-current) or [SSE](/features/mcp-legacy-sse#cell-warp-current) endpoint. Try a read first, such as “List the three most recent issues in this project.”

## Why does Warp still ask before running a command?

Check the active profile in **Settings → Agents → Profiles**. A matching command denylist rule prompts even with automatic approval enabled. [MCP server permissions](https://docs.warp.dev/agents/capabilities/agent-profiles-permissions/) have separate controls. Check the specific server before changing the whole profile.

If a response comes from a different model, check [how Warp handles an outage](/features/model-fallback#cell-warp-current). Warp can temporarily switch models and return to your selection when service recovers.
