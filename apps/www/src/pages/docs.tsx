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

import { CodeBlock, installCommand } from "../components/code-block.tsx";
import { DemoFrame } from "../components/demo-frame.tsx";
import { BookIcon } from "../components/icons.tsx";
import { H1, H2, Inline, Lede, List } from "../components/prose.tsx";
import { ApiReference, KeyboardTable } from "../components/reference.tsx";
import { componentDocs } from "../docs/components.ts";
import { docGroups, docLinks } from "../docs/nav.ts";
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
        <p className="text-muted-foreground px-3 pb-1 text-xs font-extrabold tracking-wider uppercase">
          {group.title}
        </p>
        {group.links.map((link) => {
          const className =
            "focus-ring rounded-lg px-3 py-2 font-bold transition-colors hover:bg-muted aria-[current=page]:bg-primary-soft aria-[current=page]:text-primary-ink";

          const current = link.slug === slug ? "page" : undefined;

          return inSheet ? (
            <SheetClose
              key={link.slug}
              nativeButton={false}
              render={<Link to={`/docs/${link.slug}`} aria-current={current} />}
              className={className}
            >
              {link.title}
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
    <SheetTrigger
      render={<Button variant="secondary" size="sm" className="lg:hidden" />}
    >
      <BookIcon />
      Browse docs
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

const ComponentPage = ({ slug }: { slug: string }) => {
  const doc = componentDocs.get(slug);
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
          className="focus-ring text-primary-ink w-fit rounded text-sm font-bold underline underline-offset-2"
        >
          View this page as Markdown
        </a>
      </header>
      {doc.demos.map((name) => (
        <DemoFrame key={name} name={name} />
      ))}
      <H2>Install</H2>
      <CodeBlock language="shell" code={installCommand(doc.item)} />
      <H2>Use it well</H2>
      <List items={doc.notes} />
      {doc.api === undefined ? null : (
        <>
          <H2 id="api">API reference</H2>
          <ApiReference parts={doc.api} baseUi={doc.baseUi} />
        </>
      )}
      {doc.keyboard === undefined || doc.keyboard.length === 0 ? null : (
        <>
          <H2 id="keyboard">Keyboard</H2>
          <KeyboardTable keys={doc.keyboard} />
        </>
      )}
      {doc.accessibility === undefined ? null : (
        <>
          <H2 id="accessibility">Accessibility</H2>
          <List items={doc.accessibility} />
        </>
      )}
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
        </div>
        {content}
        <Pager slug={slug} />
      </main>
    </div>
  );
};
