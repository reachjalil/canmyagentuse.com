import { describe, expect, it } from "vitest";
import { strToU8, zipSync } from "fflate";
import { readTables, reviewSearch } from "./search-review.ts";

const csv = (text: string) => strToU8(text);
const pack = (files: Record<string, string>) =>
  zipSync(
    Object.fromEntries(
      Object.entries(files).map(([name, body]) => [name, csv(body)])
    )
  );
const base = "https://canmyagentuse.com";
const header =
  "Last 28 days Clicks,Previous 28 days Clicks,Last 28 days Impressions,Previous 28 days Impressions,Last 28 days CTR,Previous 28 days CTR,Last 28 days Position,Previous 28 days Position";
const example = pack({
  "Search/Pages.csv": `\uFEFFTop pages,${header}\r\n${base}/products/github,1,0,12,2,8.33%,0%,3.3,6\r\n${base}/features/mcp-tools,0,0,3,0,0%,0%,2.5,0\r\nhttp://canmyagentuse.com/,0,0,0,1,0%,0%,0,4\r\n`,
  "Devices.csv": `Device,${header}\nDesktop,1,0,10,2,10%,0%,3,6\nMobile,0,0,2,0,0%,0%,6,0`,
  "Queries.csv": `Top queries,${header}\n"can chatgpt use ""my project"", on github",1,0,8,2,12.5%,0%,3.5,6\n"unrelated\nwords",0,0,2,0,0%,0%,4,0`,
  "Filters.csv":
    "Filter,Value\nSearch type,Web (text)\nPage,Private filter string",
});
describe("Search Console analysis", () => {
  it("does not add page impressions to device totals or silently treat hidden queries as irrelevant", () => {
    const data = reviewSearch(readTables(example));
    expect(data.totalsFrom).toBe("devices");
    expect(data.totals?.current).toMatchObject({
      clicks: 1,
      impressions: 12,
      position: 3.5,
    });
    expect(data.totals?.current?.ctr).toBeCloseTo(1 / 12);
    expect(data.totals?.previous?.impressions).toBe(2);
    expect(data.pages).toHaveLength(3);
    expect(
      data.pages.find((p) => p.label.endsWith("/products/github"))?.group
    ).toBe("App guides");
    expect(data.pages.find((p) => p.label.startsWith("http:"))?.action).toMatch(
      /redirect/i
    );
    expect(
      data.pages.find((p) => p.label.endsWith("/mcp-tools"))?.previous
    ).toMatchObject({ impressions: 0, position: null, ctr: null });
    expect(data.queries.map((q) => q.group)).toContain("App or agent task");
    expect(data.queries.map((q) => q.group)).toContain("Review intent");
    expect(data.warnings.join(" ")).toMatch(/omitted|hidden/i);
    expect(JSON.stringify(data)).not.toMatch(
      /my project|unrelated|Private filter/
    );
  });
  it("keeps exact query text opt-in, including embedded quotes, commas and newlines", () => {
    const data = reviewSearch(readTables(example), { showQueries: true });
    expect(data.queries.map((q) => q.label)).toContain(
      'can chatgpt use "my project", on github'
    );
    expect(data.queries.map((q) => q.label)).toContain("unrelated\nwords");
  });
  it("can review a single filtered table without inferring property totals or exposing URL parameters", () => {
    const result = reviewSearch(
      readTables(
        csv(
          `Top pages,Clicks,Impressions,CTR,Position\n${base}/chatgpt-integrations?filter=private,5,"1,234",0.4%,8.1\n${base}/compare-apps#apps=private,0,0,—,—`
        )
      )
    );
    expect(result.totals).toBeNull();
    expect(result.pages[0]?.current?.impressions).toBe(1234);
    expect(result.pages[0]?.previous).toBeNull();
    expect(result.pages[0]?.group).toBe("Agent integrations");
    expect(JSON.stringify(result)).not.toContain("private");
  });
  it("supports AI exports without rank or query data, keeping device and page views separate", () => {
    const output = reviewSearch(
      readTables(
        pack({
          "Pages.csv":
            "Top pages,Clicks Last 28 days,Clicks Previous 28 days,Impressions Last 28 days,Impressions Previous 28 days\n" +
            base +
            "/,0,0,0,2\nhttp://canmyagentuse.com/,0,0,0,2",
          "Devices.csv":
            "Device,Clicks Last 28 days,Clicks Previous 28 days,Impressions Last 28 days,Impressions Previous 28 days\nDesktop,0,0,0,2",
        })
      ),
      { report: "ai" }
    );
    expect(output.report).toBe("ai");
    expect(output.totals?.previous).toMatchObject({
      impressions: 2,
      position: null,
    });
    expect(output.totals?.current?.ctr).toBeNull();
    expect(output.queries).toHaveLength(0);
    expect(output.pages.map((p) => p.label)).toContain(
      "http://canmyagentuse.com/"
    );
  });
  it("uses daily chart totals when available, computes weighted positions and ignores unselected dimensions", () => {
    const data = reviewSearch(
      readTables(
        pack({
          "Chart.csv":
            "Date,Clicks,Impressions,CTR,Position\n2026-11-02,2,10,20%,2\n2026-11-01,1,20,5%,5",
          "Devices.csv":
            "Device,Clicks,Impressions,CTR,Position\nDesktop,1,2,50%,4",
          "Countries.csv": "Country,Clicks,Impressions\nSweden,1,2",
          "Queries.csv": "Top queries,Clicks,Impressions,CTR,Position\n",
        })
      )
    );
    expect(data.totalsFrom).toBe("dates");
    expect(data.totals?.current).toMatchObject({
      clicks: 3,
      impressions: 30,
      ctr: 0.1,
      position: 4,
    });
    expect(data.queries).toHaveLength(0);
    expect(data.warnings.length).toBeGreaterThan(0);
  });
  it("reports disclosed intent separately and leaves a gap when Google withholds terms", () => {
    const analysis = reviewSearch(
      readTables(
        pack({
          "Queries.csv":
            "Top queries,Clicks,Impressions\ncan my agent use slack,1,4\ncanmyagentuse.com,0,2\nfoo,0,3",
          "Devices.csv": "Device,Clicks,Impressions\nDesktop,1,12",
        })
      )
    );
    expect(analysis.disclosed).toMatchObject({
      current: { rows: 3, impressions: 9, clicks: 1 },
    });
    expect(
      analysis.disclosed?.current.byIntent.find(
        (item) => item.group === "App or agent task"
      )?.impressions
    ).toBe(4);
    expect(
      analysis.disclosed?.current.byIntent.find(
        (item) => item.group === "Possible brand"
      )?.impressions
    ).toBe(2);
    expect(analysis.disclosed?.previous).toBeNull();
    expect(
      reviewSearch(readTables(csv("Top queries,Clicks,Impressions\n")))
        .disclosed
    ).toBeNull();
  });
  it("orders explicit equal periods chronologically and rejects overlapping ranges", () => {
    const dates = (a: string, b: string) =>
      reviewSearch(
        readTables(
          csv(
            `Top pages,${a} Clicks,${a} Impressions,${b} Clicks,${b} Impressions\n${base}/,0,2,1,4`
          )
        )
      );
    const a = "2026-11-06 - 2026-12-03",
      b = "2026-12-04 - 2026-12-31";
    expect(dates(a, b).pages[0]?.current?.impressions).toBe(4);
    expect(dates(a, b).periods).toEqual([b, a]);
    expect(() => dates(a, "2026-12-02 - 2026-12-29")).toThrow();
    expect(() => dates(a, "2026-12-04 - 2026-12-05")).toThrow();
    expect(() => reviewSearch(readTables(example), { report: "ai" })).toThrow();
  });
  it("refuses malformed data, foreign sites and contradictory periods", () => {
    for (const source of [
      "Top pages,Clicks,Impressions\nhttps://other.example/,1,3",
      "Top queries,Clicks,Impressions\nprivate,-5,11",
      "Device,Clicks,Impressions\nDesktop,1,",
      'Device,Clicks,Impressions\n"Desktop,5,7',
      "Clicks,Impressions\n1,3",
      "Device,Last 7 days Clicks,Last 28 days Impressions\nDesktop,0,4",
      "Device,Clicks,Impressions\nDesktop,0,1\nDesktop,2,3",
    ])
      expect(() => reviewSearch(readTables(csv(source)))).toThrow();
  });
});
