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
it("records browser environments, connector transports and file limits against the exact hosted client", () => {
  expect(
    status("browser-automation", "chatgpt-desktop")?.qualifiers?.[0]?.value
  ).toMatch(/own session/);
  expect(
    status("browser-automation", "chatgpt-web")?.qualifiers?.[0]?.value
  ).toMatch(/Free and Go/);
  expect(status("connectors", "chatgpt-desktop")?.status).toBe("yes");
  expect(status("mcp-oauth", "claude-web")?.status).toBe("yes");
  expect(status("mcp-stdio", "devin-web")?.qualifiers?.[0]?.value).toMatch(
    /Test tools/
  );
  expect(status("mcp-streamable-http", "devin-web")?.status).toBe("yes");
  expect(status("mcp-oauth", "perplexity-web")?.status).toBe("yes");
  expect(
    status("upload-limits", "perplexity-web")?.qualifiers?.[0]?.value
  ).toMatch(/10,000 files and 5 GB/);
  expect(
    status("mcp-tools", "replit-agent")?.evidence.length
  ).toBeGreaterThanOrEqual(2);
});

it("keeps file size estimates, archive limits and unknown quotas distinct", () => {
  const feature = featureSchema.parse(read("features", "upload-limits").meta);
  const limits = feature.uploadLimits ?? [];
  expect(limits.map((rule) => rule.harness)).not.toContain(personal);
  expect(status("upload-limits", personal)?.status).toBe("unknown");
  expect(
    limits.find(
      (rule) => rule.harness === "gemini-web" && rule.formats.includes("zip")
    )
  ).toMatchObject({ maxMB: 100, detail: expect.stringMatching(/video/) });
  expect(
    limits.find(
      (rule) => rule.harness === "claude-web" && rule.formats.includes("xlsx")
    )?.detail
  ).toMatch(/code execution/);
  expect(
    limits.find(
      (rule) => rule.harness === "chatgpt-web" && rule.formats.includes("xlsx")
    )?.approximate
  ).toBe(true);
});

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

it("separates automatic model recovery, changing mode and operator choice", () => {
  for (const slug of ["chatgpt-web", "chatgpt-desktop", "grok-bot-desktop"]) {
    const version = status("model-fallback", slug);
    expect(version?.status, slug).toBe("unknown");
    expect(version?.evidence.length, slug).toBeGreaterThan(0);
  }
  expect(status("model-selection", "grok-bot-desktop")?.status).toBe("no");
  expect(
    status("model-fallback", "claude-cli")?.qualifiers?.[0]?.value
  ).toContain("--fallback-model");
  expect(status("model-fallback", "warp")?.qualifiers?.[0]?.value).toMatch(
    /switches back|returns/
  );
  expect(status("model-fallback", "gemini-web")?.status).toBe("partial");
  expect(status("model-fallback", "cursor", "cursor-2026")?.status).toBe("yes");
  const { meta } = read("features", "model-fallback");
  expect(JSON.stringify(meta.notes)).not.toMatch(
    /GPT-4o mini|model that actually served/
  );
});
it("keeps browser execution cancellation distinct from registration and app approvals", () => {
  const record = status("webmcp-cancellation", "chrome-webmcp-preview");
  expect(record?.stage).toBe("experimental");
  expect(record?.target?.observedAt).toBe("2027-01-02");
  expect(record?.qualifiers.map((q) => q.value).join(" ")).toMatch(/153/);
  expect(
    status("human-approval", "warp")?.qualifiers.some((q) =>
      q.value.includes("denylist")
    )
  ).toBe(true);
  expect(status("mcp-legacy-sse", "copilot-cli")?.qualifiers[0]?.value).toMatch(
    /legacy/i
  );
  expect(
    status("browser-automation", "openwork-desktop")
      ?.qualifiers.map((q) => q.value)
      .join(" ")
  ).toMatch(/tabs/);
});
it("gives first-party steps and a next action for client and feature guides", () => {
  for (const [kind, slugs] of [
    [
      "features",
      [
        "model-fallback",
        "secrets-management",
        "models-and-context",
        "webmcp-cancellation",
      ],
    ],
    [
      "harnesses",
      ["warp", "copilot-cli", "openwork-desktop", "chrome-webmcp-preview"],
    ],
  ] as const) {
    for (const slug of slugs) {
      const { meta, body } = read(kind, slug);
      expect(meta.seoTitle, slug).not.toMatch(
        /compatibility —|coverage —|\(CLI\)|\(Desktop\)/
      );
      expect(body, slug).toMatch(/\]\(https:\/\//);
      expect(body, slug).toMatch(/\]\(\/(features|harnesses|compare)/);
      expect(body, slug).toContain("## ");
    }
  }
});

describe("editor tool and skill availability", () => {
  it("shows both scopes, manual invocation and on-demand loading for Cline and Zed", () => {
    for (const client of ["cline", "zed-agent"])
      for (const part of [
        "user-scope",
        "project-scope",
        "manual-invocation",
        "progressive-loading",
        "references-assets",
      ]) {
        const record = status(`skill-${part}`, client);
        expect(record?.status, `${client} ${part}`).toBe("yes");
        expect(record?.evidence?.[0]?.type).toBe("documented");
      }
    expect(status("skill-user-scope", "cline")?.qualifiers[0]?.value).toMatch(
      /global skill/i
    );
    expect(
      status("skill-manual-invocation", "zed-agent")?.qualifiers[0]?.value
    ).toContain("@skill");
    expect(status("skill-project-scope", "jetbrains-ai")?.status).toBe(
      "partial"
    );
  });
  it("distinguishes the editor, selected agent and work mode", () => {
    expect(status("mcp-tools", "continue")?.qualifiers[0]?.value).toMatch(
      /Agent mode/
    );
    expect(status("human-approval", "continue")?.qualifiers[0]?.value).toMatch(
      /Automatic/
    );
    expect(status("human-approval", "cline")?.qualifiers[0]?.value).toMatch(
      /Plan/
    );
    expect(status("mcp-tools", "jetbrains-ai")?.qualifiers[0]?.value).toMatch(
      /Status/
    );
    expect(
      status("context-compaction-controls", "zed-agent")?.qualifiers[0]?.value
    ).toMatch(/90%/);
    expect(status("agents-md", "zed-agent")?.qualifiers[0]?.value).toContain(
      ".rules"
    );
  });
  it("gives setup questions with sources and links to the relevant comparison", () => {
    for (const slug of [
      "zed-agent",
      "cline",
      "jetbrains-ai",
      "continue",
      "skill-manual-invocation",
      "skill-progressive-loading",
      "human-approval",
    ]) {
      const { body } = read(
        slug.startsWith("skill-") || slug === "human-approval"
          ? "features"
          : "harnesses",
        slug
      );
      expect(
        body.match(/^#{2,3} .+\?$/gm)?.length ?? 0,
        slug
      ).toBeGreaterThanOrEqual(2);
      expect(body, slug).toMatch(/\]\(https:\/\//);
      expect(body, slug).toContain("](/features/");
    }
  });
});
