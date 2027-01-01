// Save a private editorial queue. Never visit advertised endpoints or infer compatibility.
import { mkdirSync, writeFileSync, renameSync } from "node:fs";
import { setTimeout as pause } from "node:timers/promises";
import { registryLead } from "../src/lib/source-review.ts";

const folder = new URL("../../../.tmp/", import.meta.url);
mkdirSync(folder, { recursive: true });
const file = new URL("registry.json", folder);
const partial = new URL("registry.partial.json", folder);
const start = new Date();
const leads = new Map<string, NonNullable<ReturnType<typeof registryLead>>>();
const seen = new Set<string>();
let cursor = "";
let pages = 0;
const changedAfter = process.argv[2];
if (changedAfter && !Number.isFinite(Date.parse(changedAfter)))
  throw Error("Pass a valid updated-since date.");
function save() {
  writeFileSync(
    partial,
    JSON.stringify({
      retrieved: start,
      changedAfter,
      pages,
      complete: !cursor,
      items: [...leads.values()],
    })
  );
}
do {
  const url = new URL("https://registry.modelcontextprotocol.io/v0.1/servers");
  url.searchParams.set("version", "latest");
  url.searchParams.set("limit", "100");
  if (changedAfter)
    url.searchParams.set("updated_since", new Date(changedAfter).toISOString());
  if (cursor) url.searchParams.set("cursor", cursor);
  type Page = {
    servers: Parameters<typeof registryLead>[0][];
    metadata: { nextCursor?: string };
  };
  let data: Page | undefined;
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      const response = await fetch(url, {
        headers: {
          "User-Agent": "CanMyAgentUse/1.0 (+https://canmyagentuse.com/about)",
        },
        signal: AbortSignal.timeout(30000),
      });
      if (!response.ok) throw Error(`Registry HTTP ${response.status}`);
      data = (await response.json()) as Page;
      if (!Array.isArray(data.servers))
        throw Error("Invalid registry response");
      break;
    } catch (error) {
      if (attempt === 4) throw error;
      console.warn(String(error));
      await pause(2000 * 2 ** attempt);
    }
  }
  if (!data) throw Error("No registry page received");
  for (const item of data.servers) {
    const lead = registryLead(item);
    if (lead) leads.set(lead.name, lead);
  }
  pages++;
  cursor = data.metadata.nextCursor ?? "";
  if (cursor && seen.has(cursor))
    throw Error("Duplicate cursor. Partial results retained.");
  seen.add(cursor);
  if (pages % 20 === 0 || !cursor) {
    save();
    console.log({ pages, active: leads.size, complete: !cursor });
  }
  if (cursor) await pause(450);
} while (cursor && pages < 2500);
if (cursor) throw Error("Page budget reached. Review partial results.");
renameSync(partial, file);
