import type { EvidenceLedgerRecord } from "@canmyagentuse/catalog";
import { sourceGroups, sourceView } from "./source-groups";
import {
  readMore,
  required,
  watchLink,
  updateUrl,
  setChoice,
} from "./explore-browser";

export function startSources() {
  const root = required(document, "[data-sources]");
  const form = required<HTMLFormElement>(root, "[data-ref-form]");
  const query = required<HTMLInputElement>(form, "[name=q]");
  const agent = required<HTMLSelectElement>(form, "[name=agent]");
  const publisher = required<HTMLSelectElement>(form, "[name=publisher]");
  const kind = required<HTMLSelectElement>(form, "[name=class]");
  const track = required<HTMLSelectElement>(form, "[name=track]");
  const options = required<HTMLDetailsElement>(form, "details");
  const list = required(root, "[data-ref-list]");
  const feedback = required(root, "[data-ref-error]");
  const output = required(root, "output[data-total]");
  const empty = required(root, "[data-empty]");
  const clear = required(root, "[data-clear]");
  const resetCopy = watchLink(root);
  const pager = readMore(root, () => render(false));
  const names = new Map([...agent.options].map((o) => [o.value, o.text]));
  const sample = required(list, "article").cloneNode(true);
  const originalTotal = Number(root.dataset.total);
  let pending: Promise<EvidenceLedgerRecord[]> | undefined;
  let revision = 0;
  function data() {
    if (!pending)
      pending = fetch("/api/v1/evidence.json")
        .then(async (r) => {
          if (!r.ok) throw Error("Cannot load ledger");
          const { items } = (await r.json()) as {
            items: EvidenceLedgerRecord[];
          };
          if (
            !Array.isArray(items) ||
            !items.length ||
            !items.every(
              (i) =>
                i.href.startsWith("https://") && Array.isArray(i.statements)
            )
          )
            throw Error("Invalid ledger");
          return items;
        })
        .catch((err) => {
          pending = undefined;
          throw err;
        });
    return pending;
  }
  function buildCard(card: ReturnType<typeof sourceView>) {
    const el = sample.cloneNode(true) as HTMLElement;
    required(el, "[data-publisher]").textContent = card.publisher;
    required(el, "[data-date]").textContent = card.date;
    required(el, "[data-kind]").textContent = card.kinds;
    const link = required<HTMLAnchorElement>(el, "[data-ref-link]");
    link.href = card.href;
    link.textContent = card.title;
    required(el, "summary").textContent = card.summary;
    const citations = required(el, "ul");
    citations.replaceChildren(
      ...card.lines.map((line) => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = line.href;
        a.textContent = line.label;
        const detail = document.createElement("span");
        detail.textContent = line.details;
        li.appendChild(a);
        li.appendChild(detail);
        return li;
      })
    );
    return el;
  }
  function state() {
    const search = new URLSearchParams();
    for (const ctrl of [query, agent, publisher, kind, track]) {
      if (ctrl.value.trim()) search.set(ctrl.name, ctrl.value.trim());
    }
    return search;
  }
  async function render(reset = true) {
    const current = ++revision;
    if (reset) pager.reset();
    resetCopy();
    feedback.hidden = true;
    empty.hidden = true;
    clear.hidden = !state().size;
    output.textContent = "Loading sources…";
    list.setAttribute("aria-busy", "true");
    try {
      const records = await data();
      if (current !== revision) return;
      const groups = sourceGroups(records, names, {
        q: query.value,
        agent: agent.value,
        publisher: publisher.value,
        kind: kind.value,
        track: track.value,
      });
      const end = pager.update(groups.length);
      if (reset) list.replaceChildren();
      const cards = groups
        .slice(list.childElementCount, end)
        .map((group) => buildCard(sourceView(group, names)));
      for (const card of cards) list.appendChild(card);
      list.hidden = groups.length === 0;
      empty.hidden = groups.length > 0;
      output.textContent = `${end < groups.length ? `${end} of ` : ""}${groups.length} ${groups.length === 1 ? "source" : "sources"}`;
    } catch {
      if (current !== revision) return;
      if (reset) list.replaceChildren();
      list.hidden = reset;
      feedback.hidden = false;
      output.textContent = "Sources unavailable";
      pager.update(0);
    } finally {
      if (current === revision) list.removeAttribute("aria-busy");
    }
  }
  function update() {
    const params = state();
    updateUrl(params.size ? `/evidence?${params}` : "/evidence");
    void render();
  }
  function initial() {
    const params = new URLSearchParams(location.search);
    query.value = (params.get("q") ?? "").slice(0, 128);
    for (const select of [agent, publisher, kind, track])
      setChoice(select, params.get(select.name));
    options.open = Boolean(kind.value || track.value);
    if (state().size || pending) void render();
    else pager.update(originalTotal);
  }
  form.hidden = false;
  initial();
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    update();
  });
  for (const select of [agent, publisher, kind, track])
    select.addEventListener("change", update);
  query.addEventListener("input", update);
  required(root, "[data-retry]").addEventListener(
    "click",
    () => void render(false)
  );
  for (const btn of root.querySelectorAll("[data-clear]"))
    btn.addEventListener("click", () => {
      form.reset();
      options.open = false;
      update();
      query.focus();
    });
  window.addEventListener("popstate", initial);
}
