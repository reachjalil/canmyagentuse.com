interface Reference {
  path: string;
  reviewedAt?: string;
}
export function collectSources(
  entries: { path: string; sources: { href: string; reviewedAt?: string }[] }[]
) {
  const urls = new Map<string, Reference[]>();
  for (const entry of entries) {
    for (const { href, reviewedAt } of entry.sources) {
      if (!href?.startsWith("https://")) continue;
      const url = new URL(href);
      if (url.username || url.password || url.port) continue;
      url.hash = "";
      const references = urls.get(url.href) ?? [];
      references.push({ path: entry.path, reviewedAt });
      urls.set(url.href, references);
    }
  }
  return Array.from(urls, ([url, references]) => ({ url, references }));
}

export function classify(
  status: number,
  redirect: boolean,
  previous?: string,
  now?: string
) {
  if (status === 404 || status === 410) return "missing";
  if ([401, 403, 429, 451].includes(status)) return "restricted";
  if (status >= 300 && status < 400) return "redirect";
  if (status < 200 || status >= 400) return "unavailable";
  if (redirect) return "redirect";
  if (previous && now && previous !== now) return "changed";
  return "reachable";
}

interface RegistryEntry {
  server: { name: string; version: string; remotes?: { url: string }[] };
  _meta?: Record<
    string,
    { status: string; isLatest?: boolean; updatedAt?: string }
  >;
}
export function registryLead({ server, _meta }: RegistryEntry) {
  const info = _meta?.["io.modelcontextprotocol.registry/official"];
  if (!server?.name || info?.status !== "active" || info.isLatest === false)
    return null;
  const hosts = new Set<string>();
  for (const { url } of server.remotes ?? []) {
    if (!URL.canParse(url)) continue;
    const target = new URL(url);
    if (target.protocol === "https:" && !target.hostname.includes("{"))
      hosts.add(target.hostname);
  }
  return {
    name: server.name,
    version: server.version,
    hosts: [...hosts].sort(),
    updatedAt: info.updatedAt,
  };
}
