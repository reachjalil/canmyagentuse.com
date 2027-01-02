import type { FeatureData } from "./schema.ts";

export const FILE_TYPES = [
  "pdf",
  "image",
  "csv",
  "docx",
  "xlsx",
  "zip",
  "audio",
  "video",
] as const;
export const FILE_LABELS = {
  pdf: "PDF",
  image: "Image",
  csv: "CSV",
  docx: "DOCX",
  xlsx: "XLSX",
  zip: "ZIP",
  audio: "Audio",
  video: "Video",
} as const;
export const SIZE_UNITS = ["KB", "MB", "GB"] as const;
export type UploadLimit = NonNullable<FeatureData["uploadLimits"]>[number];

export function fileSizeMB(raw: string, unit: string): number | undefined {
  const s = raw.trim();
  if (!/^(?:\d+\.?\d*|\.\d+)$/.test(s)) return;
  const amount = Number(s);
  const mb =
    unit === "KB"
      ? amount / 1000
      : unit === "MB"
        ? amount
        : unit === "GB"
          ? amount * 1000
          : NaN;
  return Number.isFinite(mb) && mb > 0 ? mb : undefined;
}

export function fileCheckHash(file: string, size: string, unit: string) {
  if (
    !FILE_TYPES.some((f) => f === file) ||
    fileSizeMB(size, unit) === undefined
  )
    return "";
  return `#${new URLSearchParams({ file, size: size.trim(), unit }).toString()}`;
}
export function parseFileCheck(hash: string) {
  if (!hash.startsWith("#file=") || hash.length > 128) return;
  const params = new URLSearchParams(hash.slice(1));
  const file = params.get("file") ?? "",
    size = params.get("size") ?? "",
    unit = params.get("unit") ?? "";
  if (fileCheckHash(file, size, unit)) return { file, size, unit };
}

export function sizeVerdict(
  mb: number | undefined,
  rule: Pick<UploadLimit, "maxMB" | "approximate">
) {
  if (mb === undefined) return "unset";
  if (rule.approximate) return "estimate";
  return mb <= rule.maxMB ? "fits" : "over";
}

export function sizeLabel(rule: UploadLimit) {
  const value =
    rule.maxMB % 1000 === 0 ? `${rule.maxMB / 1000} GB` : `${rule.maxMB} MB`;
  return rule.approximate ? `About ${value}` : value;
}
export function formatList(rule: UploadLimit) {
  return rule.formats.map((f) => FILE_LABELS[f]).join(", ");
}

export function uploadMarkdown(feature: FeatureData) {
  if (!feature.uploadLimits) return "";
  const items = feature.uploadLimits.map((rule) => {
    const source = feature.resources.find((r) => r.id === rule.resourceId);
    if (!source)
      throw new Error(`Missing file limit reference ${rule.resourceId}`);
    return `- **${rule.scope}** (${formatList(rule)}) — ${sizeLabel(rule)} per file. ${rule.detail} [${source.publisher}, reviewed ${source.reviewedAt}](${source.href})`;
  });
  return [
    "## File size limits by destination",
    "",
    "These figures apply to a single supported file. Other restrictions can still apply. The calculator uses 1 GB = 1,000 MB and 1 MB = 1,000 KB.",
    "",
    ...items,
  ].join("\n");
}
