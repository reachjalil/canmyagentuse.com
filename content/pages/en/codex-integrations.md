---
title: Codex integrations
slug: codex-integrations
locale: en
seoTitle: Codex integrations for GitHub, Linear and Google Workspace
description: Review a GitHub pull request, triage Linear issues or use Google Workspace with Codex. Compare repository setup, plugin access and the official gwscli route.
socialTitle: What can Codex do with your apps?
socialDescription: Check which jobs run through a plugin, a connected repository or a command in your terminal. Each example names the setup it needs.
llmSummary: Documented Codex tasks, account setup, permission limits and suggested prompts with primary sources. Examples are scoped to the named client. Absent apps are unreviewed.
audience: People choosing apps for Codex and developers setting up agent access.
contentKind: page
status: published
tags: [codex, integrations, prompts, setup]
updated: 2027-01-01
published: 2027-01-01
canonicalPath: /codex-integrations
previewImageAlt: Codex integrations and setup guide from Can My Agent Use.
summary: Check which jobs run through a plugin, a connected repository or a command in your terminal. Each example names the setup it needs.
---

## Where should I install a Codex plugin?

Use the plugin browser in the desktop app or enter `/plugins` in Codex CLI, then start a new session after installation. Check the selected environment and marketplace. [OpenAI’s plugin guide](https://learn.chatgpt.com/docs/plugins) lists the supported surfaces.

## When is a plugin unnecessary?

For [Google Workspace](https://developers.google.com/workspace/guides/workspace-cli), Codex can run the official `gwscli` on a machine where you have configured and authorized it. The Google examples below cover that terminal workflow. A [GitHub pull request review](/products/github#codex) uses repository settings and happens on GitHub. The two routes need different access.
