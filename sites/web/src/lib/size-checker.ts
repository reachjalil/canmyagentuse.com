import { fileSizeMB, sizeVerdict } from "@canmyagentuse/catalog/upload-limits";

const labels = {
  unset: "",
  fits: "Fits",
  over: "Too large",
  estimate: "Estimate",
} as const;
export function mountSizeChecker(root: HTMLElement) {
  const format = root.querySelector("#up-format");
  const amount = root.querySelector<HTMLInputElement>("#up-amount");
  const unit = root.querySelector("#up-unit");
  const result = root.querySelector<HTMLElement>("#up-size-result");
  const controls = root.querySelector<HTMLElement>("[data-size-controls]");
  const clear = root.querySelector<HTMLButtonElement>("[data-clear-size]");
  if (
    !(format instanceof HTMLSelectElement) ||
    !amount ||
    !(unit instanceof HTMLSelectElement) ||
    !result ||
    !controls ||
    !clear
  )
    return;
  const rows = Array.from(
    root.querySelectorAll<HTMLDetailsElement>("[data-size-row]"),
    (row) => ({
      row,
      formats: row.dataset.formats?.split(" ") ?? [],
      rule: {
        maxMB: Number(row.dataset.max),
        approximate: row.dataset.estimate === "yes",
      },
      badge: row.querySelector<HTMLSpanElement>("[data-verdict]"),
    })
  );
  const render = () => {
    const mb = fileSizeMB(amount.value, unit.value);
    const invalid =
      mb === undefined && (amount.validity.badInput || amount.value.length > 0);
    amount.setAttribute("aria-invalid", String(invalid));
    clear.hidden = mb === undefined && !invalid;
    root.toggleAttribute("data-comparing", mb !== undefined);
    let count = 0,
      fits = 0,
      estimates = 0;
    for (const { row, formats, rule, badge } of rows) {
      const visible = formats.includes(format.value);
      row.hidden = !visible;
      if (!visible) {
        row.open = false;
        continue;
      }
      count++;
      const verdict = sizeVerdict(mb, rule);
      if (verdict === "fits") fits++;
      if (verdict === "estimate") estimates++;
      if (badge) {
        badge.hidden = verdict === "unset";
        badge.textContent = labels[verdict];
        badge.dataset.verdict = verdict;
      }
    }
    const label = format.selectedOptions[0]?.textContent ?? "File";
    if (invalid)
      result.textContent =
        "Enter a size greater than zero using decimal numbers.";
    else if (mb === undefined)
      result.textContent = `${label} limits · ${count} destinations`;
    else
      result.textContent = `${fits} within size limit · ${count - estimates - fits} too large${estimates ? ` · ${estimates} estimate` : ""}`;
  };
  controls.hidden = false;
  root.setAttribute("data-interactive", "");
  controls.addEventListener("input", render);
  controls.addEventListener("change", render);
  for (const button of controls.querySelectorAll<HTMLButtonElement>(
    "[data-try]"
  )) {
    button.addEventListener("click", () => {
      format.value = button.dataset.try ?? "pdf";
      amount.value = button.dataset.size ?? "";
      unit.value = button.dataset.unit ?? "MB";
      render();
    });
  }
  clear.addEventListener("click", () => {
    amount.value = "";
    render();
    amount.focus();
  });
  render();
}
