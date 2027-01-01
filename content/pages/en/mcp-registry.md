---
title: MCP server directory
slug: mcp-registry
locale: en
seoTitle: Search the MCP server registry by name | Can My Agent Use
description: Find MCP server listings by name, version and HTTPS availability in registry metadata. Check which services have separate guides with dated evidence.
socialTitle: Find an MCP server by name
socialDescription: Search a dated snapshot of the public MCP Registry and learn what a listing actually tells you.
llmSummary: Search a dated snapshot of active names in the official MCP Registry. Each listing has a version, registry update date and fixed HTTPS host count. These are unreviewed leads and cannot establish compatibility.
audience: People looking for an MCP server and developers comparing integrations.
contentKind: page
status: published
tags: [MCP, registry, directory, tools]
updated: 2027-01-01
published: 2027-01-01
canonicalPath: /mcp-registry
previewImageAlt: Search the public MCP registry for an agent integration.
summary: Find MCP server names and compare the results with reviewed routes.
---

## What does a listing tell me?

The [official MCP Registry](https://registry.modelcontextprotocol.io/) collects server metadata. We take the latest active record for each unique name and keep the version, update date and number of distinct fixed HTTPS hostnames. A zero can mean local installation, a URL template or another transport. We do not contact the advertised servers. A publisher can use a product's name in a third-party integration.

To check a result, follow its registry record, identify the publisher and look for the same integration in the product's own documentation. Use the [product guides](/products) to see who needs to approve access. Check your [agent client](/harnesses) separately. An MCP tool and an interactive MCP App require different capabilities.

## Download and search

The [JSON snapshot](/api/v1/mcp-registry.json) includes the collection timestamp, source, scope and column names. Each row contains `name`, `version`, `updated` and `httpsHosts`, in that order. Our [agent plugin](/plugin) can look up a prefix with `search_registry`. Use `search_catalog` for reviewed guides.

The snapshot covers the pages returned during collection. A name that changed or disappeared during paging may be missing. A listing alone cannot tell you whether a service works with your account.
