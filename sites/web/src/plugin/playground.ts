import { runExample } from "./examples";

function bindCopy(btn: HTMLButtonElement) {
  const field = document.getElementById(btn.dataset.copy ?? "");
  if (!field) return;
  const initial = btn.textContent;
  btn.hidden = false;
  let reset: number | undefined;
  btn.addEventListener("click", async () => {
    const value =
      field instanceof HTMLInputElement ? field.value : field.textContent;
    try {
      await navigator.clipboard.writeText(value ?? "");
      btn.textContent = "Copied ✓";
    } catch {
      if (field instanceof HTMLInputElement) field.select();
      else window.getSelection()?.selectAllChildren(field);
      btn.textContent = "Select & copy";
    }
    clearTimeout(reset);
    reset = window.setTimeout(() => {
      btn.textContent = initial;
    }, 1800);
  });
}
export function startExamples() {
  const result = document.getElementById("pl-result");
  const question = document.getElementById("pl-question");
  const status = document.getElementById("pl-status");
  const run = document.getElementById("pl-run");
  const choice = document.getElementById("pl-choose");
  if (
    !question ||
    !result ||
    !status ||
    !(run instanceof HTMLButtonElement) ||
    !(choice instanceof HTMLSelectElement)
  )
    return;
  const buttons = [
    ...document.querySelectorAll<HTMLButtonElement>("[data-example]"),
  ];
  document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach(bindCopy);
  let current: AbortController | undefined;
  const execute = async (index: number) => {
    current?.abort();
    const controller = new AbortController();
    current = controller;
    const { signal } = controller;
    const stop = window.setTimeout(() => controller.abort("timeout"), 20000);
    const prompt = buttons[index]?.dataset.prompt;
    if (!prompt) return;
    question.textContent = prompt;
    choice.value = String(index);
    buttons.forEach((btn, i) => {
      btn.setAttribute("aria-pressed", String(i === index));
    });
    run.disabled = true;
    run.textContent = "Checking…";
    result.replaceChildren();
    result.setAttribute("aria-busy", "true");
    status.textContent = "Reading the catalog…";
    status.dataset.mode = "loading";
    try {
      const response = await runExample(index, signal);
      signal.throwIfAborted();
      let widgetShown = false;
      if (response.frame) {
        try {
          const { displayFrame } = await import("./demo-frame");
          await displayFrame(result, response.frame, signal);
          widgetShown = true;
        } catch {
          signal.throwIfAborted();
        }
      }
      if (!widgetShown) {
        for (const view of response.views) {
          const block = document.createElement("div");
          const heading = document.createElement("h3");
          heading.textContent = view.title;
          const text = document.createElement("p");
          text.textContent = view.description;
          block.replaceChildren(heading, text);
          const refs = document.createElement("div");
          for (const source of view.links ?? []) {
            const url = new URL(source.url, location.href);
            if (url.origin !== location.origin && url.protocol !== "https:")
              continue;
            const a = document.createElement("a");
            a.href = url.href;
            a.textContent = `${source.label} ↗`;
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            refs.appendChild(a);
          }
          if (refs.childElementCount) block.appendChild(refs);
          result.appendChild(block);
        }
      }
      status.dataset.mode = "done";
      status.textContent = `Live · ${response.tools.join(" + ")}`;
      run.textContent = "Run again";
    } catch {
      if (signal.aborted && signal.reason !== "timeout") return;
      status.dataset.mode = "error";
      status.textContent = "Lookup unavailable";
      result.textContent =
        "The server didn’t return a usable result. Try again or browse the app directory.";
      run.textContent = "Retry";
    } finally {
      clearTimeout(stop);
      if (current?.signal === signal) {
        result.removeAttribute("aria-busy");
        run.disabled = false;
      }
    }
  };
  run.disabled = false;
  choice.disabled = false;
  run.addEventListener("click", () => execute(Number(choice.value)));
  choice.addEventListener("change", () => execute(Number(choice.value)));
  buttons.forEach((btn, i) => {
    btn.disabled = false;
    btn.addEventListener("click", () => execute(i));
  });
}
