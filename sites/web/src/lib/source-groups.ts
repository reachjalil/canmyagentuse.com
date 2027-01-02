import type {
  EvidenceLedgerRecord,
  SupportStatus,
} from "@canmyagentuse/catalog";
import { statusLabels } from "./comparison";
import { supportTerms, preferredFeatures } from "./support";

type Names = ReadonlyMap<string, string>;
export interface SourceFilter {
  q?: string;
  publisher?: string;
  kind?: string;
  agent?: string;
  track?: string;
}

function recordClass(r: EvidenceLedgerRecord) {
  return r.evidenceType ?? r.kind;
}
export interface SourceGroup {
  href: string;
  records: EvidenceLedgerRecord[];
  title: string;
  publisher: string;
  reviewedAt: string;
  citations: number;
}

export function sourceGroups(
  rows: readonly EvidenceLedgerRecord[],
  names: Names,
  filter: SourceFilter
): SourceGroup[] {
  const terms = supportTerms(filter.q ?? "")
    .split(" ")
    .filter(Boolean);
  const groups = new Map<string, EvidenceLedgerRecord[]>();
  const prefer =
    terms.length > 1
      ? preferredFeatures(
          rows.map((r) => r.feature),
          filter.q ?? ""
        )
      : undefined;
  for (const row of rows) {
    if (prefer && !prefer.has(row.feature.slug)) continue;
    if (filter.publisher && filter.publisher !== row.publisher?.toLowerCase())
      continue;
    if (filter.kind && filter.kind !== recordClass(row).toLowerCase()) continue;
    if (filter.track === "uncited" && row.statements.length) continue;
    const text = terms.length
      ? supportTerms(
          [
            row.href,
            row.title,
            row.id,
            row.publisher,
            recordClass(row),
            row.feature.slug,
            row.feature.title,
            row.locator,
          ].join(" ")
        )
      : "";
    const words = terms.filter((t) => !text.includes(t));
    const matched = row.statements.filter((s) => {
      if (filter.agent && s.harness !== filter.agent) return false;
      if (filter.track === "current" && s.track !== "current") return false;
      if (filter.track === "archive" && s.track === "current") return false;
      if (!words.length) return true;
      const client = supportTerms(
        [s.harness, names.get(s.harness), s.track, s.status].join(" ")
      );
      return words.every((w) => client.includes(w));
    });
    if (
      !matched.length &&
      (row.statements.length ||
        filter.agent ||
        words.length ||
        filter.track === "current" ||
        filter.track === "archive")
    )
      continue;
    const records = groups.get(row.href) ?? [];
    records.push({ ...row, statements: matched });
    groups.set(row.href, records);
  }
  return [...groups]
    .map(([href, entries]) => {
      const records = entries.toSorted(
        (a, b) =>
          (b.reviewedAt ?? "").localeCompare(a.reviewedAt ?? "") ||
          a.title.localeCompare(b.title, "en")
      );
      const primary = records[0];
      return {
        href,
        title: primary.title,
        publisher: primary.publisher ?? new URL(href).hostname,
        reviewedAt: primary.reviewedAt ?? "",
        records,
        citations: records.reduce((n, r) => n + r.statements.length, 0),
      };
    })
    .toSorted(
      (a, b) =>
        b.reviewedAt.localeCompare(a.reviewedAt) ||
        a.publisher.localeCompare(b.publisher, "en") ||
        a.title.localeCompare(b.title, "en")
    );
}
export function sourceView(item: SourceGroup, names: Names) {
  const features = new Set(item.records.map((r) => r.feature.slug));
  const kinds = [...new Set(item.records.map(recordClass))].join(" · ");
  const topic = item.records[0].feature.title;
  const lines = item.records.flatMap((r) => {
    const details = [r.title, recordClass(r), r.reviewedAt, r.locator]
      .filter(Boolean)
      .join(" · ");
    return r.statements.length
      ? r.statements.map((s) => ({
          href: `/features/${r.feature.slug}#cell-${s.harness}-${s.track}`,
          label: [
            r.feature.title,
            names.get(s.harness) ?? s.harness,
            s.track,
            statusLabels[s.status as SupportStatus] ?? s.status,
            s.observedAt,
          ].join(" · "),
          details,
        }))
      : [
          {
            href: `/features/${r.feature.slug}`,
            label: `${r.feature.title} · Background reference`,
            details,
          },
        ];
  });
  return {
    href: item.href,
    title: item.title,
    publisher: item.publisher,
    summary: `${topic}${features.size > 1 ? ` + ${features.size - 1} more` : ""} · ${item.citations} ${item.citations === 1 ? "citation" : "citations"}`,
    date: item.reviewedAt
      ? `Last reviewed ${item.reviewedAt}`
      : "Review date unavailable",
    kinds,
    lines,
  };
}
