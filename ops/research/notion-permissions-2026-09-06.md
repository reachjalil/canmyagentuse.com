# Notion permissions and Custom Agent evidence — 2026-09-06

Scope: deepen `/products/notion` for the selected question about ordinary hosted
Notion MCP versus a Notion Custom Agent session. This file records primary-source
provenance for integrator review. No Notion account, API, MCP, Custom Agent, or
social operation was performed. Claims below are documentation-derived and were
checked against the live public prose on 2026-09-06.

## Evidence map

| Source | Supported claim used in guide | Boundary / unknown preserved |
| --- | --- | --- |
| [Connect to Notion MCP](https://developers.notion.com/guides/mcp/get-started-with-mcp) — Notion Docs, reviewed 2026-09-06 | After OAuth, an external MCP client can read and update content available to the authorizing user; the hosted endpoint is `https://mcp.notion.com/mcp`; interactive OAuth is required and non-interactive authorization is not yet documented. The page also documents disconnect/reconnect troubleshooting. | It does not specify the external host’s plan, retention, logging, or model-training policy. It does not prove a page-only credential when a page URL is named in a prompt. |
| [Supported tools](https://developers.notion.com/guides/mcp/mcp-supported-tools) — Notion Docs, reviewed 2026-09-06 | `notion-fetch` with `self` reports workspace/user identity and `current_tool_access`; page results can include path, edit time, and verification fields. Search matches should be fetched before reliance. Tool access can be available, limited, upgrade-required, or not enabled; AI search requires Notion AI and some filters require Business or Enterprise. | Tool response fields provide inspectable readback, but the page does not define what every host model retains after the client passes a result into context. |
| [Supported tools — Work with Custom Agent sessions](https://developers.notion.com/guides/mcp/mcp-supported-tools) — Notion Docs, reviewed 2026-09-06 | Hosted Notion MCP can expose Custom Agent session tools: list/search agents, query/search sessions, spawn, get status, wait, stop, send a message, list events, and read an event. Notion requires Notion AI and Custom Agent access; the connection needs the “View threads and interact with agents” capability. Missing tools are a capability/re-authorization signal. | Tool names can vary by host presentation; the page says OpenAI clients may omit the `notion-` prefix for some tools. |
| [Notion MCP overview](https://developers.notion.com/guides/mcp/overview) — Notion Docs, reviewed 2026-09-06 | Notion describes its hosted MCP as a server for AI tools to interact with a workspace. | Overview language does not establish billing, MCP Apps rendering, or unattended account creation. |
| [Security best practices for Notion MCP](https://developers.notion.com/guides/mcp/mcp-security-best-practices) — Notion Docs, reviewed 2026-09-06 | Notion recommends review and approval for content-changing actions, warns that connected tool instructions and returned content expand the data and action boundary, and discusses disconnecting access. | It is security guidance, not evidence of a particular external host’s data-retention terms. |
| [Notion MCP permissions and admin controls](https://www.notion.com/help/notion-mcp) — Notion Help, reviewed 2026-09-06 | Workspace and Enterprise admins can control which MCP clients are allowed; approved external tools can be renamed and are visible in audit-log events; admin disconnection and client authorization are separate controls. | The page does not say ordinary MCP is billed per call. |
| [Enterprise-managed connections for Notion MCP](https://www.notion.com/help/set-up-enterprise-managed-connections-for-notion-mcp) — Notion Help, reviewed 2026-09-06 | Enterprise-managed connections can be configured for supported apps by an identity-provider administrator, changing who completes individual approval. | Managed setup does not establish headless signup or unrestricted content access. |
| [MCP connections for Notion Custom Agents](https://www.notion.com/help/mcp-connections-for-custom-agents) — Notion Help, reviewed 2026-09-06 | Custom Agent MCP is Business/Enterprise-only. Each connection is unique to one agent and uses the authenticator’s credentials; connections are not shared across agents. Read/write tools can be toggled; writes require confirmation by default; disconnecting can break dependent scheduled runs. Agent users may use connected tools even without direct access outside the agent, according to their agent permission level. | Notion does not make the authenticator’s credentials a claim that every connected provider grants identical rights; the connected MCP server’s own scopes still matter. |
| [Custom Agents sharing and permissions](https://www.notion.com/help/custom-agents-sharing-and-permissions) — Notion Help, reviewed 2026-09-06 | Custom Agents have their own resource permissions and answer with those permissions, not the triggering user’s. Shared users can see outputs and may retrieve data from resources they cannot open directly. Agent access levels, page-owner removal, resource lists, activity/audit controls, and immediate access changes are documented. | This is Notion’s Custom Agent model; it is distinct from ordinary external-client MCP OAuth. |
| [What are Custom Agents?](https://www.notion.com/help/custom-agents) — Notion Help, reviewed 2026-09-06 | Custom Agents run from chat, mentions, events, and schedules; Chat, Activity, and Settings provide session/configuration surfaces. Activity shows triggers, actions, and errors. Supported model choices and model-admin controls are documented. | The guide does not claim a specific model is always selected: admins and workspace state can change availability. |
| [Security best practices for Agent connections](https://www.notion.com/en-gb/help/security-best-practices-for-agent-connections) — Notion Help, reviewed 2026-09-06 | Notion says a connected server’s interface is added to chat context, workspace content may be supplied in MCP calls, external actions can occur, and the agent infers next steps from returned responses. | Exact retention is model/provider-specific. The guide preserves this as a runtime boundary and sends readers to the selected host/model policy. |
| [Notion Agent APIs overview](https://developers.notion.com/guides/notion-agent-apis/overview) — Notion Docs, reviewed 2026-09-06 | The public-beta Agent APIs bring Custom Agents into external apps and workflows. A PAT acts as its owner; a connection token needs the interact-with-agents capability and access to agents shared with that connection. Read access covers an agent and its sessions. | This is a separate REST API route from the hosted MCP session tools; its event schema should not be substituted for the MCP tool results. |
| [Notion Agent APIs quickstart](https://developers.notion.com/guides/notion-agent-apis/quickstart) — Notion Docs, reviewed 2026-09-06 | The quickstart queries an accessible Custom Agent, starts a session, polls its asynchronous status, then reads an `agent.message` from session events. It documents PAT and internal-connection token paths and Business/Enterprise availability. | No account or token operation was performed for this review. |
| [Create or update a session](https://developers.notion.com/reference/notion-agent-apis/update-session) — Notion Docs, reviewed 2026-09-06 | Omit `session_id` to start; pass it back to continue. The endpoint accepts a message, attachments, metadata, and prompt context, and can stream a turn with server-sent events. Responses expose session status, required actions, and errors. | The reference does not make the Custom Agent’s underlying page contents a raw API response. |
| [Retrieve a session](https://developers.notion.com/reference/notion-agent-apis/retrieve-session) — Notion Docs, reviewed 2026-09-06 | Retrieves session status and metadata, including model metadata, required actions, and errors; the page directs clients to session events for messages and agent thinking. | Retrieval alone is not the agent’s reply content. |
| [Query sessions](https://developers.notion.com/reference/notion-agent-apis/query-sessions) — Notion Docs, reviewed 2026-09-06 | Lists accessible sessions with IDs, agent/version, status, creator, model, timestamps, required actions/errors, trigger labels, tool-call counts, credit usage, runs, and message counts. | Availability and fields are subject to the Agent API’s access controls and beta status. |
| [Query session events](https://developers.notion.com/reference/notion-agent-apis/query-session-events) — Notion Docs, reviewed 2026-09-06 | Pages an accessible session’s event history. User/agent message events include typed content; tool-call events identify the tool and lifecycle status but omit tool inputs and outputs. | The event stream therefore supports execution inspection without proving raw tool-data export. |
| [Cancel a session](https://developers.notion.com/reference/notion-agent-apis/cancel-session) — Notion Docs, reviewed 2026-09-06 | The Agent API exposes an endpoint to stop an in-progress session. | Cancellation is a session control, not proof that already emitted data was deleted or that an MCP credential was revoked. |
| [Understand pricing for Custom Agents](https://www.notion.com/help/buy-and-track-notion-credits-for-custom-agents) — Notion Help, reviewed 2026-09-06 | Custom Agent runs consume shared workspace Notion credits. Usage depends on content read, steps/actions, frequency, and model. The dashboard shows exact usage; published examples use $10 per 1,000 credits; agents pause when credits run out. | Examples are estimates, not a universal per-run price. This does not prove that an agent can purchase credits or change plans. |
| [Track usage in the Notion credits dashboard](https://www.notion.com/help/track-usage-in-the-notion-credits-dashboard) — Notion Help, reviewed 2026-09-06 | Admins and eligible creators can inspect workspace/agent credit usage and pacing in the dashboard. | Dashboard visibility depends on plan and role; it is not a public API result from this review. |
| [Request limits](https://developers.notion.com/reference/request-limits) — Notion Docs, reviewed 2026-09-06 | Direct API requests have documented rate, retry, and payload constraints. These remain operational limits rather than a paid-plan success guarantee. | API limits do not establish ordinary MCP billing or Custom Agent credit consumption. |

## Editorial decisions and implementation notes

- Keep the four actions unchanged: sign-up remains unknown, connect-account is a
  human OAuth step, buy-subscribe remains unassessed, and use-product remains
  agent-ready with plan/tool checks.
- Keep all five interfaces separate: MCP tools are official; MCP Apps remain
  unknown; API and CLI retain their separate credential models; local files
  remain unknown. A Notion Custom Agent is described as a separate hosted agent
  session, not silently relabeled as an MCP App.
- The ordinary MCP section distinguishes the OAuth caller’s permissions from
  the Custom Agent’s own resource permissions and records the primary MCP
  session flow: discover an agent, spawn a session, wait or poll, send a follow-
  up, stop a run, and inspect session events. The separate Agent API section
  records its REST session flow and its different returned event shape.
- Billing is qualified: ordinary MCP per-call pricing is not established in the
  reviewed sources; Custom Agent runs use shared Notion credits and can pause at
  exhaustion. The guide does not claim autonomous purchasing or upgrading.
- The guide states that host/model retention and training are not established by
  the Notion MCP pages. It does state the documented context boundary and keeps
  the host/model retention policy as an unknown to check separately.

## Validation and handoff

Changed paths owned by this task:

- `content/products/en/notion.md`
- `ops/research/notion-permissions-2026-09-06.md`
- `ops/conversations/tasks/2026-09-06__site__notion-permissions__notion-editor.md`

No commit, deployment, account operation, API operation, or broad test was run.
The integrator should run the repository’s conversation check and narrowest
catalog/content validation, verify generated twins, and publish from the merged
checkout. This task is review-ready pending integrator validation.

## Final integrator edits

Simplified the public guide to focus on ordinary MCP versus MCP Custom Agent sessions, own-resource permissions, event/data-flow uncertainty, sharing/revocation and credits. Removed API endpoint schema details from public copy to avoid suggesting parity with MCP and reduced duplicate plan prose. Agent API overview remains as a distinct public-beta route. Independently opened supported-tools, permissions, pricing and API overview. Repaired source references after trimming unused source entries. No raw session export or privacy assurance is claimed.
