---
title: Devin CLI
description: "Choose local or cloud execution in Devin CLI, find an MCP server or skill, and check which permissions apply to a background subagent."
slug: devin-cli
locale: en
seoTitle: "Devin CLI, local and cloud sessions, MCP servers and skills"
socialTitle: "Devin CLI tools and permissions"
socialDescription: "Choose local or cloud execution in Devin CLI, find an MCP server or skill, and check which permissions apply to a background subagent."
llmSummary: "Run Devin in a project on your computer or start a cloud session from the terminal. The choice determines which files and services it can reach."
audience: Developers working from the terminal or sharing a project with Devin Desktop.
contentKind: harness
status: published
tags: [cli, terminal, devin, coding, mcp, skills, subagents, cloud]
updated: 2027-01-02
published: 2027-01-02
family: Devin
vendor: Cognition
surface: cli
summary: "Run Devin in a project on your computer or start a cloud session from the terminal. The choice determines which files and services it can reach."
tracks: [current]
order: 257
homepage: https://docs.devin.ai/cli/index
---

## Should I run the task locally or in the cloud?

For a bug in an uncommitted file, open the project, start [Devin CLI](https://docs.devin.ai/cli/index) with `devin` and use `@` to select the file. Ask “Where does this function handle an empty input? Show the relevant lines before editing.” Use `/workspace` to check the active directories.

For a longer task in a repository you can access remotely, [start a hosted session](https://docs.devin.ai/cli/cloud) with `devin --cloud`. It runs on a separate machine and can continue after you close the terminal. Confirm the repository and branch first. Files that exist only on your laptop may be missing there.

## Why is a tool missing from my project?

[Devin’s MCP configuration](https://docs.devin.ai/cli/extensibility/mcp/configuration) defaults to a local override. A shared project uses `.devin/mcp_config.json`. Run `devin mcp list` to check what is configured. For a remote server that requires sign-in, use `devin mcp login` with its name.

A background [subagent](/features/subagent-approval-boundaries#cell-devin-cli-current) can use tools already approved for it. If a tool needs your permission, bring the task to the foreground to review it.

[Compare the CLI with Devin Desktop](/compare?a=devin-cli&b=windsurf), check [personal skills](/features/skill-user-scope#cell-devin-cli-current) or see [how to inspect a hosted session](/harnesses/devin-web).
