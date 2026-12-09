/**
 * Reads `packages/ui/CHANGELOG.md`, which changesets writes on each release, into plain data for
 * the changelog page. It knows the changesets format only: `## <version>`, `### <kind> Changes`,
 * and one top-level list item per change, with nested lists and paragraphs indented by two spaces.
 */

interface Link {
  label: string;
  url: string;
}

/** A paragraph or a list inside a change. The text is Markdown with inline code, bold, and links. */
type Block =
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: string[] };

export interface Change {
  /** The first line of the change, without the pull request, commit, and author links. */
  summary: string;
  body: Block[];
  pullRequest?: Link;
  commit?: Link;
}

interface ChangeGroup {
  /** For example "Minor changes". */
  title: string;
  changes: Change[];
}

export interface Release {
  version: string;
  groups: ChangeGroup[];
}

/* `@changesets/changelog-github` starts each change with links to its pull request and commit. */
const changeLine =
  /^(?:\[(?<pr>#\d+)\]\((?<prUrl>[^)]+)\) )?(?:\[`(?<sha>[0-9a-f]+)`\]\((?<shaUrl>[^)]+)\) )?(?:Thanks (?:\[@[^\]]+\]\([^)]+\)(?:, )?)+! )?(?:- )?(?<summary>.*)$/u;

const parseChange = (text: string): Change => {
  const groups = changeLine.exec(text)?.groups;
  const change: Change = { body: [], summary: groups?.summary ?? text };

  if (groups?.pr !== undefined && groups.prUrl !== undefined) {
    change.pullRequest = { label: groups.pr, url: groups.prUrl };
  }

  if (groups?.sha !== undefined && groups.shaUrl !== undefined) {
    change.commit = { label: groups.sha, url: groups.shaUrl };
  }

  return change;
};

const sentenceCase = (text: string) =>
  text.charAt(0) + text.slice(1).toLowerCase();

/** Parses the changelog, newest release first, as changesets writes it. */
export const parseChangelog = (markdown: string): Release[] => {
  const releases: Release[] = [];
  let release: Release | undefined;
  let group: ChangeGroup | undefined;
  let change: Change | undefined;

  for (const line of markdown.split("\n")) {
    if (line.startsWith("## ")) {
      release = { groups: [], version: line.slice(3).trim() };
      releases.push(release);
      group = undefined;
      change = undefined;
    } else if (line.startsWith("### ") && release !== undefined) {
      group = { changes: [], title: sentenceCase(line.slice(4).trim()) };
      release.groups.push(group);
      change = undefined;
    } else if (line.startsWith("- ") && group !== undefined) {
      change = parseChange(line.slice(2).trim());
      group.changes.push(change);
    } else if (line.startsWith("  ") && change !== undefined) {
      const text = line.trim();
      const last = change.body.at(-1);

      if (text.startsWith("- ")) {
        if (last?.kind === "list") {
          last.items.push(text.slice(2));
        } else {
          change.body.push({ items: [text.slice(2)], kind: "list" });
        }
      } else if (text !== "") {
        change.body.push({ kind: "paragraph", text });
      }
    }
  }

  return releases;
};
