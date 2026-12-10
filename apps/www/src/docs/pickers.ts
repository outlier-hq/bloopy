/**
 * Reads the "Pick the right component" table in `design/components.md`, so each component page can say what
 * the component is not for, and what to use instead. The table stays the one place to write this.
 *
 * A row names components in backticks. A part named in the "Not" column, and not in the "Use"
 * column of the same row, puts the row on the page of its component. So the row for a range of
 * days, which says to use `DatePicker` and not two `DatePicker`s, stays off the date picker page.
 */
import type { ComponentDoc } from "./components.ts";

/** One row of the table. Each cell is Markdown with inline code. */
export interface Pick {
  task: string;
  use: string;
  not: string;
}

const heading = "## Pick the right component";

/** The rows of the table, in order. Returns an empty list when the table is missing. */
export const parsePicks = (design: string): Pick[] => {
  const start = design.indexOf(heading);

  if (start === -1) {
    return [];
  }

  const lines = design.slice(start).split("\n").slice(1);
  const rows: Pick[] = [];

  for (const line of lines) {
    if (line.startsWith("## ") || line.startsWith("### ")) {
      break;
    }

    if (!line.startsWith("| ") || line.startsWith("| ---")) {
      continue;
    }

    const [task, use, not] = line
      .slice(2, -2)
      .split(" | ")
      .map((cell) => cell.trim());

    if (task === "To do this") {
      continue;
    }

    rows.push({ task: task ?? "", use: use ?? "", not: not ?? "" });
  }

  return rows;
};

/** The names in backticks, without a trailing `()`, such as `Button` and `toast`. */
export const namesIn = (cell: string) =>
  new Set(
    [...cell.matchAll(/`(?<name>[A-Za-z]+)(?:\(\))?`/gu)].flatMap((match) =>
      match.groups?.name === undefined ? [] : [match.groups.name]
    )
  );

/** Each part name, such as `DialogContent`, with the slug of the page that documents it. */
export const slugsByPart = (docs: Map<string, ComponentDoc>) =>
  new Map(
    [...docs].flatMap(([slug, doc]) =>
      doc.api.map((part) => [part.name, slug] as const)
    )
  );

/** For each component page, the rows that say to pick something else. */
export const notForBySlug = (
  picks: Pick[],
  docs: Map<string, ComponentDoc>
) => {
  const parts = slugsByPart(docs);
  const result = new Map<string, Pick[]>();

  for (const pick of picks) {
    const used = namesIn(pick.use);

    const slugs = new Set(
      [...namesIn(pick.not)]
        .filter((name) => !used.has(name))
        .flatMap((name) => parts.get(name) ?? [])
    );

    for (const slug of slugs) {
      result.set(slug, [...(result.get(slug) ?? []), pick]);
    }
  }

  return result;
};

/** "A `div`" becomes "a `div`". Code, names, and acronyms keep their case. */
const lowerFirst = (text: string) =>
  /^[A-Z][a-z ]/u.test(text) ? text[0]?.toLowerCase() + text.slice(1) : text;

/** One row as a sentence, such as "To confirm that something happened, use `toast()`, not a `Dialog`." */
export const pickSentence = (pick: Pick) =>
  `To ${lowerFirst(pick.task)}, use ${lowerFirst(pick.use)}, not ${lowerFirst(pick.not)}.`;
