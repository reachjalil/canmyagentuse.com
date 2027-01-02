---
title: Copilot CLI
description: "Use /mcp, add a local or remote server, choose a skill folder, and check when Copilot CLI will ask permission before it runs a tool."
slug: copilot-cli
locale: en
seoTitle: "GitHub Copilot CLI setup for MCP servers and skills"
socialTitle: "GitHub Copilot CLI setup for MCP servers and skills"
socialDescription: "Use /mcp, add a local or remote server, choose a skill folder, and check when Copilot CLI will ask permission before it runs a tool."
llmSummary: "Copilot CLI includes a GitHub MCP server. Use /mcp add for other servers and save reusable instructions in a project or personal skill."
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: harness
status: published
tags:
  - cli
  - copilot
updated: 2027-01-02
published: 2026-08-28
family: Copilot
vendor: Microsoft
surface: cli
summary: "Copilot CLI includes a GitHub MCP server. Use /mcp add for other servers and save reusable instructions in a project or personal skill."
tracks:
  - current
  - preview
order: 280
homepage: https://docs.github.com/en/copilot/how-tos/copilot-cli
---

## Do I need to install GitHub’s MCP server?

Copilot CLI includes it. In an interactive session, type `/mcp` to see what is available, then try “List the open issues in this repository with the bug label.” Repository access still depends on the signed-in account.

For another service, enter `/mcp add`. Choose **STDIO** for a local command, **HTTP** for a Streamable HTTP endpoint or **SSE** for a legacy server. An organization can restrict the available choices. [GitHub’s setup guide](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers) explains the options. Check [approval rules](/features/human-approval#cell-copilot-cli-current) before granting access to a tool that can make changes.

## Where should I put a skill?

For a shared test procedure, create `.github/skills/run-checks/SKILL.md` in the repository. For a personal procedure across repositories, use `~/.copilot/skills/run-checks/SKILL.md`. [GitHub lists the other supported folders](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills).

If a long test log starts crowding out the conversation, use `/context` to see usage and [review what compaction does](/features/models-and-context) before continuing.
