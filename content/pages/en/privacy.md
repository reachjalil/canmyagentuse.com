---
title: Privacy
description: How Can My Agent Use handles website requests, plugin queries, product submissions, corrections and public review receipts.
slug: privacy
locale: en
seoTitle: Privacy for the website and plugin | Can My Agent Use
socialTitle: How the catalog handles your data
socialDescription: What the public plugin reads and what happens to a correction or app submission.
llmSummary: No catalog account is needed. Public MCP queries are processed to answer requests. The handler does not store query bodies. Submitted evidence, optional contact information and anti-spam hashes are stored separately for editorial review.
audience: Visitors, plugin users and contributors.
contentKind: page
status: published
tags: [privacy, plugin]
updated: 2027-01-01
published: 2026-08-28
summary: How requests, plugin inputs and optional contributions are handled.
---

You can read Can My Agent Use and use the public plugin without an account. Please leave credentials, customer data and private documents out of requests.

## Website and plugin requests

Directory filters run in your browser. Search suggestions can save up to three recent catalog paths in local storage. Clear site data in your browser to remove them. Opening a search URL sends the URL, including any search terms, to our service. The plugin sends the tool name and supplied arguments to our MCP server to find records, compare services or check a capability. Arguments can include a search phrase, product identifiers, a release track or a filter. Use short public names.

The MCP handler reads the published catalog and returns results to your client. It does not store query bodies, contact the listed services or read connected accounts. The app or agent you use to ask a question has its own data practices.

We use Cloudflare to host the site, deliver requests and monitor operation. Cloudflare can process request metadata including IP address, browser details, requested path, time and response status. The site also uses Cloudflare Web Analytics for traffic and performance measurements. See [Cloudflare’s privacy policy](https://www.cloudflare.com/privacypolicy/). External evidence links and sponsor links take you to other sites with their own policies.

## Corrections and app submissions

If you submit a report or suggest an app, we store the submitted details, source URLs, optional affiliation and contact information, review decisions and timestamps in our Cloudflare D1 editorial queue. We use them to evaluate evidence, identify duplicates and follow up if you allow contact. The form handler stores a salted hash derived from the client IP address and user agent for rate limiting and a separate fingerprint of the submission for duplicate detection.

Anyone with a receipt link can view review status, dates, the relevant catalog target and editorial outcomes. Keep private information out of proposed changes. Receipt pages omit your contact details and the private submission notes. Public guides cite public evidence.

The queue retains records for review and decision history. It has no automatic expiry. For a correction or removal request, use [Report a catalog issue](/report), choose **Other catalog issue** and give only your receipt ID and the request. Avoid posting personal information in a public issue. For questions about plugin operation see [plugin support](/plugin#support).
