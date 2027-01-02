import { required, watchLink, updateUrl } from "./explore-browser";
import { gridLink, gridView, gridState } from "./grid";
export function startGrid() {
  const root = required(document, "[data-grid]");
  const form = required<HTMLFormElement>(root, "[data-matrix-controls]");
  const query = required<HTMLInputElement>(form, "[name=q]");
  const surface = required<HTMLSelectElement>(form, "[name=surface]");
  const coverage = required<HTMLSelectElement>(form, "[name=coverage]");
  const sort = required<HTMLSelectElement>(form, "[name=sort]");
  const pin = required<HTMLSelectElement>(form, "[name=pin]");
  const count = required(root, "[data-matrix-count]");
  const clear = required(root, "[data-clear]");
  const md = required<HTMLAnchorElement>(root, "[data-md]");
  const compare = required<HTMLAnchorElement>(root, "[data-grid-compare]");
  const empty = required(root, "[data-empty]");
  const frame = required(root, ".grid-frame");
  const head = required<HTMLTableRowElement>(frame, "thead tr");
  const body = required<HTMLTableSectionElement>(frame, "tbody");
  const titles = [...head.querySelectorAll<HTMLElement>("[data-agent]")];
  const agents = titles.map((el) => ({
    slug: el.dataset.agent ?? "",
    title: el.textContent?.trim() ?? "",
    surface: el.dataset.surface ?? "",
  }));
  const rows = [...body.rows].map((el, id) => {
    const title = el.cells[0].textContent?.trim() ?? "";
    const links = [...el.querySelectorAll<HTMLAnchorElement>("td a")];
    for (const [j, a] of links.entries()) {
      a.tabIndex = -1;
      a.dataset.row = String(id);
      a.dataset.column = String(j);
      const label = [title, agents[j].title, a.getAttribute("aria-label")].join(
        " · "
      );
      a.title = label;
      a.setAttribute("aria-label", label);
    }
    return {
      id,
      el,
      title,
      links,
      cells: [...el.cells].slice(1),
      terms: el.dataset.terms ?? "",
      slug: el.dataset.matrixRow ?? "",
      packed: el.dataset.values ?? "",
    };
  });
  let current: HTMLAnchorElement | undefined;
  let shown = rows;
  let columns = agents.map((_, i) => i);
  let lastSort = "popular",
    lastPin = "";
  const resetCopy = watchLink(root);
  function active(next?: HTMLAnchorElement) {
    if (current) current.tabIndex = -1;
    current = next;
    if (current) current.tabIndex = 0;
  }
  body.addEventListener("focusin", (event) => {
    const link = event.target;
    if (link instanceof HTMLAnchorElement && link.dataset.row) active(link);
  });
  body.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const link = event.target;
    if (!(link instanceof HTMLAnchorElement) || !link.dataset.row) return;
    let i = shown.indexOf(rows[Number(link.dataset.row)]),
      j = columns.indexOf(Number(link.dataset.column));
    switch (event.key) {
      case "ArrowLeft":
        j--;
        break;
      case "ArrowRight":
        j++;
        break;
      case "ArrowUp":
        i--;
        break;
      case "ArrowDown":
        i++;
        break;
      case "Home":
        j = 0;
        break;
      case "End":
        j = columns.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    const next = shown[i]?.links[columns[j]];
    if (next) {
      next.focus({ preventScroll: true });
      next.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  });
  function render(params: URLSearchParams, write = false) {
    resetCopy();
    const state = gridState(params, agents);
    for (const option of pin.options) {
      const agent = agents.find((a) => a.slug === option.value);
      option.disabled = Boolean(
        agent && state.surface !== "all" && state.surface !== agent.surface
      );
    }
    pin.value = state.pin;
    sort.value = state.sort;
    coverage.value = state.coverage;
    surface.value = state.surface;
    const { items, indexes } = gridView(state, agents, rows);
    const set = new Set(items);
    const reslice = indexes.join() !== columns.join();
    const resetHorizontal = reslice || state.pin !== lastPin;
    const reorder = state.sort !== lastSort;
    if (reslice) {
      const visible = new Set(indexes);
      for (const [i, th] of titles.entries()) {
        th.hidden = !visible.has(i);
        th.toggleAttribute("data-first", agents[i].slug === state.pin);
        for (const row of rows) row.cells[i].hidden = th.hidden;
      }
      // Retain the existing cells and links. Only move columns if their order changes.
      for (const i of indexes) {
        head.appendChild(titles[i]);
        for (const row of rows) row.el.appendChild(row.cells[i]);
      }
    } else if (state.pin !== lastPin) {
      for (const [i, th] of titles.entries())
        th.toggleAttribute("data-first", agents[i].slug === state.pin);
    }
    for (const row of rows) row.el.hidden = !set.has(row);
    if (
      reorder ||
      shown.length !== items.length ||
      items.some((item, i) => item !== shown[i])
    ) {
      // Rows hidden during an earlier sort must be restored in the requested order.
      for (const row of items) body.appendChild(row.el);
    }
    shown = items;
    columns = indexes;
    lastPin = state.pin;
    lastSort = state.sort;
    active(shown[0]?.links[columns[0]]);
    frame.hidden = !shown.length;
    empty.hidden = Boolean(shown.length);
    frame.scrollTop = 0;
    if (resetHorizontal || !write) frame.scrollLeft = 0;
    count.textContent = `${shown.length} ${shown.length === 1 ? "feature" : "features"} × ${indexes.length} ${indexes.length === 1 ? "agent" : "agents"}`;
    md.href = gridLink(state, true);
    const c = new URLSearchParams();
    if (state.pin) c.set("a", state.pin);
    if (state.q) c.set("q", state.q);
    compare.href = c.size ? `/compare?${c}` : "/compare";
    const path = gridLink(state);
    clear.hidden = path === "/matrix";
    if (write) updateUrl(path);
  }
  function update() {
    const params = new URLSearchParams();
    for (const control of [query, surface, pin, coverage, sort])
      params.set(control.name, control.value);
    render(params, true);
  }
  function initial() {
    const params = new URLSearchParams(location.search);
    query.value = (params.get("q") ?? "").slice(0, 128);
    render(params);
  }
  initial();
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    update();
  });
  query.addEventListener("input", update);
  for (const select of [surface, pin, coverage, sort])
    select.addEventListener("change", update);
  for (const b of root.querySelectorAll("[data-clear]"))
    b.addEventListener("click", () => {
      form.reset();
      update();
      query.focus();
    });
  window.addEventListener("popstate", initial);
}
