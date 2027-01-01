---
title: Can My Agent Use plugin for ChatGPT and Codex
description: Search Can My Agent Use from your agent with a public MCP server and an installable plugin that returns evidence, requirements, and review dates.
slug: plugin
locale: en
seoTitle: ChatGPT and Codex compatibility plugin | Can My Agent Use
socialTitle: Ask your agent what it can use
socialDescription: Search services and agent capabilities with sources, dates, and exact compatibility requirements.
llmSummary: Connect to https://canmyagentuse.com/mcp over Streamable HTTP without authentication. Tools are search_catalog, get_record, check_compatibility, compare_products and search_registry. Download the plugin at /plugins/can-my-agent-use.zip.
audience: People connecting an agent to the compatibility catalog.
contentKind: page
status: published
tags:
  - agents
  - mcp
  - plugin
updated: 2027-01-01
published: 2026-09-05
summary: Evidence-backed compatibility lookup inside your agent.
---

## Get the plugin

The Can My Agent Use plugin returns dated sources, permissions and examples from the public catalog. [Try a live example](/plugin#try) before installing.

[Download the Can My Agent Use plugin](/plugins/can-my-agent-use.zip)

Version 1.2.0 uses the portable Agent Plugins format. The ZIP is intended for import where supported and for directory review. For older clients, use the [Codex compatibility ZIP](/plugins/can-my-agent-use-codex.zip). For other agents with remote MCP support, add **https://canmyagentuse.com/mcp** as a Streamable HTTP server. No account or API key is required. A downloadable release does not imply a listing in an agent provider's curated directory.

[Watch the silent walkthrough](/research/can-my-agent-use-1-2-demo.mp4) of the live MCP server, permission checks and comparison view. The recording shows the public demo. Your client may present results differently.

## Use it in ChatGPT

If your workspace allows custom MCP connections, add the HTTPS endpoint above with no authentication. Confirm that the five tools listed below appear, then ask “Compare connecting Notion and GitHub to an agent.” If custom connections are disabled, workspace policy or plan access may apply. See [OpenAI’s testing guide](https://developers.openai.com/plugins/deploy/connect-chatgpt).

## Connect an MCP client

Use your agent's remote MCP settings. Clients that accept an `mcpServers` JSON configuration can use:

```json
{
  "mcpServers": {
    "can-my-agent-use": {
      "type": "http",
      "url": "https://canmyagentuse.com/mcp"
    }
  }
}
```

Client configuration formats vary. Select Streamable HTTP when your client asks for a transport. The endpoint is intended for MCP clients; opening it as a normal browser page returns a method message.

## Try asking

- “Can Codex CLI use MCP Apps? Show me the evidence and limitations.”
- “Which services have an MCP integration? Explain how to connect them.”
- “Compare MCP support in Claude Code and Codex CLI.”
- “Can an agent sign up for this service, purchase a plan, and do useful work?”

## What the tools return

**Search catalog** finds services, features, exact web/desktop/CLI harnesses, and specifications. Results include canonical record links and support pagination. Filter by ChatGPT, Claude, Codex or Claude Code to find a documented example for a specific client. Keep searches short and omit private details.

**Compare products** shows two to four apps for a single action or connection type. In a compatible MCP Apps client, expand the dated sources and switch between connection methods. Text clients receive the same findings. You can also [compare apps on the website](/compare-apps).

**Get record** reads the full record, including source links, narrative guidance, requirements, and dates. Product records separate signup, connection, purchase, and useful work.

**Check compatibility** looks up one specific capability on an exact agent surface and release track. It preserves qualifications, evidence classes, confidence when recorded, and unknown results. Broad capability families require checking the relevant child capabilities.

**Search registry** finds names in our [MCP Registry snapshot](/mcp-registry). These unreviewed listings can help you find a project. They provide no evidence of its safety, publisher affiliation or compatibility.

## Evidence and privacy

These are published research records. A documentation review does not mean a transaction was tested. The plugin does not inspect your agent's installed tools, sign into your services, or establish permissions in your account. An unknown result means evidence is insufficient.

Queries are sent to Can My Agent Use. Send service names and compatibility questions; omit passwords, tokens, and private account details. The MCP handler does not persist query bodies. See our [privacy policy](/privacy) and [methodology](/methodology).

The public [JSON API](/api/v1/) and [Markdown index](/llms.txt) remain available for clients that do not use MCP.


## Support

If tools are missing, check that the URL ends in `/mcp`, select Streamable HTTP, and refresh the tool list. A browser tab uses GET, while an MCP client sends POST requests. If a name is ambiguous, search for the product first and use the exact result.

[Report a plugin problem](/report) under **Other catalog issue**. Include the client, tool name and a short public example. Keep tokens and private conversation text out of the report. You can also [open a public GitHub issue](https://github.com/reachjalil/canmyagentuse.com/issues). See the [terms of use](/terms).
