import {
  AppBridge,
  PostMessageTransport,
} from "@modelcontextprotocol/ext-apps/app-bridge";
import type { CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import { PLUGIN_VERSION } from "./metadata";
import { changeFocus } from "./examples";

// The demo hosts the same UI resource that MCP clients obtain. Only the
// chosen, read-only comparison can be refreshed from inside the frame.
export async function displayFrame(
  container: HTMLElement,
  resource: { html: string; data: CallToolResult },
  signal: AbortSignal
) {
  const iframe = document.createElement("iframe");
  iframe.title = "Live Notion and GitHub comparison";
  iframe.setAttribute("sandbox", "allow-scripts");
  iframe.referrerPolicy = "no-referrer";
  const allowed = new Set([
    "https://canmyagentuse.com/compare-apps#apps=notion,github",
  ]);
  function allowSources(data: CallToolResult) {
    const items = data.structuredContent?.items;
    if (Array.isArray(items)) {
      for (const item of items) {
        if (!Array.isArray(item?.sources)) continue;
        for (const story of item.sources) {
          if (
            typeof story?.href === "string" &&
            story.href.startsWith("https://")
          )
            allowed.add(story.href);
        }
      }
    }
  }
  allowSources(resource.data);
  const bridge = new AppBridge(
    null,
    { name: "Catalog example host", version: PLUGIN_VERSION },
    { openLinks: {}, serverTools: {} },
    { hostContext: { theme: "light", displayMode: "inline" } }
  );
  bridge.onopenlink = async ({ url }) => {
    if (signal.aborted || !allowed.has(url)) return { isError: true };
    window.open(url, "_blank", "noopener,noreferrer");
    return {};
  };
  bridge.oncalltool = async ({ name, arguments: args }) => {
    if (
      signal.aborted ||
      name !== "compare_products" ||
      JSON.stringify(args?.products) !== '["notion","github"]'
    )
      throw Error("Only the current comparison can be refreshed.");
    const result = await changeFocus(
      args?.focus,
      AbortSignal.any([signal, AbortSignal.timeout(15000)])
    );
    allowSources(result);
    return result;
  };
  bridge.onsizechange = ({ height }) => {
    if (height && Number.isFinite(height))
      iframe.height = String(
        Math.max(80, Math.min(1600, Math.ceil(height) + 2))
      );
  };
  const close = () => {
    void bridge.close();
    iframe.remove();
  };
  signal.throwIfAborted();
  container.replaceChildren(iframe);
  const target = iframe.contentWindow;
  if (!target) throw Error("No preview frame.");
  signal.addEventListener("abort", close, { once: true });
  try {
    await bridge.connect(new PostMessageTransport(target, target));
    signal.throwIfAborted();
    await new Promise<void>((resolve, reject) => {
      const expired = window.setTimeout(
        () => reject(Error("Preview initialization timed out.")),
        8000
      );
      bridge.oninitialized = () => {
        window.clearTimeout(expired);
        bridge.sendToolResult(resource.data).then(resolve, reject);
      };
      iframe.srcdoc = resource.html;
    });
  } catch (error) {
    close();
    throw error;
  }
}
