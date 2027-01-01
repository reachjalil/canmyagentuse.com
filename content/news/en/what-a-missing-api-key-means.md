---
title: "What a missing API key actually allows"
description: "A September 21, 2026 documentation review of keyless search, paid no-key requests, design handoff, and when a browser session is the wrong first tool."
slug: what-a-missing-api-key-means
locale: en
seoTitle: "What a missing API key actually allows | Can My Agent Use"
socialTitle: "No API key does not mean one thing"
socialDescription: "Keyless search, wallet-paid search, design candidates, and browser sessions are different permissions."
llmSummary: "Documentation review dated September 21, 2026. Compares Exa, Firecrawl, Parallel, and Tavily keyless routes with Canva and Browserbase, which require accounts. Parallel’s anonymous MCP uses fast mode, the CLI defaults to basic, and the Search API defaults to advanced when mode is omitted. Tavily keyless Search and Extract require the header X-Tavily-Access-Mode: keyless; x402 is a separate $0.01 advanced search. Canva candidates are not saved designs until create-design-from-candidate, and export URLs expire. Browserbase Fetch does not run JavaScript and is not the same tool as its MCP browser. No live provider call or payment was made. The September 11 signup audit remains a 40-guide snapshot."
audience: "People choosing a web, design, or browser tool for an agent, and developers who configure those connections."
contentKind: news
status: published
tags: [app-usage, web-search, mcp, canva, browserbase, parallel, tavily, research]
updated: 2026-09-21
published: 2026-09-21
summary: "Four new guides, read against the September 11 catalog, show that “no API key” is a different permission on every service."
---

The September 11 catalog could already say whether an agent might search with Exa or extract a page with Firecrawl. It could not yet say how a design gets saved, when a browser is worth opening, or which search call is actually free. Those gaps are now separate guides for [Canva](/products/canva), [Browserbase](/products/browserbase), [Parallel](/products/parallel), and [Tavily](/products/tavily).

This note is a documentation review read on September 21, 2026. No query was sent, no design was created, and no wallet was charged. The [September 11 signup study](/agent-signup) still describes its original 40 guides. It is not a count of the catalog after these additions.

## “No API key” is not one permission

| Route | What can start | What that call is not |
| --- | --- | --- |
| [Exa](/products/exa) hosted MCP | Limited search and page fetch | Exa Agent, and not the wallet-paid x402 request |
| [Firecrawl](/products/firecrawl) keyless MCP | Search, Scrape, and Parse | The broader authenticated tool list, and not proof the target page returned 200 |
| [Parallel](/products/parallel) Search MCP | `web_search` and `web_fetch` on `https://search.parallel.ai/mcp` | The OAuth URL, which returns 401 with no login, and not Task MCP research |
| [Tavily](/products/tavily) keyless header | Search and Extract | Crawl, Map, and Research, and not the $0.01 x402 search |
| [Browserbase](/products/browserbase) | Nothing in this review | Search, Fetch, and the MCP browser all use a dashboard key |
| [Canva](/products/canva) | Nothing in this review | Every reviewed design tool waits for that person’s OAuth |

A client that only stores a URL can use Parallel’s anonymous server. The same client cannot use Tavily’s keyless tier, because Tavily requires the header `X-Tavily-Access-Mode: keyless`. Without the header, the Tavily MCP asks the user to sign in. Tavily also hosts `https://docs.tavily.com/mcp`, which needs no key because it searches Tavily’s own docs, not the web.

If a Tavily request sends that keyless header and a valid Bearer key together, the key wins. The call spends the account, not the anonymous budget.

## Parallel does not have one default mode

Leaving the mode unset is a different choice on each Parallel interface:

- Anonymous Search MCP runs in `fast` mode, and it ignores connection-level overrides until a key or OAuth is present.
- `parallel-cli search` defaults to `basic`.
- The Search API defaults to `advanced` when `mode` is omitted.

`fast` is about 700 milliseconds and $1 per 1,000 requests. `basic` and `advanced` are $5 per 1,000. `advanced` is the slower, deeper pipeline, about 3 seconds. An agent that “just searches” on the API is buying the expensive default. An agent on the anonymous MCP is not.

Excerpt budgets differ too. The MCP caps a call at roughly 25,000 excerpt characters. The CLI sends 60,000 unless you change it. The API uses a dynamic budget when the total is omitted.

Research stays asynchronous. Task MCP’s `getStatus` is the cheap read. `getResultMarkdown` is for a finished run, and Parallel says the client needs another turn before that result call. A run id is not the report.

## A design candidate is not a file

Canva’s `generate-design` returns candidates and tells the assistant to show them to a person rather than pick one. `create-design-from-candidate` needs both the chosen candidate id and the generation job id. Until that second call, there is no saved design id and no edit URL.

Edits sit in a transaction. Skip the commit and Canva discards them. If someone changes the same design in the browser during the transaction, the commit can fail because the snapshot is stale. The fix is a new transaction, not a retry of the old one.

Export is another job. The download URLs expire. A design that uses premium elements can fail with `license_required` even though export exists on every plan. Free export is standard quality. Lossless PNG and transparent backgrounds are Pro and above. Resize is Pro and above. `autofill-design` is Enterprise only. The tools table lists brand-template search and creation as Pro and above, while the access page groups brand kits and brand templates with Enterprise. Check the tool, not the word “Canva.”

## Fetch the page before you browse it

Browserbase splits the work into three prices. Search returns URLs and does not open a browser. Fetch reads one URL, does not run JavaScript, does not follow redirects unless asked, and stops at 5 MB or 60 seconds. A completed Fetch still includes the target’s `statusCode`, so the call can finish and the page can be a 403. A 502 means the body was too large. A 504 means the timeout. A 403 on Search itself means the Search API is not enabled for the project. Those codes are not interchangeable.

Markdown and JSON are Fetch Extract, priced apart from a raw fetch. Proxies are priced apart again. The MCP server at `https://mcp.browserbase.com/mcp` exposes session tools: start, navigate, act, observe, extract, and end. It does not expose Search or Fetch. Connecting “the Browserbase MCP” does not give the agent the cheap path.

On the free plan the tables list 1 browser hour, 15-minute sessions, 1,000 Search calls, 1,000 Fetch calls, and 3 agent calls. The overage cells in that column say N/A. Paid columns list dollar rates. N/A is not, in this review, either a proven hard stop or permission to continue.

## What to ask before connecting anything

1. Which interface is the host actually using: anonymous MCP, a header, an API with a default mode, or a CLI flag?
2. What artifact proves the task finished: source URL, target status, design id, export job, or research run that has been read back?
3. What does the next call cost if the agent repeats it: a keyless cap whose number is unpublished, a credit, a browser minute, or a wallet charge?
4. Which step is still a person’s: choosing a Canva candidate, approving a click, or paying for a plan?

The matching guides are [Canva](/products/canva), [Browserbase](/products/browserbase), [Parallel](/products/parallel), [Tavily](/products/tavily), [Exa](/products/exa), and [Firecrawl](/products/firecrawl).
