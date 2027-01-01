import type { FeatureData } from "@canmyagentuse/catalog";
import {
  comparisonCell,
  comparisonLink,
  comparisonCellUrl,
  filterComparisonRows,
  parseComparison,
  statusLabels,
  symbols,
  type ComparisonRow,
} from "./comparison";
import { evidenceText } from "./support";

function text<K extends keyof HTMLElementTagNameMap>(tag: K, value: string) {
  const item = document.createElement(tag);
  item.textContent = value;
  return item;
}

const cache = new Map<string, Promise<FeatureData>>();
function loadFeature(slug: string) {
  let pending = cache.get(slug);
  if (!pending) {
    pending = fetch(`/api/v1/features/${encodeURIComponent(slug)}.json`).then(
      async (response) => {
        if (!response.ok) throw Error("Feature record unavailable");
        const payload = (await response.json()) as FeatureData;
        if (payload.slug !== slug || !Array.isArray(payload.support))
          throw Error("Unexpected record");
        return payload;
      }
    );
    cache.set(slug, pending);
    pending.catch(() => cache.delete(slug));
  }
  return pending;
}
interface Choice {
  slug: string;
  title: string;
}
async function showDetail(
  row: ComparisonRow,
  clients: Choice[],
  host: HTMLElement
) {
  host.textContent = "Loading requirements…";
  try {
    const record = await loadFeature(row.slug);
    if (!host.isConnected) return;
    const section = document.createElement("div");
    section.className = "pc-detail";
    section.appendChild(text("p", record.summary));
    for (const { slug, title } of clients) {
      const current = record.support
        .find((r) => r.harness === slug)
        ?.versions?.find((v) => v.track === "current");
      const box = document.createElement("div");
      const status = comparisonCell(row, slug).status;
      box.appendChild(text("strong", `${title} · ${statusLabels[status]}`));
      const notes = record.notes
        .filter((n) => current?.noteIds?.includes(n.id))
        .map((n) => evidenceText(n.text));
      for (const value of [
        ...notes,
        ...(current?.qualifiers ?? []).map((q) => q.value),
      ])
        box.appendChild(text("p", value));
      if (status === "unknown")
        box.appendChild(text("p", "No reviewed answer for this client yet."));
      if (current?.target)
        box.appendChild(
          text(
            "small",
            [current.target.revision, current.target.observedAt]
              .filter(Boolean)
              .join(" · ")
          )
        );
      const n = current?.evidence?.length ?? 0;
      const link = text(
        "a",
        n ? `Open ${n} source${n === 1 ? "" : "s"} ↗` : "Open client record ↗"
      );
      link.href = comparisonCellUrl(row.slug, slug);
      link.className = "ex-link";
      box.appendChild(link);
      section.appendChild(box);
    }
    host.replaceChildren(section);
  } catch {
    host.textContent =
      "Couldn’t load the details. Open either result to view the source record.";
  }
}
export function activateComparison() {
  const root = document.querySelector<HTMLElement>(".pc-page");
  const script = document.querySelector("#pc-data");
  if (!root || !script?.textContent) return;
  const page = root;
  const rows: ComparisonRow[] = JSON.parse(script.textContent);
  const $ = <T extends Element = HTMLElement>(selector: string) =>
    page.querySelector<T>(selector) as T;
  const form = $<HTMLFormElement>("[data-compare-form]");
  const pick = (field: string) => {
    const control = form.elements.namedItem(field);
    if (!(control instanceof HTMLSelectElement))
      throw Error(`Missing comparison field ${field}`);
    return control;
  };
  const a = pick("a"),
    b = pick("b"),
    category = pick("category"),
    view = pick("view");
  const query = $<HTMLInputElement>('input[name="q"]');
  const options = (select: HTMLSelectElement) =>
    [...select.options].map((o) => o.value);
  const slugs = options(a),
    categories = options(category);
  const profile = page.querySelectorAll<HTMLAnchorElement>(
    "[data-agent-profile]"
  );
  const names =
    page.querySelectorAll<HTMLTableCellElement>("[data-client-name]");
  const nodes = new Map(
    [...page.querySelectorAll<HTMLTableRowElement>("[data-comparison]")].map(
      (e) => [e.dataset.comparison, e]
    )
  );
  const more = $<HTMLButtonElement>("[data-more]"),
    all = $<HTMLButtonElement>("[data-show-all]");
  const share = $<HTMLAnchorElement>("[data-compare-share]");
  const copy = $<HTMLButtonElement>("[data-copy-comparison]");
  const reset = $<HTMLButtonElement>("[data-clear]");
  const pageSize = Number(page.dataset.pageSize);
  let limit = pageSize;
  let choices: Choice[] = [];
  let previousPair = "";
  const notice = $("[data-compare-notice]");
  function readURL() {
    const params = new URLSearchParams(location.search);
    const state = parseComparison(params, slugs, categories);
    a.value = state.leftSlug;
    b.value = state.rightSlug;
    category.value = state.category ?? "";
    view.value = state.lens;
    query.value = state.query ?? "";
    notice.hidden = !["a", "b", "category", "view"].some(
      (k) => params.get(k) && params.get(k) !== pick(k).value
    );
    if (!notice.hidden)
      notice.textContent =
        "One selection was missing or repeated. Check the updated choices above.";
    paint(true, false);
  }
  function paint(restart = true, write = true) {
    if (restart) limit = pageSize;
    const state = parseComparison(
      new URLSearchParams({
        a: a.value,
        b: b.value,
        view: view.value,
        category: category.value,
        q: query.value,
      }),
      slugs,
      categories
    );
    a.value = state.leftSlug;
    b.value = state.rightSlug;
    const pair = `${a.value}/${b.value}`;
    if (pair !== previousPair) {
      previousPair = pair;
      choices = [a, b].map((field, i) => {
        const name = field.selectedOptions[0].dataset.title ?? field.value;
        profile[i].href = `/harnesses/${field.value}`;
        profile[i].textContent =
          `${field.selectedOptions[0].dataset.surface} profile ↗`;
        profile[i].setAttribute("aria-label", `${name} profile`);
        names[i].textContent = name;
        for (const option of field.options)
          option.disabled = option.value === (i === 0 ? b : a).value;
        return { slug: field.value, title: name };
      });
      for (const row of rows) {
        const tr = nodes.get(row.slug);
        if (!tr) continue;
        tr.querySelectorAll<HTMLAnchorElement>(".pc-answer").forEach(
          (link, i) => {
            const client = choices[i],
              status = comparisonCell(row, client.slug).status;
            link.href = comparisonCellUrl(row.slug, client.slug);
            link.setAttribute(
              "aria-label",
              `${client.title}, ${row.title}, ${statusLabels[status]}. Open evidence`
            );
            link.dataset.support = status;
            const stamp = link.querySelector(".ex-state");
            stamp?.replaceChildren(
              text("b", symbols[status]),
              text("span", statusLabels[status])
            );
            stamp?.firstElementChild?.setAttribute("aria-hidden", "true");
          }
        );
      }
    }
    if (restart) {
      for (const elem of page.querySelectorAll(".pc-more-info")) elem.remove();
      for (const btn of page.querySelectorAll<HTMLButtonElement>(
        "[data-explain]"
      )) {
        btn.hidden = false;
        btn.setAttribute("aria-expanded", "false");
        btn.textContent = "+";
        const row = btn.closest<HTMLElement>("[data-comparison]");
        btn.setAttribute(
          "aria-label",
          `Show details for ${row?.querySelector(".pc-name")?.textContent}`
        );
      }
    }
    const matching = filterComparisonRows(rows, state);
    const display = new Set(matching.slice(0, limit).map((r) => r.slug));
    for (const [slug, tr] of nodes) tr.hidden = !slug || !display.has(slug);
    const count = matching.length;
    $("[data-compare-count]").textContent =
      count > limit
        ? `${limit} of ${count} features`
        : `${count} feature${count === 1 ? "" : "s"}`;
    $("[data-compare-empty]").hidden = count !== 0;
    $("[data-compare-actions]").hidden = count <= limit;
    more.hidden = count <= limit + pageSize;
    more.textContent = `Show ${pageSize} more`;
    all.textContent = `Show all ${count}`;
    reset.hidden = !(state.query || state.category || view.value !== "all");
    share.href = comparisonLink(state, true);
    if (write) {
      notice.hidden = true;
      const url = new URL(location.href);
      for (const field of ["a", "b", "category", "view", "q"])
        url.searchParams.delete(field);
      new URL(comparisonLink(state), location.href).searchParams.forEach(
        (v, k) => {
          url.searchParams.set(k, v);
        }
      );
      history.replaceState(null, "", url);
    }
    page.dataset.ready = "true";
  }
  for (const btn of page.querySelectorAll<HTMLButtonElement>(
    "[data-explain]"
  )) {
    btn.addEventListener("click", () => {
      const tr = btn.closest<HTMLTableRowElement>("[data-comparison]");
      const row = rows.find((r) => r.slug === tr?.dataset.comparison);
      if (!tr || !row) return;
      const id = `more-${row.slug}`;
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.textContent = expanded ? "+" : "−";
      btn.setAttribute(
        "aria-label",
        `${expanded ? "Show" : "Hide"} details for ${row.title}`
      );
      btn.setAttribute("aria-expanded", String(!expanded));
      if (expanded) {
        document.getElementById(id)?.remove();
        return;
      }
      const detail = document.createElement("tr");
      detail.id = id;
      detail.className = "pc-more-info";
      const cell = detail.insertCell();
      cell.colSpan = 3;
      tr.parentNode?.insertBefore(detail, tr.nextSibling);
      void showDetail(row, choices, cell);
    });
  }
  function reveal(next: number) {
    const seen = new Set([...nodes.values()].filter((tr) => !tr.hidden));
    limit = next;
    paint(false);
    const first = [...nodes.values()].find((tr) => !tr.hidden && !seen.has(tr));
    first
      ?.querySelector<HTMLElement>(".pc-name")
      ?.focus({ preventScroll: true });
  }
  more.addEventListener("click", () => reveal(limit + pageSize));
  all.addEventListener("click", () => reveal(rows.length));
  reset.addEventListener("click", () => {
    query.value = "";
    category.value = "";
    view.value = "all";
    paint();
    query.focus();
  });
  $("[data-compare-swap]").addEventListener("click", () => {
    [a.value, b.value] = [b.value, a.value];
    paint();
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    paint();
  });
  for (const f of [a, b, category, view])
    f.addEventListener("change", () => paint());
  query.addEventListener("input", () => paint());
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    try {
      const href = new URL(share.href);
      href.pathname = "/compare";
      await navigator.clipboard.writeText(href.href);
      copy.textContent = "Copied";
      setTimeout(() => {
        copy.textContent = "Copy link";
      }, 1700);
    } catch {
      notice.textContent =
        "Copy the comparison URL from your browser’s address bar.";
      notice.hidden = false;
    }
  });
  window.addEventListener("popstate", readURL);
  readURL();
}
