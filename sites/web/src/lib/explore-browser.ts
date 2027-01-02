export function required<T = HTMLElement>(
  root: Document | HTMLElement,
  selector: string
): T {
  const el = root.querySelector(selector) as T | null;
  if (!el) throw Error(`Missing catalog control ${selector}`);
  return el;
}
export function choiceValues(input: HTMLSelectElement) {
  return [...input.options].map((o) => o.value).filter(Boolean);
}
export function setChoice(input: HTMLSelectElement, value: string | null) {
  input.value = value ?? "";
  if (input.selectedIndex < 0) input.selectedIndex = 0;
}
export function watchLink(root: HTMLElement) {
  const button = required<HTMLButtonElement>(root, "[data-copy-link]");
  const message = required(root, "[data-feedback]");
  let timer: number | undefined;
  function reset() {
    window.clearTimeout(timer);
    button.textContent = "Copy link";
    message.hidden = true;
  }
  button.hidden = false;
  button.addEventListener("click", async () => {
    reset();
    const shared = location.href;
    try {
      await navigator.clipboard.writeText(shared);
      if (shared !== location.href) return;
      button.textContent = "Copied!";
      message.textContent = "Link copied";
      message.className = "sr-only";
      message.hidden = false;
      timer = window.setTimeout(reset, 2200);
    } catch {
      message.textContent =
        "Copy this link from the address bar to share these results.";
      message.className = "ex-info";
      message.hidden = false;
    }
  });
  return reset;
}
// Keep navigation on a single history entry when people type into a filter.
export function updateUrl(path: string) {
  if (location.pathname + location.search + location.hash !== path) {
    const next = new URL(path, location.origin);
    for (const [k, v] of new URLSearchParams(location.search)) {
      if (/^(utm_[a-z_]+|gclid|msclkid)$/i.test(k)) next.searchParams.set(k, v);
    }
    history.replaceState(history.state, "", next.href);
  }
}
export function readMore(
  root: HTMLElement,
  render: () => void | Promise<void>
) {
  const size = Number(root.dataset.pageSize) || 12;
  const actions = required(root, "[data-more-controls]");
  const more = required<HTMLButtonElement>(actions, "[data-more]");
  const all = required<HTMLButtonElement>(actions, "[data-all]");
  let shown = size;
  async function reveal(next: number) {
    const old = shown;
    shown = next;
    await render();
    const first = root.querySelectorAll<HTMLElement>(
      "[data-result]:not([hidden])"
    )[old];
    const element = first?.querySelector<HTMLElement>("a[href],button");
    element?.focus({ preventScroll: true });
    first?.scrollIntoView({ block: "nearest" });
  }
  more.addEventListener("click", () => reveal(shown + size));
  all.addEventListener("click", () => reveal(Number.POSITIVE_INFINITY));
  return {
    reset() {
      shown = size;
    },
    update(total: number) {
      const end = Math.min(shown, total);
      actions.hidden = end >= total;
      more.textContent = `Show ${Math.min(size, total - end)} more`;
      all.hidden = total - end <= size;
      all.textContent = `Show all ${total}`;
      return end;
    },
  };
}
