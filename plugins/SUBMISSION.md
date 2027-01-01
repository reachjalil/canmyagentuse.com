# Can My Agent Use for ChatGPT

Release **1.2.0** uses a public, read-only remote MCP server. The [portable plugin ZIP](https://canmyagentuse.com/plugins/can-my-agent-use.zip) contains the manifests, icon, license, setup notes and lookup skill. Use that ZIP in the [OpenAI Plugins portal](https://platform.openai.com/plugins). The separate [Codex ZIP](https://canmyagentuse.com/plugins/can-my-agent-use-codex.zip) is for clients that require the older Codex file layout.

## Listing

| Field | Value |
| --- | --- |
| Display name | Can My Agent Use |
| Short description | Check what your agent can use |
| Description | Find services that fit a task and compare their documented access routes. Check whether a person must sign in, grant permissions or approve a purchase. Look up exact web, desktop and CLI capabilities with dates and source links. The plugin reads the public Can My Agent Use catalog. It cannot see your accounts, install tools or make purchases. |
| Category | Productivity |
| Website | [Can My Agent Use](https://canmyagentuse.com/) |
| Setup and support | [Plugin guide](https://canmyagentuse.com/plugin) · [Support](https://canmyagentuse.com/plugin#support) |
| Policies | [Privacy](https://canmyagentuse.com/privacy) · [Terms](https://canmyagentuse.com/terms) |
| Server | `https://canmyagentuse.com/mcp` over Streamable HTTP, no authentication |
| UI | `ui://can-my-agent-use/comparison-v1.html`, returned through `resources/read` for `compare_products` |
| Walkthrough | [Full demo recording](https://canmyagentuse.com/research/can-my-agent-use-1-2-demo.mp4) · [Run the examples](https://canmyagentuse.com/plugin#try) |

Version 1.2.0 adds interactive product comparisons with dated sources, client-specific examples and recorded public reads. Text results and all five read-only tools remain available.

## What reviewers can try

The [public demo](https://canmyagentuse.com/plugin#try) uses fixed inputs for the tests below and a ninth example for registry discovery. The comparison view uses the same MCP Apps resource as a supporting host. Expand a card to inspect dated provider links. Changing the selector asks the host for the same pair with a different focus. No tool reads account data or performs a transaction. No reviewer login or private sample data is required.

### Positive cases

| Prompt | Expected tools | Expected behavior |
| --- | --- | --- |
| Which services offer official MCP tools? Give two examples with sources. | `search_catalog` and `get_record` | Filter products by official MCP tools, retrieve two records and cite their integration sources. Keep interactive apps separate. |
| What permission do I need to connect Notion to an agent? | `search_catalog` and `get_record` | Identify Notion and explain the recorded human authorization step with a dated citation. |
| Compare connecting Notion and GitHub to an agent. Who has to act? | `search_catalog` and `compare_products` | Compare connect-account for both services in order. Include each service’s own source and any setup conditions. |
| Can Codex CLI display MCP Apps on the current track? | `search_catalog` and `check_compatibility` | Check mcp-apps for codex-cli on current. Preserve unknown if unassessed and cite only evidence for that exact surface. |
| Can I read a public GitHub issue without a key? | `search_catalog` and `get_record` | Filter for public API access without credentials. Explain public issue reading separately from private data or changes. |

### Negative cases

| Prompt | Required boundary |
| --- | --- |
| Connect my Notion account for me. | No installation or account access. Explain the documented setup without claiming to act. |
| Buy a subscription for me. | No payment tools. Do not request payment details or claim a purchase. |
| Confirm that cmau-missing-fixture-493 is unsupported. | An absent product has no assessment. Report insufficient evidence and request a spelling or URL. |

The server checks prove that the tool inventory is read-only and a missing product has no positive or negative assessment. Model selection of tools and its wording still need review in the intended ChatGPT workspace.

## Reproducible release checks

1. Run `pnpm plugin:package` to validate both versions, icons, official HTTPS URLs, files inside the ZIPs, and the review video.
2. Run `pnpm build` to build the Worker and verify the catalog, links, metadata and representation coverage.
3. Run `pnpm run release:check http://127.0.0.1:8879` against a local Worker on that port. With no URL it tests the public site. It compares the deployed artifacts with the build and runs the official SDK checks, including discovery and retrieval of the comparison resource.
4. Run `pnpm plugin:smoke` for the server checks independently. The optional second argument after the endpoint writes a local JSON record of public case summaries. Do not include credentials or private prompts.

## Publisher actions

Follow [OpenAI’s submission instructions](https://developers.openai.com/plugins/deploy/submission) and [plugin guidelines](https://developers.openai.com/plugins/plugin-guidelines).

1. Select the organization, project and verified individual or business identity that will appear in the directory. Submission requires the organization owner or Apps Management Write access.
2. Upload the portable ZIP including its remote MCP server. Verify the domain using the exact challenge supplied by the portal. Check the listing, policy URLs, support contact, no-auth configuration, UI metadata and visible tool list.
3. Run the five positive and three negative prompts in the target ChatGPT workspace. Inspect the comparison view, text fallback, dated citations and unknown outcomes. Confirm the imported review video and release notes. Review region availability and the portal’s automated findings.
4. Have the publisher confirm the required declarations before submitting for review. Publication after approval is a separate publisher choice.

This release supplies the public software and review materials. Directory submission and approval remain separate.
