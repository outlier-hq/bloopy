import { act, cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { useRef, useState } from "react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";

import {
  AspectRatio,
  Heading,
  InfiniteScroll,
  Prose,
  TableOfContents,
  Text,
  TreeView,
  TreeViewBranch,
  TreeViewItem,
  TreeViewLink,
  TreeViewPanel,
  TreeViewTrigger,
  useHeadings,
} from "../src/index.ts";
import type { TableOfContentsItem } from "../src/index.ts";

/* What the components read from an IntersectionObserver entry. */
type Entry = Pick<IntersectionObserverEntry, "isIntersecting" | "target">;

/* jsdom has no IntersectionObserver. This one lets a test say what is in view. */
class FakeObserver {
  static instances: FakeObserver[] = [];

  callback: (entries: Entry[]) => void;
  options: IntersectionObserverInit | undefined;
  targets: Element[] = [];

  constructor(
    callback: (entries: Entry[]) => void,
    options?: IntersectionObserverInit
  ) {
    this.callback = callback;
    this.options = options;
    FakeObserver.instances.push(this);
  }

  observe(target: Element) {
    this.targets.push(target);
  }

  disconnect() {
    FakeObserver.instances = FakeObserver.instances.filter(
      (observer) => observer !== this
    );
  }

  /* Reports every target as in view or out of view. */
  report(isIntersecting: boolean) {
    this.callback(this.targets.map((target) => ({ isIntersecting, target })));
  }
}

const reportAll = (isIntersecting: boolean) => {
  act(() => {
    for (const observer of FakeObserver.instances) {
      observer.report(isIntersecting);
    }
  });
};

describe("typography", () => {
  afterEach(() => {
    cleanup();
  });

  it("sets the heading element from the level, apart from the size", () => {
    render(
      <>
        <Heading level={1} size="sm">
          Small page title
        </Heading>
        <Heading>Section</Heading>
      </>
    );

    const title = screen.getByRole("heading", {
      level: 1,
      name: "Small page title",
    });

    expect(title.tagName).toBe("H1");
    expect(title.className).toContain("text-lg");
    expect(screen.getByRole("heading", { level: 2 }).className).toContain(
      "text-2xl"
    );
  });

  it("renders text as a paragraph, or as another element", () => {
    render(
      <>
        <Text tone="neutral">Body</Text>
        <Text asChild>
          <span>Inline</span>
        </Text>
      </>
    );

    expect(screen.getByText("Body").tagName).toBe("P");
    expect(screen.getByText("Body").className).toContain(
      "text-muted-foreground"
    );
    expect(screen.getByText("Inline").tagName).toBe("SPAN");
  });

  it("wraps rendered HTML in prose", () => {
    render(
      <Prose asChild>
        <article>
          <h2>Greetings</h2>
          <p>Say hola.</p>
        </article>
      </Prose>
    );

    expect(screen.getByRole("article")).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Greetings" })).toBeTruthy();
  });

  it("keeps a box at its ratio", () => {
    render(
      <AspectRatio ratio={16 / 9} data-testid="box">
        <img src="data:," alt="Thumbnail" />
      </AspectRatio>
    );

    expect(screen.getByTestId("box").style.aspectRatio).toMatch(/^1\.77/u);
  });
});

const sections: TableOfContentsItem[] = [
  { id: "install", level: 2, title: "Install" },
  { id: "usage", level: 2, title: "Usage" },
  { id: "props", level: 3, title: "Props" },
];

const Page = () => (
  <>
    <TableOfContents items={sections} variant="list" />
    {sections.map((section) => (
      <h2 key={section.id} id={section.id}>
        {section.title}
      </h2>
    ))}
  </>
);

/* Reads its own headings into a table of contents. */
const Reader = () => {
  const ref = useRef<HTMLDivElement>(null);
  const items = useHeadings(ref);

  return (
    <>
      <div ref={ref}>
        <h2 id="one">One</h2>
        <h3 id="two">Two</h3>
        <h2>No id</h2>
      </div>
      <TableOfContents items={items} variant="list" />
    </>
  );
};

describe("table of contents", () => {
  beforeEach(() => {
    vi.stubGlobal("IntersectionObserver", FakeObserver);
    // jsdom has no matchMedia. Reduced motion is off.
    vi.stubGlobal(
      "matchMedia",
      vi.fn<(query: string) => Pick<MediaQueryList, "matches">>(() => ({
        matches: false,
      }))
    );
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    FakeObserver.instances = [];
  });

  it("lists the headings in a named nav, nested by level", () => {
    render(<Page />);

    const nav = screen.getByRole("navigation", { name: "On this page" });
    const lists = nav.querySelectorAll("ul");

    expect(lists).toHaveLength(2);
    expect(
      screen.getByRole("link", { name: "Props" }).closest("ul")?.parentElement
        ?.firstElementChild?.textContent
    ).toBe("Usage");
    expect(
      screen.getByRole("link", { name: "Install" }).getAttribute("href")
    ).toBe("#install");
  });

  it("marks the section that has scrolled past the spy line", () => {
    render(<Page />);

    const tops = { install: -400, props: 900, usage: 100 };

    for (const [id, top] of Object.entries(tops)) {
      const heading = screen.getByRole("heading", {
        name: sections.find((section) => section.id === id)?.title,
      });

      heading.getBoundingClientRect = () => DOMRect.fromRect({ y: top });
    }

    reportAll(true);

    expect(
      screen.getByRole("link", { name: "Usage" }).getAttribute("aria-current")
    ).toBe("location");
    expect(
      screen.getByRole("link", { name: "Install" }).hasAttribute("aria-current")
    ).toBeFalsy();
  });

  it("scrolls to a heading and moves focus to it", async () => {
    const scrollIntoView = vi.fn<(options?: ScrollIntoViewOptions) => void>();
    Element.prototype.scrollIntoView = scrollIntoView;

    render(<Page />);

    await userEvent.click(screen.getByRole("link", { name: "Props" }));

    expect(scrollIntoView).toHaveBeenCalledOnce();
    expect(document.activeElement?.id).toBe("props");
    expect(window.location.hash).toBe("#props");
    expect(
      screen.getByRole("link", { name: "Props" }).getAttribute("aria-current")
    ).toBe("location");
  });

  it("hides the links behind an On this page button on a phone", async () => {
    render(<TableOfContents items={sections} variant="collapsible" />);

    const trigger = screen.getByRole("button", { name: "On this page" });

    expect(screen.queryByRole("link", { name: "Usage" })).toBeNull();

    await userEvent.click(trigger);

    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("link", { name: "Usage" })).toBeTruthy();
  });

  it("reads the headings in a container", () => {
    render(<Reader />);

    expect(
      screen.getAllByRole("link").map((link) => link.textContent)
    ).toStrictEqual(["One", "Two"]);
  });
});

describe("tree view", () => {
  afterEach(() => {
    cleanup();
  });

  it("opens a branch with the keyboard and marks the current leaf", async () => {
    render(
      <nav aria-label="Course">
        <TreeView>
          <TreeViewBranch>
            <TreeViewTrigger>Unit 1</TreeViewTrigger>
            <TreeViewPanel>
              <TreeViewLink href="#greetings" active>
                Greetings
              </TreeViewLink>
              <TreeViewLink href="#food">Food</TreeViewLink>
            </TreeViewPanel>
          </TreeViewBranch>
        </TreeView>
      </nav>
    );

    const trigger = screen.getByRole("button", { name: "Unit 1" });

    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    await userEvent.tab();
    await userEvent.keyboard("{Enter}");

    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(
      screen
        .getByRole("link", { name: "Greetings" })
        .getAttribute("aria-current")
    ).toBe("page");

    await userEvent.tab();

    expect(document.activeElement?.textContent).toBe("Greetings");
  });

  it("lets the app control a branch", async () => {
    const onOpenChange = vi.fn<(open: boolean) => void>();

    const Controlled = () => {
      const [open, setOpen] = useState(true);

      return (
        <TreeView aria-label="Files">
          <TreeViewBranch
            open={open}
            onOpenChange={(next) => {
              onOpenChange(next);
              setOpen(next);
            }}
          >
            <TreeViewTrigger>src</TreeViewTrigger>
            <TreeViewPanel>
              <TreeViewItem active>index.ts</TreeViewItem>
            </TreeViewPanel>
          </TreeViewBranch>
        </TreeView>
      );
    };

    render(<Controlled />);

    expect(
      screen
        .getByRole("button", { name: "index.ts" })
        .getAttribute("aria-current")
    ).toBe("true");

    await userEvent.click(screen.getByRole("button", { name: "src" }));

    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(
      screen.getByRole("button", { name: "src" }).getAttribute("aria-expanded")
    ).toBe("false");
  });
});

/* Starts loading when people press Load more, and never stops. */
const Feed = () => {
  const [loading, setLoading] = useState(false);

  return (
    <InfiniteScroll
      hasMore
      loading={loading}
      onLoadMore={() => {
        setLoading(true);
      }}
    >
      <ul aria-label="Friends" />
    </InfiniteScroll>
  );
};

describe("infinite scroll", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    FakeObserver.instances = [];
  });

  it("loads more from the button when the browser cannot watch the scroll", async () => {
    const onLoadMore = vi.fn<() => void>();

    render(
      <InfiniteScroll hasMore loading={false} onLoadMore={onLoadMore}>
        <ul aria-label="Friends" />
      </InfiniteScroll>
    );

    await userEvent.click(screen.getByRole("button", { name: "Load more" }));

    expect(onLoadMore).toHaveBeenCalledOnce();
  });

  it("marks the list busy and keeps focus on the button while it loads", async () => {
    render(<Feed />);

    await userEvent.click(screen.getByRole("button", { name: "Load more" }));

    const button = screen.getByRole("button", { name: "Loading more" });

    expect(document.activeElement).toBe(button);
    expect(button.getAttribute("aria-disabled")).toBe("true");
    expect(
      screen.getByRole("list").parentElement?.getAttribute("aria-busy")
    ).toBe("true");
  });

  it("shows the end message when there is no more", () => {
    render(
      <InfiniteScroll
        hasMore={false}
        loading={false}
        onLoadMore={vi.fn<() => void>()}
      >
        <ul aria-label="Friends" />
      </InfiniteScroll>
    );

    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByText("You have reached the end")).toBeTruthy();
  });

  it("loads the next page when the end comes into view, but does not repeat a page that added nothing", () => {
    vi.stubGlobal("IntersectionObserver", FakeObserver);

    const onLoadMore = vi.fn<() => void>();

    const { rerender } = render(
      <InfiniteScroll
        hasMore
        loading={false}
        onLoadMore={onLoadMore}
        rootMargin="0px 0px 200px 0px"
      >
        <ul aria-label="Friends" />
      </InfiniteScroll>
    );

    expect(FakeObserver.instances[0]?.options?.rootMargin).toBe(
      "0px 0px 200px 0px"
    );

    reportAll(false);

    expect(onLoadMore).not.toHaveBeenCalled();

    reportAll(true);

    expect(onLoadMore).toHaveBeenCalledOnce();

    // The page loads, fails, and adds nothing, so the end is where it was.
    rerender(
      <InfiniteScroll hasMore loading onLoadMore={onLoadMore}>
        <ul aria-label="Friends" />
      </InfiniteScroll>
    );
    rerender(
      <InfiniteScroll hasMore loading={false} onLoadMore={onLoadMore}>
        <ul aria-label="Friends" />
      </InfiniteScroll>
    );
    reportAll(true);

    expect(onLoadMore).toHaveBeenCalledOnce();

    // A later scroll that brings the end back into view tries again.
    reportAll(true);

    expect(onLoadMore).toHaveBeenCalledTimes(2);
  });
});
