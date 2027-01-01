---
title: Gemini CLI
description: "Check authentication, project skills, MCP servers and file access in Gemini CLI after the change to individual Google sign-in."
slug: gemini-cli
locale: en
seoTitle: "Gemini CLI access, MCP servers and project skills"
socialTitle: "Can I still use Gemini CLI?"
socialDescription: "Check the supported authentication routes and where a project skill belongs before following an older Gemini CLI tutorial."
llmSummary: "Gemini CLI runs in a terminal. Google ended Gemini Code Assist consumer access through the CLI in June 2026. The CLI documentation covers Gemini API key and Vertex AI configurations."
audience: "Developers checking access and tools for Gemini CLI."
contentKind: harness
status: published
tags: [cli, gemini, mcp, skills]
updated: 2027-01-01
published: 2026-08-28
family: Gemini
vendor: Google
surface: cli
summary: "Gemini CLI can use files, shell commands, skills and MCP tools. Check your authentication route first, especially if an older guide starts with a personal Google sign-in."
tracks: [current, preview]
order: 250
homepage: https://geminicli.com/docs/get-started/authentication/
---

## Why did my old login stop working?

[Google’s change notice](https://developers.google.com/gemini-code-assist/docs/deprecations/code-assist-individuals?hl=en) dates the end of Gemini Code Assist consumer requests through Gemini CLI to June 18, 2026. It covers the individual tier, Google AI Pro and Google AI Ultra. Managed subscriptions follow a separate schedule.

Check the [authentication guide](https://geminicli.com/docs/get-started/authentication/) for Gemini API key and Vertex AI options. Confirm the project, access and billing settings with the account owner before switching.

## Can a teammate reuse my skill?

For a trusted repository, [Gemini CLI](https://geminicli.com/docs/cli/skills/) recognizes `.gemini/skills/` and `.agents/skills/`. A [project skill](/features/skill-project-scope#cell-gemini-cli-current) travels with the repository. A [personal skill](/features/skill-user-scope#cell-gemini-cli-current) stays with your user profile.

For connections inside a hosted chat, see [Gemini on the web](/harnesses/gemini-web).
