import { describe, expect, it } from "vitest";
import {
  currentSupportSnippet,
  matchesClient,
  clientTerms,
  evidenceText,
} from "./support.ts";

describe("currentSupportSnippet", () => {
  it("gives a direct answer when current evidence exists", () => {
    expect(
      currentSupportSnippet("MCP tools", {
        total: 12,
        assessed: 8,
        sourced: 8,
        directEvidence: 8,
        counts: { yes: 5, partial: 3, no: 0, unknown: 4, na: 0 },
      })
    ).toBe(
      "MCP tools: 5 supported, 3 partial, 0 unsupported, 4 unreviewed across 12 cataloged products; 8 have direct reviewed evidence."
    );
  });

  it("states the evidence gap without implying lack of support", () => {
    expect(
      currentSupportSnippet("Browser automation", {
        total: 12,
        assessed: 0,
        sourced: 0,
        directEvidence: 0,
        counts: { yes: 0, partial: 0, no: 0, unknown: 12, na: 0 },
      })
    ).toBe(
      "Browser automation: no current status assessments across 12 cataloged products yet; 0 have direct reviewed evidence."
    );
  });
});

describe("finding a client on a capability page", () => {
  const title = clientTerms({
    title: "Grok Build (formerly Cursor)",
    slug: "cursor",
    vendor: "SpaceXSI",
    surface: "desktop",
    family: "Grok Build",
    tags: ["agents-window"],
  });
  it("accepts former names, vendor names and any word order", () => {
    expect(matchesClient(title, "  cursor DESKTOP ")).toBe(true);
    expect(matchesClient(title, "Build   Grok")).toBe(true);
    expect(matchesClient(title, "SpaceXSI agents window")).toBe(true);
    expect(matchesClient(title, "grok cli")).toBe(false);
    expect(matchesClient(title, "")).toBe(true);
  });
  it("distinguishes a complete legacy CLI alias from a current ChatGPT client", () => {
    const legacy = clientTerms({
      title: "Codex CLI",
      slug: "codex-cli",
      family: "Codex",
      vendor: "OpenAI",
      surface: "cli",
      tags: ["chatgpt-cli"],
    });
    expect(matchesClient(legacy, "ChatGPT")).toBe(false);
    expect(matchesClient(legacy, "ChatGPT CLI")).toBe(true);
    expect(matchesClient(legacy, "chatgpt-cli")).toBe(true);
    expect(matchesClient(legacy, "CLI ChatGPT")).toBe(true);
    expect(matchesClient(legacy, "ChatGPT desktop")).toBe(false);
    expect(matchesClient(legacy, "Codex")).toBe(true);
  });
  it("matches the everyday and catalog names for terminal clients", () => {
    const cli = clientTerms({
      title: "Claude Code",
      slug: "claude-cli",
      family: "Claude",
      vendor: "Anthropic",
      surface: "cli",
      tags: [],
    });
    expect(matchesClient(cli, "Claude CLI")).toBe(true);
    expect(matchesClient(cli, "claude code terminal")).toBe(true);
    expect(matchesClient(cli, "claude desktop")).toBe(false);
  });
  it("removes repeated review boilerplate without changing the claim", () => {
    expect(
      evidenceText("Evidence checked 2026-08-29: Requires an Enterprise plan.")
    ).toBe("Requires an Enterprise plan.");
    expect(
      evidenceText("Grok Build desktop · Reviewed 2027-01-01. Local only.")
    ).toBe("Local only.");
    expect(evidenceText("Client notes from 2026-08-01: changed in beta.")).toBe(
      "Client notes from 2026-08-01: changed in beta."
    );
  });
});
