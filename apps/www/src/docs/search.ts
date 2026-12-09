/**
 * Client-side search over the docs. The index is built from the same data as the docs pages,
 * so a new component or guide is searchable as soon as it is in `nav.ts`.
 */
import { guides } from "../pages/guides.tsx";
import { componentDocs } from "./components.ts";
import { docGroups } from "./nav.ts";

export interface SearchEntry {
  /** The site path, for example `/docs/button`. */
  to: string;
  title: string;
  /** The sidebar group, for example "Controls". */
  group: string;
  /** One line under the title: the lede of the page. */
  summary: string;
  /** Names people may search for, such as part and prop names. */
  keywords: string[];
  /** Longer text that also matches, such as usage notes. */
  body: string[];
}

export interface SearchResult {
  entry: SearchEntry;
  /** The text to show under the title: the summary, or the note that matched. */
  snippet: string;
}

/** Removes the Markdown backticks that the docs data uses for code. */
const plain = (text: string) => text.replaceAll("`", "");

const pageEntries = docGroups.flatMap((group) =>
  group.links.map((link): SearchEntry => {
    const doc = componentDocs.get(link.slug);
    const to = `/docs/${link.slug}`;

    if (doc === undefined) {
      return {
        body: [],
        group: group.title,
        keywords: [],
        summary: plain(guides.get(link.slug)?.lede ?? ""),
        title: link.title,
        to,
      };
    }

    return {
      body: [...doc.notes, ...doc.accessibility].map(plain),
      group: group.title,
      keywords: doc.api.flatMap((part) => [
        part.name,
        ...part.props.map((prop) => prop.name),
      ]),
      summary: plain(doc.lede),
      title: link.title,
      to,
    };
  })
);

/** Every page that search can find, in sidebar order. */
export const searchEntries: SearchEntry[] = [
  ...pageEntries,
  {
    body: [],
    group: "More",
    keywords: ["release", "version", "what's new", "changes"],
    summary: "What changed in each release of Bloopy.",
    title: "Changelog",
    to: "/changelog",
  },
  {
    body: [],
    group: "More",
    keywords: ["example", "quiz", "app"],
    summary: "A daily quiz app made only of Bloopy components.",
    title: "Demo app",
    to: "/demo",
  },
];

const words = (query: string) =>
  query.toLowerCase().split(/\s+/u).filter(Boolean);

/** Scores one word against one entry. Zero means the word does not match. */
const scoreWord = (entry: SearchEntry, word: string): number => {
  const title = entry.title.toLowerCase();

  if (title === word) {
    return 100;
  }

  if (title.split(" ").some((part) => part.startsWith(word))) {
    return 60;
  }

  if (title.includes(word)) {
    return 40;
  }

  if (entry.keywords.some((keyword) => keyword.toLowerCase().includes(word))) {
    return 20;
  }

  if (entry.group.toLowerCase().includes(word)) {
    return 10;
  }

  if (entry.summary.toLowerCase().includes(word)) {
    return 8;
  }

  if (entry.body.some((line) => line.toLowerCase().includes(word))) {
    return 3;
  }

  return 0;
};

/** The summary, or the first note that has a word the title and summary do not. */
const snippetFor = (entry: SearchEntry, queryWords: string[]) => {
  const shown = `${entry.title} ${entry.summary}`.toLowerCase();
  const missing = queryWords.filter((word) => !shown.includes(word));

  if (missing.length === 0) {
    return entry.summary;
  }

  return (
    entry.body.find((line) =>
      missing.every((word) => line.toLowerCase().includes(word))
    ) ?? entry.summary
  );
};

/**
 * Finds the pages that match every word of the query, best first. An empty query returns every
 * page in sidebar order.
 */
export const searchDocs = (query: string): SearchResult[] => {
  const queryWords = words(query);

  if (queryWords.length === 0) {
    return searchEntries.map((entry) => ({ entry, snippet: entry.summary }));
  }

  return searchEntries
    .flatMap((entry, index) => {
      const scores = queryWords.map((word) => scoreWord(entry, word));

      // Every word must match.
      if (scores.includes(0)) {
        return [];
      }

      const score = scores.reduce((sum, value) => sum + value, 0);

      return [{ entry, index, score }];
    })
    .toSorted((a, b) => b.score - a.score || a.index - b.index)
    .map(({ entry }) => ({ entry, snippet: snippetFor(entry, queryWords) }));
};
