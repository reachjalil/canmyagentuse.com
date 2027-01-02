import { describe, expect, it } from "vitest";
import { quickSearch, uniqueRecord, type QuickRecord } from "./quick-search";
const entries: QuickRecord[] = [
  {
    slug: "notion",
    title: "Notion",
    kind: "product",
    clientTasks: [
      { client: "chatgpt", question: "Can ChatGPT search my Notion pages?" },
    ],
  },
  { slug: "asana", title: "Asana", kind: "product" },
  {
    slug: "gmail",
    title: "Gmail",
    kind: "product",
    clientTasks: [
      { client: "chatgpt", question: "Can ChatGPT draft an email?" },
    ],
  },
  {
    slug: "github",
    title: "GitHub",
    kind: "product",
    clientTasks: [
      { client: "claude", question: "How can Claude read GitHub?" },
      { client: "claude-code", question: "How can Claude Code read issues?" },
    ],
  },
  {
    slug: "chatgpt-web",
    title: "ChatGPT (web)",
    kind: "harness",
    aliases: ["ChatGPT", "openai", "web"],
  },
  {
    slug: "chatgpt-desktop",
    title: "ChatGPT (desktop)",
    kind: "harness",
    aliases: ["ChatGPT", "OpenAI", "desktop"],
  },
  {
    slug: "claude-web",
    title: "Claude (web)",
    kind: "harness",
    aliases: ["Claude"],
  },
  {
    slug: "claude-cli",
    title: "Claude Code (cli)",
    kind: "harness",
    aliases: ["Claude Code"],
  },
  {
    slug: "codex-cli",
    title: "Codex CLI (cli)",
    kind: "harness",
    aliases: ["Codex CLI"],
  },
];
const q = (query: string) => quickSearch(query, entries);
describe("catalog shortcuts", () => {
  it("finds scoped tasks by client and service in either order", () => {
    expect(q("Can ChatGPT read my Gmail?")?.path).toBe(
      "/products/gmail#chatgpt"
    );
    expect(q("GitHub in Claude Code")?.path).toBe(
      "/products/github#claude-code"
    );
    expect(q("Claude with github")?.path).toBe("/products/github#claude");
    expect(q("Can Claude read Gmail?")).toBeUndefined();
    expect(q("claude github and gmail")).toBeUndefined();
    expect(q("Notional ChatGPT")).toBeUndefined();
  });
  it("finds integration guides and avoids routing ambiguous bare agent names to one client", () => {
    expect(q("ChatGPT integrations")?.path).toBe("/chatgpt-integrations");
    expect(q("apps for Claude Code")?.path).toBe("/claude-code-integrations");
    expect(q("ChatGPT")?.direct).toBe(false);
    expect(uniqueRecord("chatgpt", entries)).toBeUndefined();
    expect(uniqueRecord("Gmail", entries)?.slug).toBe("gmail");
  });
  it("preserves order in side-by-side comparisons and names the chosen client", () => {
    expect(q("Notion vs. Asana")?.path).toBe("/compare-apps#apps=notion,asana");
    expect(q("compare GitHub and Gmail")?.path).toBe(
      "/compare-apps#apps=github,gmail"
    );
    expect(q("Codex vs Claude Code")?.path).toBe(
      "/compare?a=codex-cli&b=claude-cli"
    );
    expect(q("ChatGPT desktop vs Claude")?.path).toBe(
      "/compare?a=chatgpt-desktop&b=claude-web"
    );
    expect(q("ChatGPT vs Claude")?.title).toContain("web");
    expect(q("Asana vs Asana")).toBeUndefined();
    expect(q("GitHub vs Codex")).toBeUndefined();
  });
  it("opens file checks with a supported format and a valid size", () => {
    expect(q("Can I upload a 75 MB PDF?")?.path).toBe(
      "/features/upload-limits#file=pdf&size=75&unit=MB"
    );
    expect(q("Excel 1.25gb")?.path).toBe(
      "/features/upload-limits#file=xlsx&size=1.25&unit=GB"
    );
    expect(q("ChatGPT upload limits")?.path).toBe("/features/upload-limits");
    for (const query of [
      "-15MB pdf",
      "10 GB CSV 2 GB",
      "0mb zip",
      "75 MB audio or video",
    ])
      expect(q(query)?.path ?? "").not.toContain("#file=");
  });
  it("preserves the exact agent and refuses guesses from unrelated phrases", () => {
    for (const phrase of [
      "Gmail in ChatGPT desktop",
      "Claude CLI GitHub",
      "Can ChatGPT read GitHub Copilot?",
      "ChatGPT not Gmail",
      "Gmail from Gemini CLI and ChatGPT",
      "Claude on GitHub Copilot",
    ]) {
      expect(q(phrase), phrase).toBeUndefined();
    }
    expect(q("GitHub in Claude Code")?.path).toBe(
      "/products/github#claude-code"
    );
  });
  it("honors scope and refuses overlong or empty queries", () => {
    expect(quickSearch("Asana vs Notion", entries, "feature")).toBeUndefined();
    expect(quickSearch("75 MB PDF", entries, "product")).toBeUndefined();
    expect(q(" ")).toBeUndefined();
    expect(q(`${"abc ".repeat(350)} ChatGPT email Gmail`)).toBeUndefined();
  });
});
