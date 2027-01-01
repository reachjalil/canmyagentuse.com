// These fields are publisher metadata. Never import descriptions, prompts, URLs or install instructions.
export type RegistryRow = [
  name: string,
  version: string,
  updated: string,
  httpsHosts: number,
];
export interface RegistryPartition {
  retrieved: string;
  items: RegistryRow[];
}
export const REGISTRY_PARTITIONS = 128;
export const REGISTRY_SCOPE =
  "Unreviewed MCP Registry metadata. A listing does not establish publisher affiliation, safety, availability or compatibility. No advertised server was contacted.";
const generic = new Set([
  "mcp",
  "server",
  "servers",
  "com",
  "org",
  "io",
  "dev",
  "net",
]);
function words(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/^io\.github\./, "")
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 2 && !generic.has(w));
}
function bucketFor(word: string) {
  return (word.charCodeAt(0) * 37 + word.charCodeAt(1)) % REGISTRY_PARTITIONS;
}
function searchWords(query: string) {
  const terms = words(query);
  if (terms.length) return terms;
  // Preserve exact lookup even when a full namespace has only generic/one-letter words.
  if (/^[\w.-]+\/[\w.-]+$/.test(query)) return [query.toLowerCase()];
  throw Error(
    "Enter at least two letters or digits from a name, such as Notion or GitHub."
  );
}
export function registryBucket(query: string) {
  const [term] = searchWords(query.trim());
  if (!term) throw Error("Enter a server name.");
  return bucketFor(term);
}
export function registryBuckets(name: string) {
  return [...new Set(searchWords(name).map(bucketFor))];
}
export function registryPath(query: string) {
  return `/registry-index/${registryBucket(query)}.json`;
}
export function registrySearch(
  rows: RegistryRow[],
  query: string,
  httpsOnly = false,
  offset = 0,
  limit = 15
) {
  const key = query.trim().toLowerCase();
  const terms = searchWords(key);
  const hits = rows.filter(([name, , , hosts]) => {
    if (httpsOnly && !hosts) return false;
    if (key.includes("/")) return name.toLowerCase() === key;
    const candidates = words(name);
    return terms.every((term) =>
      candidates.some((word) => word.startsWith(term))
    );
  });
  const rank = ([name]: RegistryRow) => {
    const id = name.toLowerCase();
    if (id === key) return 0;
    const leaf = id.split("/")[1];
    if (leaf === key) return 1;
    if (leaf?.startsWith(key)) return 2;
    return 3;
  };
  hits.sort((a, b) => rank(a) - rank(b));
  return {
    scope: REGISTRY_SCOPE,
    total: hits.length,
    nextOffset: offset + limit < hits.length ? offset + limit : null,
    results: hits
      .slice(offset, offset + limit)
      .map(([name, version, updated, httpsHosts]) => ({
        name,
        version,
        updated,
        httpsHosts,
        url: `https://registry.modelcontextprotocol.io/v0.1/servers/${encodeURIComponent(name)}/versions/${encodeURIComponent(version)}`,
      })),
  };
}
