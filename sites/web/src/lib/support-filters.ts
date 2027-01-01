import { matchesClient } from "./support";

export function enableSupportFilters(matrix: HTMLElement) {
  const controls = matrix.querySelector<HTMLElement>("[data-client-controls]");
  const query = matrix.querySelector<HTMLInputElement>("[data-client-search]");
  const surface = matrix.querySelector("select");
  const tracks = matrix.querySelector<HTMLInputElement>("[data-tracks]");
  const choices = matrix.querySelectorAll<HTMLButtonElement>("[data-choice]");
  const rows = matrix.querySelectorAll<HTMLElement>("[data-client-row]");
  const count = matrix.querySelector<HTMLOutputElement>("[data-client-count]");
  const empty = matrix.querySelector<HTMLElement>("[data-no-client]");
  if (!controls || !query || !surface || !count || !empty) return;

  const more = matrix.querySelector<HTMLButtonElement>("[data-more-results]");
  const pageSize = Number(matrix.dataset.initialRows) || rows.length;
  const profile = matrix.hasAttribute("data-profile");
  let expanded = false;
  let selected = "";
  if (profile) {
    const params = new URLSearchParams(location.search);
    query.value = params.get("q") ?? "";
    const status = params.get("status") ?? "";
    if ([...choices].some((choice) => choice.dataset.choice === status))
      selected = status;
    const category = params.get("category") ?? "";
    if ([...surface.options].some((o) => o.value === category))
      surface.value = category;
  }

  function update() {
    if (!query || !surface || !count || !empty) return;
    let shown = 0;
    const collapsed =
      Boolean(more) &&
      !expanded &&
      !query.value.trim() &&
      !surface.value &&
      !selected;
    const counts = new Map<string, number>();
    for (const row of rows) {
      const { terms, kind, track, support } = row.dataset;
      const match =
        (!surface.value || surface.value === kind) &&
        (track === "current" || Boolean(tracks?.checked)) &&
        matchesClient(terms ?? "", query.value);
      if (match && support) {
        counts.set("", (counts.get("") ?? 0) + 1);
        counts.set(support, (counts.get(support) ?? 0) + 1);
      }
      const hit = match && (!selected || selected === support);
      row.hidden = !hit || (collapsed && shown >= pageSize);
      if (hit) shown++;
    }
    for (const button of choices) {
      const value = button.dataset.choice ?? "";
      button.setAttribute("aria-pressed", String(selected === value));
      const total = button.querySelector("span");
      if (total) total.textContent = String(counts.get(value) ?? 0);
    }
    if (more) {
      more.hidden = !collapsed || shown <= pageSize;
      more.textContent = `Show all ${shown} capabilities`;
    }
    if (profile) {
      const url = new URL(location.href);
      for (const [key, value] of Object.entries({
        q: query.value.trim(),
        status: selected,
        category: surface.value,
      })) {
        if (value) url.searchParams.set(key, value);
        else url.searchParams.delete(key);
      }
      if (url.href !== location.href)
        history.replaceState(history.state, "", url);
    }
    empty.hidden = shown > 0;
    count.textContent = `${shown} ${shown === 1 ? "result" : "results"}`;
  }

  function reset(includeHistory = false) {
    if (!query || !surface) return;
    query.value = "";
    surface.value = "";
    if (tracks) tracks.checked = includeHistory;
    selected = "";
    expanded = false;
    update();
  }
  function revealHash() {
    const id = window.location.hash.slice(1);
    if (id === "assertion-ledger-title") {
      const history = document.querySelector<HTMLDetailsElement>(
        "[data-review-history]"
      );
      if (history) history.open = true;
      document.getElementById(id)?.scrollIntoView({ block: "start" });
      return;
    }
    if (!id.startsWith("cell-")) return;
    const target = document.getElementById(id);
    if (!(target instanceof HTMLDetailsElement) || !matrix.contains(target))
      return;
    if (target.hidden) reset(target.dataset.track !== "current");
    target.open = true;
    requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
  }

  for (const button of choices) {
    button.addEventListener("click", () => {
      selected = button.dataset.choice ?? "";
      update();
    });
  }
  matrix
    .querySelector("[data-reset-clients]")
    ?.addEventListener("click", () => {
      reset();
      query.focus();
    });
  more?.addEventListener("click", () => {
    expanded = true;
    update();
    rows[pageSize]
      ?.querySelector<HTMLElement>("a,summary")
      ?.focus({ preventScroll: true });
  });
  query.addEventListener("input", update);
  surface.addEventListener("change", update);
  tracks?.addEventListener("change", update);
  window.addEventListener("hashchange", revealHash);
  update();
  matrix.dataset.ready = "true";
  revealHash();
}
