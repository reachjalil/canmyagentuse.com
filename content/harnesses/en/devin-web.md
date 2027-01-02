---
title: Devin
description: "See how to inspect a Devin session in the browser, review terminal output, check a change in the IDE and distinguish the hosted agent from Devin Desktop."
slug: devin-web
locale: en
seoTitle: "Devin web sessions, the browser, shell and code review"
socialTitle: "Devin (Web)"
socialDescription: "See how to inspect a Devin session in the browser, review terminal output, check a change in the IDE and distinguish the hosted agent from Devin Desktop."
llmSummary: "A hosted Devin session gives you a shell, an editor and a browser. Open the relevant view to check what the agent ran, changed or saw."
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: harness
status: published
tags:
  - web
  - devin
updated: 2027-01-02
published: 2026-08-28
family: Devin
vendor: Cognition
surface: web
summary: "A hosted Devin session gives you a shell, an editor and a browser. Open the relevant view to check what the agent ran, changed or saw."
tracks:
  - current
  - preview
order: 80
homepage: https://devin.ai
---

## How can I check Devin’s work?

For a reported UI fix, ask for the exact route and the command used to run the app. Open the session browser and reproduce the action. Check the shell for test output and the IDE for changes to files. Use the progress view to inspect individual actions.

The views belong to the hosted session. A service running on your laptop may need a different setup. Read [Devin’s session tools guide](https://docs.devin.ai/work-with-devin/devin-session-tools) and check [terminal access](/features/terminal#cell-devin-web-current).

For the editor formerly called Windsurf, see [Devin Desktop](/harnesses/windsurf). [Compare the two clients](/compare?a=devin-web&b=windsurf). You can also start a [hosted session from Devin CLI](/harnesses/devin-cli) and return to it after closing your terminal.

## How do I test an MCP connection?

Save the connection first. For Streamable HTTP or SSE choose **Test tools** in the server settings. For a command-based server use **Use MCP** to check it inside a session. The [MCP setup guide](https://docs.devin.ai/work-with-devin/mcp) also explains how personal and organization sign-ins differ.
