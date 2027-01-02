---
title: Replit Agent
description: "See how Replit Agent creates and tests an app, when to authorize an MCP server, and how to choose a build mode for your workspace."
slug: replit-agent
locale: en
seoTitle: "Replit Agent builds, test runs and MCP connections"
socialTitle: "Replit Agent (Web)"
socialDescription: "See how Replit Agent creates and tests an app, when to authorize an MCP server, and how to choose a build mode for your workspace."
llmSummary: "Replit Agent can create and test a project from a prompt. To use an external service, connect it in the project and check the account it can access."
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: harness
status: published
tags:
  - web
  - replit
updated: 2027-01-02
published: 2026-08-28
family: Replit
vendor: Replit
surface: web
summary: "Replit Agent can create and test a project from a prompt. To use an external service, connect it in the project and check the account it can access."
tracks:
  - current
  - preview
order: 90
homepage: https://replit.com
---

## Can Replit Agent work with a service I already use?

Start with a small task such as “Build a read-only view of the last five project updates.” Check the [Replit MCP catalog](https://docs.replit.com/features/mcp/overview) for the service. Choose **Add to Replit**, then complete the authorization in the Project Editor.

For a service outside the catalog, check **Integrations** for the [custom server option](https://docs.replit.com/build/connect-via-mcp). A workspace administrator may need to enable it. Choose whether each member signs in individually or the workspace shares an account.

Before asking for a full build, verify one item against the source. A successful connection establishes access to the tools included by that server. Check write access separately.

Replit’s [Agent overview](https://docs.replit.com/features/agent/overview) separates building and testing from publishing. [Build mode choices](https://docs.replit.com/features/agent/agent-modes) vary with the workspace and plan. See the [MCP tools review](/features/mcp-tools#cell-replit-agent-current).
