// Run only fixed, unauthenticated metadata reads. Keep the requested fields, never response bodies.
import assert from "node:assert/strict";
import { z } from "zod";
import { writeFileSync, mkdirSync } from "node:fs";
const probes = [
  {
    slug: "github",
    url: "https://api.github.com/repos/octocat/Hello-World/issues/7",
    task: "Read a public issue",
    check: (raw: unknown) => {
      const data = z
        .object({
          number: z.number(),
          html_url: z.url(),
          title: z.string().min(1),
          pull_request: z.never().optional(),
        })
        .parse(raw);
      assert.equal(data.number, 7);
      assert.equal(
        data.html_url,
        "https://github.com/octocat/Hello-World/issues/7"
      );
      assert.equal(typeof data.title, "string");
      assert.ok(!data.pull_request);
      return "Issue #7, title field present, HTML link matches the requested issue.";
    },
  },
  {
    slug: "pypi",
    url: "https://pypi.org/pypi/requests/2.32.3/json",
    task: "Read a specific Python release",
    check: (raw: unknown) => {
      const data = z
        .object({
          info: z.object({ name: z.string(), version: z.string() }),
          urls: z.array(z.unknown()),
        })
        .parse(raw);
      assert.equal(data.info.name, "requests");
      assert.equal(data.info.version, "2.32.3");
      assert.ok(data.urls.length > 0);
      return `requests 2.32.3, with ${data.urls.length} distribution files listed.`;
    },
  },
  {
    slug: "npm",
    url: "https://registry.npmjs.org/express/4.21.2",
    task: "Check a pinned package version",
    check: (raw: unknown) => {
      const data = z
        .object({
          name: z.string(),
          version: z.string(),
          dist: z.object({ tarball: z.url() }),
        })
        .parse(raw);
      assert.equal(data.name, "express");
      assert.equal(data.version, "4.21.2");
      assert.equal(typeof data.dist.tarball, "string");
      return "express 4.21.2, with a distribution URL. No archive downloaded.";
    },
  },
  {
    slug: "crossref",
    url: "https://api.crossref.org/works/10.1038/nature12373",
    task: "Resolve a paper by DOI",
    check: (raw: unknown) => {
      const data = z
        .object({
          message: z.object({
            DOI: z.string(),
            title: z.array(z.string()),
            publisher: z.string(),
          }),
        })
        .parse(raw);
      assert.equal(data.message.DOI, "10.1038/nature12373");
      assert.ok(data.message.title[0]);
      assert.ok(data.message.publisher);
      return "DOI matched. Title and publisher fields present.";
    },
  },
  {
    slug: "world-bank",
    url: "https://api.worldbank.org/v2/country/BR/indicator/SP.POP.TOTL?date=2020&format=json",
    task: "Read one population observation",
    check: (raw: unknown) => {
      const data = z
        .tuple([
          z.object({ total: z.number() }),
          z.tuple([
            z.object({
              date: z.string(),
              indicator: z.object({ id: z.string() }),
              countryiso3code: z.string(),
              value: z.number(),
            }),
          ]),
        ])
        .parse(raw);
      const [metadata, [one]] = data;
      assert.equal(metadata.total, 1);
      assert.equal(one.date, "2020");
      assert.equal(one.indicator.id, "SP.POP.TOTL");
      assert.equal(one.countryiso3code, "BRA");
      assert.equal(typeof one.value, "number");
      return "Brazil, 2020, SP.POP.TOTL. One numeric observation returned.";
    },
  },
];
const items = await Promise.all(
  probes.map(async ({ slug, url, task, check }) => {
    const checkedAt = new Date().toISOString();
    try {
      const response = await fetch(url, {
        redirect: "error",
        headers: {
          Accept: "application/json",
          "User-Agent": "CanMyAgentUse/1.0 (+https://canmyagentuse.com/about)",
        },
        signal: AbortSignal.timeout(20000),
      });
      assert.equal(response.status, 200);
      const result = check(await response.json());
      return { slug, url, task, checkedAt, result, status: response.status };
    } catch (error) {
      console.error(slug, error);
      throw error;
    }
  })
);
const report = {
  scope:
    "One unauthenticated GET per example. No installation, account access, billing, writing or agent-client conformance test.",
  items,
};
const json = JSON.stringify(report, null, 2);
console.log(json);
mkdirSync(new URL("../../../.tmp/", import.meta.url), { recursive: true });
writeFileSync(
  new URL("../../../.tmp/public-reads.json", import.meta.url),
  `${json}\n`
);
