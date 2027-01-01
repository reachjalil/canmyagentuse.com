---
title: "Slack vs Microsoft Teams"
slug: "slack-vs-microsoft-teams"
locale: "en"
seoTitle: "Slack vs Microsoft Teams for AI chat summaries and MCP"
description: "Compare Slack and Teams for thread summaries. Check Slack app scopes, Microsoft Graph chat permissions and when to use Work IQ in Copilot Studio."
socialTitle: "Slack vs Microsoft Teams for AI chat summaries and MCP"
socialDescription: "Compare Slack and Teams for thread summaries. Check Slack app scopes, Microsoft Graph chat permissions and when to use Work IQ in Copilot Studio."
llmSummary: "To summarize a Slack thread, connect an approved app with the right history access. For Teams work or school chats, check Microsoft Graph permissions or the Work IQ connection in Copilot Studio."
audience: "People choosing apps for a specific agent task."
contentKind: "page"
status: "published"
tags: ["comparison","integrations","slack","microsoft-teams"]
updated: 2027-01-01
published: 2027-01-01
canonicalPath: "/slack-vs-microsoft-teams"
previewImageAlt: "Slack vs Microsoft Teams with agent access and permission details."
summary: "To summarize a Slack thread, connect an approved app with the right history access. For Teams work or school chats, check Microsoft Graph permissions or the Work IQ connection in Copilot Studio."
compareApps: ["slack","microsoft-teams"]
---

## Can the agent read the conversation I can see?

For Slack, give it a thread link and check which user and workspace are connected. [Slack’s MCP server](https://docs.slack.dev/ai/slack-mcp-server/) distinguishes searching, reading and sending. A [channel history request](https://docs.slack.dev/reference/methods/conversations.history) needs a scope appropriate to that conversation. A channel name alone can point to the wrong workspace.

For Teams, distinguish [listing a chat](https://learn.microsoft.com/en-us/graph/api/chat-list?view=graph-rest-1.0) from [reading its messages](https://learn.microsoft.com/en-us/graph/api/chat-list-messages?view=graph-rest-1.0). With delegated Microsoft Graph access, Chat.ReadBasic can identify the chat. Message bodies need a permission such as Chat.Read. The covered APIs require work or school accounts.

## Which connection should I set up?

For Codex CLI or Claude Code, follow [Slack’s client instructions](https://docs.slack.dev/ai/slack-mcp-server/connect-to-harnesses/). In new Copilot Studio agents using the Microsoft Copilot harness, use [Work IQ](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/add-work-iq) for Teams. Microsoft keeps the older Teams-specific MCP tools for compatibility.

Test with one discussion and ask for the decision, who made it and a message link. Keep the answer in the conversation until someone checks it.
