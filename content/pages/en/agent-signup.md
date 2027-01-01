---
title: Agent signup — the catalog snapshot
slug: agent-signup
locale: en
seoTitle: "What can agents sign up for? A 40-guide evidence snapshot"
description: "A September 11 audit of 40 product guides: 85% classify useful work as agent-ready after setup; 57.5% classify signup as a human step. Read the evidence and limits."
socialTitle: The agent signup gap.
socialDescription: "40 guides reviewed. 85% agent-ready for work after setup. 57.5% human-step for signup. Documentation audit, September 11, 2026."
llmSummary: "September 11, 2026 snapshot of 40 English product guides covering 34 named vendors. Useful work: 34 agent-ready (85%), 6 conditional (15%). Signup: 0 agent-ready, 23 human-step (57.5%), 10 conditional (25%), 7 unknown (17.5%). Documentation classifications, not live signup tests or a representative market survey. Conditional routes include email verification, claimable resources, authorized provisioning and account-free use. Unknown is not unsupported. The historical September 5 snapshot remains separately labeled."
audience: People choosing services for agents, product builders and readers checking claims about agent signup.
contentKind: page
status: published
tags: [products, agent-signup, onboarding, evidence, research]
updated: 2026-09-21
published: 2026-09-05
canonicalPath: /agent-signup
previewImageAlt: "Can My Agent Use signup evidence: 40 guides, 85% agent-ready for useful work after setup, 57.5% human-step for signup. Documentation review, September 11, 2026."
summary: Signup, connecting an account, provisioning a resource and doing work are different capabilities.
---

## September 11, 2026: all 40 reviewed guides

Updating Can My Agent Use surfaced a useful gap: **34 of 40 guides (85%) classify useful work as agent-ready after setup, while 23 (57.5%) classify signup as a human step.** Connecting an existing account and creating that account are separate capabilities.

| Catalog action | Agent can do it | With conditions | Human step | Not verified |
| --- | ---: | ---: | ---: | ---: |
| Get work done | 34 (85%) | 6 (15%) | 0 | 0 |
| Sign up / create an account | 0 | 10 (25%) | 23 (57.5%) | 7 (17.5%) |

These are **documentation classifications across 40 English product guides covering 34 named vendors**, counted once per guide. Shared account systems, including Google's, appear more than once. This is an editorial sample, not a representative software-market survey. No live signup tests were performed. “Human step” describes the documented route; it is not a provider-wide prohibition on automation.

**None carries the fully agent-ready signup label. That does not mean no service allows agents to register.** Seven signup routes remain unverified; unknown does not mean unsupported. Useful work retains each guide's setup, authorization and task boundaries.

### The exceptions are worth separating

| Starting point | Examples | Boundary |
| --- | --- | --- |
| Programmatic customer registration | [AgentMail](/products/agentmail) | Returns credentials and an inbox; OTP verification of an existing email unlocks external sending. The API can submit the code, so manual entry is not a universal requirement. |
| Work before an owner claims it | [Cloudflare](/products/cloudflare), [Neon](/products/neon), [Netlify](/products/netlify), [Stripe](/products/stripe) | Temporary accounts, projects, deployments or test sandboxes have distinct claim, expiry and ownership requirements. |
| Provision under existing authorization | [Salesforce](/products/salesforce) | Scratch org creation depends on an authorized Dev Hub. |
| Use a service without creating an account | [Exa](/products/exa), [Firecrawl](/products/firecrawl) | Documented keyless tools can begin useful work; that does not create a customer account. |
| Work with local files | [Obsidian](/products/obsidian), [Joplin](/products/joplin) | Local file workflows do not establish cloud-account signup. |

These ten conditional entries are not ten equivalent autonomous signup APIs. [AgentMail's onboarding documentation](https://docs.agentmail.to/agent-onboarding) is a concrete counterexample to the claim that agents cannot register anywhere. [Neon's claimable projects](https://neon.com/claimable-neon) illustrate another approach: begin work first, transfer ownership later.

### Every record in the September 11 snapshot

The frozen download includes the action summaries, source URLs and source-file hashes. Linked product guides may change after this snapshot. Guides added later, including Canva, Browserbase, Parallel, and Tavily, are not part of these 40-guide counts. Their access differences are in [What a missing API key actually allows](/news/what-a-missing-api-key-means).

[Download the September 11 snapshot JSON](/research/agent-signup-2026-09-11.json) · [Read the methodology](/methodology)

| Product guide | Signup classification | Documented boundary |
| --- | --- | --- |
| [AgentMail](/products/agentmail) | With conditions | Register programmatically; verify email for full sending. |
| [Airtable](/products/airtable) | Human step | Create an Airtable account in the browser. |
| [Amazon](/products/amazon) | Not verified | Autonomous Amazon signup is not verified. |
| [AMC Theatres](/products/amc-theatres) | Not verified | Autonomous consumer signup is not verified. |
| [Asana](/products/asana) | Human step | Create a free Asana account or request a developer sandbox in the browser. |
| [Atom Tickets](/products/atom-tickets) | Not verified | Autonomous account signup is not verified. |
| [Best Buy](/products/best-buy) | Not verified | Agent-created shopping accounts are unverified. |
| [Box](/products/box) | Human step | Create the Box account in a browser first. |
| [Cloudflare](/products/cloudflare) | With conditions | Start a preview before signing in. |
| [Dropbox](/products/dropbox) | Human step | Create the Dropbox account in a browser or app first. |
| [Evernote](/products/evernote) | Not verified | Autonomous account signup is not verified. |
| [Exa](/products/exa) | With conditions | Try hosted search before creating an account. |
| [Figma](/products/figma) | Human step | Create the Figma account in a browser first. |
| [Firecrawl](/products/firecrawl) | With conditions | Start with limited keyless work; create an account for broader access. |
| [GitHub](/products/github) | Human step | Create a personal GitHub account in a browser and verify email. |
| [Gmail](/products/gmail) | Human step | Create the Google account first. |
| [Google Calendar](/products/google-calendar) | Human step | Create or select the Google account first. |
| [Google Docs](/products/google-docs) | Human step | Create or select the Google account first. |
| [Google Drive](/products/google-drive) | Human step | Create or select the Google account first. |
| [Google Sheets](/products/google-sheets) | Human step | Create or select the Google account first. |
| [Google Slides](/products/google-slides) | Human step | Create or select the Google account first. |
| [HubSpot](/products/hubspot) | Human step | Create the first HubSpot account in a browser. |
| [Joplin](/products/joplin) | With conditions | Start locally; choose Cloud separately. |
| [Linear](/products/linear) | Human step | Sign up with a work email and create a workspace in the browser. |
| [Microsoft Teams](/products/microsoft-teams) | Human step | Create or join a Microsoft 365 work or school tenant in a browser. |
| [Neon](/products/neon) | With conditions | Provision a 72-hour claimable project without an account, or create a Neon account in the Console. |
| [Netlify](/products/netlify) | With conditions | Deploy an anonymous preview first, or create a Netlify account in the browser. |
| [Notion](/products/notion) | Human step | Create a Notion account in the browser, then create or join a workspace. |
| [Obsidian](/products/obsidian) | With conditions | The local file route starts with a vault. |
| [OneNote](/products/onenote) | Human step | Create a Microsoft account in a browser, or use an existing work or school account. |
| [Postmark](/products/postmark) | Human step | Create and confirm the Postmark account yourself. |
| [Resend](/products/resend) | Human step | A person creates the Resend account and accepts its terms. |
| [Salesforce](/products/salesforce) | With conditions | Create a scratch org after Dev Hub setup. |
| [Sentry](/products/sentry) | Not verified | Autonomous account creation is not verified. |
| [Slack](/products/slack) | Human step | Create a workspace in a browser and confirm the email code. |
| [Stripe](/products/stripe) | With conditions | Provision an expiring test sandbox from the CLI without a prior account, or create a live Stripe account in the Dashboard. |
| [Supabase](/products/supabase) | Not verified | Account signup is not verified. |
| [Trello](/products/trello) | Human step | Create the first Trello account in a browser. |
| [Vercel](/products/vercel) | Human step | Verify an account and claim the preview. |
| [Zendesk](/products/zendesk) | Human step | Create the Zendesk trial in a browser first. |

## Historical snapshot: September 5, 2026 — 22 guides

**The remainder of this page preserves the earlier 22-guide audit. Its counts, labels and graphic are historical and are not the basis of the September 11 percentages.**


This is the evidence companion to an editorial discussion about agent signup. It records **what the catalog classified on September 5, 2026**, rather than testing whether an agent can complete every provider's registration flow.

![22-guide snapshot: 17 useful-work entries and zero signup entries are marked Agent can do it. Signup has five human steps, four conditional entries and thirteen unverified entries. Unknown does not mean impossible.](/research/agent-signup-2026-09-05.png)

### What the count says

| Catalog action | Agent can do it | With conditions | Human step | Not verified |
| --- | ---: | ---: | ---: | ---: |
| Get work done | 17 | 5 | 0 | 0 |
| Sign up / create an account | 0 | 4 | 5 | 13 |

“Agent can do it” is the display label for `agent-ready`. It describes the bounded task and documented route in that guide, with setup and permissions still attached. It does not mean every action is available to every agent. The other five useful-work entries are conditional, not unsupported.

**Zero signup entries carrying that label is not evidence that no agent can register anywhere.** Thirteen entries are unverified. The sample includes different product categories and two Google services that share an account system. It is an editorial sample of 22 guides, not 22 independent signup systems or a representative survey of the software market. No live signup tests were performed.

### What an agent can initiate

The four conditional rows describe four different starting points. Do not add them together as four verified autonomous customer-signup routes.

| Pattern | Example in the sample | What still matters |
| --- | --- | --- |
| Begin a new registration | [AgentMail](/products/agentmail) | Its agent flow returns an API key, inbox ID and organization ID, then requires the OTP sent to the supplied human email to unlock full permissions. It is for first-time users. |
| Create a temporary preview before the account is claimed | [Cloudflare](/products/cloudflare) | Required policy acceptance comes first. The intended user must finish claiming the temporary account within 60 minutes; unclaimed resources are deleted. |
| Provision inside existing authorization | [Salesforce](/products/salesforce) | A scratch org depends on an authorized Dev Hub and available allocation. It is not a new paid customer signup. |
| Use a route that does not require a service account | [Obsidian](/products/obsidian) | An agent can work with an accessible local vault. Obsidian Sync has separate account and subscription requirements. Local file access is not account creation. |

Primary evidence: [AgentMail quickstart](https://docs.agentmail.to/quickstart), [Cloudflare claim deployments](https://developers.cloudflare.com/workers/platform/claim-deployments/), [Salesforce scratch-org command](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_create_scratch.html), [Obsidian file storage](https://help.obsidian.md/Files+and+folders/How+Obsidian+stores+data) and [Sync setup](https://obsidian.md/help/sync/setup). These route distinctions were rechecked on September 5, 2026.

[Vercel](/products/vercel) also has documented claimable deployment paths. Its signup row remains a human step: producing a deployment or claim link does not establish independent completion of the owner's account signup. [Vercel claim-deployment documentation](https://vercel.com/docs/deployments/claim-deployments).

### A relevant development outside the sample

[Claimable Neon](https://neon.com/claimable-neon) documents agent provisioning of a project without an account or payment details, scoped project credentials, and a later human claim into a Neon organization. Unclaimed projects expire in 72 hours and have storage and transfer caps. This is a useful example of work beginning before account ownership is completed. **Neon is not included in the 22-guide count**, and this focused source check is not a complete Neon product assessment or a performed provisioning test.

### Every record in the snapshot

The following summaries are extracted from the published product corpus at commit `309cd23b4cb51ca80a983e62cf61dc5c26ba1b7c`. Linked guides may receive later updates; this dated snapshot remains fixed.

| Product guide | Signup classification | What the record establishes |
| --- | --- | --- |
| [Cloudflare](/products/cloudflare) | With conditions | Start a preview before signing in. |
| [Gmail](/products/gmail) | Human step | Create the Google account first. |
| [Salesforce](/products/salesforce) | With conditions | Create a scratch org after Dev Hub setup. |
| [Notion](/products/notion) | Not verified | Autonomous workspace signup is not verified. |
| [Obsidian](/products/obsidian) | With conditions | The local file route starts with a vault. |
| [OneNote](/products/onenote) | Not verified | Autonomous account creation is not assessed. |
| [GitHub](/products/github) | Not verified | Autonomous account creation is not assessed. |
| [Slack](/products/slack) | Not verified | Autonomous account creation is not assessed. |
| [Linear](/products/linear) | Not verified | Autonomous account creation is not assessed. |
| [Atom Tickets](/products/atom-tickets) | Not verified | Autonomous account signup is not verified. |
| [AMC Theatres](/products/amc-theatres) | Not verified | Autonomous consumer signup is not verified. |
| [Best Buy](/products/best-buy) | Not verified | Agent-created shopping accounts are unverified. |
| [Amazon](/products/amazon) | Not verified | Autonomous Amazon signup is not verified. |
| [Vercel](/products/vercel) | Human step | Verify an account and claim the preview. |
| [Supabase](/products/supabase) | Not verified | Account signup is not verified. |
| [Sentry](/products/sentry) | Not verified | Autonomous account creation is not verified. |
| [Airtable](/products/airtable) | Not verified | Web account signup is documented; autonomous signup is not verified. |
| [Asana](/products/asana) | Not verified | Autonomous account creation is not verified. |
| [Google Calendar](/products/google-calendar) | Human step | Create or select the Google account first. |
| [Resend](/products/resend) | Human step | A person creates the Resend account and accepts its terms. |
| [AgentMail](/products/agentmail) | With conditions | Agent starts signup; you complete the OTP. |
| [Postmark](/products/postmark) | Human step | Create and confirm the Postmark account yourself. |

### Reproduce and interpret the result

The analysis reads the `sign-up` and `use-product` action statuses from all 22 English product Markdown records at the pinned commit and counts each guide once. It does not infer signup ability from MCP availability, from a generic “create” operation, or from an agent receiving an email address. The downloadable CSV contains the recorded labels, summaries, guide links and signup source URLs.

[Download the snapshot CSV](/research/agent-signup-2026-09-05.csv) · [Download the rendered graphic](/research/agent-signup-2026-09-05.png) · [Read the methodology](/methodology)

For a current task, use the [product finder](/products) or [catalog MCP](/plugin) to retrieve documented routes and constraints. The catalog does not inspect installed connections or a user's actual account permissions. Those must be established in the connected environment.

If you maintain a product, [submit its signup and authorization evidence](/submit-app). Show the exact entry point, what the agent can initiate, which human or team owns the result, what approval remains and how completion is verified. A submission is reviewed; it does not automatically change the classification.
