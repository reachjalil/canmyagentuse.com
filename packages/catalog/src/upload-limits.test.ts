import { describe, expect, it } from "vitest";
import { featureSchema } from "./schema.ts";
import {
  fileSizeMB,
  sizeVerdict,
  uploadMarkdown,
  parseFileCheck,
  fileCheckHash,
} from "./upload-limits.ts";

it("shares only a supported file type, positive size and unit in the fragment", () => {
  const hash = fileCheckHash("pdf", "75", "MB");
  expect(hash).toBe("#file=pdf&size=75&unit=MB");
  expect(parseFileCheck(hash)).toEqual({ file: "pdf", size: "75", unit: "MB" });
  for (const invalid of [
    "#cell-chatgpt-web-current",
    "#file=pdf&size=2&unit=KiB",
    "#file=exe&size=50&unit=MB",
    "#file=pdf&size=-1&unit=GB",
    "#file=pdf&size=0&unit=MB",
  ])
    expect(parseFileCheck(invalid)).toBeUndefined();
  expect(fileCheckHash("image", "-5", "GB")).toBe("");
});
const limit = {
  harness: "chat",
  scope: "Example chat",
  formats: ["pdf", "csv"],
  maxMB: 50,
  detail: "Page limits apply.",
  resourceId: "docs",
};
const current = {
  track: "current",
  status: "yes",
  noteIds: [1],
  target: { kind: "dated-documentation", revision: "Help article" },
  environmentProfile: "hosted-default",
  evidence: [
    { resourceId: "docs", type: "documented", observedAt: "2027-01-02" },
  ],
};
const feature = {
  slug: "upload-limits",
  locale: "en",
  title: "Limits",
  description: "Limit guide",
  llmSummary: "Summary",
  audience: "All",
  seoTitle: "Limits",
  socialTitle: "Limits",
  socialDescription: "Check files",
  updated: "2027-01-02",
  summary: "Size check",
  category: "perception",
  notes: [{ id: 1, text: "Size limit" }],
  resources: [
    {
      id: "docs",
      publisher: "Example",
      href: "https://example.com/file",
      title: "Guide",
      evidenceType: "documented",
      reviewedAt: "2027-01-02",
    },
  ],
  support: [{ harness: "chat", versions: [current] }],
  uploadLimits: [limit],
};

describe("file size calculator", () => {
  it("compares one file in decimal units, including the boundary", () => {
    expect(fileSizeMB("50000", "KB")).toBe(50);
    expect(fileSizeMB("0.05", "GB")).toBe(50);
    expect(fileSizeMB(" .5 ", "MB")).toBe(0.5);
    expect(sizeVerdict(50, limit)).toBe("fits");
    expect(sizeVerdict(50.001, limit)).toBe("over");
    expect(sizeVerdict(undefined, limit)).toBe("unset");
  });
  it("keeps estimates distinct from guaranteed limits on either side", () => {
    for (const n of [49, 50, 51])
      expect(sizeVerdict(n, { ...limit, approximate: true })).toBe("estimate");
  });
  it("rejects blank, malformed, negative, zero and non-finite sizes and unsupported units", () => {
    for (const n of [
      "",
      "  ",
      "0",
      "-3",
      "10.1.2",
      "1,000",
      "2e3",
      "5px",
      "Infinity",
      "NaN",
      "a1",
      "2".repeat(400),
    ])
      expect(fileSizeMB(n, "GB")).toBeUndefined();
    expect(fileSizeMB("2", "KiB")).toBeUndefined();
  });
});
describe("reviewed file limits", () => {
  it("exports labels, conditions, exact source and date in machine-readable guides", () => {
    const doc = uploadMarkdown(featureSchema.parse(feature));
    for (const word of [
      "Example chat",
      "50 MB",
      "PDF",
      "CSV",
      "Page limits apply.",
      "2027-01-02",
      "https://example.com/file",
    ])
      expect(doc).toContain(word);
    expect(
      uploadMarkdown(
        featureSchema.parse({
          ...feature,
          uploadLimits: [{ ...limit, approximate: true }],
        })
      )
    ).toContain("About 50 MB");
  });
  it("requires a public citation tied to a supported current client", () => {
    for (const change of [
      { harness: "other" },
      { resourceId: "other" },
      { formats: ["not-a-format"] },
      { maxMB: 0 },
    ])
      expect(
        featureSchema.safeParse({
          ...feature,
          uploadLimits: [{ ...limit, ...change }],
        }).success
      ).toBe(false);
    for (const change of [{ track: "old" }, { status: "unknown" }])
      expect(
        featureSchema.safeParse({
          ...feature,
          support: [{ harness: "chat", versions: [{ ...current, ...change }] }],
        }).success
      ).toBe(false);
    expect(featureSchema.safeParse({ ...feature, slug: "other" }).success).toBe(
      false
    );
  });
  it("prevents ambiguous values for the same file type and destination", () => {
    expect(
      featureSchema.safeParse({
        ...feature,
        uploadLimits: [limit, { ...limit, formats: ["csv"], maxMB: 500 }],
      }).success
    ).toBe(false);
    expect(
      featureSchema.safeParse({
        ...feature,
        uploadLimits: [limit, { ...limit, formats: ["image"], maxMB: 20 }],
      }).success
    ).toBe(true);
  });
});
