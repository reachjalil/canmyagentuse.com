---
{
  "title": "World Bank Indicators",
  "slug": "world-bank",
  "vendor": "World Bank",
  "category": "Research & public data",
  "categorySlug": "research-data",
  "order": 55,
  "homepage": "https://data.worldbank.org/",
  "aliases": [
    "World Development Indicators",
    "WDI",
    "population data",
    "economic data",
    "World Bank API"
  ],
  "summary": "Retrieve a public World Bank indicator for one country and year without a key. Check units, dates and missing observations before comparing countries. Return the country code, indicator code, year and numeric value. Verify the response page count. Keep null values distinct from zero.",
  "scope": "Documentation review of World Bank Indicators for this task. Findings apply to the routes and permissions listed below.",
  "bestFor": "Building a small, reproducible table of country indicators.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": true,
    "summary": "Retrieve a public World Bank indicator for one country and year without a key. Check units, dates and missing observations before comparing countries.",
    "actions": [
      {
        "name": "Read a public time series",
        "kind": "browse",
        "accessMethod": "public-api",
        "entrypoint": "https://api.worldbank.org/v2/country/{country}/indicator/{indicator}?format=json",
        "inputs": "A country code, indicator code and year or range",
        "outputs": "Pagination metadata and a list of dated observations",
        "summary": "Retrieve a public World Bank indicator for one country and year without a key. Check units, dates and missing observations before comparing countries.",
        "sourceIds": [
          "intro",
          "calls",
          "indicators"
        ]
      }
    ],
    "authBoundary": {
      "firstAction": "No sign-in step documented for public observations",
      "detail": "The v2 Indicators API requires no API key. This guide covers public observations only and does not establish any authenticated write operation.",
      "sourceIds": [
        "intro"
      ]
    }
  },
  "actions": [
    {
      "id": "sign-up",
      "status": "conditional",
      "summary": "The public lookup can run before signup.",
      "detail": "Reading this public result leaves the account uncreated. Automated registration remains unverified.",
      "sourceIds": [
        "intro",
        "calls",
        "indicators"
      ]
    },
    {
      "id": "connect-account",
      "status": "unknown",
      "summary": "The public request uses no private credential.",
      "detail": "The v2 Indicators API requires no API key. This guide covers public observations only and does not establish any authenticated write operation.",
      "sourceIds": [
        "intro"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Automated checkout is unverified.",
      "detail": "The reviewed World Bank Indicators workflow covers building a small, reproducible table of country indicators. It does not establish billing authority.",
      "sourceIds": []
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Retrieve a public World Bank indicator for one country and year without a key. Check units, dates and missing observations before comparing countries.",
      "detail": "Return the country code, indicator code, year and numeric value. Verify the response page count. Keep null values distinct from zero.",
      "sourceIds": [
        "intro",
        "calls",
        "indicators"
      ]
    }
  ],
  "integrations": [
    {
      "kind": "mcp",
      "status": "unknown",
      "detail": "The sources for this task do not establish a MCP server for World Bank Indicators.",
      "sourceIds": []
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The sources for this task do not establish an interactive MCP App for World Bank Indicators.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "Use version 2 of the Indicators API. Request JSON explicitly, narrow the date range and inspect pagination before combining results.",
      "sourceIds": [
        "intro",
        "calls",
        "indicators"
      ]
    },
    {
      "kind": "cli",
      "status": "unknown",
      "detail": "The sources for this task do not establish a command line interface for World Bank Indicators.",
      "sourceIds": []
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "The sources for this task do not establish a local file workflow for World Bank Indicators.",
      "sourceIds": []
    }
  ],
  "routes": [
    {
      "name": "Read a country indicator",
      "description": "Use version 2 of the Indicators API. Request JSON explicitly, narrow the date range and inspect pagination before combining results.",
      "feature": "connectors",
      "sourceIds": [
        "intro",
        "calls",
        "indicators"
      ]
    }
  ],
  "setup": [
    {
      "actor": "You",
      "title": "Define the lookup",
      "detail": "A country code, indicator code and year or range."
    },
    {
      "actor": "Agent",
      "title": "Read a country indicator",
      "detail": "Retrieve a public World Bank indicator for one country and year without a key. Check units, dates and missing observations before comparing countries."
    },
    {
      "actor": "You + agent",
      "title": "Check the result",
      "detail": "Return the country code, indicator code, year and numeric value. Verify the response page count. Keep null values distinct from zero."
    }
  ],
  "sources": [
    {
      "id": "intro",
      "title": "Indicators API access and authentication",
      "href": "https://datahelpdesk.worldbank.org/knowledgebase/articles/889392-about-the-indicators-api",
      "publisher": "World Bank",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "calls",
      "title": "Basic call structure, dates and pagination",
      "href": "https://datahelpdesk.worldbank.org/knowledgebase/articles/898581-api-basic-call-structures",
      "publisher": "World Bank",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "indicators",
      "title": "Indicator API queries",
      "href": "https://datahelpdesk.worldbank.org/knowledgebase/articles/898599-indicator-api-queries",
      "publisher": "World Bank",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use World Bank Indicators? Read a country indicator",
  "description": "Retrieve a public World Bank indicator for one country and year without a key. Check units, dates and missing observations before comparing countries.",
  "socialTitle": "Can my agent use World Bank Indicators?",
  "socialDescription": "Retrieve a public World Bank indicator for one country and year without a key. Check units, dates and missing observations before comparing countries.",
  "llmSummary": "Retrieve a public World Bank indicator for one country and year without a key. Check units, dates and missing observations before comparing countries. Return the country code, indicator code, year and numeric value. Verify the response page count. Keep null values distinct from zero. The v2 Indicators API requires no API key. This guide covers public observations only and does not establish any authenticated write operation.",
  "audience": "People connecting AI assistants to World Bank Indicators and developers checking access requirements.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "world-bank",
    "research-data",
    "api"
  ],
  "updated": "2027-01-01",
  "published": "2027-01-01",
  "canonicalPath": "/products/world-bank",
  "previewImageAlt": "Can My Agent Use guide to World Bank Indicators access and setup.",
  "publicRead": {
    "url": "https://api.worldbank.org/v2/country/BR/indicator/SP.POP.TOTL?date=2020&format=json",
    "task": "Read one population observation",
    "checkedAt": "2027-01-01T19:47:38.828Z",
    "result": "Brazil, 2020, SP.POP.TOTL. One numeric observation returned.",
    "status": 200
  }
}
---

## Reproduce the same observation

> Use the World Bank Indicators API to fetch total population for Brazil in 2020. Return the exact URL, indicator code, country code, year and value. If the observation is missing, say so.

For this example the country is BR and the indicator is SP.POP.TOTL. The [request format](https://datahelpdesk.worldbank.org/knowledgebase/articles/898581-api-basic-call-structures) allows a specific year. Record it even if the user asked for the newest available value. Two countries can report their newest observations for different years.

Keep the retrieval date with the result. The provider can revise values after the original publication.

## Related guides

Use [Crossref](/products/crossref) to identify research papers and [Google Sheets](/products/google-sheets) to store a table after authorization.

