import { App } from "@modelcontextprotocol/ext-apps";
import { z } from "zod";
import {
  PRODUCT_ACTIONS,
  PRODUCT_ACTION_LABELS,
  PRODUCT_INTERFACES,
  PRODUCT_INTERFACE_LABELS,
  PRODUCT_STATUS_LABELS,
  PRODUCT_INTEGRATION_LABELS,
} from "@canmyagentuse/catalog/product-filters";
import { PLUGIN_VERSION } from "./metadata";

const app = new App({ name: "Can My Agent Use", version: PLUGIN_VERSION }, {});
const labels = { ...PRODUCT_ACTION_LABELS, ...PRODUCT_INTERFACE_LABELS };
const states = { ...PRODUCT_STATUS_LABELS, ...PRODUCT_INTEGRATION_LABELS };
const schema = z.object({
  focus: z.enum([...PRODUCT_ACTIONS, ...PRODUCT_INTERFACES]),
  items: z
    .array(
      z.object({
        slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
        title: z.string(),
        status: z.enum([...Object.keys(states)] as [
          keyof typeof states,
          ...(keyof typeof states)[],
        ]),
        summary: z.string().optional(),
        detail: z.string(),
        sources: z.array(
          z.object({
            href: z.url({ protocol: /^https?$/ }),
            title: z.string(),
            reviewedAt: z.iso.date(),
          })
        ),
      })
    )
    .min(2)
    .max(4),
});
const main = document.querySelector("main");
if (!main) throw Error("Missing comparison view.");
const root = main;
const el = <K extends keyof HTMLElementTagNameMap>(tag: K, text?: string) => {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  return element;
};
let generation = 0;
function link(caption: string, url: string) {
  const a = el("a", `${caption} ↗`);
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.addEventListener("click", async (event) => {
    if (!app.getHostCapabilities()?.openLinks) return;
    event.preventDefault();
    try {
      const opened = await app.openLink({ url });
      if (!opened.isError) return;
    } catch {
      /* Some hosts disable external navigation. */
    }
    a.textContent = url;
    a.title = "Copy this link to open it outside the app";
  });
  return a;
}
function show(message: string) {
  generation++;
  root.textContent = message;
}
function draw(value: unknown, focusControl = false) {
  const parsed = schema.safeParse(value);
  if (!parsed.success)
    return show(
      "This comparison has no usable results. Try two published app names."
    );
  const id = ++generation;
  const data = parsed.data;
  const slugs = data.items.map((item) => item.slug);
  const header = el("header");
  const title = el("h1", "Compare access");
  const byline = el("p", "Can My Agent Use");
  const heading = el("div");
  heading.replaceChildren(byline, title);
  header.appendChild(heading);
  const select = el("select");
  const problem = el("p");
  problem.setAttribute("role", "status");
  if (app.getHostCapabilities()?.serverTools) {
    select.setAttribute("aria-label", "Compare by");
    for (const [key, label] of Object.entries(labels)) {
      const option = el("option", label);
      option.value = key;
      select.appendChild(option);
    }
    select.value = data.focus;
    select.addEventListener("change", async () => {
      const focus = select.value;
      select.disabled = true;
      problem.textContent = "Checking the catalog…";
      try {
        const result = await app.callServerTool({
          name: "compare_products",
          arguments: { products: slugs, focus },
        });
        if (generation !== id) return;
        if (result.isError || !result.structuredContent) throw Error();
        draw(result.structuredContent, true);
      } catch {
        if (generation !== id) return;
        select.disabled = false;
        select.value = data.focus;
        problem.textContent =
          "Could not switch views. The previous results are still shown.";
        select.focus();
      }
    });
    header.appendChild(select);
  } else title.textContent = labels[data.focus];
  const grid = el("div");
  grid.className = "grid";
  for (const item of data.items) {
    const card = el("article");
    const state = el("span", states[item.status]);
    state.className = "status";
    state.dataset.state = item.status;
    const name = el("h2", item.title);
    const short = item.summary ?? item.detail;
    const summary = el(
      "p",
      short.length > 225
        ? `${short.slice(0, 215).replace(/\s+\S*$/, "")}…`
        : short
    );
    card.replaceChildren(name, state, summary);
    const details = el("details");
    details.appendChild(
      el(
        "summary",
        `Details · ${item.sources.length} ${item.sources.length === 1 ? "source" : "sources"}`
      )
    );
    if (item.detail !== summary.textContent)
      details.appendChild(el("p", item.detail));
    if (!item.sources.length)
      details.appendChild(
        el("p", "No direct evidence recorded. Treat this as unverified.")
      );
    for (const source of item.sources) {
      const sourceRow = el("div");
      sourceRow.className = "citation";
      sourceRow.replaceChildren(
        link(source.title, source.href),
        el("small", `Reviewed ${source.reviewedAt}`)
      );
      details.appendChild(sourceRow);
    }
    card.appendChild(details);
    grid.appendChild(card);
  }
  const footer = el("footer");
  footer.replaceChildren(
    el(
      "small",
      "Based on public records. Your account permissions can differ."
    ),
    link(
      "Full comparison",
      `https://canmyagentuse.com/compare-apps#apps=${slugs.join(",")}`
    )
  );
  root.replaceChildren(header, problem, grid, footer);
  if (focusControl) select.focus({ preventScroll: true });
}
app.ontoolresult = (result) => {
  if (result.isError)
    return show(
      "No comparison available. Choose two to four distinct app names."
    );
  draw(result.structuredContent);
};
app.ontoolcancelled = () => show("Comparison cancelled.");
function theme(value?: string) {
  if (value === "light" || value === "dark")
    document.documentElement.dataset.theme = value;
}
app.onhostcontextchanged = (ctx) => theme(ctx.theme);
app
  .connect()
  .then(() => theme(app.getHostContext()?.theme))
  .catch(() =>
    show("Open the comparison in an MCP Apps client, or read the text results.")
  );
