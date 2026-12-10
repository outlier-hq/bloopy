import { useEffect } from "react";

import { Badge } from "@/components/ui/badge";

import changelog from "../../../../packages/ui/CHANGELOG.md?raw";
import { Code, H1, Lede } from "../components/prose.tsx";
import { parseChangelog } from "../docs/changelog.ts";
import type { Change } from "../docs/changelog.ts";

/* Parsed once, when the bundle loads. The text is bundled at build time. */
const releases = parseChangelog(changelog);

const linkClass =
  "focus-ring text-primary-ink rounded font-bold underline underline-offset-2";

/** Renders the inline Markdown that changesets writes: `code`, **bold**, and [links](url). */
const Text = ({ text }: { text: string }) => (
  <>
    {text
      .split(/(?<token>`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/u)
      .map((part, index) => {
        const link = /^\[(?<label>[^\]]+)\]\((?<url>[^)]+)\)$/u.exec(
          part
        )?.groups;

        // Parts have no identity other than their position.
        /* oxlint-disable react/no-array-index-key */
        if (part.startsWith("`") && part.endsWith("`") && part.length > 1) {
          return <Code key={index}>{part.slice(1, -1)}</Code>;
        }

        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={index} className="font-extrabold">
              {part.slice(2, -2)}
            </strong>
          );
        }

        if (link?.label !== undefined && link.url !== undefined) {
          return (
            <a key={index} href={link.url} className={linkClass}>
              {link.label}
            </a>
          );
        }
        /* oxlint-enable react/no-array-index-key */

        return part;
      })}
  </>
);

const ChangeItem = ({ change }: { change: Change }) => (
  <li className="flex flex-col gap-3">
    <p className="leading-relaxed font-semibold text-pretty">
      <Text text={change.summary} />
    </p>
    {change.body.map((block) =>
      block.kind === "paragraph" ? (
        <p key={block.text} className="leading-relaxed text-pretty">
          <Text text={block.text} />
        </p>
      ) : (
        <ul key={block.items[0]} className="flex flex-col gap-2 ps-1">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 leading-relaxed">
              <span
                aria-hidden="true"
                className="bg-primary mt-2.5 size-1.5 shrink-0 rounded-full"
              />
              <span className="min-w-0">
                <Text text={item} />
              </span>
            </li>
          ))}
        </ul>
      )
    )}
    {change.pullRequest === undefined && change.commit === undefined ? null : (
      <p className="text-muted-foreground flex flex-wrap gap-x-3 text-sm font-semibold">
        {change.pullRequest === undefined ? null : (
          <a href={change.pullRequest.url} className={linkClass}>
            Pull request {change.pullRequest.label}
          </a>
        )}
        {change.commit === undefined ? null : (
          <a href={change.commit.url} className={linkClass}>
            Commit <span className="font-mono">{change.commit.label}</span>
          </a>
        )}
      </p>
    )}
  </li>
);

/** Every release of `@bloopy/ui`, newest first, from the changelog that changesets writes. */
export const ChangelogPage = () => {
  // The feed links to a release, such as #v0.13.0. The page loads after the browser looks for it.
  useEffect(() => {
    if (window.location.hash !== "") {
      document
        .querySelector(
          `#${CSS.escape(decodeURIComponent(window.location.hash.slice(1)))}`
        )
        ?.scrollIntoView();
    }
  }, []);

  return (
    <main
      id="main"
      className="mx-auto flex max-w-3xl flex-col gap-10 px-4 pt-6 pb-24 lg:pt-10"
    >
      <header className="flex flex-col gap-3">
        <H1>Changelog</H1>
        <Lede>
          What changed in each release of Bloopy. The latest is v
          {__BLOOPY_VERSION__}.
        </Lede>
        <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <a
            href={`${import.meta.env.BASE_URL}changelog.xml`}
            className={linkClass}
          >
            Follow new releases with RSS
          </a>
          <a
            href={`${import.meta.env.BASE_URL}changelog.md`}
            className={linkClass}
          >
            View this page as Markdown
          </a>
        </p>
      </header>
      {releases.map((release) => (
        <section
          key={release.version}
          aria-labelledby={`v${release.version}`}
          className="border-border flex flex-col gap-5 border-t-2 pt-8"
        >
          <h2
            id={`v${release.version}`}
            className="font-display flex scroll-mt-24 items-center gap-3 text-3xl font-semibold"
          >
            v{release.version}
            {release.version === __BLOOPY_VERSION__ ? (
              <Badge tone="success">Latest</Badge>
            ) : null}
          </h2>
          {release.groups.map((group) => (
            <div key={group.title} className="flex flex-col gap-4">
              <h3 className="text-muted-foreground text-xs font-extrabold tracking-wider uppercase">
                {group.title}
              </h3>
              <ul className="flex flex-col gap-8">
                {group.changes.map((change) => (
                  <ChangeItem key={change.summary} change={change} />
                ))}
              </ul>
            </div>
          ))}
        </section>
      ))}
    </main>
  );
};
