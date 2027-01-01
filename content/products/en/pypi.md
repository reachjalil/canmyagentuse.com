---
{
  "title": "PyPI",
  "slug": "pypi",
  "vendor": "Python Software Foundation",
  "category": "Package registries",
  "categorySlug": "packages",
  "order": 52,
  "homepage": "https://pypi.org/",
  "aliases": [
    "Python Package Index",
    "pip",
    "Python releases",
    "Python package metadata"
  ],
  "summary": "Check a Python release on PyPI without installing it or creating an account. Read the version, file names and Python requirements. Match the project and version in the response, then list the files actually returned. Check each file’s Python requirement and yanked flag before drawing conclusions about compatibility.",
  "scope": "Documentation review of PyPI for this task. Findings apply to the routes and permissions listed below.",
  "bestFor": "Checking the files listed for one Python release before choosing an installation target.",
  "unauthenticated": {
    "usefulWithoutAccount": true,
    "publicApiWithoutCredentials": true,
    "summary": "Check a Python release on PyPI without installing it or creating an account. Read the version, file names and Python requirements.",
    "actions": [
      {
        "name": "Read a release manifest",
        "kind": "browse",
        "accessMethod": "public-api",
        "entrypoint": "https://pypi.org/pypi/{project}/{version}/json",
        "inputs": "A public project name and an exact version",
        "outputs": "Release metadata and distribution file records",
        "summary": "Check a Python release on PyPI without installing it or creating an account. Read the version, file names and Python requirements.",
        "sourceIds": [
          "release"
        ]
      }
    ],
    "authBoundary": {
      "firstAction": "Publishing a distribution",
      "detail": "A public release lookup needs no login. Publishing requires a separate authorized workflow such as a configured Trusted Publisher.",
      "sourceIds": [
        "release",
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
        "release"
      ]
    },
    {
      "id": "connect-account",
      "status": "human-step",
      "summary": "Have a project maintainer configure the publishing identity separately if publication is ever needed.",
      "detail": "A public release lookup needs no login. Publishing requires a separate authorized workflow such as a configured Trusted Publisher.",
      "sourceIds": [
        "release",
        "publish"
      ]
    },
    {
      "id": "buy-subscribe",
      "status": "unknown",
      "summary": "Automated checkout is unverified.",
      "detail": "The reviewed PyPI workflow covers checking the files listed for one Python release before choosing an installation target. It does not establish billing authority.",
      "sourceIds": []
    },
    {
      "id": "use-product",
      "status": "agent-ready",
      "summary": "Check a Python release on PyPI without installing it or creating an account. Read the version, file names and Python requirements.",
      "detail": "Match the project and version in the response, then list the files actually returned. Check each file’s Python requirement and yanked flag before drawing conclusions about compatibility.",
      "sourceIds": [
        "release"
      ]
    }
  ],
  "integrations": [
    {
      "kind": "mcp",
      "status": "unknown",
      "detail": "The sources for this task do not establish a MCP server for PyPI.",
      "sourceIds": []
    },
    {
      "kind": "mcp-apps",
      "status": "unknown",
      "detail": "The sources for this task do not establish an interactive MCP App for PyPI.",
      "sourceIds": []
    },
    {
      "kind": "api",
      "status": "official",
      "detail": "The JSON endpoint for a pinned release returns info and urls. The version-specific result omits the project-wide releases mapping.",
      "sourceIds": [
        "release"
      ]
    },
    {
      "kind": "cli",
      "status": "official",
      "detail": "The pip index versions command can list versions for an index and interpreter. Check which package index is configured before attributing results to PyPI.",
      "sourceIds": [
        "pip"
      ]
    },
    {
      "kind": "local-files",
      "status": "unknown",
      "detail": "The sources for this task do not establish a local file workflow for PyPI.",
      "sourceIds": []
    }
  ],
  "routes": [
    {
      "name": "Inspect a Python release",
      "description": "The JSON endpoint for a pinned release returns info and urls. The version-specific result omits the project-wide releases mapping.",
      "feature": "connectors",
      "sourceIds": [
        "release"
      ]
    },
    {
      "name": "List candidate versions",
      "description": "The pip index versions command can list versions for an index and interpreter. Check which package index is configured before attributing results to PyPI.",
      "feature": "terminal",
      "sourceIds": [
        "pip"
      ]
    }
  ],
  "setup": [
    {
      "actor": "You",
      "title": "Define the lookup",
      "detail": "A public project name and an exact version."
    },
    {
      "actor": "Agent",
      "title": "Inspect a Python release",
      "detail": "Check a Python release on PyPI without installing it or creating an account. Read the version, file names and Python requirements."
    },
    {
      "actor": "You + agent",
      "title": "Check the result",
      "detail": "Match the project and version in the response, then list the files actually returned. Check each file’s Python requirement and yanked flag before drawing conclusions about compatibility."
    }
  ],
  "sources": [
    {
      "id": "release",
      "title": "PyPI JSON API – project and release lookups",
      "href": "https://docs.pypi.org/api/json/",
      "publisher": "Python Software Foundation",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "pip",
      "title": "pip index versions",
      "href": "https://pip.pypa.io/en/stable/cli/pip_index/",
      "publisher": "Python Packaging Authority",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "publish",
      "title": "Trusted Publishers and OpenID Connect",
      "href": "https://docs.pypi.org/trusted-publishers/",
      "publisher": "Python Software Foundation",
      "reviewedAt": "2027-01-01"
    }
  ],
  "locale": "en",
  "seoTitle": "Can my agent use PyPI? Inspect a Python release",
  "description": "Check a Python release on PyPI without installing it or creating an account. Read the version, file names and Python requirements.",
  "socialTitle": "Can my agent use PyPI?",
  "socialDescription": "Check a Python release on PyPI without installing it or creating an account. Read the version, file names and Python requirements.",
  "llmSummary": "Check a Python release on PyPI without installing it or creating an account. Read the version, file names and Python requirements. Match the project and version in the response, then list the files actually returned. Check each file’s Python requirement and yanked flag before drawing conclusions about compatibility. A public release lookup needs no login. Publishing requires a separate authorized workflow such as a configured Trusted Publisher.",
  "audience": "People connecting AI assistants to PyPI and developers checking access requirements.",
  "contentKind": "product",
  "status": "published",
  "tags": [
    "pypi",
    "packages",
    "api",
    "cli"
  ],
  "updated": "2027-01-01",
  "published": "2027-01-01",
  "canonicalPath": "/products/pypi",
  "previewImageAlt": "Can My Agent Use guide to PyPI access and setup.",
  "publicRead": {
    "url": "https://pypi.org/pypi/requests/2.32.3/json",
    "task": "Read a specific Python release",
    "checkedAt": "2027-01-01T19:47:38.827Z",
    "result": "requests 2.32.3, with 2 distribution files listed.",
    "status": 200
  }
}
---

## Is a wheel available for my environment?

> Read the release metadata for requests 2.32.3 on PyPI. List the file names, file types and Python requirements. Do not install the package.

A source archive and a wheel represent different installation paths. For a platform-specific project, compare the wheel tags to the target interpreter and platform. The [release JSON response](https://docs.pypi.org/api/json/) shows the published files. It cannot establish that an install or import will succeed on your machine.

If the package name is unfamiliar, confirm the project URL before interpreting its version numbers.

## Related guides

Use [npm](/products/npm) for the equivalent JavaScript lookup and [GitHub](/products/github) to read release discussions.

