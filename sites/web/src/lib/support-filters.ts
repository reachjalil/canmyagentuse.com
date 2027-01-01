import { matchesClient } from "./support";

export function enableSupportFilters(matrix: HTMLElement) {
  const controls = matrix.querySelector<HTMLElement>("[data-client-controls]");
  const query = matrix.querySelector<HTMLInputElement>("[data-client-search]");
  const surface = matrix.querySelector<HTMLSelectElement>("[data-surface]");
  const tracks = matrix.querySelector<HTMLInputElement>("[data-tracks]");
  const choices = matrix.querySelectorAll<HTMLButtonElement>("[data-choice]");
  const rows = matrix.querySelectorAll<HTMLDetailsElement>("[data-client-row]");
  const count = matrix.querySelector<HTMLOutputElement>("[data-client-count]");
  const empty = matrix.querySelector<HTMLElement>("[data-no-client]");
  if (!controls || !query || !surface || !count || !empty) return;

  controls.hidden = false;
  const label = matrix.querySelector<HTMLElement>("[data-track-label]");
  if (label) label.hidden = false;
  let selected = "";

  function update() {
    if (!query || !surface || !count || !empty) return;
    let shown = 0;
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
      row.hidden = !match || Boolean(selected && selected !== support);
      if (!row.hidden) shown++;
    }
    for (const button of choices) {
      const value = button.dataset.choice ?? "";
      button.setAttribute("aria-pressed", String(selected === value));
      const total = button.querySelector("span");
      if (total) total.textContent = String(counts.get(value) ?? 0);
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
  query.addEventListener("input", update);
  surface.addEventListener("change", update);
  tracks?.addEventListener("change", update);
  window.addEventListener("hashchange", revealHash);
  update();
  revealHash();
}
