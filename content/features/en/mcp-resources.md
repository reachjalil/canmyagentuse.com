---
title: MCP resources
description: "Read MCP resources as live context. Compatibility evidence is published only after review."
slug: mcp-resources
locale: en
seoTitle: "MCP resources — Can My Agent Use"
socialTitle: MCP resources
socialDescription: "Read MCP resources as live context. Unreviewed cells remain unknown."
llmSummary: "MCP resources: Read MCP resources as live context. Unreviewed harness cells remain unknown until dated public evidence exists."
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: feature
status: published
tags:
  - interfaces
updated: 2027-01-02
published: 2026-08-28
category: interfaces
summary: Read MCP resources as live context.
specLabel: MCP 2026-07-28
specification:
  id: mcp
  revision: "2026-07-28"
  maturity: published
  role: host or client reading server resources
  authority: MCP project / AAIF ecosystem
  canonicalUrl: https://modelcontextprotocol.io/specification/2026-07-28/server/resources
aliases: [resources/list, resources/read, MCP context resources]
parent: mcp
related: [mcp-tools, mcp-prompts]
highlight: false
notes:
  - id: 87
    text: "GitHub Copilot cloud agent · Reviewed 2027-01-02. GitHub explicitly limits the cloud agent’s MCP support to tools. The client cannot consume MCP resources through this integration."
  - id: 86
    text: "VS Code Copilot · Reviewed 2027-01-01. Copilot can read resources used by MCP Apps. Native servers may be absent from the editor’s resource browser."
  - id: 85
    text: "Grok Build desktop · Reviewed 2027-01-01. The desktop support table includes reading and referencing MCP resources."
  - id: 84
    text: "Evidence checked 2026-08-31: Chrome explicitly describes WebMCP as omitting server-side MCP concepts such as resources, so the origin-trial browser surface is not an MCP resources client."
  - id: 83
    text: "Evidence checked 2026-08-29: exhaustive stable-source review establishes that Aider v0.86.0 does not implement MCP resources/list, resources/read, or resource templates."
  - id: 81
    text: "Evidence checked 2026-08-29: OpenWork Desktop reads MCP resources for Cloud discovery and its adopted client implements paginated resource listing, reading, and template listing, but the managed loopback gateway exposes only tools and no general resource picker is documented."
  - id: 9
    text: "Evidence checked 2026-08-29: current desktop documentation explicitly lists MCP resources for legacy Cascade, while the default Devin Local MCP documentation does not establish resource listing or reading."
  - id: 8
    text: "Evidence checked 2026-08-29: Amp's 2026-08-19 MCP announcement explicitly says MCP Resources are not supported across the announced Amp MCP surfaces, including the TUI."
  - id: 1
    text: "Evidence checked 2026-08-28: Claude Code lists and reads MCP resources, exposes them through `@` mentions, and fetches referenced resources into conversation context."
  - id: 2
    text: "Evidence checked 2026-08-28: Microsoft's VS Code MCP developer guide states that VS Code implements MCP tools, prompts, and resources; the end-user skill is scoped to GitHub Copilot's local VS Code agent surface."
  - id: 3
    text: "Evidence checked 2026-08-28: Gemini CLI fetches `resources/list`, exposes resource URIs through `@` completion, calls `resources/read`, and injects the result into conversation context."
  - id: 4
    text: "Evidence checked 2026-08-28: Cursor's protocol capability table explicitly lists MCP Resources as supported structured data sources that can be read and referenced."
  - id: 5
    text: "Evidence checked 2026-08-28: Cline's pinned desktop client requests `resources/list` and displays resource metadata, but the reviewed MCP client surface does not read resource contents into agent context."
  - id: 6
    text: "Evidence checked 2026-08-28: Continue's pinned desktop client lists resources, reads a selected resource, and injects text contents through its MCP context provider; non-text contents are rejected and resource-template support is experimental."
  - id: 7
    text: "Evidence checked 2026-08-28: Zed's current MCP documentation explicitly limits supported server features to Tools and Prompts, so MCP Resources are not supported on the reviewed Zed Agent path."
  - id: 10
    text: "Evidence checked 2026-08-29: goose CLI v1.48.0 implements paginated `resources/list` and URI-based `resources/read` and exposes them when the connected server declares resources."
  - id: 51
    text: "Evidence checked 2026-08-29: OpenCode v1.18.25 pages through resources and resource templates from connected servers and reads a selected resource URI."
  - id: 52
    text: "Evidence checked 2026-08-29: Warp's local MCP client lists available server resources and current release notes explicitly document MCP resource reads respecting autonomy settings."
issues: []
resources:
  - id: review-gccconfig-2027-01
    title: "GitHub — Configure MCP servers for Copilot cloud agent"
    href: "https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/configure-mcp-servers"
    kind: docs
    publisher: "GitHub"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Tool access, limitations and required keys for local and remote servers"
  - id: review-vs-2027-01
    title: "Microsoft — Copilot MCP capability table"
    href: "https://code.visualstudio.com/api/extension-guides/ai/mcp"
    kind: docs
    publisher: "Microsoft"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Native configuration and supported protocol capabilities"
  - id: grok-build-d-mcp
    title: "Grok Build — Desktop MCP"
    href: https://docs.grok.com/build/agents-window/mcp
    kind: docs
    publisher: "SpaceXSI"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "How it works, protocol support, available tools and approvals"
  - id: chrome-webmcp-compare-mcp-resources
    title: "Google Chrome — When to use WebMCP and MCP"
    href: https://developer.chrome.com/docs/ai/webmcp/compare-mcp
    kind: docs
    publisher: Google Chrome
    evidenceType: documented
    reviewedAt: 2026-08-31
    locator: "WebMCP is for frontend — omitted server-side resources"
  - id: aider-v0860-production-tree
    title: "Aider v0.86.0 — complete production package"
    href: "https://github.com/Aider-AI/aider/tree/a4be6ccd87ebaa59b361f3f028d116ce1761b626/aider"
    kind: docs
    publisher: Aider-AI
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "complete aider package at the stable release commit"
  - id: aider-v0860-args-source
    title: "Aider v0.86.0 — complete CLI argument parser"
    href: "https://github.com/Aider-AI/aider/blob/a4be6ccd87ebaa59b361f3f028d116ce1761b626/aider/args.py"
    kind: docs
    publisher: Aider-AI
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "complete get_parser option declarations"
  - id: aider-v0860-commands-source
    title: "Aider v0.86.0 — complete in-chat command implementation"
    href: "https://github.com/Aider-AI/aider/blob/a4be6ccd87ebaa59b361f3f028d116ce1761b626/aider/commands.py"
    kind: docs
    publisher: Aider-AI
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "complete command implementation"
  - id: aider-v0860-dependencies
    title: "Aider v0.86.0 — stable runtime dependencies"
    href: "https://github.com/Aider-AI/aider/blob/a4be6ccd87ebaa59b361f3f028d116ce1761b626/requirements.txt"
    kind: docs
    publisher: Aider-AI
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "complete stable runtime dependency manifest"
  - id: openwork-v01839-resource-reader
    title: "OpenWork v0.18.39 — MCP discovery resource reader"
    href: "https://github.com/different-ai/openwork/blob/63625a4be566256370eebb84ad91b020a0f6cf06/apps/server/src/connect-mcp-transport.ts#L48-L89"
    kind: docs
    publisher: OpenWork
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "readMcpResourceText initialization and resources/read flow, lines 48–89"
  - id: openwork-v01839-resource-client
    title: "OpenWork v0.18.39 — MCP resource client methods"
    href: "https://github.com/different-ai/openwork/blob/63625a4be566256370eebb84ad91b020a0f6cf06/packages/enterprise-mcp-client/src/enterprise-mcp-client.ts#L669-L710"
    kind: docs
    publisher: OpenWork
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "listResources, readResource, and listResourceTemplates, lines 669–710"
  - id: anthropic-claude-code-mcp
    title: Anthropic — Connect Claude Code to tools via MCP
    href: https://code.claude.com/docs/en/mcp
    kind: docs
    publisher: Anthropic
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Use MCP resources
  - id: vscode-mcp-developer-guide
    title: Visual Studio Code — MCP developer guide
    href: https://code.visualstudio.com/api/extension-guides/ai/mcp
    kind: docs
    publisher: Microsoft
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: MCP implementation overview
  - id: google-gemini-cli-mcp-docs
    title: Google — MCP servers with Gemini CLI
    href: https://geminicli.com/docs/tools/mcp-server/
    kind: docs
    publisher: Google
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Working with MCP resources
  - id: cursor-mcp-docs
    title: Cursor — Model Context Protocol
    href: https://prod.cursor.com/docs/mcp
    kind: docs
    publisher: Cursor
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Protocol and extension support — Resources
  - id: cline-mcp-client-source
    title: Cline source — MCP desktop client at 27350f2
    href: https://github.com/cline/cline/blob/27350f243c2a31c97b4e38fa700e009a2f61adae/apps/vscode/src/services/mcp/McpHub.ts
    kind: docs
    publisher: Cline
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: fetchResourcesList and fetchServerCapabilities
  - id: continue-mcp-client-source
    title: Continue source — MCP desktop client at 5522c6f
    href: https://github.com/continuedev/continue/blob/5522c6f44ca0ac3528b37244818fbfa39b5af470/core/context/mcp/MCPConnection.ts
    kind: docs
    publisher: Continue
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: listResources and getResource
  - id: continue-mcp-context-source
    title: Continue source — MCP context provider at 5522c6f
    href: https://github.com/continuedev/continue/blob/5522c6f44ca0ac3528b37244818fbfa39b5af470/core/context/providers/MCPContextProvider.ts
    kind: docs
    publisher: Continue
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: resource read and text-content conversion
  - id: zed-mcp-docs
    title: Zed — Model Context Protocol
    href: https://zed.dev/docs/ai/mcp
    kind: docs
    publisher: Zed Industries
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Supported Features
  - id: amp-mcp-unsupported-primitives
    title: Amp — MCP in Orbs
    href: https://ampcode.com/news/mcp-in-orbs
    kind: docs
    publisher: Amp
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "MCP support across surfaces and explicitly unsupported primitives"
  - id: cognition-desktop-cascade-mcp
    title: Cognition — Model Context Protocol for Cascade
    href: https://docs.devin.ai/desktop/cascade/mcp
    kind: docs
    publisher: Cognition
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "General Information and legacy Cascade applicability"
  - id: cognition-desktop-local-mcp
    title: Cognition — MCP Overview
    href: https://docs.devin.ai/cli/extensibility/mcp/overview
    kind: docs
    publisher: Cognition
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Default Devin Local MCP feature description"
  - id: goose-v1-48-mcp-client-source
    title: goose v1.48.0 — MCP client implementation
    href: https://github.com/aaif-goose/goose/blob/25021517f12cab87c94bed0874fe7d28168dc264/crates/goose/src/agents/mcp_client.rs
    kind: docs
    publisher: Agentic AI Foundation
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "resources/list and resources/read, lines 806-865"
  - id: opencode-v1-18-25-mcp-resources
    title: "OpenCode v1.18.25 — MCP client implementation"
    href: https://github.com/anomalyco/opencode/blob/cb7d8b2f5e44876ef98b661dc10590c915af3a9f/packages/opencode/src/mcp/index.ts#L690-L788
    kind: docs
    publisher: "OpenCode"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "MCP.resources; MCP.resourceTemplates; MCP.readResource"
  - id: warp-mcp
    title: "Warp — Model Context Protocol"
    href: https://docs.warp.dev/agents/capabilities/mcp/
    kind: docs
    publisher: "Warp"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Managing MCP servers; available tools and resources"
  - id: warp-changelog-2026-mcp-resources
    title: "Warp — Changelog 2026"
    href: https://docs.warp.dev/changelog/2026/
    kind: docs
    publisher: "Warp"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "2026.03.25 resource reads respect autonomy settings"
support:
  - harness: github-copilot-cloud
    versions:
      - track: current
        status: no
        noteIds: [87]
        target:
          kind: dated-documentation
          revision: "Configure MCP servers for Copilot cloud agent"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: host-role
            value: "A tool that returns a file is a different operation from reading an MCP resource."
        evidence:
          - resourceId: review-gccconfig-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: chrome-webmcp-preview
    versions:
      - track: current
        status: no
        stage: experimental
        noteIds: [84]
        target:
          kind: dated-documentation
          revision: Chrome 153 WebMCP origin-trial documentation
          observedAt: 2026-08-31
        environmentProfile: preview-enabled
        qualifiers:
          - type: origin-trial
            value: WebMCP is an experimental Chrome origin trial from Chrome 149; local development requires the enable-webmcp-testing flag
          - type: protocol-revision
            value: Chrome explicitly says WebMCP omits MCP resources rather than implementing resources/list or resources/read
        evidence:
          - resourceId: chrome-webmcp-compare-mcp-resources
            type: documented
            observedAt: 2026-08-31
  - harness: aider
    versions:
      - track: current
        status: no
        noteIds: [83]
        target:
          kind: release
          revision: "Aider v0.86.0, tag commit a4be6ccd87ebaa59b361f3f028d116ce1761b626"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "claim is limited to native Aider CLI v0.86.0; community MCP wrappers, external programs invoked through /run, AiderDesk, and unreleased proposals do not count"
          - type: host-role
            value: "no MCP resource client or server primitive"
        evidence:
          - resourceId: aider-v0860-production-tree
            type: documented
            observedAt: 2026-08-29
          - resourceId: aider-v0860-args-source
            type: documented
            observedAt: 2026-08-29
          - resourceId: aider-v0860-commands-source
            type: documented
            observedAt: 2026-08-29
          - resourceId: aider-v0860-dependencies
            type: documented
            observedAt: 2026-08-29
  - harness: openwork-desktop
    versions:
      - track: current
        status: partial
        noteIds: [81]
        target:
          kind: release
          revision: "OpenWork Desktop v0.18.39, commit 63625a4be566256370eebb84ad91b020a0f6cf06"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: "known Desktop use is discovery and catalog reads from the openwork-cloud connection; the managed engine gateway advertises tools only"
          - type: format
            value: "resource text by URI; the adopted client implements bounded paginated resource and template catalogs"
        evidence:
          - resourceId: openwork-v01839-resource-reader
            type: documented
            observedAt: 2026-08-29
          - resourceId: openwork-v01839-resource-client
            type: documented
            observedAt: 2026-08-29
  - harness: warp
    versions:
      - track: current
        status: yes
        noteIds: [52]
        target:
          kind: dated-documentation
          revision: "current Warp documentation, last updated through 2026-08-27"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "local Warp app Agent"
          - type: policy
            value: "MCP resource reads are subject to Warp autonomy and approval settings"
        evidence:
          - resourceId: warp-mcp
            type: documented
            observedAt: 2026-08-29
          - resourceId: warp-changelog-2026-mcp-resources
            type: documented
            observedAt: 2026-08-29
  - harness: opencode
    versions:
      - track: current
        status: yes
        noteIds: [51]
        target:
          kind: release
          revision: "OpenCode v1.18.25, tag commit cb7d8b2f5e44876ef98b661dc10590c915af3a9f"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: format
            value: "resources and resource templates are paginated"
          - type: host-role
            value: "reads are scoped to a connected MCP client and URI"
        evidence:
          - resourceId: opencode-v1-18-25-mcp-resources
            type: documented
            observedAt: 2026-08-29
  - harness: goose
    versions:
      - track: current
        status: yes
        noteIds: [10]
        target:
          kind: release
          revision: goose CLI v1.48.0 commit 25021517f12cab87c94bed0874fe7d28168dc264
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: policy
            value: "resource operations are exposed only for configured extensions that declare resource capability"
        evidence:
          - resourceId: goose-v1-48-mcp-client-source
            type: documented
            observedAt: 2026-08-29
  - harness: windsurf
    versions:
      - track: windsurf-2026
        status: partial
        noteIds: [9]
        target:
          kind: dated-documentation
          revision: current Devin Desktop documentation observed 2026-08-29
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: "resources are explicitly documented only for legacy Cascade; new desktop tabs default to Devin Local, whose current MCP page documents tools and prompts but not resource reading"
          - type: policy
            value: "enterprise administrators can disable MCP or restrict servers through registries and allowlists"
          - type: transport
            value: "Cascade documents stdio, Streamable HTTP, and SSE transports"
          - type: vendor-extension
            value: "Cascade uses a backward-compatible Windsurf MCP configuration path inside the rebranded desktop product"
        evidence:
          - resourceId: cognition-desktop-cascade-mcp
            type: documented
            observedAt: 2026-08-29
          - resourceId: cognition-desktop-local-mcp
            type: documented
            observedAt: 2026-08-29
  - harness: amp-cli
    versions:
      - track: current
        status: no
        noteIds: [8]
        target:
          kind: dated-documentation
          revision: Amp MCP in Orbs release dated 2026-08-19
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: "scoped to Amp's MCP client behavior in the TUI rather than non-MCP built-in retrieval tools"
          - type: runtime
            value: "the same announcement documents MCP tools as supported, so this negative is specific to the Resources primitive"
        evidence:
          - resourceId: amp-mcp-unsupported-primitives
            type: documented
            observedAt: 2026-08-29
  - harness: claude-cli
    versions:
      - track: current
        status: yes
        noteIds: [1]
        target:
          kind: dated-documentation
          revision: current Claude Code MCP documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: resource availability and media types depend on the connected server
        evidence:
          - resourceId: anthropic-claude-code-mcp
            type: documented
            observedAt: 2026-08-28
  - harness: vscode-copilot
    versions:
      - track: current
        status: partial
        noteIds: [86]
        target:
          kind: dated-documentation
          revision: "Copilot MCP capability table"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: "Verify the specific resource workflow. Rendering an app and browsing arbitrary server resources are different operations."
        evidence:
          - resourceId: review-vs-2027-01
            type: documented
            observedAt: 2027-01-01
      - track: vscode-2026
        status: yes
        noteIds: [2]
        target:
          kind: dated-documentation
          revision: current VS Code MCP documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: claim is scoped to GitHub Copilot's local VS Code agent surface, not every Copilot product surface
        evidence:
          - resourceId: vscode-mcp-developer-guide
            type: documented
            observedAt: 2026-08-28
  - harness: cursor
    versions:
      - track: current
        status: yes
        noteIds: [85]
        target:
          kind: dated-documentation
          revision: "Grok Build — Desktop MCP"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: "Resource support alone says nothing about subscriptions or change notifications."
        evidence:
          - resourceId: grok-build-d-mcp
            type: documented
            observedAt: 2027-01-01
      - track: cursor-2026
        status: yes
        noteIds: [4]
        target:
          kind: dated-documentation
          revision: current Cursor MCP documentation observed 2026-08-28
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: exact resource availability, URI schemes, and media types depend on the connected server
        evidence:
          - resourceId: cursor-mcp-docs
            type: documented
            observedAt: 2026-08-28
  - harness: gemini-cli
    versions:
      - track: current
        status: yes
        noteIds: [3]
        target:
          kind: dated-documentation
          revision: Gemini CLI MCP documentation updated 2026-06-18
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: exact resource availability, URI schemes, and media types depend on the connected server
        evidence:
          - resourceId: google-gemini-cli-mcp-docs
            type: documented
            observedAt: 2026-08-28
  - harness: cline
    versions:
      - track: current
        status: partial
        noteIds: [5]
        target:
          kind: dated-documentation
          revision: Cline source commit 27350f243c2a observed 2026-08-28
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: the reviewed desktop client lists resources and resource templates for display but does not evidence resources/read or resource-content injection into agent context
        evidence:
          - resourceId: cline-mcp-client-source
            type: documented
            observedAt: 2026-08-28
  - harness: continue
    versions:
      - track: current
        status: yes
        noteIds: [6]
        target:
          kind: dated-documentation
          revision: Continue source commit 5522c6f44ca0 observed 2026-08-28
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: Continue currently accepts text resource contents only; its resource-template path is experimental and supports a query placeholder
        evidence:
          - resourceId: continue-mcp-client-source
            type: documented
            observedAt: 2026-08-28
          - resourceId: continue-mcp-context-source
            type: documented
            observedAt: 2026-08-28
  - harness: zed-agent
    versions:
      - track: current
        status: no
        noteIds: [7]
        target:
          kind: dated-documentation
          revision: current Zed MCP documentation observed 2026-08-28
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: status is scoped to Zed Agent's direct use of Zed-configured MCP servers
        evidence:
          - resourceId: zed-mcp-docs
            type: documented
            observedAt: 2026-08-28
---

Read MCP resources as live context.

The matrix below lists published **web**, **desktop**, and **CLI** surfaces. Unreviewed cells remain **unknown** until a dated note and public source support a more specific status.

Use the Markdown and JSON twins if you are an agent reading this site.
