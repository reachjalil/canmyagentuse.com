---
{
  "title": "Open-Meteo",
  "slug": "open-meteo",
  "vendor": "Open-Meteo",
  "category": "Research & public data",
  "categorySlug": "research-data",
  "order": 56,
  "homepage": "https://open-meteo.com/",
  "aliases": [
    "weather forecast",
    "geocoding",
    "temperature",
    "rain forecast"
  ],
  "summary": "Get an hourly forecast for a personal trip using coordinates and local time. The free Open-Meteo endpoint has non-commercial usage limits. Resolve the place first. Return coordinates, timezone and units alongside the requested forecast hours. Include attribution and distinguish forecasts from measurements.",
  "scope": "Documentation review of Open-Meteo for this task. Findings apply to the routes and permissions listed below.",
  "bestFor": "Checking local conditions for a personal outing.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": true,
    "summary": "Get an hourly forecast for a personal trip using coordinates and local time. The free Open-Meteo endpoint has non-commercial usage limits.",
    "actions": [
      {
        "name": "Fetch a local forecast",
        "kind": "browse",
        "accessMethod": "public-api",
        "entrypoint": "https://api.open-meteo.com/v1/forecast",
        "inputs": "Coordinates, hourly variables and the desired timezone for an eligible non-commercial request",
        "outputs": "Forecast timestamps, values and units",
        "summary": "Get an hourly forecast for a personal trip using coordinates and local time. The free Open-Meteo endpoint has non-commercial usage limits.",
        "sourceIds": [
          "access",
          "forecast",
          "geo"
        ]
      }
    ],
    "authBoundary": {
      "firstAction": "Using the commercial service",
      "detail": "Open-Meteo permits keyless use under its non-commercial conditions and limits. Commercial deployments need a separate arrangement. Include attribution when sharing results.",
      "sourceIds": [
        "access",
        "geo"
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
        "access",
        "forecast",
        "geo"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "For commercial use, choose the appropriate service and credential with the account owner.",
      "detail": "Open-Meteo permits keyless use under its non-commercial conditions and limits. Commercial deployments need a separate arrangement. Include attribution when sharing results.",
      "sourceIds": [
        "access",
        "geo"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Automated checkout is unverified.",
      "detail": "The free endpoint is restricted to non-commercial use and has usage limits. Check the provider’s terms before using it for business reporting.",
      "sourceIds": [
        "access",
        "geo"
      ]
    },
    {
      "id": "use-product",
      "status": "conditional",
      "summary": "Get an hourly forecast for a personal trip using coordinates and local time. The free Open-Meteo endpoint has non-commercial usage limits.",
      "detail": "Resolve the place first. Return coordinates, timezone and units alongside the requested forecast hours. Include attribution and distinguish forecasts from measurements.",
      "sourceIds": [
        "access",
        "forecast",
        "geo"
      ]
    }
  ],
  "integrations": [
    {
      "kind": "mcp",
      "status": "unknown",
      "detail": "The sources for this task do not establish a MCP server for Open-Meteo.",
      "sourceIds": []
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The sources for this task do not establish an interactive MCP App for Open-Meteo.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "Use the geocoding API to identify the location, then the forecast endpoint for its coordinates. Request the desired timezone explicitly.",
      "sourceIds": [
        "geo",
        "forecast",
        "access"
      ]
    },
    {
      "kind": "cli",
      "status": "unknown",
      "detail": "The sources for this task do not establish a command line interface for Open-Meteo.",
      "sourceIds": []
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "The sources for this task do not establish a local file workflow for Open-Meteo.",
      "sourceIds": []
    }
  ],
  "routes": [
    {
      "name": "Get an hourly forecast",
      "description": "Use the geocoding API to identify the location, then the forecast endpoint for its coordinates. Request the desired timezone explicitly.",
      "feature": "connectors",
      "sourceIds": [
        "geo",
        "forecast",
        "access"
      ]
    }
  ],
  "setup": [
    {
      "actor": "You",
      "title": "Define the lookup",
      "detail": "Coordinates, hourly variables and the desired timezone for an eligible non-commercial request."
    },
    {
      "actor": "Agent",
      "title": "Get an hourly forecast",
      "detail": "Get an hourly forecast for a personal trip using coordinates and local time. The free Open-Meteo endpoint has non-commercial usage limits."
    },
    {
      "actor": "You + agent",
      "title": "Check the result",
      "detail": "Resolve the place first. Return coordinates, timezone and units alongside the requested forecast hours. Include attribution and distinguish forecasts from measurements."
    }
  ],
  "sources": [
    {
      "id": "access",
      "title": "Open-Meteo API access, attribution and limits",
      "href": "https://open-meteo.com/",
      "publisher": "Open-Meteo",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "geo",
      "title": "Geocoding a place name",
      "href": "https://open-meteo.com/en/docs/geocoding-api",
      "publisher": "Open-Meteo",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "forecast",
      "title": "Forecast parameters, units and timezones",
      "href": "https://open-meteo.com/en/docs",
      "publisher": "Open-Meteo",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use Open-Meteo? Get an hourly forecast",
  "description": "Get an hourly forecast for a personal trip using coordinates and local time. The free Open-Meteo endpoint has non-commercial usage limits.",
  "socialTitle": "Can my agent use Open-Meteo?",
  "socialDescription": "Get an hourly forecast for a personal trip using coordinates and local time. The free Open-Meteo endpoint has non-commercial usage limits.",
  "llmSummary": "Get an hourly forecast for a personal trip using coordinates and local time. The free Open-Meteo endpoint has non-commercial usage limits. Resolve the place first. Return coordinates, timezone and units alongside the requested forecast hours. Include attribution and distinguish forecasts from measurements. Open-Meteo permits keyless use under its non-commercial conditions and limits. Commercial deployments need a separate arrangement. Include attribution when sharing results.",
  "audience": "People connecting AI assistants to Open-Meteo and developers checking access requirements.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "open-meteo",
    "research-data",
    "api"
  ],
  "updated": "2027-01-01",
  "published": "2027-01-01",
  "canonicalPath": "/products/open-meteo",
  "previewImageAlt": "Can My Agent Use guide to Open-Meteo access and setup."
}
---

## Resolve the city before fetching the forecast

> For a personal outing in Paris, France, check tomorrow’s hourly rain probability from 14:00 to 17:00 Paris time. Include the coordinates, time zone, forecast source and units.

Start by matching the country and administrative area from the [geocoder](https://open-meteo.com/en/docs/geocoding-api). Then match the returned timestamps to the requested local time. A UTC date can select the wrong evening.

The public route has conditions even though there is no key prompt. A business building a weather feature should check the current service plan before running requests.

## Related guides

Compare [World Bank Indicators](/products/world-bank) for historical country data.

