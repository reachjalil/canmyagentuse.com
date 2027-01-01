import {
  comparisonChoice,
  comparisonHash,
  type AppComparisonColumn,
  type ComparisonRowKey,
} from "@canmyagentuse/catalog/app-comparison";

function required<T>(item: T | undefined | null): T {
  if (item == null)
    throw Error("The comparison table is missing an expected element or app.");
  return item;
}
export function startComparison(main: HTMLElement) {
  const columns = JSON.parse(
    required(main.dataset.appComparison)
  ) as AppComparisonColumn[];
  const fallback = required(main.dataset.default).split(",");
  const available = new Map(columns.map((c) => [c.slug, c]));
  const selects = [...main.querySelectorAll("select")];
  const inputs = selects.filter((select) => select.hasAttribute("data-app"));
  const remove = [...main.querySelectorAll<HTMLButtonElement>("[data-remove]")];
  const guides = [...main.querySelectorAll<HTMLAnchorElement>("[data-guide]")];
  const add = required(
    selects.find((select) => select.hasAttribute("data-add"))
  );
  const difference = required(
    main.querySelector<HTMLInputElement>("[data-differences]")
  );
  const share = required(main.querySelector<HTMLButtonElement>(".ac-share"));
  const link = required(main.querySelector<HTMLInputElement>("[data-link]"));
  const notice = required(main.querySelector<HTMLElement>("[data-notice]"));
  const scroll = required(main.querySelector<HTMLElement>(".ac-scroll"));
  const rows = [...main.querySelectorAll<HTMLTableRowElement>("[data-row]")];
  let selected = comparisonChoice(location.hash, columns, fallback);
  let reset: number | undefined;

  function redraw() {
    const data = selected.map((slug) => required(available.get(slug)));
    scroll.dataset.columns = String(data.length);
    scroll.style.setProperty("--columns", String(data.length));
    link.hidden = true;
    window.clearTimeout(reset);
    share.textContent = "Copy link ↗";
    required(add.parentElement).hidden = data.length >= 4;
    add.value = "";
    for (const option of add.options)
      option.disabled = selected.includes(option.value);
    for (const [index, select] of inputs.entries()) {
      const col = data[index];
      required(select.closest("th")).hidden = !col;
      if (!col) continue;
      select.hidden = false;
      select.value = col.slug;
      for (const option of select.options)
        option.disabled =
          option.value !== col.slug && selected.includes(option.value);
      const button = required(remove[index]);
      button.hidden = data.length <= 2;
      button.setAttribute("aria-label", `Remove ${col.title}`);
      const guide = required(guides[index]);
      guide.href = `/products/${col.slug}`;
      guide.textContent = `${col.title} guide ↗`;
    }
    let visible = 0;
    for (const row of rows) {
      const key = row.dataset.row as ComparisonRowKey;
      const items = data.map((c) => c.cells[key]);
      const same = items.every(
        (c) => c.label === items[0]?.label && c.detail === items[0]?.detail
      );
      row.hidden = difference.checked && same;
      if (!row.hidden) visible++;
      for (const [i, td] of [...row.querySelectorAll("td")].entries()) {
        const c = items[i];
        td.hidden = !c;
        if (!c) continue;
        const a = required(td.querySelector("a"));
        a.href = c.href;
        a.dataset.tone = c.tone;
        required(a.querySelector("strong")).textContent = c.label;
        const detail = required(a.querySelector("span"));
        detail.hidden = !c.detail;
        detail.textContent = c.detail ?? "";
      }
    }
    notice.textContent = `Comparing ${data.map((c) => c.title).join(", ")}. Showing ${visible} rows.`;
  }
  function selectionHash() {
    return comparisonHash(selected) + (difference.checked ? "&diff=1" : "");
  }
  function update(next: string[]) {
    const hash = comparisonHash(next);
    selected = comparisonChoice(hash, columns, fallback);
    if (location.hash !== selectionHash())
      history.pushState(null, "", selectionHash());
    redraw();
  }
  function restore() {
    difference.checked =
      new URLSearchParams(location.hash.slice(1)).get("diff") === "1";
    selected = comparisonChoice(location.hash, columns, fallback);
    redraw();
  }
  for (const [i, input] of inputs.entries()) {
    input.addEventListener("change", () =>
      update(selected.map((s, k) => (i === k ? input.value : s)))
    );
    required(remove[i]).addEventListener("click", () => {
      update(selected.filter((_, k) => i !== k));
      inputs[Math.min(i, selected.length - 1)]?.focus();
    });
  }
  add.addEventListener("change", () => {
    if (!add.value) return;
    update([...selected, add.value]);
    const target = required(inputs[selected.length - 1]);
    target.focus({ preventScroll: true });
    if (scroll.scrollWidth > scroll.clientWidth)
      scroll.scrollLeft = scroll.scrollWidth;
  });
  difference.addEventListener("change", () => {
    history.replaceState(null, "", selectionHash());
    redraw();
  });
  share.addEventListener("click", async () => {
    const href = new URL(location.pathname, location.origin);
    href.hash = selectionHash();
    try {
      await navigator.clipboard.writeText(href.href);
      notice.textContent = "Comparison link copied.";
      share.textContent = "Copied ✓";
      reset = window.setTimeout(() => {
        share.textContent = "Copy link ↗";
      }, 2200);
    } catch {
      link.hidden = false;
      link.value = href.href;
      link.focus();
      link.select();
      notice.textContent = "Copy the selected link to share this comparison.";
    }
  });
  main.querySelectorAll<HTMLElement>("[data-enhance]").forEach((el) => {
    el.hidden = false;
  });
  window.addEventListener("hashchange", restore);
  window.addEventListener("pageshow", restore);
  restore();
}
