// Shared by the Worker and the browser. This module has no schema or server imports.
export function searchAgentLabel(agent: { title: string; surface: string }) {
  const { title, surface } = agent;
  if (new RegExp(`\\b${surface}\\b`, "i").test(title)) return title;
  return `${title} (${surface === "cli" ? "CLI" : surface})`;
}

function normalized(value: string): string {
  return value
    .trim()
    .toLocaleLowerCase("en")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "");
}

function editDistance(left: string, right: string): number {
  if (left === right) return 0;
  if (!left.length) return right.length;
  if (!right.length) return left.length;

  let previous = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (let leftIndex = 1; leftIndex <= left.length; leftIndex += 1) {
    const current = [leftIndex];
    for (let rightIndex = 1; rightIndex <= right.length; rightIndex += 1) {
      current[rightIndex] = Math.min(
        (current[rightIndex - 1] ?? 0) + 1,
        (previous[rightIndex] ?? 0) + 1,
        (previous[rightIndex - 1] ?? 0) +
          (left[leftIndex - 1] === right[rightIndex - 1] ? 0 : 1)
      );
    }
    previous = current;
  }
  return previous[right.length] ?? Math.max(left.length, right.length);
}

function fuzzyTokenMatch(needle: string, candidate: string): boolean {
  if (needle.length < 4 || candidate.length < 4) return false;
  const allowance = needle.length >= 8 ? 2 : 1;
  if (needle.length === candidate.length) {
    const mismatches = [...needle].flatMap((character, index) =>
      character === candidate[index] ? [] : [index]
    );
    if (
      mismatches.length === 2 &&
      mismatches[1] === (mismatches[0] ?? 0) + 1 &&
      needle[mismatches[0] ?? 0] === candidate[mismatches[1]] &&
      needle[mismatches[1]] === candidate[mismatches[0] ?? 0]
    )
      return true;
  }
  return (
    Math.abs(needle.length - candidate.length) <= allowance &&
    editDistance(needle, candidate) <= allowance
  );
}

export function relevance(
  query: string,
  title: string,
  values: readonly string[]
) {
  const needle = normalized(query);
  if (!needle) return 1;
  const normalizedTitle = normalized(title);
  if (normalizedTitle === needle) return 100;
  if (normalizedTitle.startsWith(needle)) return 90;

  const tokens = needle.split(/\s+/).filter(Boolean);
  const normalizedValues = values.map(normalized);
  const aliases = normalizedValues.slice(1);
  if (aliases.some((value) => value === needle)) return 85;

  const titleWords = normalizedTitle.split(/[^a-z0-9]+/).filter(Boolean);
  if (
    tokens.every((token) => titleWords.some((word) => word.startsWith(token)))
  ) {
    return 80;
  }

  const haystack = normalizedValues.join(" ");
  if (haystack.includes(needle)) return 70;
  if (tokens.every((token) => haystack.includes(token))) return 60;

  const words = haystack.split(/[^a-z0-9]+/).filter(Boolean);
  if (
    tokens.every((token) =>
      words.some(
        (word) => word.startsWith(token) || fuzzyTokenMatch(token, word)
      )
    )
  ) {
    return 35;
  }
  return 0;
}
