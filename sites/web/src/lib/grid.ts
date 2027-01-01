import { matchesClient } from "./support";
import { selectedSupport } from "./directory";

export interface GridAgent {
  slug: string;
  title: string;
  surface: string;
}
export interface GridItem {
  slug: string;
  title: string;
  terms: string;
  packed: string;
}
export const coverageOptions = {
  all: "All features",
  yes: "At least one yes",
  sourced: "Has a review",
  unknown: "All unknown",
};
export function gridState(
  params: URLSearchParams,
  agents: readonly GridAgent[]
) {
  const chosen = params.get("surface");
  const surface = agents.find((a) => a.surface === chosen)?.surface ?? "all";
  const visible = agents.filter(
    (a) => surface === "all" || a.surface === surface
  );
  const pin = visible.find((a) => a.slug === params.get("pin"))?.slug ?? "";
  const value = params.get("coverage") ?? "all";
  const coverage = Object.hasOwn(coverageOptions, value) ? value : "all";
  return {
    surface,
    pin,
    coverage,
    q: (params.get("q") ?? "").trim().slice(0, 128),
    sort: params.get("sort") === "alphabetical" ? "alphabetical" : "popular",
  };
}
type GridState = ReturnType<typeof gridState>;
export function gridLink(state: GridState, markdown = false) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.surface !== "all") params.set("surface", state.surface);
  if (state.pin) params.set("pin", state.pin);
  if (state.coverage !== "all") params.set("coverage", state.coverage);
  if (state.sort === "alphabetical") params.set("sort", state.sort);
  return `/matrix${markdown ? ".md" : ""}${params.size ? `?${params}` : ""}`;
}

export function gridView<T extends GridItem>(
  state: GridState,
  agents: readonly GridAgent[],
  rows: readonly T[]
) {
  const indexes = agents
    .map((_, i) => i)
    .filter(
      (i) => state.surface === "all" || agents[i].surface === state.surface
    );
  const alpha = state.sort === "alphabetical";
  if (state.pin || alpha)
    indexes.sort((ia, ib) => {
      const a = agents[ia],
        b = agents[ib];
      return (
        Number(b.slug === state.pin) - Number(a.slug === state.pin) ||
        (alpha ? a.title.localeCompare(b.title, "en") : ia - ib)
      );
    });
  const items = rows.filter((row) => {
    if (state.q && !matchesClient(row.terms, state.q)) return false;
    if (state.coverage === "all") return true;
    const values = indexes.map((i) => selectedSupport(row.packed, i));
    if (state.coverage === "yes") return values.includes("yes");
    if (state.coverage === "sourced")
      return values.some((v) => v !== "unknown");
    return values.every((v) => v === "unknown");
  });
  if (alpha) items.sort((a, b) => a.title.localeCompare(b.title, "en"));
  return { items, indexes };
}
