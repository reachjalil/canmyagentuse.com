// Import is explicit and requires the final page of a full upstream snapshot.
// Normal builds are offline and export only the committed evidence.
import { readFileSync, writeFileSync, mkdirSync, renameSync } from "node:fs";
import assert from "node:assert/strict";
import { gzipSync, gunzipSync } from "node:zlib";
import { z } from "zod";
import {
  REGISTRY_PARTITIONS,
  REGISTRY_SCOPE,
  registryBuckets,
  type RegistryRow,
} from "../../../packages/catalog/src/registry.ts";

const base = new URL("../../../content/registry/", import.meta.url);
const summary = new URL("summary.json", base);
const rows = new URL("names.json.gz", base);
if (process.argv.includes("--import")) {
  const incoming = JSON.parse(
    readFileSync(
      new URL("../../../.tmp/registry.json", import.meta.url),
      "utf8"
    )
  );
  const snapshot = z
    .object({
      retrieved: z.iso.datetime(),
      complete: z.literal(true),
      changedAfter: z.never().optional(),
      pages: z.number().int().positive(),
      items: z
        .array(
          z.object({
            name: z
              .string()
              .max(256)
              .regex(/^[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+$/),
            version: z
              .string()
              .min(1)
              .max(128)
              .regex(/^[a-zA-Z0-9_.~!+-]+$/),
            updatedAt: z.iso.datetime(),
            hosts: z.array(z.string()),
          })
        )
        .min(1),
    })
    .parse(incoming);
  assert.equal(
    new Set(snapshot.items.map((i) => i.name)).size,
    snapshot.items.length,
    "Duplicate names"
  );
  const compact: RegistryRow[] = snapshot.items.map((i) => [
    i.name,
    i.version,
    i.updatedAt.slice(0, 10),
    i.hosts.length,
  ]);
  compact.sort(([a], [b]) => (a < b ? -1 : a === b ? 0 : 1));
  const info = {
    source:
      "https://registry.modelcontextprotocol.io/v0.1/servers?version=latest",
    scope: REGISTRY_SCOPE,
    retrieved: snapshot.retrieved,
    pages: snapshot.pages,
    total: compact.length,
    withHttps: compact.filter((row) => row[3] > 0).length,
    distinctHttpsHosts: new Set(snapshot.items.flatMap((i) => i.hosts)).size,
    columns: ["name", "version", "updated", "httpsHosts"],
  };
  mkdirSync(base, { recursive: true });
  const tmp = new URL("names.partial", base);
  writeFileSync(tmp, gzipSync(JSON.stringify(compact), { level: 9 }));
  renameSync(tmp, rows);
  writeFileSync(summary, `${JSON.stringify(info, null, 2)}\n`);
}
const info = JSON.parse(readFileSync(summary, "utf8"));
const items: RegistryRow[] = JSON.parse(
  gunzipSync(readFileSync(rows)).toString()
);
assert.equal(info.total, items.length);
assert.equal(info.scope, REGISTRY_SCOPE);
assert.equal(info.withHttps, items.filter((row) => row[3] > 0).length);
const partitions = Array.from(
  { length: REGISTRY_PARTITIONS },
  (): RegistryRow[] => []
);
for (const item of items)
  for (const key of registryBuckets(item[0])) {
    const partition = partitions[key];
    assert.ok(partition, "Invalid search partition");
    partition.push(item);
  }
const output = new URL("../public/", import.meta.url);
mkdirSync(new URL("api/v1/", output), { recursive: true });
mkdirSync(new URL("registry-index/", output), { recursive: true });
writeFileSync(
  new URL("api/v1/mcp-registry.json", output),
  JSON.stringify({ ...info, items })
);
for (const [index, items] of partitions.entries()) {
  writeFileSync(
    new URL(`registry-index/${index}.json`, output),
    JSON.stringify({ retrieved: info.retrieved, items })
  );
}
console.log(
  `Exported ${items.length} MCP Registry names. Largest partition: ${Math.max(...partitions.map((rows) => rows.length))} rows.`
);
