---
title: WebMCP execution cancellation
description: "Use the execution signal to stop a pending request. See why removing a WebMCP tool in Chrome 153 lets an existing call finish."
slug: webmcp-cancellation
locale: en
seoTitle: "How to cancel a WebMCP tool call in Chrome"
socialTitle: "How to cancel a WebMCP tool call in Chrome"
socialDescription: "Use the execution signal to stop a pending request. See why removing a WebMCP tool in Chrome 153 lets an existing call finish."
llmSummary: "Chrome passes an AbortSignal to a WebMCP tool during execution. A separate signal controls whether the tool stays registered."
audience: Web platform architects and agent-tooling engineers.
contentKind: feature
status: published
tags: [interfaces, webmcp, web, draft]
updated: 2027-01-02
published: 2026-08-28
category: interfaces
summary: "Chrome passes an AbortSignal to a WebMCP tool during execution. A separate signal controls whether the tool stays registered."
specLabel: WebMCP draft 2026-08-26
specification:
  id: webmcp
  revision: 2026-08-26 draft
  maturity: draft community group report
  role: website, user agent, or browser agent
  authority: W3C Web Machine Learning Community Group
  canonicalUrl: https://webmachinelearning.github.io/webmcp/
aliases: ["AbortSignal"]
parent: webmcp
related: []
highlight: false
notes:
  - id: 84
    text: "Evidence checked 2026-08-29: exhaustive review of Aider v0.86.0's complete stable production package, CLI arguments, chat commands, and runtime dependencies establishes no native WebMCP browser API or page-tool implementation."
  - id: 85
    text: "A tool’s execute callback receives an AbortSignal in its second argument. Passing the signal to a fetch lets the browser stop the pending request when the user or agent cancels."
issues: []
resources:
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
  - id: review-chrometrial23-2027-01
    title: "WebMCP in Chrome"
    href: "https://developer.chrome.com/docs/ai/webmcp"
    kind: docs
    publisher: "Google Chrome"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Origin trial from Chrome 149"
  - id: review-chrometool23-2027-01
    title: "Chrome WebMCP imperative API"
    href: "https://developer.chrome.com/docs/ai/webmcp/imperative-api"
    kind: docs
    publisher: "Google Chrome"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Registration, unregistration and execution cancellation"
  - id: review-chromedraft23-2027-01
    title: "WebMCP draft report"
    href: "https://webmachinelearning.github.io/webmcp/"
    kind: spec
    publisher: "W3C Web Machine Learning Community Group"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Execution abort controller, cancellation and registration lifetime"
support:
  - harness: chrome-webmcp-preview
    versions:
      - track: current
        status: yes
        stage: experimental
        noteIds: [85]
        target:
          kind: dated-documentation
          revision: "Chrome WebMCP imperative API"
          observedAt: 2027-01-02
        environmentProfile: preview-enabled
        qualifiers:
          - type: origin-trial
            value: "Chrome documents an origin trial starting in Chrome 149 and the enable-webmcp-testing flag for local development."
          - type: protocol-revision
            value: "From Chrome 153, aborting the registration removes the tool without cancelling an execution already in progress."
        evidence:
          - resourceId: review-chrometrial23-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-chrometool23-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-chromedraft23-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: aider
    versions:
      - track: current
        status: no
        noteIds: [84]
        target:
          kind: release
          revision: "Aider v0.86.0, tag commit a4be6ccd87ebaa59b361f3f028d116ce1761b626"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "claim is limited to native Aider CLI v0.86.0; browser extensions, community wrappers, external programs invoked through /run, AiderDesk, and unreleased proposals do not count"
          - type: host-role
            value: "local terminal CLI is neither a WebMCP user agent nor a page-provided browser agent"
          - type: protocol-revision
            value: "WebMCP draft 2026-08-26 terminology was checked against the complete stable implementation surface"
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
---

## How do I cancel an in-progress request?

Use the `signal` property from the second argument to the tool’s `execute` callback. Pass it to the operation that can stop, such as a fetch. For example, this callback looks up stock without changing it.

```js
async function execute({ sku }, { signal }) {
  const url = "/stock?sku=" + encodeURIComponent(sku)
  const response = await fetch(url, { signal })
  return response.json()
}
```

Try cancelling while a test response is still pending. Check that the request stops and the tool stays available for a second lookup. A cancelled request cannot guarantee that a server has reversed a change it already made.

## Does unregistering the tool stop an existing call?

From Chrome 153, an active call can finish after the site removes the tool. For a JavaScript registration, use a separate controller with `document.modelContext.registerTool(tool, { signal: controller.signal })`. Calling `controller.abort()` removes the registration.

[Chrome’s API guide](https://developer.chrome.com/docs/ai/webmcp/imperative-api) documents both lifetimes. Check the [preview requirements](/harnesses/chrome-webmcp-preview) and the [WebMCP draft](https://webmachinelearning.github.io/webmcp/) when comparing browser versions.
