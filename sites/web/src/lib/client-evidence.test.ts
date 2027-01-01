import { readFileSync, readdirSync } from "node:fs";
import {
  featureSchema,
  harnessSchema,
  expandFeatureSupport,
  providerMark,
} from "@canmyagentuse/catalog";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";

function readMeta(path: string) {
  const file = readFileSync(
    new URL(`../../../../content/${path}.md`, import.meta.url),
    "utf8"
  );
  return parse(file.slice(4).split("\n---\n")[0] ?? "");
}

const feature = (slug: string) =>
  featureSchema.parse(readMeta(`features/en/${slug}`));
const harness = (slug: string) =>
  harnessSchema.parse(readMeta(`harnesses/en/${slug}`));

describe("Grok Build and historical Cursor support", () => {
  it("keeps the old URL searchable while reserving its evidence for the historical track", () => {
    const desktop = harness("cursor");
    expect(desktop.title).toMatch(/Grok Build.*Cursor/);
    expect(desktop.tracks).toContain("cursor-2026");
    expect(providerMark(desktop.vendor, desktop.slug)?.id).not.toBe("cursor");
    const features = readdirSync(
      new URL("../../../../content/features/en/", import.meta.url)
    ).filter((file) => file.endsWith(".md"));
    let legacy = 0;
    for (const file of features) {
      const f = feature(file.slice(0, -3));
      const record = f.support.find((row) => row.harness === desktop.slug);
      for (const v of record?.versions ?? []) {
        if (v.track === "cursor-2026") {
          legacy++;
          expect(v.evidence.length, f.slug).toBeGreaterThan(0);
        } else if (v.track === "current" && v.status !== "unknown") {
          expect(
            v.evidence.some((e) => e.observedAt >= "2026-12-01"),
            f.slug
          ).toBe(true);
        }
      }
    }
    expect(legacy).toBe(67);
  });

  it("keeps the desktop and Terminal UI assessments independent", () => {
    const clients = readdirSync(
      new URL("../../../../content/harnesses/en/", import.meta.url)
    )
      .filter((file) => file.endsWith(".md"))
      .map((file) => harness(file.slice(0, -3)));
    const cells = (slug: string) => {
      const columns = expandFeatureSupport(feature(slug), clients);
      return ["cursor", "grok-build-tui"].map((id) =>
        columns
          .find((c) => c.harness.slug === id)
          ?.versions.find((v) => v.track === "current")
      );
    };
    expect(cells("mcp-tools").map((c) => c?.status)).toEqual(["yes", "yes"]);
    const project = cells("skill-project-scope");
    expect(project[0]?.qualifiers?.[0]?.value).toContain(".cursor/skills/");
    expect(project[1]?.qualifiers?.[0]?.value).toContain(".grok/skills/");
    expect(project[0]?.evidence?.[0]?.resourceId).toBeTruthy();
    expect(project[1]?.evidence?.[0]?.resourceId).toBeTruthy();
    expect(project[0]?.evidence?.[0]?.resourceId).not.toBe(
      project[1]?.evidence?.[0]?.resourceId
    );
    expect(cells("mcp-apps")[0]?.status).toBe("yes");
  });
});

describe("MCP roles and client versions", () => {
  function status(capability: string, id: string, track = "current") {
    return (
      feature(capability)
        .support.find((row) => row.harness === id)
        ?.versions?.find((v) => v.track === track)?.status ?? "unknown"
    );
  }
  it("keeps task progress separate from listing all tasks", () => {
    expect(status("mcp-tasks", "claude-cli")).toBe("partial");
    expect(status("mcp-task-listing", "claude-cli")).toBe("no");
    expect(status("mcp-revision", "claude-cli")).toBe("yes");
  });
  it("separates CLI client, server and rendering capabilities", () => {
    expect(status("mcp-streamable-http", "codex-cli")).toBe("yes");
    expect(status("mcp-tools", "codex-cli")).toBe("yes");
    expect(status("mcp-server-role", "codex-cli")).toBe("no");
    expect(status("mcp-server-role", "claude-cli")).toBe("yes");
  });
  it("preserves VS Code evidence without carrying old Local behavior into Copilot", () => {
    expect(harness("vscode-copilot").tracks).toContain("vscode-2026");
    expect(status("mcp-stdio", "vscode-copilot")).toBe("yes");
    expect(status("mcp-prompts", "vscode-copilot", "vscode-2026")).toBe("yes");
    expect(status("mcp-prompts", "vscode-copilot")).not.toBe("yes");
    expect(status("mcp-roots", "vscode-copilot")).not.toBe("yes");
  });
  it("keeps Gemini account restrictions next to its remote MCP capabilities", () => {
    expect(status("mcp-client-role", "gemini-web")).toBe("partial");
    expect(status("mcp-streamable-http", "gemini-web")).toBe("partial");
    expect(status("mcp-oauth", "gemini-web")).toBe("partial");
    const gemini = feature("mcp-tools")
      .support.find((r) => r.harness === "gemini-web")
      ?.versions?.find((v) => v.track === "current");
    expect(gemini?.qualifiers?.[0]?.value).toContain("personal Google Account");
    expect(gemini?.qualifiers?.[0]?.value).toContain("United States");
  });
  it("distinguishes Claude Free custom connector limits from paid-only access", () => {
    const f = feature("mcp-tools");
    const cell = f.support
      .find((row) => row.harness === "claude-web")
      ?.versions?.find((v) => v.track === "current");
    expect(
      cell?.qualifiers?.some((q) => /free.*one|one.*free/i.test(q.value))
    ).toBe(true);
    expect(
      cell?.qualifiers?.some((q) => /paid plan required/i.test(q.value))
    ).toBe(false);
  });
});
