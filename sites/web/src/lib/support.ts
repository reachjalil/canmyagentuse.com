import type {
  CurrentSupportSnapshot,
  HarnessData,
} from "@canmyagentuse/catalog";

export function currentSupportSnippet(
  title: string,
  snapshot: CurrentSupportSnapshot
): string {
  if (snapshot.assessed === 0) {
    return `${title}: no current status assessments across ${snapshot.total} cataloged products yet; 0 have direct reviewed evidence.`;
  }

  const { yes, partial, no, unknown, na } = snapshot.counts;
  const parts = [
    `${yes} supported`,
    `${partial} partial`,
    `${no} unsupported`,
    `${unknown} unreviewed`,
  ];
  if (na > 0) parts.push(`${na} not applicable`);

  return `${title}: ${parts.join(", ")} across ${snapshot.total} cataloged products; ${snapshot.directEvidence} have direct reviewed evidence.`;
}

export function supportTerms(value: string) {
  return value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^\p{Letter}\p{Number}]+/gu, " ")
    .trim();
}

export function clientTerms(
  client: Pick<
    HarnessData,
    "title" | "slug" | "family" | "surface" | "vendor" | "tags"
  >
) {
  const names = {
    cli: "terminal command line",
    desktop: "desktop editor",
    web: "web browser",
  };
  return supportTerms(
    [
      client.title,
      client.slug,
      client.family,
      client.vendor,
      client.surface,
      names[client.surface],
      ...client.tags.filter((tag) => tag !== "chatgpt-cli"),
    ].join(" ")
  );
}

export function matchesClient(terms: string, query: string) {
  const words = supportTerms(query).split(" ");
  // The retired client name is an alias only when its CLI qualifier is present.
  const codexAlias =
    terms.includes("codex cli") &&
    words.includes("chatgpt") &&
    words.includes("cli");
  return words.every(
    (term) => terms.includes(term) || (codexAlias && term === "chatgpt")
  );
}

// Resolve a feature name before matching words scattered across a summary
// or citation. When no name matches, the complete text is still searchable.
export function preferredFeatures(
  entries: readonly {
    slug: string;
    title: string;
    aliases?: readonly string[];
  }[],
  query: string
) {
  const words = supportTerms(query).split(" ").filter(Boolean);
  if (words.length < 2) return undefined;
  const found = new Set<string>();
  for (const f of entries) {
    if (found.has(f.slug)) continue;
    const term = supportTerms(
      [f.title, f.slug, ...(f.aliases ?? [])].join(" ")
    );
    if (words.every((word) => term.includes(word))) found.add(f.slug);
  }
  return found.size ? found : undefined;
}

export function evidenceText(note: string) {
  return note.replace(
    /^(?:Evidence checked \d{4}-\d{2}-\d{2}: |[^·\n]+ · Reviewed \d{4}-\d{2}-\d{2}\. )/u,
    ""
  );
}
