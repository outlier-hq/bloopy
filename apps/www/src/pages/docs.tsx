import { useEffect } from "react";

import { Badge } from "@/components/ui/badge";
import { Button, buttonStyles } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

import design from "../../../../design/components.md?raw";
import { CodeBlock, installCommand } from "../components/code-block.tsx";
import { DemoFrame } from "../components/demo-frame.tsx";
import { BookIcon } from "../components/icons.tsx";
import { Code, H1, H2, Inline, Lede, List, P } from "../components/prose.tsx";
import { ApiReference, KeyboardTable } from "../components/reference.tsx";
import { blockDocs } from "../docs/blocks.ts";
import { componentDocs } from "../docs/components.ts";
import { docGroups, docLinks } from "../docs/nav.ts";
import { notForBySlug, parsePicks, pickSentence } from "../docs/pickers.ts";
import { Link } from "../lib/router.tsx";
import { guides } from "./guides.tsx";

const DocsNav = ({
  slug,
  inSheet = false,
}: {
  slug: string;
  inSheet?: boolean;
}) => (
  <nav aria-label="Docs" className="flex flex-col gap-6">
    {docGroups.map((group) => (
      <div key={group.title} className="flex flex-col gap-1">
        <p className="text-muted-foreground px-3 pb-1 text-xs font-semibold tracking-wider uppercase">
          {group.title}
        </p>
        {group.links.map((link) => {
          const className =
            "focus-ring rounded-lg px-3 py-2 font-semibold transition-colors hover:bg-muted aria-[current=page]:bg-primary-soft aria-[current=page]:text-primary-ink";

          const current = link.slug === slug ? "page" : undefined;

          return inSheet ? (
            <SheetClose
              asChild
              key={link.slug}
              nativeButton={false}
              className={className}
            >
              <Link to={`/docs/${link.slug}`} aria-current={current}>
                {link.title}
              </Link>
            </SheetClose>
          ) : (
            <Link
              key={link.slug}
              to={`/docs/${link.slug}`}
              aria-current={current}
              className={className}
            >
              {link.title}
            </Link>
          );
        })}
      </div>
    ))}
  </nav>
);

const MobileNav = ({ slug }: { slug: string }) => (
  <Sheet>
    <SheetTrigger asChild>
      <Button variant="secondary" size="sm" className="lg:hidden">
        <BookIcon />
        Browse docs
      </Button>
    </SheetTrigger>
    <SheetContent>
      <SheetTitle>Docs</SheetTitle>
      <DocsNav slug={slug} inSheet />
    </SheetContent>
  </Sheet>
);

const Pager = ({ slug }: { slug: string }) => {
  const index = docLinks.findIndex((link) => link.slug === slug);
  const previous = docLinks[index - 1];
  const next = docLinks[index + 1];

  return (
    <nav
      aria-label="Previous and next page"
      className="border-border mt-10 grid gap-3 border-t-2 pt-6 sm:grid-cols-2"
    >
      {previous === undefined ? (
        <span />
      ) : (
        <Link
          to={`/docs/${previous.slug}`}
          className={cn(
            buttonStyles({ size: "lg", variant: "secondary" }),
            "h-auto flex-col items-start gap-0 py-3"
          )}
        >
          <span className="text-muted-foreground text-xs">Previous</span>
          {previous.title}
        </Link>
      )}
      {next === undefined ? null : (
        <Link
          to={`/docs/${next.slug}`}
          className={cn(
            buttonStyles({ size: "lg", variant: "secondary" }),
            "h-auto flex-col items-end gap-0 py-3"
          )}
        >
          <span className="text-muted-foreground text-xs">Next</span>
          {next.title}
        </Link>
      )}
    </nav>
  );
};

/** What each component is not for, from the "Pick the right component" table in design/components.md. */
const notFor = notForBySlug(parsePicks(design), componentDocs);

const ComponentPage = ({ slug }: { slug: string }) => {
  const doc = componentDocs.get(slug);
  const picks = notFor.get(slug) ?? [];
  const title = docLinks.find((link) => link.slug === slug)?.title ?? slug;

  if (doc === undefined) {
    return null;
  }

  return (
    <>
      <header className="flex flex-col gap-3">
        <H1>{title}</H1>
        <Lede>
          <Inline text={doc.lede} />
        </Lede>
        <a
          href={`${import.meta.env.BASE_URL}docs/${slug}.md`}
          className="focus-ring text-primary-ink w-fit rounded text-sm font-semibold underline underline-offset-2"
        >
          View this page as Markdown
        </a>
      </header>
      {doc.demos.map((name) => (
        <DemoFrame key={name} name={name} />
      ))}
      <H2>Install</H2>
      <CodeBlock language="shell" code={installCommand(doc.item)} />
      {doc.anatomy === undefined ? null : (
        <>
          <H2 id="anatomy">Anatomy</H2>
          <P>Import the parts and put them together like this.</P>
          <CodeBlock code={doc.anatomy} />
        </>
      )}
      <H2>Use it well</H2>
      <List items={doc.notes} />
      {picks.length === 0 ? null : (
        <>
          <H2 id="not-for">Not for</H2>
          <List items={picks.map(pickSentence)} />
        </>
      )}
      <H2 id="api">API reference</H2>
      <ApiReference parts={doc.api} baseUi={doc.baseUi} />
      {doc.keyboard.length === 0 ? null : (
        <>
          <H2 id="keyboard">Keyboard</H2>
          <KeyboardTable keys={doc.keyboard} />
        </>
      )}
      <H2 id="accessibility">Accessibility</H2>
      <List items={doc.accessibility} />
    </>
  );
};

const linkClass =
  "focus-ring text-primary-ink rounded font-semibold underline underline-offset-2";

const BlockPage = ({ slug }: { slug: string }) => {
  const doc = blockDocs.get(slug);
  const title = docLinks.find((link) => link.slug === slug)?.title ?? slug;

  if (doc === undefined) {
    return null;
  }

  return (
    <>
      <header className="flex flex-col gap-3">
        <H1>{title}</H1>
        <Lede>
          <Inline text={doc.lede} />
        </Lede>
        <a
          href={`${import.meta.env.BASE_URL}docs/${slug}.md`}
          className={cn(linkClass, "w-fit text-sm")}
        >
          View this page as Markdown
        </a>
      </header>
      <DemoFrame name={doc.demo} phone />
      <H2>Install</H2>
      <P>
        One command adds the screen to <Code>components/{doc.item}.tsx</Code>,
        together with every component it uses.
      </P>
      <CodeBlock language="shell" code={installCommand(doc.item)} />
      <H2>Built from</H2>
      <ul className="flex flex-wrap gap-2">
        {doc.uses.map((use) => (
          <li key={use}>
            <Link
              to={`/docs/${use}`}
              className={buttonStyles({ size: "sm", variant: "secondary" })}
            >
              {docLinks.find((link) => link.slug === use)?.title ?? use}
            </Link>
          </li>
        ))}
      </ul>
      <H2>Use it well</H2>
      <List items={doc.notes} />
      <H2 id="accessibility">Accessibility</H2>
      <List items={doc.accessibility} />
    </>
  );
};

const NotFound = () => (
  <header className="flex flex-col gap-3">
    <H1>Page not found</H1>
    <Lede>There is no docs page here. Pick one from the list.</Lede>
  </header>
);

/** The docs: a sidebar and one page per guide or component. */
export const DocsPage = ({ slug }: { slug: string }) => {
  const guide = guides.get(slug);

  const title =
    guide?.title ?? docLinks.find((link) => link.slug === slug)?.title;

  useEffect(() => {
    document.title = title === undefined ? "Bloopy docs" : `${title} | Bloopy`;
  }, [title]);

  let content = <NotFound />;

  if (guide !== undefined) {
    const Body = guide.body;
    content = (
      <>
        <header className="flex flex-col gap-3">
          <H1>{guide.title}</H1>
          <Lede>{guide.lede}</Lede>
        </header>
        <Body />
      </>
    );
  } else if (componentDocs.has(slug)) {
    content = <ComponentPage slug={slug} />;
  } else if (blockDocs.has(slug)) {
    content = <BlockPage slug={slug} />;
  }

  return (
    <div className="mx-auto flex max-w-6xl gap-10 px-4 pt-6 pb-24 lg:pt-10">
      <aside className="sticky top-24 hidden max-h-[calc(100dvh-7rem)] w-56 shrink-0 overflow-y-auto pb-6 lg:block">
        <DocsNav slug={slug} />
      </aside>
      <main id="main" className="flex min-w-0 flex-1 flex-col gap-5">
        <div className="flex items-center justify-between gap-3 lg:hidden">
          <MobileNav slug={slug} />
          {componentDocs.has(slug) ? (
            <Badge tone="neutral">Component</Badge>
          ) : null}
          {blockDocs.has(slug) ? <Badge tone="neutral">Block</Badge> : null}
        </div>
        {content}
        <Pager slug={slug} />
      </main>
    </div>
  );
};
