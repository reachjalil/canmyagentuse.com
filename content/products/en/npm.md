---
{
  "title": "npm",
  "slug": "npm",
  "vendor": "npm",
  "category": "Package registries",
  "categorySlug": "packages",
  "order": 53,
  "homepage": "https://www.npmjs.com/",
  "aliases": [
    "Node.js packages",
    "npm registry",
    "package.json",
    "npm view"
  ],
  "summary": "Read a public npm package’s version, declared dependencies and distribution metadata without downloading or installing the package. Match the returned package name and version exactly. A distribution URL is only metadata. It does not mean an installation ran or a dependency tree resolved.",
  "scope": "Documentation review of npm for this task. Findings apply to the routes and permissions listed below.",
  "bestFor": "Looking up a published JavaScript package version before changing dependencies.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": true,
    "summary": "Read a public npm package’s version, declared dependencies and distribution metadata without downloading or installing the package.",
    "actions": [
      {
        "name": "Inspect a pinned npm version",
        "kind": "browse",
        "accessMethod": "public-api",
        "entrypoint": "https://registry.npmjs.org/{name}/{version}",
        "inputs": "A public unscoped package name and an exact version",
        "outputs": "Package metadata, dependencies and distribution information",
        "summary": "Read a public npm package’s version, declared dependencies and distribution metadata without downloading or installing the package.",
        "sourceIds": [
          "registry",
          "public"
        ]
      }
    ],
    "authBoundary": {
      "firstAction": "Publishing a new package version",
      "detail": "Public npm package metadata is readable without signing in. Publishing a release requires a separate authorized identity and the appropriate package permissions.",
      "sourceIds": [
        "public",
        "publish"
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
        "registry",
        "public"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Use a maintainer-controlled publishing setup for releases. A public read requires no connection.",
      "detail": "Public npm package metadata is readable without signing in. Publishing a release requires a separate authorized identity and the appropriate package permissions.",
      "sourceIds": [
        "public",
        "publish"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Automated checkout is unverified.",
      "detail": "The reviewed npm workflow covers looking up a published JavaScript package version before changing dependencies. It does not establish billing authority.",
      "sourceIds": []
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Read a public npm package’s version, declared dependencies and distribution metadata without downloading or installing the package.",
      "detail": "Match the returned package name and version exactly. A distribution URL is only metadata. It does not mean an installation ran or a dependency tree resolved.",
      "sourceIds": [
        "registry",
        "public"
      ]
    }
  ],
  "integrations": [
    {
      "kind": "mcp",
      "status": "unknown",
      "detail": "The sources for this task do not establish a MCP server for npm.",
      "sourceIds": []
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The sources for this task do not establish an interactive MCP App for npm.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "Read package metadata from the public npm registry. For a fixed comparison, use the version endpoint so a moving tag cannot change the target.",
      "sourceIds": [
        "registry",
        "public"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "npm view can select a package version and individual fields. Provide an explicit package spec to avoid relying on the current directory.",
      "sourceIds": [
        "view"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "The sources for this task do not establish a local file workflow for npm.",
      "sourceIds": []
    }
  ],
  "routes": [
    {
      "name": "Check package metadata",
      "description": "Read package metadata from the public npm registry. For a fixed comparison, use the version endpoint so a moving tag cannot change the target.",
      "feature": "connectors",
      "sourceIds": [
        "registry",
        "public"
      ]
    },
    {
      "name": "Query a package from the CLI",
      "description": "npm view can select a package version and individual fields. Provide an explicit package spec to avoid relying on the current directory.",
      "feature": "terminal",
      "sourceIds": [
        "view"
      ]
    }
  ],
  "setup": [
    {
      "actor": "You",
      "title": "Define the lookup",
      "detail": "A public unscoped package name and an exact version."
    },
    {
      "actor": "Agent",
      "title": "Check package metadata",
      "detail": "Read a public npm package’s version, declared dependencies and distribution metadata without downloading or installing the package."
    },
    {
      "actor": "You + agent",
      "title": "Check the result",
      "detail": "Match the returned package name and version exactly. A distribution URL is only metadata. It does not mean an installation ran or a dependency tree resolved."
    }
  ],
  "sources": [
    {
      "id": "registry",
      "title": "Registry API – package documents and versions",
      "href": "https://github.com/npm/registry/blob/main/docs/REGISTRY-API.md",
      "publisher": "npm",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "public",
      "title": "About public packages",
      "href": "https://docs.npmjs.com/about-public-packages/",
      "publisher": "npm",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "view",
      "title": "npm view reference",
      "href": "https://docs.npmjs.com/cli/npm-view/",
      "publisher": "npm",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "publish",
      "title": "Publishing an unscoped public package",
      "href": "https://docs.npmjs.com/creating-and-publishing-unscoped-public-packages/",
      "publisher": "npm",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use npm? Check package metadata",
  "description": "Read a public npm package’s version, declared dependencies and distribution metadata without downloading or installing the package.",
  "socialTitle": "Can my agent use npm?",
  "socialDescription": "Read a public npm package’s version, declared dependencies and distribution metadata without downloading or installing the package.",
  "llmSummary": "Read a public npm package’s version, declared dependencies and distribution metadata without downloading or installing the package. Match the returned package name and version exactly. A distribution URL is only metadata. It does not mean an installation ran or a dependency tree resolved. Public npm package metadata is readable without signing in. Publishing a release requires a separate authorized identity and the appropriate package permissions.",
  "audience": "People connecting AI assistants to npm and developers checking access requirements.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "npm",
    "packages",
    "api",
    "cli"
  ],
  "updated": "2027-01-01",
  "published": "2027-01-01",
  "canonicalPath": "/products/npm",
  "previewImageAlt": "Can My Agent Use guide to npm access and setup.",
  "publicRead": {
    "url": "https://registry.npmjs.org/express/4.21.2",
    "task": "Check a pinned package version",
    "checkedAt": "2027-01-01T19:47:38.827Z",
    "result": "express 4.21.2, with a distribution URL. No archive downloaded.",
    "status": 200
  }
}
---

## Pin the version you mean

> Look up express 4.21.2 in the public registry. Give me its declared Node engine range and the names of its direct dependencies. Leave the project files alone.

The [npm view command](https://docs.npmjs.com/cli/npm-view/) can return selected fields as JSON. Use an exact version for a reproducible review. A tag such as latest answers a different question and can change between runs.

Check the registry origin in the result if the machine also uses a private mirror. Compare the metadata with the lockfile separately.

## Related guides

Compare [PyPI](/products/pypi) for Python releases and [GitHub](/products/github) for repository metadata.

