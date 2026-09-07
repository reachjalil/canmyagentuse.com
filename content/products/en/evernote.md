---
{
  "title": "Evernote",
  "slug": "evernote",
  "vendor": "Evernote",
  "order": 18,
  "category": "Notes & knowledge",
  "categorySlug": "note-taking",
  "homepage": "https://evernote.com/",
  "aliases": [
    "notes",
    "notebooks",
    "ENEX",
    "EDAM",
    "Evernote MCP"
  ],
  "summary": "Official MCP beta for eligible paid accounts, plus exports and folder imports.",
  "scope": "Existing Evernote accounts using hosted MCP or file handoffs. The legacy EDAM API is deprecated; new API-key availability is unverified. Native AI Assistant is a separate interface.",
  "bestFor": "Working with existing Evernote notes when your paid account has MCP access.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": false,
    "summary": "An agent can analyze a user-supplied ENEX or HTML export without connecting to an Evernote account. Creating that export requires desktop account access; querying the live hosted MCP requires an eligible paid account and OAuth.",
    "actions": [
      {
        "name": "Analyze a supplied note export",
        "kind": "browse",
        "accessMethod": "local-tools",
        "summary": "Read selected exported note content as local files, without connecting to the live note store.",
        "entrypoint": "User-selected ENEX or HTML export",
        "inputs": "Export files and permission to read them",
        "outputs": "Summary and references to the supplied copy",
        "requirements": "An authorized user must create and supply the export. Local analysis does not update live Evernote notes or establish permission to upload them elsewhere.",
        "sourceIds": [
          "export"
        ]
      }
    ],
    "authBoundary": {
      "firstAction": "Exporting notes from the signed-in desktop app or accessing live notes through hosted MCP",
      "detail": "Desktop export requires access to the account and selected notes. Hosted MCP uses OAuth with eligible paid accounts; restricted legacy developer tokens are a separate API route.",
      "sourceIds": [
        "mcp",
        "mcp-faq",
        "export"
      ]
    }
  },
  "routes": [
    {
      "name": "Official hosted MCP beta",
      "description": "Connect a client supporting Streamable HTTP and OAuth to https://mcp.evernote.com/mcp. Paid-plan eligibility and organization controls apply.",
      "feature": "mcp-tools",
      "sourceIds": [
        "mcp",
        "mcp-faq"
      ]
    },
    {
      "name": "Exports and configured folder imports",
      "description": "Read a user-selected ENEX or HTML export, or prepare a file for an approved desktop sync folder. These workflows copy or import content rather than directly editing the live note store.",
      "feature": "workspace-files",
      "sourceIds": [
        "export",
        "sync-folders"
      ]
    },
    {
      "name": "Existing legacy API integration",
      "description": "Maintain an already authorized EDAM integration with its actual key permissions. Archived onboarding instructions do not establish that a new developer can obtain access today.",
      "feature": "connectors",
      "sourceIds": [
        "legacy",
        "legacy-faq",
        "developer-tokens"
      ]
    }
  ],
  "integrations": [
    {
      "kind": "mcp",
      "status": "official",
      "detail": "Evernote publishes a hosted OAuth MCP server in gradual beta rollout for eligible paid accounts; Free accounts are excluded.",
      "sourceIds": [
        "mcp",
        "mcp-faq"
      ]
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "Official MCP tools and Evernote's native AI Assistant do not establish an interactive MCP Apps implementation.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "The official EDAM API and SDKs are deprecated and retained for existing integrations. The legacy FAQ directs new key requests to developer-support review; successful new issuance is unverified. Developer tokens are restricted.",
      "sourceIds": [
        "legacy",
        "legacy-faq",
        "developer-tokens"
      ]
    },
    {
      "kind": "cli",
      "status": "unknown",
      "detail": "No current official Evernote product CLI was verified. Connecting a CLI-based agent to MCP does not establish a separate Evernote CLI.",
      "sourceIds": []
    },
    {
      "kind": "local-files",
      "status": "official",
      "detail": "Desktop ENEX/HTML exports and configured sync folders are supported. Changed files in a sync folder create new notes rather than updating the original note.",
      "sourceIds": [
        "export",
        "sync-folders"
      ]
    }
  ],
  "actions": [
    {
      "id": "sign-up",
      "status": "unknown",
      "summary": "Autonomous account signup is not verified.",
      "detail": "MCP starts with an existing Evernote sign-in. The legacy developer FAQ says account creation is not exposed through its public API; this does not establish whether an agent can complete web signup.",
      "sourceIds": [
        "mcp-auth",
        "legacy-faq"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Check eligibility and approve OAuth.",
      "detail": "A user signs in and approves the MCP client. Access follows the account's permissions; Business and Teams administrators can manage MCP availability for members.",
      "sourceIds": [
        "mcp-auth",
        "mcp-faq"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Paid eligibility is separate from checkout.",
      "detail": "MCP excludes Free accounts. Evernote documents plan upgrades through account billing, but the reviewed evidence does not establish autonomous subscription purchase.",
      "sourceIds": [
        "mcp-faq",
        "plans"
      ]
    },
    {
      "id": "use-product",
      "status": "conditional",
      "summary": "Read notes and make approved changes.",
      "detail": "Eligible beta accounts have official tools for note retrieval, editing, organization and tasks. Check the live client tool list and account permissions; an export also supports analysis of the supplied copy.",
      "sourceIds": [
        "mcp",
        "mcp-tools",
        "export"
      ]
    }
  ],
  "setup": [
    {
      "title": "Choose the account and one useful task",
      "actor": "You",
      "detail": "Identify the intended Evernote account, a notebook or note, and whether the task needs current cloud content or a supplied export."
    },
    {
      "title": "Check paid-plan and beta eligibility",
      "actor": "You + agent",
      "detail": "Confirm that MCP is available for the account. For managed accounts, have the administrator check member access controls before starting authorization."
    },
    {
      "title": "Authorize the actual client",
      "actor": "You",
      "detail": "Add the official endpoint in a compatible client, complete Evernote's consent flow, and review its permissions and disconnect controls. Do not substitute old developer-token instructions for MCP setup."
    },
    {
      "title": "Start with a selected read",
      "actor": "Agent",
      "detail": "Search within the requested notebook or date range, retrieve one relevant note and return its identity with a summary. Treat notebook filters as task selection, not a proven authorization boundary."
    },
    {
      "title": "Approve one concrete write",
      "actor": "You",
      "detail": "Confirm the destination notebook and proposed note content before creation or editing. For file imports, approve the target folder and expected new-note behavior. Read back the result."
    },
    {
      "title": "End the specific route",
      "actor": "You + agent",
      "detail": "Remove unused grants through the controls actually available for that connection. Disconnect a sync folder to stop future uploads; already imported notes and exported copies remain."
    }
  ],
  "sources": [
    {
      "id": "mcp",
      "title": "Evernote official hosted MCP beta",
      "href": "https://dev.evernote.com/mcp",
      "publisher": "Evernote",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "mcp-auth",
      "title": "Evernote MCP OAuth 2.0 and account permissions",
      "href": "https://dev.evernote.com/mcp/authentication",
      "publisher": "Evernote",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "mcp-faq",
      "title": "Evernote MCP paid-plan eligibility, admin controls and rate limits",
      "href": "https://dev.evernote.com/mcp/faq",
      "publisher": "Evernote",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "mcp-tools",
      "title": "Evernote MCP note, search, notebook and task tools",
      "href": "https://dev.evernote.com/mcp/tools",
      "publisher": "Evernote",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "legacy",
      "title": "Evernote deprecated EDAM API and SDKs",
      "href": "https://dev.evernote.com/legacy",
      "publisher": "Evernote",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "legacy-faq",
      "title": "Evernote legacy API keys, permissions and account-creation limits",
      "href": "https://dev.evernote.com/legacy/support/faq",
      "publisher": "Evernote",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "developer-tokens",
      "title": "Evernote developer-token availability restriction",
      "href": "https://dev.evernote.com/legacy/doc/articles/dev_tokens",
      "publisher": "Evernote",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "sandbox",
      "title": "Evernote sandbox decommissioning",
      "href": "https://dev.evernote.com/legacy/doc/articles/testing",
      "publisher": "Evernote",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "legacy-oauth",
      "title": "Evernote legacy OAuth authentication",
      "href": "https://dev.evernote.com/legacy/doc/articles/authentication",
      "publisher": "Evernote",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "legacy-revocation",
      "title": "Evernote legacy token expiry and application revocation",
      "href": "https://dev.evernote.com/legacy/doc/articles/revoked_expired_auth",
      "publisher": "Evernote",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "export",
      "title": "Export Evernote notes and notebooks as ENEX or HTML",
      "href": "https://help.evernote.com/hc/en-us/articles/209005557-Export-Notes-and-Notebooks-as-ENEX-or-HTML",
      "publisher": "Evernote",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "import",
      "title": "Import Evernote ENEX notes and notebook structure",
      "href": "https://help.evernote.com/hc/en-us/articles/360035153274-How-To-Import-Notes-and-Notebooks",
      "publisher": "Evernote",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "sync-folders",
      "title": "Evernote desktop sync folders and repeated imports",
      "href": "https://help.evernote.com/hc/en-us/articles/209004967-Sync-your-local-folders-former-Import-Folder-feature",
      "publisher": "Evernote",
      "reviewedAt": "2026-09-04"
    },
    {
      "id": "plans",
      "title": "Evernote current plans, content limits and device sync",
      "href": "https://evernote.com/compare-plans",
      "publisher": "Evernote",
      "reviewedAt": "2026-09-06"
    },
    {
      "id": "native-ai",
      "title": "Evernote native AI Assistant capabilities and limitations",
      "href": "https://help.evernote.com/hc/en-us/articles/46319409880211-AI-Assistant",
      "publisher": "Evernote",
      "reviewedAt": "2026-09-04"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Evernote? MCP beta, API limits and exports",
  "socialTitle": "Can my agent use Evernote?",
  "socialDescription": "Official MCP beta for eligible paid accounts, plus exports and folder imports.",
  "description": "Official MCP beta for eligible paid accounts, plus exports and folder imports.",
  "llmSummary": "Evernote has an official hosted MCP beta for eligible paid accounts. Legacy EDAM is deprecated with new key access unverified; desktop exports and folder imports provide separate file workflows.",
  "audience": "People choosing note-taking products that an outside agent can use.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "evernote",
    "note-taking",
    "products",
    "mcp",
    "api",
    "exports",
    "permissions"
  ],
  "updated": "2026-09-06",
  "published": "2026-09-06",
  "canonicalPath": "/products/evernote",
  "previewImageAlt": "Can My Agent Use guide to Evernote MCP, account access and exports."
}
---

## Start with the official MCP beta

Evernote now publishes `https://mcp.evernote.com/mcp`. It is a gradual beta rollout, so availability and tools can change. The FAQ includes paid personal, Business and Teams accounts, excludes Free, and gives managed-account administrators control over access. Calls have per-minute limits per tool and across tools. [MCP overview](https://dev.evernote.com/mcp), [eligibility and limits](https://dev.evernote.com/mcp/faq).

Compatible clients authorize through OAuth 2.0 at `accounts.evernote.com`; Dynamic Client Registration avoids creating an app or copying a legacy API key. Access follows the user's existing account permissions. The reviewed documentation does not establish a read-only mode or a notebook-limited grant. A search filter narrows the task, not necessarily the credential. [MCP authentication](https://dev.evernote.com/mcp/authentication).

## Legacy API documentation is not new developer access

Evernote labels EDAM and its SDKs deprecated, retaining them for existing integrations. The archived FAQ describes requesting keys, but this review does not verify that new keys are currently issued. Developer tokens are expressly unavailable except for proven necessity. [Legacy status](https://dev.evernote.com/legacy), [key FAQ](https://dev.evernote.com/legacy/support/faq), [token restriction](https://dev.evernote.com/legacy/doc/articles/dev_tokens).

Existing integrations use their approved credentials and legacy OAuth flow; Basic access does not permit reading existing notes, while Full access does. Old sandbox tutorials are obsolete: that environment was decommissioned on **November 15, 2023**. Do not assume a sandbox credential or historical activation instructions establish production access. [Legacy OAuth](https://dev.evernote.com/legacy/doc/articles/authentication), [permissions](https://dev.evernote.com/legacy/support/faq), [sandbox closure](https://dev.evernote.com/legacy/doc/articles/testing).

## Retrieve one note before approving a change

Suggested first task, not executed here: search a named notebook within an agreed date range, retrieve one relevant note, and summarize it with its title and identifier. The official tools include `search_notes`, `get_note`, `create_note` and `edit_note`; task tools differ between individual and business accounts. [Tool reference](https://dev.evernote.com/mcp/tools).

Then draft a new note with an explicit destination and proposed content. Obtain approval before creating it, and retrieve the returned note to verify the result. This avoids silently overwriting the source material. MCP tools do not establish an interactive MCP Apps interface.

## Files offer exports and ingestion, with different effects

Mac and Windows can export ENEX or HTML, including on Free; web export is unavailable. You can select up to 100 notes or an entire notebook. Give the agent only the export needed for its task. Editing that copy does not update the cloud note. [Export formats and limits](https://help.evernote.com/hc/en-us/articles/209005557-Export-Notes-and-Notebooks-as-ENEX-or-HTML).

ENEX import places notes into an imported notebook and does not preserve the original notebook structure. Treat re-import as a separate content-creation step. [Import behavior](https://help.evernote.com/hc/en-us/articles/360035153274-How-To-Import-Notes-and-Notebooks).

Desktop sync folders automatically ingest files into a selected notebook. Editing a watched file imports it again as a **new note**. Removing the folder stops future uploads and leaves imported content intact. Approve folder contents and destination before enabling this route. [Sync-folder semantics](https://help.evernote.com/hc/en-us/articles/209004967-Sync-your-local-folders-former-Import-Folder-feature).

## Match the plan and interface to your workflow

Free currently allows 50 notes, one notebook and one synced device. Starter lists 1,000 notes, 20 notebooks and three devices; Advanced lists unlimited notes and device sync subject to safeguards. Check remaining capacity before imports. Subscription upgrades have a documented billing flow; autonomous checkout remains unverified. [Plan comparison](https://evernote.com/compare-plans).

Evernote's native AI Assistant is a separate desktop/web feature available to V11 users, with plan-dependent usage limits. Its presence does not confer paid MCP eligibility or outside-agent authorization. [Native assistant](https://help.evernote.com/hc/en-us/articles/46319409880211-AI-Assistant).

## Keep signup and revocation explicit

MCP authorization starts with an existing account. The legacy FAQ explicitly says its account-creation API is not public; autonomous web signup remains unverified. [Account-creation boundary](https://dev.evernote.com/legacy/support/faq).

Legacy integrations document revocation through Account Settings → Security → Applications and must handle `AUTH_EXPIRED`. The new MCP documentation reviewed does not specify its grant-revocation screen; confirm the actual connection controls instead of assuming the legacy token mechanism applies to OAuth 2.0. [Legacy revocation](https://dev.evernote.com/legacy/doc/articles/revoked_expired_auth), [MCP authorization](https://dev.evernote.com/mcp/authentication).
