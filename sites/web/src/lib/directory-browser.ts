import {
  directoryParams,
  directoryLink,
  directoryTarget,
  directoryMatch,
  selectedSupport,
  type Directory,
} from "./directory";
import { preferredFeatures } from "./support";
import { symbols, statusLabels } from "./comparison";
import {
  choiceValues,
  readMore,
  required,
  setChoice,
  watchLink,
  updateUrl,
} from "./explore-browser";

export function startDirectory() {
  const root = required(document, "[data-directory]");
  const page = root.dataset.directory as Directory;
  const features = page === "features";
  const form = required<HTMLFormElement>(root, "[data-dir-form]");
  const input = required<HTMLInputElement>(form, "[name=q]");
  const target = required<HTMLSelectElement>(form, "[data-target]");
  const group = required<HTMLSelectElement>(form, "[data-group]");
  const scope = required<HTMLSelectElement>(root, "[data-scope-picker]");
  const scopeLabel = required(root, "[data-scope]");
  const status = required<HTMLSelectElement>(form, "[name=status]");
  const statusLabel = required(form, "[data-status-filter]");
  const output = required(root, "[data-total]");
  const empty = required(root, "[data-empty]");
  const context = required(root, "[data-dir-context]");
  const contextText = required(context, "[data-context-text]");
  const details = required<HTMLAnchorElement>(context, "[data-open-context]");
  const clear = required<HTMLButtonElement>(root, "[data-clear]");
  const resetCopy = watchLink(root);
  const targets = choiceValues(target),
    groups = choiceValues(group);
  const cards = [...root.querySelectorAll<HTMLElement>("[data-dir-row]")].map(
    (el) => ({
      el,
      slug: el.dataset.dirRow ?? "",
      title: el.querySelector("h2")?.textContent ?? "",
      aliases: [el.dataset.aliases ?? ""],
      kind: el.dataset.kind ?? "",
      review: el.dataset.review ?? "",
      terms: el.dataset.terms ?? "",
      group: el.dataset.group ?? "",
      packed: el.dataset.values ?? "",
      stats: el.querySelector<HTMLElement>("[data-stats]"),
      answer: required<HTMLAnchorElement>(el, "[data-answer]"),
      badge: required(el, ".ex-state"),
      pair: el.querySelector<HTMLAnchorElement>(".dir-pair"),
    })
  );
  const pager = readMore(root, () => render(false));
  function render(write = true) {
    resetCopy();
    if (!target.value) status.value = "";
    else if (features) scope.value = "";
    const params = new URLSearchParams();
    for (const control of [input, group, target, status, scope])
      params.set(control.name, control.value);
    const state = directoryParams(page, params, targets, groups);
    const link = directoryLink(state);
    const prefer = features ? preferredFeatures(cards, state.q) : undefined;
    const matches = cards.filter(
      (card) =>
        (!prefer || prefer.has(card.slug)) && directoryMatch(card, state)
    );
    const end = pager.update(matches.length);
    const visible = new Set(matches.slice(0, end));
    const focused = Boolean(state.target);
    const name = target.selectedOptions[0]?.textContent ?? "";
    statusLabel.hidden = !focused;
    scopeLabel.hidden = features && focused;
    context.hidden = !focused;
    contextText.textContent = `Checking ${name} · Unknown means evidence is missing.`;
    details.href = features
      ? `/harnesses/${state.target}`
      : `/features/${state.target}`;
    details.textContent = features ? "Agent profile →" : "Feature guide →";
    clear.hidden = !link.includes("?");
    for (const card of cards) {
      card.el.removeAttribute("data-later");
      card.el.hidden = !visible.has(card);
      if (card.el.hidden) continue;
      if (card.stats) card.stats.hidden = focused;
      card.answer.hidden = !focused;
      if (card.pair) {
        const p = new URLSearchParams({ a: card.slug });
        if (focused) p.set("q", name);
        card.pair.href = `/compare?${p}`;
      }
      if (!focused) continue;
      const support = selectedSupport(card.packed, state.index);
      card.badge.dataset.support = support;
      card.badge.textContent = `${symbols[support]} ${statusLabels[support]}`;
      card.answer.href = directoryTarget(page, card.slug, state.target);
      card.answer.setAttribute(
        "aria-label",
        `${card.el.querySelector("h2")?.textContent} · ${name} · ${statusLabels[support]}. View details and sources.`
      );
    }
    const noun = features
      ? focused || state.kind === "atomic"
        ? ["feature", "features"]
        : ["entry", "entries"]
      : ["agent", "agents"];
    output.textContent = `${end < matches.length ? `${end} of ` : ""}${matches.length} ${noun[matches.length === 1 ? 0 : 1]}`;
    empty.hidden = matches.length > 0;
    if (write) updateUrl(link);
  }
  function initial() {
    const params = new URLSearchParams(location.search);
    if (
      !features &&
      !params.has("surface") &&
      location.hash.startsWith("#surface-")
    )
      params.set("surface", location.hash.slice(9));
    const state = directoryParams(page, params, targets, groups);
    input.value = state.q;
    setChoice(target, state.target);
    setChoice(group, state.group);
    setChoice(scope, features ? state.kind : state.review);
    setChoice(status, state.status);
    pager.reset();
    render(false);
    if (!features && location.hash.startsWith("#surface-"))
      form.scrollIntoView();
  }
  function update() {
    pager.reset();
    render();
  }
  input.addEventListener("input", update);
  for (const select of [group, target, status, scope])
    select.addEventListener("change", update);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    update();
  });
  for (const button of root.querySelectorAll("[data-clear]"))
    button.addEventListener("click", () => {
      form.reset();
      scope.selectedIndex = 0;
      update();
      input.focus();
    });
  form.hidden = false;
  initial();
  window.addEventListener("popstate", initial);
}
