import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { unzipSync, zipSync } from "fflate";
import sharp from "sharp";
import { PLUGIN_VERSION } from "../src/plugin/metadata.ts";

const root = new URL("../../../plugins/can-my-agent-use/", import.meta.url);
const output = new URL("../public/plugins/", import.meta.url);
mkdirSync(output, { recursive: true });
const read = (name: string) => readFileSync(new URL(name, root));
const json = (name: string) =>
  JSON.parse(readFileSync(new URL(name, root), "utf8"));
const plugin = json("plugin.json");
const legacy = json(".codex-plugin/plugin.json");
const settings = plugin.extensions["com.openai"];
const ui = settings.interface;
const cases = settings.review.test_cases;
const recording = new URL(settings.review.demo_recording_url);
assert.equal(recording.origin, "https://canmyagentuse.com");
assert.match(recording.pathname, /^\/research\/[a-z0-9-]+\.mp4$/);
const file = readFileSync(
  new URL(`../public${recording.pathname}`, import.meta.url)
);
const view = new DataView(file.buffer, file.byteOffset, file.byteLength);
const markers: string[] = [];
for (let offset = 0; offset < file.length; ) {
  assert.ok(offset + 8 <= file.length, "Truncated MP4 header");
  const size = view.getUint32(offset);
  assert.ok(
    size >= 8 && offset + size <= file.length,
    "Invalid or truncated video box"
  );
  markers.push(new TextDecoder().decode(file.subarray(offset + 4, offset + 8)));
  offset += size;
}
assert.equal(markers[0], "ftyp", "The review URL needs an MP4 asset");
assert.ok(
  markers.includes("moov") && markers.includes("mdat"),
  "Missing video metadata or payload"
);
assert.ok(
  markers.indexOf("moov") < markers.indexOf("mdat"),
  "Put video metadata before media for fast start"
);
assert.equal(plugin.name, "can-my-agent-use");
assert.equal(plugin.version, legacy.version);
assert.equal(plugin.version, PLUGIN_VERSION);
assert.deepEqual(ui, legacy.interface);
assert.equal(cases.positive.length, 5);
assert.equal(cases.negative.length, 3);
assert.ok(ui.shortDescription.length <= 30 && ui.displayName.length <= 30);
assert.ok(
  ui.defaultPrompt.length <= 3 &&
    ui.defaultPrompt.every((p: string) => p.length <= 128)
);
for (const link of [
  ui.websiteURL,
  ui.privacyPolicyURL,
  ui.termsOfServiceURL,
  ui.supportURL,
]) {
  const target = new URL(link);
  assert.equal(target.origin, "https://canmyagentuse.com");
}
for (const name of [ui.logo, ui.composerIcon]) {
  assert.equal(name, "./assets/icon.png");
  const icon = read(name);
  const { width, height } = await sharp(icon).metadata();
  assert.ok(
    icon.length <= 5 * 1024 * 1024 &&
      width === height &&
      width >= 48 &&
      width <= 4096
  );
}
for (const [name, config, serverFile, transport] of [
  ["can-my-agent-use", "plugin.json", "mcp.json", "streamable-http"],
  ["can-my-agent-use-codex", ".codex-plugin/plugin.json", ".mcp.json", "http"],
] as const) {
  const servers = json(serverFile).mcpServers;
  assert.deepEqual(Object.keys(servers), [plugin.name]);
  const server = servers[plugin.name];
  assert.equal(server.type, transport);
  assert.equal(server.url, "https://canmyagentuse.com/mcp");
  assert.deepEqual(server.extensions["com.openai"].auth, { type: "none" });
  const files = [
    config,
    serverFile,
    "skills/compatibility-lookup/SKILL.md",
    "README.md",
    "assets/icon.png",
  ];
  const contents = Object.fromEntries(
    files.map((path) => [path, new Uint8Array(read(path))])
  );
  contents.LICENSE = new Uint8Array(read("../../LICENSE"));
  const archive = zipSync(contents, { level: 9, mtime: new Date(2026, 0, 1) });
  assert.deepEqual(unzipSync(archive), contents);
  const path = new URL(`${name}.zip`, output);
  writeFileSync(path, archive);
  console.log(`Packaged ${plugin.version} at ${fileURLToPath(path)}`);
}
