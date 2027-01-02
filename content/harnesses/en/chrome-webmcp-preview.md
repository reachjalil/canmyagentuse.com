---
title: Chrome WebMCP origin trial
description: "Test WebMCP in Chrome with an HTML form or JavaScript, inspect what an agent can discover, and check how cancellation works from Chrome 153."
slug: chrome-webmcp-preview
locale: en
seoTitle: "Chrome WebMCP preview setup and tool discovery"
socialTitle: "Chrome WebMCP preview setup and tool discovery"
socialDescription: "Test WebMCP in Chrome with an HTML form or JavaScript, inspect what an agent can discover, and check how cancellation works from Chrome 153."
llmSummary: "Chrome’s experimental WebMCP preview lets a website expose actions in the current page using annotated forms or JavaScript."
audience: Engineers evaluating browser-mediated website tools.
contentKind: harness
status: published
tags: [desktop, chrome, webmcp, preview]
updated: 2027-01-02
published: 2026-08-28
family: Chrome
vendor: Google
surface: desktop
summary: "Chrome’s experimental WebMCP preview lets a website expose actions in the current page using annotated forms or JavaScript."
tracks: [current]
order: 145
homepage: "https://developer.chrome.com/docs/ai/webmcp"
targetKind: release
execution: local
defaultEnvironmentProfile: preview-enabled
---

## How can I try WebMCP on a page?

For local development, follow [Chrome’s testing instructions](https://developer.chrome.com/docs/ai/webmcp) for the `enable-webmcp-testing` flag. Chrome also documents an origin trial from version 149. Check availability in the browser and on the specific origin before relying on it.

Start with a harmless search form. Add `toolname` and `tooldescription` to the [form](https://developer.chrome.com/docs/ai/webmcp/declarative-api), load the page and inspect its tools in DevTools. A browser agent must visit the page to discover them. A JavaScript application can [register a callback](/features/webmcp-imperative-tools#cell-chrome-webmcp-preview-current) instead.

## What happens if the page removes a tool?

Removing either form attribute unregisters the tool. For a JavaScript tool, aborting the registration removes it from discovery. From Chrome 153 an existing call can finish independently. [Execution cancellation](/features/webmcp-cancellation) uses its own signal.

For a service that exposes a remote MCP URL, check [MCP client support](/features/mcp-tools). That connection has a different setup from a page offering tools through WebMCP.
