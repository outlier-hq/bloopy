import { Suspense, memo, use, useDeferredValue } from "react";
import { componentPages } from "virtual:component-docs";

import { Badge } from "@/components/ui/badge";
import { Button, buttonStyles } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

import { CodeBlock, installCommand } from "../components/code-block.tsx";
import { DemoFrame } from "../components/demo-frame.tsx";
import { BookIcon } from "../components/icons.tsx";
import { Code, H1, H2, Inline, Lede, List, P } from "../components/prose.tsx";
import { ApiReference, KeyboardTable } from "../components/reference.tsx";
import { blockDocs } from "../docs/blocks.ts";
import { docGroups, docLinks } from "../docs/nav.ts";
import { pickSentence } from "../docs/pickers.ts";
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

type LoadPage = NonNullable<ReturnType<typeof componentPages.get>>;

interface LoadedPage {
  text: ReturnType<LoadPage>;
}

const loadedPages = new Map<string, LoadedPage>();

/** Loads the text of a component page once. `use` needs the same promise on each render. */
const loadPage = (slug: string, load: LoadPage): LoadedPage => {
  const page = loadedPages.get(slug) ?? { text: load() };
  loadedPages.set(slug, page);

  return page;
};

const ComponentPage = ({
  slug,
  text,
}: {
  slug: string;
  text: LoadedPage["text"];
}) => {
  const { doc, picks } = use(text).default;
  const title = docLinks.find((link) => link.slug === slug)?.title ?? slug;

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
  "focus-ring text-primary-ink rounded font-bold underline underline-offset-2";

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
        {doc.uses.map((part) => (
          <li key={part}>
            <Link
              to={`/docs/${part}`}
              className={buttonStyles({ size: "sm", variant: "secondary" })}
            >
              {docLinks.find((link) => link.slug === part)?.title ?? part}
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

const DocsContent = memo(({ slug }: { slug: string }) => {
  const guide = guides.get(slug);

  if (guide !== undefined) {
    const Body = guide.body;

    return (
      <>
        <header className="flex flex-col gap-3">
          <H1>{guide.title}</H1>
          <Lede>{guide.lede}</Lede>
        </header>
        <Body />
      </>
    );
  }

  const load = componentPages.get(slug);

  if (load !== undefined) {
    return <ComponentPage slug={slug} text={loadPage(slug, load).text} />;
  }

  return blockDocs.has(slug) ? <BlockPage slug={slug} /> : <NotFound />;
});

DocsContent.displayName = "DocsContent";

/** The docs: a sidebar and one page per guide or component. */
export const DocsPage = ({ slug }: { slug: string }) => {
  // The text of a component page loads on its own. Until it is here, the page before it stays.
  const shownSlug = useDeferredValue(slug);

  return (
    <div className="mx-auto flex max-w-6xl gap-10 px-4 pt-6 pb-24 lg:pt-10">
      <aside className="sticky top-24 hidden max-h-[calc(100dvh-7rem)] w-56 shrink-0 overflow-y-auto pb-6 lg:block">
        <DocsNav slug={slug} />
      </aside>
      <main id="main" className="flex min-w-0 flex-1 flex-col gap-5">
        <div className="flex items-center justify-between gap-3 lg:hidden">
          <MobileNav slug={slug} />
          {componentPages.has(shownSlug) ? (
            <Badge tone="neutral">Component</Badge>
          ) : null}
          {blockDocs.has(shownSlug) ? (
            <Badge tone="neutral">Block</Badge>
          ) : null}
        </div>
        <Suspense
          // The browser tests wait until nothing shows `data-demo-loading`.
          fallback={
            <Spinner data-demo-loading="" className="text-muted-foreground" />
          }
        >
          <DocsContent slug={shownSlug} />
        </Suspense>
        <Pager slug={shownSlug} />
      </main>
    </div>
  );
};
