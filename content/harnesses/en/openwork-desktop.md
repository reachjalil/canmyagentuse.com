---
title: OpenWork Desktop
description: "See which tabs OpenWork Desktop can control, add an MCP server to a workspace, and check how managed connections and sign-in work."
slug: openwork-desktop
locale: en
seoTitle: "OpenWork Desktop browser access and MCP setup"
socialTitle: "OpenWork Desktop browser access and MCP setup"
socialDescription: "See which tabs OpenWork Desktop can control, add an MCP server to a workspace, and check how managed connections and sign-in work."
llmSummary: "OpenWork Desktop can use its own session tabs and connect to workspace MCP servers. Organization permissions can limit both."
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: harness
status: published
tags:
  - desktop
  - openwork
updated: 2027-01-02
published: 2026-08-28
family: OpenWork
vendor: OpenWork
surface: desktop
summary: "OpenWork Desktop can use its own session tabs and connect to workspace MCP servers. Organization permissions can limit both."
tracks:
  - current
order: 130
homepage: https://openworklabs.com
targetKind: release
execution: local
defaultEnvironmentProfile: local-default
---

## Can OpenWork use my existing Chrome tabs?

OpenWork Browser has its own tabs for each conversation. Your regular Chrome profile and other conversations’ tabs stay separate. Check **Settings → Library → OpenWork Browser**, then ask it to open a public page and find a heading. Sign in directly on the page if a task needs an account.

Within the allowed tabs, a session can click, type, read pages and use website tools such as WebMCP. [OpenWork’s browser guide](https://openworklabs.com/docs/start-here/do-work-with-it/control-the-browser) explains what a session can do without another prompt. Compare [browser access across agents](/features/browser-automation#cell-openwork-desktop-current).

## How do I connect a tool to just one workspace?

In **Settings → Library**, expand **Advanced settings**, then choose **Add workspace MCP**. Enter the app name and server URL. If it needs sign-in, expand **OAuth on this device** before adding the app. This [workspace setup](https://openworklabs.com/docs/start-here/connect-your-stack/add-an-mcp-server) expects dynamic client registration. An organization can also [assign a managed connector to a team](https://openworklabs.com/connect).

OpenWork is this site’s [founding sponsor](/sponsors). We apply the same evidence criteria to its entries as to other products.
