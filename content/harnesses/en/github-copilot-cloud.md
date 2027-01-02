---
title: "GitHub Copilot cloud agent"
description: "Check what GitHub’s cloud agent can do in a repository, how MCP and skill support differ by environment, and where to review its pull request."
slug: github-copilot-cloud
locale: en
seoTitle: "GitHub Copilot cloud agent, MCP tools and pull requests"
socialTitle: "GitHub Copilot cloud agent, MCP tools and pull requests"
socialDescription: "Check what GitHub’s cloud agent can do in a repository, how MCP and skill support differ by environment, and where to review its pull request."
llmSummary: "GitHub Copilot can work on a repository in the cloud while you are away. Check the selected environment before relying on a connector, a personal skill or a project setup script."
audience: "Developers handing a repository task to a GitHub-hosted session."
contentKind: harness
status: published
tags: ["web","coding","copilot","github","cloud","repository","coding-agent","pull-requests"]
published: 2027-01-02
updated: 2027-01-02
family: "GitHub Copilot"
vendor: "GitHub"
surface: web
summary: "GitHub Copilot can work on a repository in the cloud while you are away. Check the selected environment before relying on a connector, a personal skill or a project setup script."
tracks: [current, preview]
order: 44
homepage: https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-on-github
---

## Can I hand off a GitHub issue?

Choose an accessible repository and start a [cloud session on GitHub.com](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-on-github). Give it a small issue and a checkable outcome. For example, “Add a test for the empty state, fix the missing label, and list the tests you ran.” Review the resulting diff and test output before merging.

## What follows me into a cloud session?

- **Connected services.** [GitHub-verified connectors](https://docs.github.com/en/copilot/concepts/customizations/mcp) can work in cloud sandboxes. A session running on GitHub Actions has different limits.
- **Repository tools.** [Repository MCP settings](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/configure-mcp-servers) let the cloud agent call selected tools. Server-provided prompts and resources are unavailable on this route. Review the tool list before assigning a task.
- **Instructions and skills.** Keep shared instructions in [AGENTS.md](/features/agents-md#cell-github-copilot-cloud-current) or the repository’s Copilot instruction files. Check [personal skills](/features/skill-user-scope#cell-github-copilot-cloud-current) if a workflow works locally and disappears after delegation.
- **Usage.** [Cloud sandbox compute](https://docs.github.com/en/copilot/get-started/whats-changing-with-copilot-in-the-cloud) and model credits have separate budgets.

[Compare cloud and CLI](/compare?a=github-copilot-cloud&b=copilot-cli) or open [Copilot in VS Code](/harnesses/vscode-copilot).
