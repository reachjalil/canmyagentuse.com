---
{
  "title": "Crossref",
  "slug": "crossref",
  "vendor": "Crossref",
  "category": "Research & public data",
  "categorySlug": "research-data",
  "order": 54,
  "homepage": "https://www.crossref.org/",
  "aliases": [
    "DOI lookup",
    "research papers",
    "bibliography",
    "citations"
  ],
  "summary": "Resolve a DOI to a work title, publisher and publication dates with Crossref’s public API. No account is needed for the public request. Compare the DOI in the response to the requested identifier and preserve the date type. Missing author or date fields should stay blank until another source supplies them.",
  "scope": "Documentation review of Crossref for this task. Findings apply to the routes and permissions listed below.",
  "bestFor": "Confirming a paper’s identity before generating a citation.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": true,
    "summary": "Resolve a DOI to a work title, publisher and publication dates with Crossref’s public API. No account is needed for the public request.",
    "actions": [
      {
        "name": "Resolve one DOI",
        "kind": "browse",
        "accessMethod": "public-api",
        "entrypoint": "https://api.crossref.org/works/{doi}",
        "inputs": "An exact DOI including its prefix and suffix",
        "outputs": "Bibliographic metadata deposited for that work",
        "summary": "Resolve a DOI to a work title, publisher and publication dates with Crossref’s public API. No account is needed for the public request.",
        "sourceIds": [
          "api",
          "access"
        ]
      }
    ],
    "authBoundary": {
      "firstAction": "Accessing the Metadata Plus pool",
      "detail": "Crossref’s public API does not require identification. The polite pool accepts contact information. Metadata Plus has a separate authenticated service.",
      "sourceIds": [
        "access"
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
        "api",
        "access"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "For Metadata Plus, an authorized subscriber supplies the service credential through the client’s secure configuration.",
      "detail": "Crossref’s public API does not require identification. The polite pool accepts contact information. Metadata Plus has a separate authenticated service.",
      "sourceIds": [
        "access"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Automated checkout is unverified.",
      "detail": "The paid pool has different access and rate limits. A subscription is separate from resolving a public DOI.",
      "sourceIds": [
        "access"
      ]
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Resolve a DOI to a work title, publisher and publication dates with Crossref’s public API. No account is needed for the public request.",
      "detail": "Compare the DOI in the response to the requested identifier and preserve the date type. Missing author or date fields should stay blank until another source supplies them.",
      "sourceIds": [
        "api",
        "access"
      ]
    }
  ],
  "integrations": [
    {
      "kind": "mcp",
      "status": "unknown",
      "detail": "The sources for this task do not establish a MCP server for Crossref.",
      "sourceIds": []
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The sources for this task do not establish an interactive MCP App for Crossref.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "Use the works endpoint for a known DOI. Cache repeated results and check response headers for the pool’s current rate limits.",
      "sourceIds": [
        "api",
        "access"
      ]
    },
    {
      "kind": "cli",
      "status": "unknown",
      "detail": "The sources for this task do not establish a command line interface for Crossref.",
      "sourceIds": []
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "The sources for this task do not establish a local file workflow for Crossref.",
      "sourceIds": []
    }
  ],
  "routes": [
    {
      "name": "Look up a DOI",
      "description": "Use the works endpoint for a known DOI. Cache repeated results and check response headers for the pool’s current rate limits.",
      "feature": "connectors",
      "sourceIds": [
        "api",
        "access"
      ]
    }
  ],
  "setup": [
    {
      "actor": "You",
      "title": "Define the lookup",
      "detail": "An exact DOI including its prefix and suffix."
    },
    {
      "actor": "Agent",
      "title": "Look up a DOI",
      "detail": "Resolve a DOI to a work title, publisher and publication dates with Crossref’s public API. No account is needed for the public request."
    },
    {
      "actor": "You + agent",
      "title": "Check the result",
      "detail": "Compare the DOI in the response to the requested identifier and preserve the date type. Missing author or date fields should stay blank until another source supplies them."
    }
  ],
  "sources": [
    {
      "id": "api",
      "title": "Crossref metadata REST API",
      "href": "https://www.crossref.org/documentation/retrieve-metadata/rest-api/",
      "publisher": "Crossref",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "access",
      "title": "Authentication pools, rate limits and retries",
      "href": "https://www.crossref.org/documentation/retrieve-metadata/rest-api/access-and-authentication",
      "publisher": "Crossref",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "license",
      "title": "Using retrieved metadata",
      "href": "https://www.crossref.org/documentation/retrieve-metadata/rest-api/rest-api-metadata-license-information",
      "publisher": "Crossref",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Crossref? Look up a DOI",
  "description": "Resolve a DOI to a work title, publisher and publication dates with Crossref’s public API. No account is needed for the public request.",
  "socialTitle": "Can my agent use Crossref?",
  "socialDescription": "Resolve a DOI to a work title, publisher and publication dates with Crossref’s public API. No account is needed for the public request.",
  "llmSummary": "Resolve a DOI to a work title, publisher and publication dates with Crossref’s public API. No account is needed for the public request. Compare the DOI in the response to the requested identifier and preserve the date type. Missing author or date fields should stay blank until another source supplies them. Crossref’s public API does not require identification. The polite pool accepts contact information. Metadata Plus has a separate authenticated service.",
  "audience": "People connecting AI assistants to Crossref and developers checking access requirements.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "crossref",
    "research-data",
    "api"
  ],
  "updated": "2027-01-01",
  "published": "2027-01-01",
  "canonicalPath": "/products/crossref",
  "previewImageAlt": "Can My Agent Use guide to Crossref access and setup.",
  "publicRead": {
    "url": "https://api.crossref.org/works/10.1038/nature12373",
    "task": "Resolve a paper by DOI",
    "checkedAt": "2027-01-01T19:47:38.828Z",
    "result": "DOI matched. Title and publisher fields present.",
    "status": 200
  }
}
---

## Match the identifier before formatting a citation

> Resolve 10.1038/nature12373. Give me the DOI, title, publisher and the available publication dates. Keep the original date labels and flag missing fields.

Online and print dates can differ. Pick the date your citation style needs and retain which field supplied it. A match in Crossref is a metadata result. It does not establish access to the paper or verify the paper’s conclusions.

The [pool documentation](https://www.crossref.org/documentation/retrieve-metadata/rest-api/access-and-authentication) explains when adding a contact address changes request handling. Do not silently add someone else’s email.

## Related guides

Use [World Bank Indicators](/products/world-bank) for public time series and [Exa](/products/exa) to discover relevant web pages.

