import { readFileSync } from "node:fs";
import { describe, it, expect } from "vitest";
import { featureSchema, harnessSchema } from "@canmyagentuse/catalog";
import { parse } from "yaml";

function read(kind: string, slug: string) {
  const raw = readFileSync(
    new URL(`../../../../content/${kind}/en/${slug}.md`, import.meta.url),
    "utf8"
  );
  const [header, body] = raw.slice(4).split("\n---\n");
  return { meta: parse(header), body };
}
function status(slug: string, agent: string, track = "current") {
  const feature = featureSchema.parse(read("features", slug).meta);
  return feature.support
    .find((r) => r.harness === agent)
    ?.versions?.find((v) => v.track === track);
}
const personal = "copilot-web",
  work = "microsoft-365-copilot",
  github = "github-copilot-cloud";
describe("scoping Copilot evidence", () => {
  it("assigns organizational controls only to the work profile", () => {
    for (const slug of ["audit-logs", "data-residency", "role-based-access"]) {
      expect(status(slug, personal)?.status ?? "unknown", slug).toBe("unknown");
      const v = status(slug, work);
      expect(v?.environmentProfile).toBe("enterprise-managed");
      expect(v?.evidence.length).toBeGreaterThan(0);
    }
  });
  it("separates personal service connections and preview records from developer infrastructure", () => {
    expect(status("connectors", personal)?.status).toBe("yes");
    expect(status("connectors", personal, "preview")?.status).toBe("partial");
    expect(status("shared-projects", personal)?.status).toBe("partial");
    expect(status("secrets-management", personal)).toBeUndefined();
    expect(status("secrets-management", github)?.status).toBe("yes");
    expect(status("secrets-management", work)).toBeUndefined();
  });
  it("keeps authorized tools separate from server prompts, resources, authentication and cloud runtimes", () => {
    expect(status("mcp-tools", github)?.status).toBe("yes");
    for (const slug of ["mcp-prompts", "mcp-resources", "mcp-oauth"])
      expect(status(slug, github)?.status, slug).toBe("no");
    expect(status("mcp-oauth", github)?.qualifiers?.[0]?.value).toMatch(
      /configuration paths/
    );
    expect(
      status("skill-user-scope", github)?.qualifiers?.[0]?.value
    ).toContain("Actions");
    expect(status("connectors", github)?.qualifiers?.[0]?.value).toContain(
      "Actions"
    );
  });
});
it("provides distinct tasks and primary references for hosted client guides", () => {
  const profiles = [
    personal,
    work,
    github,
    "chatgpt-web",
    "chatgpt-desktop",
    "claude-web",
    "claude-desktop",
    "perplexity-web",
    "devin-web",
    "replit-agent",
  ];
  const titles = new Set<string>();
  for (const slug of profiles) {
    const { meta, body } = read("harnesses", slug);
    const client = harnessSchema.parse(meta);
    titles.add(client.seoTitle ?? client.title);
    expect(body, slug).not.toMatch(
      /appears here as a|as a web harness column/i
    );
    expect(body, slug).toMatch(/\]\(https:\/\//);
    expect(body, slug).toMatch(/\]\(\/(features|harnesses|compare|products)/);
  }
  expect(titles.size).toBe(profiles.length);
});
