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
      ...client.tags,
    ].join(" ")
  );
}

export function matchesClient(terms: string, query: string) {
  return supportTerms(query)
    .split(" ")
    .every((term) => terms.includes(term));
}

export function evidenceText(note: string) {
  return note.replace(
    /^(?:Evidence checked \d{4}-\d{2}-\d{2}: |[^·\n]+ · Reviewed \d{4}-\d{2}-\d{2}\. )/u,
    ""
  );
}
