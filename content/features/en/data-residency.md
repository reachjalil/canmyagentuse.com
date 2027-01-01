---
title: Data residency
description: "Compare where AI chats are stored and where models run. Check ChatGPT regions, Claude US-only inference, Google Workspace controls and Copilot limits."
slug: data-residency
locale: en
seoTitle: "AI data residency in ChatGPT, Claude, Gemini and Copilot"
socialTitle: Data residency
socialDescription: "Compare where AI chats are stored and where models run. Check ChatGPT regions, Claude US-only inference, Google Workspace controls and Copilot limits."
llmSummary: "Storage and model processing can happen in different regions. For eligible direct customers, ChatGPT lists ten storage regions and three inference regions."
audience: Compliance, security, and procurement teams with geographic requirements.
contentKind: feature
status: published
tags: [security, privacy, residency, region]
updated: 2027-01-01
published: 2026-08-28
category: security-privacy
summary: "Storage and model processing can happen in different regions. For eligible direct customers, ChatGPT lists ten storage regions and three inference regions."
specLabel: Common product term
aliases: [regional processing, data location, EU data residency]
parent: data-security-controls
related: [local-only-mode, data-retention-controls]
notes:
  - id: 98
    text: "Microsoft 365 Copilot · Reviewed 2027-01-01. The Microsoft 365 service has data residency commitments for organizational customers, including its EU Data Boundary and eligible Advanced Data Residency or Multi-Geo arrangements."
  - id: 97
    text: "Gemini in Workspace · Reviewed 2027-01-01. Google Workspace Data Regions covers Gemini app prompts and responses for eligible editions, with a choice of the United States or Europe."
  - id: 96
    text: "ChatGPT desktop · Reviewed 2027-01-01. ChatGPT desktop uses the eligible workspace’s residency arrangement for covered customer content. Workspace owners can inspect the configured regions on the web."
  - id: 95
    text: "ChatGPT web · Reviewed 2027-01-01. New eligible ChatGPT Enterprise and Edu workspaces can choose a region for covered content at rest. OpenAI lists ten storage regions for direct customers."
  - id: 94
    text: "Claude desktop · Reviewed 2027-01-01. An eligible usage-based Enterprise organization can restrict Claude Desktop model inference to US servers. Anthropic separately describes US storage for commercial data."
  - id: 93
    text: "Claude web · Reviewed 2027-01-01. An eligible usage-based Enterprise organization can restrict Claude web model inference to US servers. Anthropic separately describes US storage for commercial data."
  - id: 92
    text: "Claude Code · Reviewed 2027-01-01. An eligible usage-based Enterprise organization can restrict Claude Code model inference to US servers. Anthropic separately describes US storage for commercial data."
  - id: 91
    text: "Grok Bot · Reviewed 2027-01-01. The US-only Enterprise option explicitly covers Grok Bot processing, storage and model inference for eligible teams."
  - id: 90
    text: "Grok Build desktop · Reviewed 2027-01-01. Enterprise teams can enroll in US processing, storage including backups, and inference for eligible models. External MCP servers, SSO, shared recipients and bring-your-own-key paths can fall outside that boundary."
  - id: 82
    text: "Evidence checked 2026-08-29: Aider's policy says its Services are hosted in the United States and international-user information transfers there for storage and processing, while permitting onward transfers; selected model endpoints remain separate."
  - id: 73
    text: "Evidence checked 2026-08-29: Amp documents primary server, user, and thread storage on Google Cloud in the United States and offers regional endpoints for customer model-provider connections on request."
  - id: 3
    text: "Evidence checked 2026-08-28: Cursor Enterprise offers team-scoped US-only residency for supported model inference, content processing, storage, backups, and Cloud Agents, plus EU and Iceland inference-only coverage on request. Authentication, external integrations, some indexing, BYOK, shared links, and other listed paths remain outside the guarantee."
  - id: 53
    text: "Evidence checked 2026-08-29: Cognition's dedicated hosted deployment stores customer data in a customer-dedicated tenant with a documented AWS deployment region, but no public selectable region menu is listed."
resources:
  - id: review-mr-2027-01
    title: "Microsoft — Microsoft 365 Copilot data residency"
    href: "https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy"
    kind: docs
    publisher: "Microsoft"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "EU Data Boundary, data at rest and processing geography"
  - id: review-gg-2027-01
    title: "Google — Workspace Data Regions"
    href: "https://knowledge.workspace.google.com/admin/compliance/data-covered-by-data-regions?hl=en"
    kind: docs
    publisher: "Google"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Covered services, data types and states for Gemini"
  - id: review-opr-2027-01
    title: "OpenAI — ChatGPT storage and inference residency"
    href: "https://help.openai.com/en/articles/9903489-data-residency-and-inference-residency-for-chatgpt"
    kind: docs
    publisher: "OpenAI"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Workspace settings, eligible plans, supported regions and exceptions"
  - id: review-cll-2027-01
    title: "Anthropic — Cloud hosting and data location"
    href: "https://privacy.claude.com/en/articles/7996890-where-are-your-servers-located-do-you-host-your-models-on-eu-servers"
    kind: docs
    publisher: "Anthropic"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Storage and request routing for commercial plans"
  - id: review-clu-2027-01
    title: "Anthropic — US inference for Claude Enterprise"
    href: "https://support.claude.com/en/articles/15422948-enable-us-only-inference-for-your-organization"
    kind: docs
    publisher: "Anthropic"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Usage-based plan, supported clients and processing exclusions"
  - id: grok-build-d-priv
    title: "Grok Build — Privacy and data governance"
    href: https://docs.grok.com/build/agents-window/enterprise/privacy-and-data-governance
    kind: docs
    publisher: "SpaceXSI"
    evidenceType: documented
    reviewedAt: 2027-01-01
    locator: "Privacy Mode, model exceptions, customer-managed keys and US residency FAQ"
  - id: aider-v0860-privacy-residency
    title: "Aider v0.86.0 — Privacy policy"
    href: "https://github.com/Aider-AI/aider/blob/a4be6ccd87ebaa59b361f3f028d116ce1761b626/aider/website/docs/legal/privacy.md"
    kind: docs
    publisher: Aider-AI
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "International Visitors; service hosting and transfers"
  - id: amp-2026-08-residency
    title: "Amp — Security Reference"
    href: https://ampcode.com/security
    kind: docs
    publisher: Amp
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Infrastructure and Service Providers"
  - id: amp-2026-08-regional-endpoints
    title: "Amp — Pricing"
    href: https://ampcode.com/docs/pricing
    kind: docs
    publisher: Amp
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Enterprise regional endpoint support"
  - title: Methodology
    href: /methodology
    kind: note
  - title: OpenAI — Data controls and data residency
    href: https://platform.openai.com/docs/models/default-usage-policies-by-endpoint
    kind: docs
    publisher: OpenAI
    reviewedAt: 2026-08-28
  - title: OpenAI — Data residency and inference residency for ChatGPT
    href: https://help.openai.com/en/articles/9903489-eu-data-residency
    kind: docs
    publisher: OpenAI
    reviewedAt: 2026-08-28
  - id: cursor-residency
    title: Cursor Docs — Privacy and data governance
    href: https://prod.cursor.com/docs/enterprise/privacy-and-data-governance
    kind: docs
    publisher: Cursor
    evidenceType: documented
    reviewedAt: 2026-08-28
    locator: Data residency; US data residency; exceptions
  - id: cognition-devin-enterprise-deployment
    title: "Cognition — Enterprise Deployment"
    href: https://docs.devin.ai/enterprise/deployment/overview
    kind: docs
    publisher: Cognition
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "Customer Dedicated Deployment Architecture; Deployment Options"
  - id: cognition-devin-cmk-region
    title: "Cognition — Customer Managed Keys"
    href: https://docs.devin.ai/enterprise/security-access/security/customer-managed-keys
    kind: docs
    publisher: Cognition
    evidenceType: documented
    reviewedAt: 2026-08-29
    locator: "AWS KMS key must use the same deployment region"
support:
  - harness: copilot-web
    versions:
      - track: current
        status: partial
        noteIds: [98]
        target:
          kind: dated-documentation
          revision: "Microsoft 365 Copilot data residency"
          observedAt: 2027-01-01
        environmentProfile: enterprise-managed
        qualifiers:
          - type: region
            value: "This evidence is for Microsoft 365. It does not establish a selectable region for personal accounts. Processing outside the EU can span regions."
        evidence:
          - resourceId: review-mr-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: gemini-web
    versions:
      - track: current
        status: yes
        noteIds: [97]
        target:
          kind: dated-documentation
          revision: "Workspace Data Regions"
          observedAt: 2027-01-01
        environmentProfile: enterprise-managed
        qualifiers:
          - type: region
            value: "Processing coverage needs Enterprise Data Regions or Assured Controls Data Regions. Check storage and processing separately."
        evidence:
          - resourceId: review-gg-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: chatgpt-desktop
    versions:
      - track: current
        status: yes
        noteIds: [96]
        target:
          kind: dated-documentation
          revision: "ChatGPT storage and inference residency"
          observedAt: 2027-01-01
        environmentProfile: enterprise-managed
        qualifiers:
          - type: region
            value: "Storage and inference are separate. Check the organization’s contract, enabled features and any external service involved."
        evidence:
          - resourceId: review-opr-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: chatgpt-web
    versions:
      - track: current
        status: yes
        noteIds: [95]
        target:
          kind: dated-documentation
          revision: "ChatGPT storage and inference residency"
          observedAt: 2027-01-01
        environmentProfile: enterprise-managed
        qualifiers:
          - type: region
            value: "Inference requires a separate matching setting in Europe (EEA and Switzerland), the US or the UAE. Model and feature limits vary by region."
        evidence:
          - resourceId: review-opr-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: claude-desktop
    versions:
      - track: current
        status: partial
        noteIds: [94]
        target:
          kind: dated-documentation
          revision: "US inference for Claude Enterprise"
          observedAt: 2027-01-01
        environmentProfile: enterprise-managed
        qualifiers:
          - type: region
            value: "The US-only inference switch does not govern connected services, support or other internal processing."
        evidence:
          - resourceId: review-clu-2027-01
            type: documented
            observedAt: 2027-01-01
          - resourceId: review-cll-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: claude-web
    versions:
      - track: current
        status: partial
        noteIds: [93]
        target:
          kind: dated-documentation
          revision: "US inference for Claude Enterprise"
          observedAt: 2027-01-01
        environmentProfile: enterprise-managed
        qualifiers:
          - type: region
            value: "The US-only inference switch does not govern connected services, support or other internal processing."
        evidence:
          - resourceId: review-clu-2027-01
            type: documented
            observedAt: 2027-01-01
          - resourceId: review-cll-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: claude-cli
    versions:
      - track: current
        status: partial
        noteIds: [92]
        target:
          kind: dated-documentation
          revision: "US inference for Claude Enterprise"
          observedAt: 2027-01-01
        environmentProfile: enterprise-managed
        qualifiers:
          - type: region
            value: "The US-only inference switch does not govern connected services, support or other internal processing."
        evidence:
          - resourceId: review-clu-2027-01
            type: documented
            observedAt: 2027-01-01
          - resourceId: review-cll-2027-01
            type: documented
            observedAt: 2027-01-01
  - harness: grok-bot-desktop
    versions:
      - track: current
        status: partial
        noteIds: [91]
        target:
          kind: dated-documentation
          revision: "Grok Build — Privacy and data governance"
          observedAt: 2027-01-01
        environmentProfile: enterprise-managed
        qualifiers:
          - type: region
            value: "External integrations and unsupported model paths need a separate region check."
        evidence:
          - resourceId: grok-build-d-priv
            type: documented
            observedAt: 2027-01-01
  - harness: aider
    versions:
      - track: current
        status: partial
        noteIds: [82]
        target:
          kind: release
          revision: "Aider v0.86.0, tag commit a4be6ccd87ebaa59b361f3f028d116ce1761b626"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Aider service storage and processing are described as United States-hosted without a selectable residency region; onward transfers to other countries or regions are permitted"
          - type: policy
            value: "model inference, prompts, files, caches, and provider logs depend on the separately selected provider or local endpoint"
          - type: policy
            value: "the policy collectively covers the website, programming tools, and related Services and does not enumerate every CLI data class"
        evidence:
          - resourceId: aider-v0860-privacy-residency
            type: documented
            observedAt: 2026-08-29
  - harness: amp-cli
    versions:
      - track: current
        status: yes
        noteIds: [73]
        target:
          kind: dated-documentation
          revision: "Amp rolling CLI documentation observed 2026-08-29"
          observedAt: 2026-08-29
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Amp-hosted server data is documented in the United States; subprocessors have separately listed locations"
          - type: plan
            value: "regional endpoints concern BYOK providers and are Enterprise on request"
        evidence:
          - resourceId: amp-2026-08-residency
            type: documented
            observedAt: 2026-08-29
          - resourceId: amp-2026-08-regional-endpoints
            type: documented
            observedAt: 2026-08-29
  - harness: devin-web
    versions:
      - track: current
        status: partial
        noteIds: [53]
        target:
          kind: hosted-observation
          revision: "2026-08-29 Devin hosted web documentation observation"
          observedAt: 2026-08-29
        environmentProfile: enterprise-managed
        qualifiers:
          - type: plan
            value: "Customer Dedicated or Enterprise Assured deployment"
          - type: format
            value: "AWS deployment region is confirmed through the Cognition account team; no public selectable region list was found"
        evidence:
          - resourceId: cognition-devin-enterprise-deployment
            type: documented
            observedAt: 2026-08-29
          - resourceId: cognition-devin-cmk-region
            type: documented
            observedAt: 2026-08-29
  - harness: cursor
    versions:
      - track: current
        status: partial
        noteIds: [90]
        target:
          kind: dated-documentation
          revision: "Grok Build — Privacy and data governance"
          observedAt: 2027-01-01
        environmentProfile: enterprise-managed
        qualifiers:
          - type: region
            value: "Enabled per team. Check the model, external services and sharing destination."
        evidence:
          - resourceId: grok-build-d-priv
            type: documented
            observedAt: 2027-01-01
      - track: cursor-2026
        status: yes
        noteIds: [3]
        target:
          kind: hosted-observation
          revision: 2026-08-28 Cursor Enterprise residency documentation observation
          observedAt: 2026-08-28
        environmentProfile: enterprise-managed
        qualifiers:
          - type: plan
            value: US-only residency is enabled per Enterprise team through the account team; EU and Iceland inference-only coverage is available on request
          - type: policy
            value: supported US-only coverage includes model inference, content-processing pipelines, customer-data storage and backups, Cloud Agents, Tab, editing, autocomplete, and semantic search
          - type: runtime
            value: eligible models are restricted, and authentication, some indexing, BYOK, custom models, MCP and web integrations, Bugbot, shared links, and Slack or web triggers have documented exceptions
        evidence:
          - resourceId: cursor-residency
            type: documented
            observedAt: 2026-08-28
---

### Can a chat stay in Europe if the model runs elsewhere?

Yes. A service can store conversations in Europe while sending requests elsewhere for processing. Check the storage region, the inference region and every outside service that receives part of a request. For instance, a support agent that reads a ticket may involve the chat service, its model provider and the ticketing platform.

### Where to check your workspace

- **ChatGPT Enterprise and Edu.** In the web admin console, open General, then Workspace Settings. Workspace Details shows the storage region and, if configured, a separate inference region. These are read-only fields. For eligible direct customers OpenAI lists storage in Australia, Canada, Europe, India, Japan, Singapore, South Korea, the UAE, the UK and the US. Regional inference requires matching storage in the US, Europe (EEA and Switzerland) or the UAE. Check model and feature restrictions, especially for the UAE. [OpenAI’s regional coverage](https://help.openai.com/en/articles/9903489-data-residency-and-inference-residency-for-chatgpt)
- **Claude Enterprise.** In a usage-based organization, an authorized owner can check US-only inference under Data and privacy. It applies across Claude clients including Claude Code. Anthropic [documents US storage for its commercial products](https://privacy.claude.com/en/articles/7996890-where-are-your-servers-located-do-you-host-your-models-on-eu-servers) separately. The [inference setting](https://support.claude.com/en/articles/15422948-enable-us-only-inference-for-your-organization) excludes connectors and other processing such as support.
- **Gemini in Google Workspace.** In [Google’s coverage table](https://knowledge.workspace.google.com/admin/compliance/data-covered-by-data-regions?hl=en), look for the Gemini app row and check both columns for your edition. The US and Europe are available for covered data. Some editions cover prompts and responses at rest without covering their processing.
- **Microsoft 365 Copilot.** Identify the tenant and contract first. [Microsoft’s commitments](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy) distinguish the EU Data Boundary and enterprise residency arrangements. A consumer Copilot account has a different scope.
- **Grok Build.** Enterprise teams can opt into US coverage for eligible models, including storage, backups and processing. [The exclusions](https://docs.grok.com/build/agents-window/enterprise/privacy-and-data-governance) include external MCP servers and bring-your-own-key paths.

### What to record for a real workflow

Write down the plan, tenant, selected model, each tool and the destination of any exported files. Verify separately how long each copy is kept under [retention controls](/features/data-retention-controls) and whether [training controls](/features/training-data-controls) apply. A region setting alone cannot answer either question.
