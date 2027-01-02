---
title: Sandbox network access
description: Allow, deny, or restrict outbound network access from a tool sandbox.
slug: sandbox-network
locale: en
seoTitle: "Sandbox network access — Can My Agent Use"
socialTitle: Sandbox network access
socialDescription: Compare outbound network access and restrictions for tool sandboxes.
llmSummary: "Sandbox network access means a product documents allowing, denying, or restricting outbound access from its execution sandbox."
audience: Engineers comparing chat, desktop, and CLI agent harnesses.
contentKind: feature
status: published
tags:
  - runtime
updated: 2027-01-02
published: 2026-08-28
category: runtime
summary: Allow, deny, or restrict outbound network access from a tool sandbox.
specLabel: Common product term
highlight: false
notes:
  - id: 80
    text: "GitHub Copilot cloud agent · Reviewed 2027-01-02. GitHub-managed cloud sandboxes provide outbound firewall controls separate from the policy that permits access to Copilot in the cloud."
  - id: 79
    text: "Grok Build Terminal UI · Reviewed 2027-01-01. Linux can limit child-process network access in sandboxed sessions. On macOS the documented strict and read-only child network settings have no effect."
  - id: 78
    text: "Grok Build desktop · Reviewed 2027-01-01. Terminal commands can run in a sandbox that limits outbound network activity."
  - id: 77
    text: "Evidence checked 2026-08-29: Claude Team and Enterprise owners can control outbound network access from the code and file-creation sandbox and restrict it with an approved-domain allowlist."
  - id: 76
    text: "Evidence checked 2026-08-29: Zed v1.17.2 blocks sandboxed outbound network access by default and supports one-action, thread, or persistent exact-host, wildcard-host, or all-host grants for native terminal and fetch tools."
  - id: 70
    text: "Evidence checked 2026-08-29: Perplexity Enterprise administrators control Computer sandbox egress with unrestricted or fully blocked internet modes, allowed domains including wildcards, and denied IP or CIDR ranges."
  - id: 1
    text: Product cells without reviewed public evidence remain unknown; network controls are scoped to the documented execution sandbox rather than ordinary application traffic.
  - id: 2
    text: "Evidence checked 2026-08-28: Gemini CLI documents a sandbox network-access switch and sandbox profiles that allow direct or proxied network access."
  - id: 3
    text: "Evidence checked 2026-08-28: VS Code documents preview agent sandboxing with network blocked by default, unrestricted-network opt-in, and allow/deny domain controls."
  - id: 4
    text: "Evidence checked 2026-08-28: Cursor documents isolated Cloud Agent VMs governed by network policies and operator-controlled network access, but the reviewed page does not expose the policy's complete rule syntax."
  - id: 5
    text: "Evidence checked 2026-08-28: GitHub Copilot CLI documents experimental OS-level sandboxing, an effective network policy, and explicit URL/domain allow and deny controls."
  - id: 53
    text: "Evidence checked 2026-08-29: Hosted Devin security profiles enforce outbound hostname or CIDR allowlists on managed session VMs and block every other destination across shells, browsers, packages, and scripts."
issues: []
resources:
  - id: review-gccsand-2027-01
    title: "GitHub — Copilot in the cloud and cloud sandbox policy"
    href: "https://docs.github.com/en/copilot/get-started/whats-changing-with-copilot-in-the-cloud"
    kind: docs
    publisher: "GitHub"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Cloud policy, execution environments, network and spending controls"
  - id: grok-build-t-sandbox
    title: "Grok Build — Terminal sandbox"
    href: https://docs.grok.com/build/features/sandbox
    kind: docs
    publisher: "SpaceXSI"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Profiles, child process network and platform differences"
  - id: grok-build-d-term
    title: "Grok Build — Desktop terminal"
    href: https://docs.grok.com/build/agents-window/agent/tools/terminal
    kind: docs
    publisher: "SpaceXSI"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Run modes and sandboxing"
  - id: anthropic-claude-desktop-sandbox-network
    title: Anthropic — Create and edit files with Claude
    href: https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude
    kind: docs
    publisher: Anthropic
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: For Team and Enterprise owners; network access controls
  - id: zed-v1-17-2-sandboxing
    title: "Zed v1.17.2 — Sandboxing"
    href: "https://github.com/zed-industries/zed/blob/c8e44cfa7bda9b2e22c8d6934d78969352e7f61a/docs/src/ai/sandboxing.md#L23-L67"
    kind: docs
    publisher: "Zed Industries"
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Agent boundary, sandboxed tools, requirements, and default access, lines 23–67; approvals, lines 132–178"
  - id: perplexity-computer-firewall
    title: "Perplexity — Configuring Network Firewall Policy for Computer"
    href: https://www.perplexity.ai/help-center/en/articles/14092010-configuring-network-firewall-policy-for-computer
    kind: docs
    publisher: Perplexity
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Settings Overview; How the Rules Work Together; Important Notes"
  - title: Methodology
    href: /methodology
    kind: note
  - title: Anthropic — Claude Code corporate proxy configuration
    href: https://docs.anthropic.com/en/docs/claude-code/corporate-proxy
    kind: docs
    publisher: Anthropic
    reviewedAt: 2026-08-28
  - id: google-gemini-cli-sandbox-configuration
    title: Google — Gemini CLI configuration
    href: https://geminicli.com/docs/reference/configuration/
    kind: docs
    publisher: Google
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: tools.sandboxNetworkAccess and sandboxing
  - id: microsoft-vscode-agent-approvals-sandbox
    title: Microsoft — Manage approvals and permissions
    href: https://code.visualstudio.com/docs/agents/run/approvals
    kind: docs
    publisher: Microsoft
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Sandbox agent commands and configure network access
  - id: cursor-cloud-agent-security
    title: Cursor — What are background agents?
    href: https://prod.cursor.com/help/ai-features/background-agents
    kind: docs
    publisher: Cursor
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: How background agents work
  - id: github-copilot-cli-sandbox-network
    title: GitHub — Copilot CLI command reference
    href: https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference
    kind: docs
    publisher: GitHub
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: /sandbox, --sandbox, --allow-url, and --deny-url
  - id: cognition-devin-security-profiles
    title: "Cognition — Security Profiles"
    href: https://docs.devin.ai/product-guides/security-profiles
    kind: docs
    publisher: Cognition
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Restrictions in a profile; Network policy"
support:
  - harness: github-copilot-cloud
    versions:
      - track: current
        status: yes
        noteIds: [80]
        target:
          kind: dated-documentation
          revision: "Copilot in the cloud and cloud sandbox policy"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: policy
            value: "A cloud sandbox and a GitHub Actions runner have different environment controls. Check the one selected for the session."
        evidence:
          - resourceId: review-gccsand-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: grok-build-tui
    versions:
      - track: current
        status: partial
        noteIds: [79]
        target:
          kind: dated-documentation
          revision: "Grok Build — Terminal sandbox"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Opt in to sandboxing. These limits exclude the in-process model API and web tools."
        evidence:
          - resourceId: grok-build-t-sandbox
            type: documented
            observedAt: 2027-01-01
  - harness: claude-web
    versions:
      - track: current
        status: yes
        noteIds: [77]
        target:
          kind: dated-documentation
          revision: current official Claude sandbox-network documentation reviewed 2026-08-29
          observedAt: 2026-08-29
        environmentProfile: enterprise-managed
        qualifiers:
          - type: plan
            value: organization network controls require Team or Enterprise owner access
          - type: policy
            value: owners can disable network access or constrain destinations with an approved-domain allowlist
          - type: runtime
            value: controls govern the isolated code-execution and file-creation sandbox
        evidence:
          - resourceId: anthropic-claude-desktop-sandbox-network
            type: documented
            observedAt: 2026-08-29
        assessmentBasis: official-documentation
  - harness: claude-desktop
    versions:
      - track: current
        status: yes
        noteIds: [77]
        target:
          kind: dated-documentation
          revision: current official Claude sandbox-network documentation reviewed 2026-08-29
          observedAt: 2026-08-29
        environmentProfile: enterprise-managed
        qualifiers:
          - type: plan
            value: organization network controls require Team or Enterprise owner access
          - type: policy
            value: owners can disable network access or constrain destinations with an approved-domain allowlist
          - type: runtime
            value: controls govern the isolated code-execution and file-creation sandbox
        evidence:
          - resourceId: anthropic-claude-desktop-sandbox-network
            type: documented
            observedAt: 2026-08-29
        assessmentBasis: official-documentation
        confidence: high
        assessedAt: 2026-08-29
        humanVerificationDesired: false
  - harness: zed-agent
    versions:
      - track: current
        status: yes
        noteIds: [76]
        target:
          kind: release
          revision: "Zed v1.17.2, tag commit c8e44cfa7bda9b2e22c8d6934d78969352e7f61a"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: host-role
            value: "sandbox applies only to native Zed Agent, not Zed itself, language servers, extensions, normal terminals, External Agents, or Terminal Threads"
          - type: runtime
            value: "terminal enforcement uses Seatbelt on macOS, Bubblewrap on Linux, and WSL on Windows, with platform-specific strength and fallbacks"
          - type: policy
            value: "host-specific enforcement uses HTTP/HTTPS proxying and cannot constrain tools that ignore proxy variables; unrestricted grants weaken controls"
        evidence:
          - resourceId: zed-v1-17-2-sandboxing
            type: documented
            observedAt: 2026-08-29
  - harness: perplexity-web
    versions:
      - track: current
        status: yes
        noteIds: [70]
        target:
          kind: hosted-observation
          revision: "2026-08-29 Perplexity web documentation observation"
          observedAt: 2026-08-29
        environmentProfile: enterprise-managed
        qualifiers:
          - type: plan
            value: "Perplexity Enterprise administrator control"
          - type: policy
            value: "master firewall toggle, general internet toggle, domain allowlist, and CIDR denylist compose into layered rules"
          - type: runtime
            value: "rules govern Computer's hosted sandbox and may not immediately affect already-running tasks"
        evidence:
          - resourceId: perplexity-computer-firewall
            type: documented
            observedAt: 2026-08-29
  - harness: devin-web
    versions:
      - track: current
        status: yes
        noteIds: [53]
        target:
          kind: hosted-observation
          revision: "2026-08-29 Devin hosted web documentation observation"
          observedAt: 2026-08-29
        environmentProfile: hosted-default
        qualifiers:
          - type: policy
            value: "all non-allowlisted outbound connections are blocked and destinations may be requested for approval"
          - type: runtime
            value: "machine-level enforcement on Devin-managed hosted VMs"
        evidence:
          - resourceId: cognition-devin-security-profiles
            type: documented
            observedAt: 2026-08-29
  - harness: gemini-cli
    versions:
      - track: current
        status: yes
        noteIds: [2]
        target:
          kind: dated-documentation
          revision: current Gemini CLI sandbox configuration
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: sandboxing is configurable and disabled by default; tools.sandboxNetworkAccess defaults to false and changes require restart
        evidence:
          - resourceId: google-gemini-cli-sandbox-configuration
            type: documented
            observedAt: 2026-08-28
  - harness: vscode-copilot
    versions:
      - track: current
        status: yes
        stage: preview
        noteIds: [3]
        target:
          kind: dated-documentation
          revision: current VS Code approvals and sandbox documentation
          observedAt: 2026-08-28
        environmentProfile: local-default
        qualifiers:
          - type: preview
            value: agent terminal sandboxing is preview-only and available on macOS, Linux, and WSL2
          - type: policy
            value: outbound access is blocked unless allowed when sandboxing is enabled; domain allow and deny lists and an unrestricted-network switch are configurable
        evidence:
          - resourceId: microsoft-vscode-agent-approvals-sandbox
            type: documented
            observedAt: 2026-08-28
  - harness: cursor
    versions:
      - track: current
        status: partial
        noteIds: [78]
        target:
          kind: dated-documentation
          revision: "Grok Build — Desktop terminal"
          observedAt: 2027-01-01
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Check platform support and the selected Run Mode. This evidence covers terminal commands."
        evidence:
          - resourceId: grok-build-d-term
            type: documented
            observedAt: 2027-01-01
      - track: cursor-2026
        status: partial
        noteIds: [4]
        target:
          kind: dated-documentation
          revision: current Cursor Cloud Agent security documentation
          observedAt: 2026-08-28
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: applies to isolated Cloud Agent VMs; first-party documentation states that environments have operator-controlled network access and network policies without documenting the full rule model on the reviewed page
        evidence:
          - resourceId: cursor-cloud-agent-security
            type: documented
            observedAt: 2026-08-28
  - harness: copilot-cli
    versions:
      - track: current
        status: yes
        stage: experimental
        noteIds: [5]
        target:
          kind: dated-documentation
          revision: current GitHub Copilot CLI command reference
          observedAt: 2026-08-28
        environmentProfile: preview-enabled
        qualifiers:
          - type: experimental
            value: OS-level local sandboxing and the --sandbox switch require experimental mode
          - type: policy
            value: /sandbox exposes the effective network policy, while --allow-url and --deny-url control specific URLs or domains and deny rules take precedence
        evidence:
          - resourceId: github-copilot-cli-sandbox-network
            type: documented
            observedAt: 2026-08-28
---

Allow or deny outbound network from a tool sandbox.

The matrix below lists published **web**, **desktop**, and **CLI** surfaces. Unreviewed cells remain **unknown** until a dated note and public source support a more specific status.

Use the Markdown and JSON twins if you are an agent reading this site.
