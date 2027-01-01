import { build } from "esbuild";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

// Bundle the same offline HTML in the Worker and the test server. No CDN or
// runtime filesystem access is needed inside an MCP host.
export function comparisonPlugin() {
  const id = "virtual:comparison-app";
  const source = (path) =>
    fileURLToPath(new URL("../src/plugin/" + path, import.meta.url));
  return {
    name: "can-my-agent-use-comparison",
    resolveId(name) {
      if (name === id) return "\0" + id;
    },
    async load(name) {
      if (name !== "\0" + id) return;
      const css = source("comparison.css");
      const entry = source("comparison.ts");
      this.addWatchFile(css);
      this.addWatchFile(entry);
      const bundle = await build({
        entryPoints: [entry],
        bundle: true,
        write: false,
        platform: "browser",
        minify: true,
        target: "es2022",
        format: "iife",
        legalComments: "inline",
        metafile: true,
      });
      const body = bundle.outputFiles[0].text.replace(
        /<\/script/gi,
        "<\\/script"
      );
      const styles = readFileSync(css, "utf8");
      const notices = new Set();
      for (const file of Object.keys(bundle.metafile.inputs)) {
        const i = file.lastIndexOf("node_modules/");
        if (i === -1) continue;
        const rest = file.slice(i + "node_modules/".length);
        const pkg = rest
          .split("/")
          .slice(0, rest.startsWith("@") ? 2 : 1)
          .join("/");
        const license = file.slice(0, i) + "node_modules/" + pkg + "/LICENSE";
        try {
          notices.add(pkg + "\n" + readFileSync(license, "utf8"));
        } catch (err) {
          if (err.code !== "ENOENT") throw err;
        }
      }
      const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Compare app access</title><style>${styles}</style></head>
<body><main aria-live="polite">Waiting for a comparison…</main>
<script>${body}</script>
<!-- ${[...notices].join("\n").replaceAll("--", "—")} -->
</body></html>`;
      return "export default " + JSON.stringify(html);
    },
  };
}
