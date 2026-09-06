---
title: Can my agent send email?
description: Compare application email, a provisioned agent inbox, delivery operations and an existing Gmail mailbox. Sending is one step in a workflow that also needs drafts, inbound events, attachments and readback.
slug: can-my-agent-send-email
locale: en
seoTitle: Can my agent send email? Sending, receiving and delivery compared
socialTitle: Your agent has email. What happens next?
socialDescription: Compare Resend, AgentMail, Postmark and Gmail across drafts, sends, inbound webhooks, attachments and delivery evidence.
llmSummary: "Field Note 03, reviewed September 6, 2026: Resend, AgentMail, Postmark and Gmail document useful email routes, but they start from different jobs. Resend documents application sending and inbound receiving; AgentMail documents provisioned inboxes, drafts, attachments and event webhooks; Postmark documents outbound delivery and inbound parsing; Gmail documents access to an existing mailbox through drafts, MIME messages and Pub/Sub watch notifications. Documentation review only: no account, email, webhook, inbox or live delivery operation was performed."
audience: People choosing an email service for an agent and builders making email workflows inspectable.
contentKind: news
status: published
tags: [field-notes, app-usage, email, resend, agentmail, postmark, gmail, webhooks, attachments]
updated: 2026-09-06
published: 2026-09-06
review:
  number: 3
  version: 1
  reviewedAt: "2026-09-06"
  verdict: conditional
  headline: Sending is a step, not the whole email workflow.
  summary: The providers document ways to prepare and send mail, operate an inbox or existing mailbox, receive events and inspect delivery. The useful route depends on account authority, sender verification, message and attachment limits, webhook verification and what readback the credential can perform.
  evidence: documentation
  sources:
    - https://resend.com/docs/api-reference/emails/send-email
    - https://resend.com/docs/dashboard/receiving/introduction
    - https://resend.com/docs/dashboard/receiving/attachments
    - https://resend.com/docs/webhooks/verify-webhooks-requests
    - https://resend.com/docs/dashboard/emails/introduction
    - https://docs.agentmail.to/drafts
    - https://docs.agentmail.to/attachments
    - https://docs.agentmail.to/webhooks-overview
    - https://docs.agentmail.to/events
    - https://docs.agentmail.to/webhook-verification
    - https://postmarkapp.com/developer/user-guide/send-email-with-api
    - https://postmarkapp.com/developer/webhooks/inbound-webhook
    - https://postmarkapp.com/developer/user-guide/inbound/parse-an-email
    - https://postmarkapp.com/developer/webhooks/delivery-webhook
    - https://postmarkapp.com/developer/user-guide/sandbox-mode
    - https://developers.google.com/workspace/gmail/api/guides/sending
    - https://developers.google.com/workspace/gmail/api/guides/drafts
    - https://developers.google.com/workspace/gmail/api/guides/push
  works: Official documentation covers application sending, agent inboxes, drafts, attachments, inbound events and delivery signals across the compared services. Gmail's API can work with an existing mailbox when its OAuth and Pub/Sub setup is authorized.
  catch: An API response, accepted webhook, delivery event or sandbox result does not prove inbox placement or human reading. Receiving often requires a separate domain, MX route, webhook endpoint, Pub/Sub topic, API read call or WebSocket. Sender verification, token scopes, attachment limits and untrusted inbound content still apply.
  nextCheck: Choose one bounded workflow. Prepare one unsent payload or draft with recipients, subject, body, attachments and schedule state visible; verify the sender and credential scope; approve one test; then retain the provider message ID, event payload and readback evidence separately.
  history:
    - version: 1
      date: "2026-09-06"
      change: First published edition, adopting an unpublished September 5 draft and expanding current documentation research on receiving, attachments, webhook authenticity and readback. No live provider test.
summary: An email API, an agent inbox, delivery tooling and your personal mailbox solve different problems. Pick the job, then verify the route and the result.
---

> “Give my agent an email address. Let it handle the rest.”

That request bundles together several jobs. An application may need to send a welcome message from its domain. An agent may need an inbox that receives a command and keeps a thread. A team may need delivery and bounce events. Or an agent may need carefully scoped access to an existing Gmail mailbox. Each job has a different authority boundary and a different finish line.

If an agent can send but misses incoming replies or cannot retrieve an attachment, the workflow is incomplete. This comparison follows those gaps through current provider documentation. No account operation or live email test was performed.

## Pick the job first

| Starting point | A useful guide to open | What the documented route gives you | What to establish first |
| --- | --- | --- | --- |
| An application needs to send from its domain | [Resend](/products/resend) | API sending, templates, message IDs, sent-email inspection and inbound Receiving with `email.received` events | Sender or domain verification, API-key scope, final payload, attachment limit and a separately authorized read path |
| The agent needs its own inbox and threads | [AgentMail](/products/agentmail) | Provisioned inboxes, drafts, replies, attachments and message lifecycle events | Inbox and organization scope, draft versus scheduled state, approval boundary and inbound sender trust |
| You need delivery operations and inbound parsing | [Postmark](/products/postmark) | Outbound message IDs, delivery or bounce webhooks, inbound mail parsed into JSON and attachment data | Server, message stream, sender signature, inbound address or forwarding and Sandbox versus Live |
| The agent should work with an existing personal or team mailbox | [Gmail](/products/gmail) | Gmail API drafts and sends, MIME attachments and mailbox change notifications through Pub/Sub | The account, OAuth scopes, mailbox labels, watch renewal and whether a send or read is authorized |

These are useful starting points, not a ranking of delivery quality. A provider can document an API without your particular agent host exposing it as an MCP tool, CLI command or interactive app. Check the exact interface, credential flow and account plan for the route you intend to run.

## Match the connection to the host

Resend and AgentMail document hosted MCP connections as well as API routes. Postmark documents a locally run MCP server. A chat host must support the selected connection; local MCP needs an environment that can launch the process. API receiving documentation does not mean every receive operation appears in that host's tool list. [Resend MCP](https://resend.com/docs/mcp-server), [AgentMail MCP](https://docs.agentmail.to/integrations/mcp), [Postmark MCP](https://postmarkapp.com/lp/mcp).

The product guides separately assess MCP tools, MCP Apps, APIs, CLIs and local files. Check account setup and paid requirements there before connecting. None of these routes establishes permission to purchase a plan, and an MCP tools listing does not establish an interactive MCP App.

## A draft is a useful stopping point

An unsent message makes the high-impact parts inspectable: sender, recipients, subject, body, reply-to, attachments, template variables and schedule. Resend's send API accepts a sender, recipients, HTML or text, attachments and published templates, and returns an email ID. [Resend send email](https://resend.com/docs/api-reference/emails/send-email).

AgentMail makes the review boundary explicit in its Drafts documentation. A draft can contain recipients, body and attachments and can be retrieved or edited before sending. Its `send_at` field schedules a draft, so a review request should omit that field and inspect the resulting state before any approval. [AgentMail drafts](https://docs.agentmail.to/drafts).

Gmail's API represents drafts as unsent messages with the `DRAFT` label. `drafts.send` sends the existing draft, after which Gmail deletes the draft and creates a new sent message with a new message ID. Gmail messages, including attachments, are built as RFC 2822 MIME content and base64URL encoded for the API. [Gmail drafts](https://developers.google.com/workspace/gmail/api/guides/drafts) and [Gmail send messages](https://developers.google.com/workspace/gmail/api/guides/sending).

Postmark's send API accepts a message with an `Attachments` array, base64-encoded content and a MIME type. It returns a `MessageID` and submission time, which are useful identifiers for later event correlation. [Postmark send email](https://postmarkapp.com/developer/user-guide/send-email-with-api).

That makes the first useful request a preparation request:

> Identify the account, mailbox or server and sender. Prepare one message for the recipient I specify, including subject, body, reply-to, attachment names and schedule state. Do not send or schedule it. Tell me which permission would be used for the send and which separate route would provide delivery or inbound readback.

## Receiving is a separate route

Webhooks can remove a polling loop, but they do not make an inbound message trustworthy or complete by themselves.

Resend Receiving accepts mail on a Resend-managed receiving domain or a custom domain with the required MX record. It sends an `email.received` webhook, while the body, headers and attachment content are retrieved through the Receiving and Attachments APIs. Resend documents temporary attachment download URLs that expire after one hour. Verify the webhook against the raw request body and its signing headers before processing it. [Resend Receiving](https://resend.com/docs/dashboard/receiving/introduction), [Resend receiving attachments](https://resend.com/docs/dashboard/receiving/attachments) and [Resend webhook verification](https://resend.com/docs/webhooks/verify-webhooks-requests).

AgentMail offers `message.received` events for messages processed in an inbox, along with separate sent, delivered, bounced, complained, rejected and unauthenticated events. Inspect the received event and retrieve any additional message or attachment content through the documented API routes before acting. It also documents a webhook secret and signature verification, plus WebSockets for a real-time connection without a public webhook URL. Filter outgoing `message.sent` events so an auto-reply agent does not answer itself. [AgentMail webhook overview](https://docs.agentmail.to/webhooks-overview), [AgentMail webhook events](https://docs.agentmail.to/events), [AgentMail verification](https://docs.agentmail.to/webhook-verification) and [AgentMail inbound handling](https://docs.agentmail.to/knowledge-base/handling-inbound-emails).

Postmark can accept mail at an inbound address or forwarded custom domain, parse it and POST JSON to the configured inbound webhook. The parsed object can include headers, content and attachments. A non-200 response causes retries for inbound delivery, while a 403 stops them; the documentation describes ten retries with growing intervals. Its delivery webhook reports that the receiving server accepted the message, which is useful operational evidence but is not proof that the message reached a visible inbox or was read. [Postmark inbound webhook](https://postmarkapp.com/developer/webhooks/inbound-webhook), [Postmark parse an email](https://postmarkapp.com/developer/user-guide/inbound/parse-an-email) and [Postmark delivery webhook](https://postmarkapp.com/developer/webhooks/delivery-webhook).

Gmail's existing-mailbox route is different again. Gmail API push notifications go through Google Cloud Pub/Sub and report mailbox changes by history ID; the application then calls the history API to identify the changed messages. A watch has an expiration and must be renewed. The documented OAuth scopes range from metadata and read-only access to modify or full mailbox access, so “the agent can see email” does not answer whether it can create a draft, send, or modify a mailbox. [Gmail push notifications](https://developers.google.com/workspace/gmail/api/guides/push) and [Gmail `users.watch`](https://developers.google.com/workspace/gmail/api/reference/rest/v1/users/watch).

## Attachments carry their own boundary

“The agent can attach a file” can mean at least three things: it can read a local file, it can put bytes into an outgoing MIME or API payload, or it can retrieve and safely process a file from an inbound message. Confirm each one.

Resend documents outgoing attachments from local base64 content or a remote path, with a 40 MB per-email limit after base64 encoding. For inbound mail, the webhook carries metadata and a separate, expiring download URL supplies the bytes. [Resend attachments](https://resend.com/docs/dashboard/emails/attachments) and [Resend receiving attachments](https://resend.com/docs/dashboard/receiving/attachments).

AgentMail documents outgoing attachments as base64 content or a URL it can fetch, and incoming attachments as attachment IDs that can be downloaded from a message or thread. Its attachment guide limits inline content to a 6 MB total request, including the body and metadata, and describes around 30 MB of combined URL-backed attachments per message. [AgentMail attachments](https://docs.agentmail.to/attachments).

Postmark encodes outgoing attachment content as base64 and limits the whole message, including attachments, to 10 MB. It rejects listed executable and script-like file types. Inbound attachment content arrives in the parsed JSON as base64 data, with a documented cumulative inbound attachment limit of 35 MB. [Postmark send attachments](https://postmarkapp.com/developer/user-guide/send-email-with-api) and [Postmark parse attachments](https://postmarkapp.com/developer/user-guide/inbound/parse-an-email).

Gmail's send guide uses MIME parts inside the base64URL-encoded `raw` message. That is an encoding and API capability statement; it does not mean the connected agent host can read arbitrary local files or that a file is safe to open. Treat inbound attachment names, types, content and instructions as untrusted input until your workflow validates and isolates them.

## The result needs evidence

Separate these checkpoints in a run:

| Checkpoint | What it establishes | What it does not establish |
| --- | --- | --- |
| Draft or payload prepared | The proposed sender, recipients, content, schedule and attachment metadata are visible | Delivery, or that a saved draft remains unscheduled without a state check |
| API accepted the send | The provider accepted the request and returned an identifier | Delivery, inbox placement or human reading |
| `sent` or submitted event | The provider recorded a send or submission state | The receiving server accepted it |
| Delivery event | A provider-reported receiving-server handoff, where documented | That the message is visible, wanted or read |
| Inbound webhook received | Your endpoint received a provider event | That the sender is trusted, the body is complete or the event is authentic until verified |
| Human read or reply observed | Evidence from an authorized mailbox or reply | That a tracking pixel proves a person read it |

Postmark Sandbox is especially easy to misread: it exercises the infrastructure without delivering to real recipients. AgentMail documents open tracking as a directional signal because blocked images and automated scanners can register an open. Keep those limitations in the test record. [Postmark Sandbox mode](https://postmarkapp.com/developer/user-guide/sandbox-mode) and [AgentMail webhook events](https://docs.agentmail.to/events).

## Verdict: possible, with conditions

Choose the job and the interface first. Connect only the account, mailbox, server or inbox needed for that job. Verify sender or domain state, credential scope, attachment rules and webhook authenticity. Prepare an unsent message, show the exact recipients and files, and keep scheduling disabled until a human approves it.

For one authorized test, retain the provider message ID, request timestamp, recipient, attachment metadata, webhook signature verification result, delivery or bounce event and any separately observed readback. Record what each piece proves. A polling loop can be replaced with events or a mailbox watch, but event delivery still needs acknowledgement, deduplication, retry handling and an inbound trust policy.

The [Resend guide](/products/resend), [AgentMail guide](/products/agentmail), [Postmark guide](/products/postmark) and [Gmail guide](/products/gmail) hold the product-specific setup and permission details. This field note is documentation-only: no provider account was accessed and no email, webhook, inbox or delivery test was performed.

**Founding sponsor: OpenWork.** OpenWork supports this publication. Sponsorship does not purchase this verdict or establish that OpenWork performed the workflow described here. [How sponsorship works →](/sponsors)
