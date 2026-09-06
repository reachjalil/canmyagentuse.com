# Email workflows — Field Note 03 research

Reviewed: 2026-09-06 (America/Los_Angeles)

Scope: reverify the handed-off `can-my-agent-send-email` article for sending,
drafts, receiving and webhook behavior, attachments, delivery evidence and
inbound trust. The selected conversation records are demand signals only:
`conv-x-2095658125038629033` describes trouble sending, attaching files and
receiving commands while polling; `conv-x-2096281492015972684` describes an
MCP workflow where sending with a template was still missing. No provider
account was accessed, no credential was used, and no email, webhook, inbox or
delivery test was performed.

## Handoff and repository provenance

- Read-only handoff inspected at `/Users/jalillaaraichi/canmyagentuse-social-release/content/news/en/can-my-agent-send-email.md` on 2026-09-06. It was uncommitted in that checkout (`??`); its dated review was 2026-09-05. The target article adopts its comparison of Resend, AgentMail, Postmark and Gmail, then adds current receiving, attachment and trust coverage.
- Canonical selected records read in this checkout: [`x-2095658125038629033`](../../ops/conversations/records/x-2095658125038629033.md) and [`x-2096281492015972684`](../../ops/conversations/records/x-2096281492015972684.md). Both records retain mirror verification and explicitly require a fresh primary-source check.
- Article scope remains documentation review. Any statement about a successful send, a received webhook, an account, delivery, inbox placement or reading would require a separately authorized and observed test.

## Opened first-party sources

All URLs below were opened on 2026-09-06. Claim notes are concise paraphrases
of the opened pages; short quoted labels are kept only where they are useful
to identify an API or event name. The URLs and page titles are the provenance
for the article's linked claims.

### Resend

| Page and publisher | URL | Claim captured for article |
| --- | --- | --- |
| Send Email — Resend API Reference | https://resend.com/docs/api-reference/emails/send-email | `POST /emails` accepts sender, recipients, HTML or text, attachments and published templates, and returns an email ID. The page documents a 40 MB per-email attachment limit after base64 encoding and an idempotency key. |
| Receiving Emails — Resend | https://resend.com/docs/dashboard/receiving/introduction | Receiving works through a Resend-managed receiving domain or a custom domain with MX configuration. Incoming mail produces `email.received`; the webhook is metadata-only for body, headers and attachments, which are retrieved through APIs. |
| Process Receiving Attachments — Resend | https://resend.com/docs/dashboard/receiving/attachments | The receiving attachment API supplies metadata and a temporary `download_url`; the page says the URL is valid for one hour and must be refreshed through the API after expiry. |
| Attachments — Resend | https://resend.com/docs/dashboard/emails/attachments | Outgoing attachments can use local base64 content or a remote path. The page repeats the 40 MB encoded limit and says batch sending does not support attachments. |
| Verify Webhooks Requests — Resend | https://resend.com/docs/webhooks/verify-webhooks-requests | Resend signs webhook requests. Verification uses the signing secret, Svix headers and the raw request body; parsing and re-stringifying JSON can break verification. |
| Sending Emails — Resend | https://resend.com/docs/dashboard/emails/introduction | The dashboard documentation distinguishes provider email status from a broader claim about inbox placement; used as support for retaining provider status as a separate checkpoint. |
| Create API key — Resend | https://resend.com/docs/api-reference/api-keys/create-api-key | Read as a current account-credential reference while checking the handoff's permission-boundary language; article avoids claiming a particular key scope without an account. |

### AgentMail

| Page and publisher | URL | Claim captured for article |
| --- | --- | --- |
| Drafts — AgentMail Documentation | https://docs.agentmail.to/drafts | A draft is an unsent message containing recipients, subject, body and attachments. It can be retrieved and edited; sending converts it to a message and deletes the draft. `send_at` schedules a draft, so omission is material for review. |
| Attachments — AgentMail Documentation | https://docs.agentmail.to/attachments | Outgoing attachments accept base64 content or a fetchable URL; incoming attachments can be retrieved from a message or thread by attachment ID. The page describes around 30 MB for remote attachments. |
| Webhooks Overview — AgentMail Documentation | https://docs.agentmail.to/webhooks-overview | Webhooks POST event details instead of requiring continual polling. Events include received, sent, delivered, bounced, complained, rejected and unauthenticated; WebSockets are documented as an alternative when a public URL is undesirable. |
| Webhook Events — AgentMail Documentation | https://docs.agentmail.to/events | `message.received` is the common inbound trigger. Worker initially reported a 1 MB omission claim; integrator could not reproduce it and removed it from publication. The page describes unauthenticated inbound events and cautions that open tracking is directional, not proof of reading. |
| Verifying Webhooks — AgentMail Documentation | https://docs.agentmail.to/webhook-verification | Webhook creation returns a secret used to verify signatures; the page documents testing a webhook event without treating that test as a provider operation performed for this article. |
| How do I handle inbound emails with my agent? — AgentMail Documentation | https://docs.agentmail.to/knowledge-base/handling-inbound-emails | Production guidance recommends webhooks, immediate 200 acknowledgement and background processing; it also warns to filter `message.sent` to avoid an auto-reply loop. |
| MCP — AgentMail Documentation | https://docs.agentmail.to/integrations/mcp | Opened to recheck the handoff's interface language. Article preserves the distinction between documented API/MCP routes and what a particular host exposes; it makes no claim that an interactive MCP App is available. |

### Postmark

| Page and publisher | URL | Claim captured for article |
| --- | --- | --- |
| Sending email with API — Postmark Developer Documentation | https://postmarkapp.com/developer/user-guide/send-email-with-api | Outbound JSON uses an `Attachments` array with base64 content and MIME type. The response returns `MessageID` and submission information. Total message size including attachments is limited to 10 MB; listed executable/script-like types are rejected. |
| Inbound webhook — Postmark Developer Documentation | https://postmarkapp.com/developer/webhooks/inbound-webhook | Postmark accepts mail at a unique inbound address or forwarding domain and POSTs parsed JSON to the configured URL. A non-200 response causes retries. |
| Parse an email — Postmark Developer Documentation | https://postmarkapp.com/developer/user-guide/inbound/parse-an-email | Parsed inbound JSON can include headers, content and base64 attachment data. The page documents ten retries for non-200 responses, 403 stopping retries, and a 35 MB cumulative inbound attachment limit. |
| Delivery webhook — Postmark Developer Documentation | https://postmarkapp.com/developer/webhooks/delivery-webhook | Delivery events describe handoff to the receiving server and include recipient, tag and delivery timestamp; article does not upgrade that signal to inbox placement or human reading. |
| Webhooks overview — Postmark Developer Documentation | https://postmarkapp.com/developer/webhooks/webhooks-overview | Postmark describes webhooks as HTTP POST notifications that avoid complicated polling. Inbound webhooks use separate infrastructure and are not verified through the ordinary outbound webhook mechanism. |
| Sandbox mode — Postmark Developer Documentation | https://postmarkapp.com/developer/user-guide/sandbox-mode | Sandbox exercises the integration without delivering to real recipients; article uses this as the explicit example of a success that is not a real delivery test. |

### Gmail / Google for Developers

| Page and publisher | URL | Claim captured for article |
| --- | --- | --- |
| Create and send email messages — Gmail API | https://developers.google.com/workspace/gmail/api/guides/sending | Gmail API sends directly or from a draft. Messages are RFC 2822 content encoded as base64URL in `raw`; the page includes attachment MIME examples. |
| Create and send draft emails — Gmail API | https://developers.google.com/workspace/gmail/api/guides/drafts | Drafts carry the `DRAFT` label. `drafts.send` removes the draft and creates a new sent message with a new message ID, which matters for readback correlation. |
| Configure push notifications in Gmail API | https://developers.google.com/workspace/gmail/api/guides/push | Gmail push uses Google Cloud Pub/Sub to notify a backend of mailbox changes; the application uses `history.list` to resolve changes, and push notifications avoid continual polling. |
| Method: users.watch — Gmail API | https://developers.google.com/workspace/gmail/api/reference/rest/v1/users/watch | `users.watch` returns a `historyId` and expiration; the watch must be renewed. Documented OAuth scopes range from metadata and read-only to modify/full mailbox access. |

## Claim-to-source map used in the article

| Article claim | Primary source(s) |
| --- | --- |
| A draft is an inspectable stop before send | AgentMail Drafts; Gmail Drafts; Resend Send Email; Postmark Send API |
| Resend inbound events do not contain full content or attachment bytes | Resend Receiving; Resend Process Receiving Attachments |
| AgentMail inbound events classify unauthenticated mail; body-omission claim rejected in audit | AgentMail Webhook Events; AgentMail Webhooks Overview |
| Postmark parses inbound mail and retries failed webhook delivery | Postmark Inbound Webhook; Postmark Parse an Email |
| Gmail mailbox change notifications require Pub/Sub, history lookup and watch renewal | Gmail Push Notifications; Gmail `users.watch` |
| Attachment limits and retrieval are provider-specific | Resend Attachments and Receiving Attachments; AgentMail Attachments; Postmark Send API and Parse an Email; Gmail Sending |
| Signature verification is a separate trust step | Resend Verify Webhooks; AgentMail Verifying Webhooks |
| Delivery or sandbox state is not human reading or real delivery | Postmark Delivery Webhook; Postmark Sandbox; AgentMail Webhook Events |

## Verification gaps kept explicit

- No live route was configured. The article does not claim that a connected
  MCP host, CLI or desktop agent can expose every documented API operation.
- No sender or domain was verified, no credential scopes were inspected, and
  no account plan or regional restriction was tested.
- No email, attachment, webhook, Pub/Sub notification, delivery event or
  readback was observed. “Works” in the article means documented route only.
- Inbound email and attachments remain untrusted input. Provider filtering,
  sender authentication, signature verification, replay protection,
  deduplication, malware scanning and retention are implementation decisions
  requiring an authorized workflow review.

## Handoff

Owned outputs:

- `content/news/en/can-my-agent-send-email.md`
- `ops/research/email-workflows-2026-09-06.md`

The integrator should independently open the source URLs above, run the
repository conversation check and applicable catalog checks, inspect the
article's generated route, and decide publication timing. No commit, deploy,
provider operation or social action was performed by this task.

## Integrator audit

- Corrected history to first published edition v1: September 5 source was unpublished, so no fabricated public previous edition.
- Removed oversized-webhook/body-omission claim: integrator opened current events page and direct `.md` and could not substantiate the worker’s 1 MB claim. It is not publication evidence.
- Independently verified attachment guide: inline requests have 6 MB total limit; roughly 30 MB applies to remote URL-backed attachments. Added this useful distinction.
- Reopened Resend Receiving/attachments/MCP/API-key docs, AgentMail events/drafts/attachments/MCP, Postmark inbound parsing/delivery/MCP and Gmail push docs. Restored concise host/interface comparison.
