import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";
import {
  agentGuideClient,
  agentGuideMarkdown,
  productSchema,
  markdownPathForPagePath,
  pageSchema,
} from "@canmyagentuse/catalog";

function data(kind: string, slug: string) {
  const raw = readFileSync(
    new URL(`../../../../content/${kind}/en/${slug}.md`, import.meta.url),
    "utf8"
  );
  return parse(raw.slice(4).split("\n---\n")[0] ?? "");
}
function app(slug: string) {
  return productSchema.parse(data("products", slug));
}
const task = (slug: string, client: string) =>
  app(slug).clientTasks?.find((t) => t.client === client);
describe("Google Workspace access and app examples", () => {
  it("distinguishes official Google MCP from account-free access and interactive apps", () => {
    for (const slug of ["google-chat", "google-tasks", "google-contacts"]) {
      const p = app(slug);
      expect(p.integrations.find((i) => i.kind === "mcp")?.status).toBe(
        "official"
      );
      expect(p.integrations.find((i) => i.kind === "mcp-apps")?.status).toBe(
        "unknown"
      );
      expect(p.unauthenticated.publicApiWithoutCredentials).toBe(false);
      expect(p.actions.find((a) => a.id === "connect-account")?.status).toBe(
        "human-step"
      );
      expect(task(slug, "claude")?.setup).toContain("OAuth");
    }
    expect(task("google-chat", "claude")?.limit).toMatch(/sending/i);
    expect(
      app("google-keep").integrations.find((i) => i.kind === "mcp")?.status
    ).toBe("unknown");
  });
  it("labels third-party access and distinguishes Codex desktop from the terminal", () => {
    expect(task("google-tasks", "chatgpt")?.answer).toMatch(
      /third-party.*SapientsAI/
    );
    expect(task("todoist", "chatgpt")?.answer).toContain("official");
    expect(task("todoist", "codex")?.answer).toContain("desktop");
    expect(task("todoist", "claude-code")?.setup).toContain("--read-only");
  });
  it.each([
    ["google-tasks", "todoist"],
    ["google-chat", "slack"],
  ])("publishes a portable comparison of %s and %s", (left, right) => {
    const slug = `${left}-vs-${right}`;
    expect(markdownPathForPagePath(`/${slug}`)).toBe(`/${slug}.md`);
    const page = pageSchema.parse(data("pages", slug));
    expect(page.compareApps).toEqual([left, right]);
    expect(page.canonicalPath).toBe(`/${slug}`);
  });
  it("makes the Gemini guide accessible in the catalog and in Markdown", () => {
    expect(agentGuideClient("gemini-integrations")).toBe("gemini");
    expect(markdownPathForPagePath("/gemini-integrations")).toBe(
      "/gemini-integrations.md"
    );
    const page = pageSchema.parse(data("pages", "gemini-integrations"));
    expect(page.status).toBe("published");
    const apps = [
      "google-chat",
      "google-tasks",
      "google-contacts",
      "google-keep",
      "google-calendar",
      "gmail",
      "google-drive",
      "google-docs",
      "github",
      "todoist",
    ].map(app);
    for (const p of apps)
      expect(
        p.clientTasks?.find((t) => t.client === "gemini")?.sourceIds.length
      ).toBeGreaterThan(0);
    const text = agentGuideMarkdown("gemini", apps);
    expect(text).toContain("Google Chat");
    expect(text).toContain("snapshot");
    expect(text).toContain("personal Google Account");
    expect(text).toContain("United States");
  });
});
