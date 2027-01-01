import type { SupportStatus } from "@canmyagentuse/catalog";
import { comparisonCellUrl } from "./comparison";
import { matchesClient } from "./support";

export type Directory = "features" | "harnesses";
const codes: Record<SupportStatus, string> = {
  yes: "y",
  partial: "p",
  no: "n",
  unknown: "?",
  na: "-",
};
export function packSupport(statuses: readonly SupportStatus[]) {
  return statuses.map((s) => codes[s]).join("");
}

const byCode = new Map(
  Object.entries(codes).map(([status, key]) => [key, status as SupportStatus])
);
export function selectedSupport(packed: string, index: number): SupportStatus {
  return byCode.get(packed[index] ?? "") ?? "unknown";
}

export function directoryParams(
  page: Directory,
  params: URLSearchParams,
  targets: readonly string[],
  groups: readonly string[]
) {
  const features = page === "features";
  function choice(key: string, options: readonly string[]) {
    const value = params.get(key) ?? "";
    return options.includes(value) ? value : "";
  }
  const target = choice(features ? "agent" : "feature", targets);
  return {
    page,
    q: (params.get("q") ?? "").trim().slice(0, 128),
    target,
    index: targets.indexOf(target),
    group: choice(features ? "category" : "surface", groups),
    review: features ? "" : choice("review", ["reviewed", "pending"]),
    kind: features && !target ? choice("kind", ["family", "atomic"]) : "",
    status: target ? choice("status", Object.keys(codes)) : "",
  };
}
export type DirectoryState = ReturnType<typeof directoryParams>;
export interface DirectoryRow {
  terms: string;
  group: string;
  kind: string;
  review: string;
  packed: string;
}
export function directoryLink(state: DirectoryState) {
  const features = state.page === "features";
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.group) params.set(features ? "category" : "surface", state.group);
  if (state.kind) params.set("kind", state.kind);
  if (state.review) params.set("review", state.review);
  if (state.target) params.set(features ? "agent" : "feature", state.target);
  if (state.status) params.set("status", state.status);
  const search = params.toString();
  return `/${state.page}${search ? `?${search}` : ""}`;
}
export function directoryMatch(row: DirectoryRow, state: DirectoryState) {
  if (state.group && row.group !== state.group) return false;
  if (state.kind && row.kind !== state.kind) return false;
  if (state.review && row.review !== state.review) return false;
  if (state.target && row.kind === "family") return false;
  if (state.status && selectedSupport(row.packed, state.index) !== state.status)
    return false;
  return !state.q || matchesClient(row.terms, state.q);
}
export function directoryTarget(page: Directory, slug: string, target: string) {
  return page === "features"
    ? comparisonCellUrl(slug, target)
    : comparisonCellUrl(target, slug);
}
