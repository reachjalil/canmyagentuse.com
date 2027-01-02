import { classify, type collectSources } from "./source-review.ts";

type Citation = ReturnType<typeof collectSources>[number];
export interface CitationCheck extends Citation {
  status: number;
  state: string;
  checkedAt: string;
  signature?: string;
  changedSince?: string;
  location?: string;
  etag?: string;
  lastModified?: string;
  retryAt?: string;
}

function articleUrl(raw: string) {
  if (!raw.startsWith("https://") || !URL.canParse(raw)) return;
  const url = new URL(raw);
  if (
    url.username ||
    url.password ||
    url.port ||
    !url.hostname.includes(".") ||
    /(?:^|\.)(?:localhost|local|internal|canmyagentuse\.com|\d+)\.?$/i.test(
      url.hostname
    )
  )
    return;
  url.hash = "";
  return url.href;
}

// Only the inline links and autolinks used in the editorial corpus are in scope.
// Ignore text in examples, images, generated registry data and site navigation.
export function articleLinks(
  body: string,
  existing: readonly { href: string }[] = []
) {
  const seen = new Set(existing.map((r) => articleUrl(r.href)));
  const links: string[] = [];
  const prose = body
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/^ {0,3}(`{3,}|~{3,})[^\n]*\n[\s\S]*?^ {0,3}\1[ \t]*$/gm, "")
    .replace(/(`+)[^`\n]*?\1/g, "");
  for (const match of prose.matchAll(
    /(?<!!)\[[^\]\n]*\]\(\s*<?(https:\/\/(?:[^<>\s()]|\([^()\s]*\))+)>?(?:\s+["'][^"']*["'])?\s*\)|<(https:\/\/[^<>\s]+)>/g
  )) {
    const url = articleUrl(match[1] ?? match[2] ?? "");
    if (!url || seen.has(url)) continue;
    seen.add(url);
    links.push(url);
  }
  return links;
}

export function canReuseCheck(
  old: CitationCheck,
  now: number,
  incremental: boolean
) {
  if (old.retryAt && Date.parse(old.retryAt) > now) return true;
  if (!incremental) return false;
  const age = now - Date.parse(old.checkedAt);
  if (age < 0) return false;
  const ttl = old.state === "restricted" ? 6 : 24;
  return (
    ["reachable", "changed", "redirect", "restricted"].includes(old.state) &&
    age < ttl * 3600000
  );
}

export function retryAfter(value: string | null, now: number) {
  if (!value) return;
  const time = /^\d+$/.test(value)
    ? now + Number(value) * 1000
    : Date.parse(value);
  if (time > now && time <= 8640000000000000)
    return new Date(time).toISOString();
}

export function conditionalHeaders(
  old?: CitationCheck
): Record<string, string> {
  if (!old || !["reachable", "changed"].includes(old.state)) return {};
  if (old.etag) return { "If-None-Match": old.etag };
  if (old.lastModified) return { "If-Modified-Since": old.lastModified };
  return {};
}

type Observation = Pick<
  CitationCheck,
  | "checkedAt"
  | "status"
  | "signature"
  | "location"
  | "etag"
  | "lastModified"
  | "retryAt"
> & { failed?: boolean; skipped?: boolean };

export function reviewState(
  page: Citation,
  old: CitationCheck | undefined,
  result: Observation
): CitationCheck {
  const { failed, skipped, ...observation } = result;
  const { status, checkedAt, signature, location } = observation;
  const pending =
    old?.changedSince ?? (old?.state === "changed" ? old.checkedAt : undefined);
  if (
    status === 304 &&
    !failed &&
    old &&
    ["changed", "reachable"].includes(old.state)
  )
    return {
      ...old,
      ...page,
      status,
      checkedAt,
      changedSince: pending,
      retryAt: undefined,
    };
  const state = skipped
    ? "skipped-after-limit"
    : failed || status === 304
      ? "unavailable"
      : classify(status, !!location, old?.signature, signature);
  const changedSince = pending ?? (state === "changed" ? checkedAt : undefined);
  return {
    ...page,
    ...observation,
    signature: signature ?? old?.signature,
    changedSince,
    state: changedSince && state === "reachable" ? "changed" : state,
  };
}

export function acknowledgeChange(
  check: CitationCheck,
  signature: string
): CitationCheck | undefined {
  if (check.state !== "changed" || !signature || signature !== check.signature)
    return;
  return { ...check, state: "reachable", changedSince: undefined };
}

export function citationQueue(items: readonly CitationCheck[]) {
  const priority = [
    "missing",
    "changed",
    "unavailable",
    "skipped-after-limit",
    "restricted",
    "redirect",
  ];
  const order = (row: CitationCheck) =>
    row.state === "missing"
      ? 0
      : row.changedSince
        ? 1
        : priority.indexOf(row.state);
  const pages = (row: CitationCheck) =>
    new Set(row.references.map((r) => r.path)).size;
  return items
    .filter((row) => row.state !== "reachable")
    .sort(
      (a, b) =>
        order(a) - order(b) || pages(b) - pages(a) || a.url.localeCompare(b.url)
    );
}
