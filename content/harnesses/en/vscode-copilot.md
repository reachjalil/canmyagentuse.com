---
title: GitHub Copilot in VS Code
description: Find VS Code Copilot support for MCP tools, prompts, apps and skills. Compare native Copilot configuration with the older Local runtime.
slug: vscode-copilot
locale: en
seoTitle: VS Code Copilot MCP support, configuration and skills
socialTitle: GitHub Copilot in VS Code
socialDescription: Check which MCP settings Copilot uses and why older Local examples can behave differently.
llmSummary: The Copilot runtime in VS Code can call MCP tools. Its native MCP configuration, prompt UI and resource behavior differ from the deprecated Local runtime.
audience: Developers connecting services to GitHub Copilot inside Visual Studio Code.
contentKind: harness
status: published
tags: [desktop, copilot, copilot-chat, github, vscode, vs-code, visual-studio-code, mcp]
updated: 2027-01-01
published: 2026-08-28
family: Copilot
vendor: Microsoft
surface: desktop
summary: GitHub Copilot running inside Visual Studio Code. Check the active runtime before reusing an MCP setup.
tracks: [current, vscode-2026, preview]
order: 140
homepage: https://code.visualstudio.com/docs/agent-customization/mcp-servers
---

If a tool is missing, first check which runtime the session uses. [Microsoft’s MCP reference](https://code.visualstudio.com/docs/agents/reference/mcp-configuration) documents different files for native Copilot and the deprecated Local runtime.

- **Personal connection.** The usual Copilot user file is `~/.copilot/mcp-config.json`. A custom Copilot home or a remote environment can change that path.
- **Team connection.** Use `.mcp.json` in the workspace root for native Copilot. Install any command-based server on the host that actually runs the session.
- **Older guide.** Examples with `.vscode/mcp.json` may describe Local. Microsoft [announces its removal for February 2027](https://code.visualstudio.com/api/extension-guides/ai/mcp). The **VS Code 2026** track preserves the earlier MCP evidence to help with migrations.

A working [MCP tool](/features/mcp-tools#cell-vscode-copilot-current) does not by itself establish an [interactive app](/features/mcp-apps#cell-vscode-copilot-current), [prompt picker](/features/mcp-prompts#cell-vscode-copilot-current) or [resource browser](/features/mcp-resources#cell-vscode-copilot-current).
