"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent, RefObject } from "react";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./collapsible.tsx";

/** One heading in the table of contents. */
export interface TableOfContentsItem {
  /** The `id` of the heading on the page. The link goes to `#id`. */
  id: string;
  /** The text of the link, usually the text of the heading. */
  title: string;
  /** The heading level, such as 2 for an `h2`. A higher level nests under the one before it. */
  level: number;
}

interface Node {
  item: TableOfContentsItem;
  children: Node[];
}

/* Turns the flat list of headings into a tree: each heading holds the deeper ones after it. */
const nest = (items: readonly TableOfContentsItem[]) => {
  const roots: Node[] = [];
  const stack: Node[] = [];

  for (const item of items) {
    const node: Node = { children: [], item };

    while ((stack.at(-1)?.item.level ?? 0) >= item.level) {
      stack.pop();
    }

    (stack.at(-1)?.children ?? roots).push(node);
    stack.push(node);
  }

  return roots;
};

/*
 * The nearest ancestor that scrolls up and down, or `null` for the window. A box that could
 * scroll but has room for all its content does not count, because the window scrolls instead.
 */
const scrollParent = (element: HTMLElement) => {
  for (
    let parent = element.parentElement;
    parent !== null;
    parent = parent.parentElement
  ) {
    const { overflowY } = window.getComputedStyle(parent);

    if (
      /auto|scroll|overlay/u.test(overflowY) &&
      parent.scrollHeight > parent.clientHeight
    ) {
      return parent;
    }
  }

  return null;
};

/*
 * A heading is the current section once its top passes this line, measured from the top of the
 * box that scrolls (the window, or a scroll area) as a share of its height.
 */
const spyLine = 0.4;

/** How long a jump may scroll before the scroll spy takes over again, in milliseconds. */
const jumpTimeout = 1000;

/* Finds a heading by its id. An id may hold any character, so it is not put in a selector. */
// oxlint-disable-next-line unicorn/prefer-query-selector -- A selector would need the id escaped.
const byId = (id: string) => document.getElementById(id);

/*
 * Watches the headings with an IntersectionObserver. The observer fires when a heading crosses the
 * spy line, and the current section is the last heading above it. Before the first heading, the
 * first one is current.
 */
const spy = (
  first: HTMLElement,
  headings: HTMLElement[],
  onChange: (id: string) => void
) => {
  // The headings scroll in the window, or in a box such as a `ScrollArea` or an app's main pane.
  const root = scrollParent(first);

  const update = () => {
    const line =
      root === null
        ? window.innerHeight * spyLine
        : root.getBoundingClientRect().top + root.clientHeight * spyLine;

    const passed = headings.filter(
      (heading) => heading.getBoundingClientRect().top <= line
    );

    onChange((passed.at(-1) ?? first).id);
  };

  const observer = new IntersectionObserver(update, {
    root,
    rootMargin: `0px 0px -${(1 - spyLine) * 100}% 0px`,
  });

  for (const heading of headings) {
    observer.observe(heading);
  }

  /*
   * Short sections at the very end may never cross the spy line, because the page cannot scroll
   * far enough. At the bottom of the scroll, the last heading is current.
   */
  const scroller =
    root ?? document.scrollingElement ?? document.documentElement;

  const target: HTMLElement | Window = root ?? window;
  let frame = 0;

  const onScroll = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const atEnd =
        scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;

      const last = headings.at(-1);

      if (atEnd && last !== undefined && scroller.scrollTop > 0) {
        onChange(last.id);
      } else {
        update();
      }
    });
  };

  target.addEventListener("scroll", onScroll, { passive: true });

  return {
    disconnect: () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      target.removeEventListener("scroll", onScroll);
    },
  };
};

/* The section people are reading, and a way to mark the one they jump to. */
const useScrollSpy = (ids: readonly string[]) => {
  const [active, setActive] = useState<string | undefined>(undefined);
  // While a click scrolls to a heading, the spy waits, so the link people picked stays current.
  const jumping = useRef(false);
  const key = ids.join(" ");

  useEffect(() => {
    const headings = key.split(" ").flatMap((id) => byId(id) ?? []);
    const [first] = headings;

    const observer =
      first === undefined || typeof IntersectionObserver === "undefined"
        ? undefined
        : spy(first, headings, (id) => {
            if (!jumping.current) {
              setActive(id);
            }
          });

    return () => {
      observer?.disconnect();
    };
  }, [key]);

  const jump = (id: string) => {
    setActive(id);
    jumping.current = true;

    let timer = 0;

    const done = () => {
      jumping.current = false;
      window.clearTimeout(timer);
      window.removeEventListener("scrollend", done, true);
    };

    timer = window.setTimeout(done, jumpTimeout);
    window.addEventListener("scrollend", done, { capture: true, once: true });
  };

  return { active, jump };
};

/* Scrolls to a heading, smoothly unless people asked for reduced motion, and moves focus to it. */
const scrollToHeading = (heading: HTMLElement) => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  heading.scrollIntoView({
    behavior: reduce ? "auto" : "smooth",
    block: "start",
  });
  window.history.pushState(null, "", `#${heading.id}`);

  // Focus moves to the heading, as it does when a link goes to an id, so Tab goes on from there.
  if (!heading.hasAttribute("tabindex")) {
    heading.setAttribute("tabindex", "-1");
    heading.addEventListener(
      "blur",
      () => {
        heading.removeAttribute("tabindex");
      },
      { once: true }
    );
  }

  heading.focus({ preventScroll: true });
};

/* Each level steps in, so nested headings read as nested. */
const indents = ["ps-4", "ps-7", "ps-10", "ps-13", "ps-16", "ps-19"];

interface TocListProps {
  nodes: Node[];
  depth: number;
  active: string | undefined;
  onPick: (event: MouseEvent<HTMLAnchorElement>, id: string) => void;
}

const TocList = ({ nodes, depth, active, onPick }: TocListProps) => (
  <ul
    className={cn(
      "flex min-w-0 flex-col",
      depth === 0 && "border-border border-s-2"
    )}
  >
    {nodes.map(({ item, children }) => (
      <li key={item.id} className="flex min-w-0 flex-col">
        <a
          href={`#${item.id}`}
          aria-current={item.id === active ? "location" : undefined}
          onClick={(event) => {
            onPick(event, item.id);
          }}
          className={cn(
            "focus-ring relative flex min-h-9 min-w-0 items-center rounded-e-md py-1.5 pe-2 text-sm font-semibold text-pretty select-none [-webkit-tap-highlight-color:transparent] focus-visible:outline-offset-0 pointer-coarse:min-h-11",
            "text-muted-foreground hover:text-foreground ease-spring transition-[color] duration-(--duration-release)",
            // The current section: ink text and a round candy bar on the line.
            "before:bg-primary before:absolute before:inset-y-1.5 before:-start-[3px] before:w-1 before:scale-y-0 before:rounded-full before:opacity-0",
            "before:ease-spring before:transition-[scale,opacity] before:duration-(--duration-release)",
            "aria-[current=location]:text-primary-ink aria-[current=location]:before:scale-y-100 aria-[current=location]:before:opacity-100",
            indents[Math.min(depth, indents.length - 1)]
          )}
        >
          {item.title}
        </a>
        {children.length > 0 && (
          <TocList
            nodes={children}
            depth={depth + 1}
            active={active}
            onPick={onPick}
          />
        )}
      </li>
    ))}
  </ul>
);

export type TableOfContentsVariant = "list" | "collapsible" | "responsive";

export type TableOfContentsProps = Omit<
  useRender.ComponentProps<"nav">,
  "children"
> & {
  /** The headings to link to, in the order of the page. Read them from the page with `useHeadings`. */
  items: readonly TableOfContentsItem[];
  /** The name of the landmark and the title above the links. */
  label?: string;
  /**
   * `list` shows the links, for a docs sidebar. `collapsible` hides them behind an "On this page"
   * button, for a phone. `responsive` is `collapsible` on small screens and `list` from the `lg`
   * breakpoint up.
   */
  variant?: TableOfContentsVariant;
};

/**
 * The links to the headings of a long page, with the section people are reading marked. Long
 * pages, such as docs or a lesson guide, show it in a sidebar on a desktop and as a collapsed "On
 * this page" on a phone. A click scrolls to the heading, smoothly unless people ask for reduced
 * motion.
 */
export const TableOfContents = definePart(
  "TableOfContents",
  ({
    items,
    label: labelProp,
    variant = "responsive",
    className,
    render,
    ...props
  }: TableOfContentsProps) => {
    const { messages } = useLocale();
    const label = labelProp ?? messages.tableOfContents.label;
    const { active, jump } = useScrollSpy(items.map((item) => item.id));
    const [open, setOpen] = useState(false);
    const nodes = nest(items);

    const pick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
      const heading = byId(id);

      if (
        heading === null ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
      ) {
        return;
      }

      event.preventDefault();
      jump(id);
      setOpen(false);
      scrollToHeading(heading);
    };

    const current = items.find((item) => item.id === active)?.title;

    return useRender({
      defaultTagName: "nav",
      props: mergeProps<"nav">(
        {
          "aria-label": label,
          children: (
            <>
              {variant === "list" ? null : (
                <Collapsible
                  open={open}
                  onOpenChange={setOpen}
                  className={cn(variant === "responsive" && "lg:hidden")}
                >
                  <CollapsibleTrigger
                    variant="secondary"
                    size="md"
                    className="w-full justify-between gap-3 px-4"
                  >
                    <span className="flex min-w-0 flex-1 items-baseline gap-2">
                      <span className="shrink-0">{label}</span>
                      {current !== undefined && (
                        <span
                          aria-hidden="true"
                          className="text-muted-foreground min-w-0 truncate text-sm font-semibold"
                        >
                          {current}
                        </span>
                      )}
                    </span>
                  </CollapsibleTrigger>
                  <CollapsiblePanel>
                    <TocList
                      nodes={nodes}
                      depth={0}
                      active={active}
                      onPick={pick}
                    />
                  </CollapsiblePanel>
                </Collapsible>
              )}
              {variant === "collapsible" ? null : (
                <div
                  className={cn(
                    "flex flex-col gap-3",
                    variant === "responsive" && "max-lg:hidden"
                  )}
                >
                  <p
                    aria-hidden="true"
                    className="font-display text-sm font-semibold"
                  >
                    {label}
                  </p>
                  <TocList
                    nodes={nodes}
                    depth={0}
                    active={active}
                    onPick={pick}
                  />
                </div>
              )}
            </>
          ),
          className: cn("min-w-0", className),
        },
        props
      ),
      render,
      state: { slot: "table-of-contents" },
    });
  }
);

export interface UseHeadingsOptions {
  /** Which headings to read. */
  selector?: string;
}

const sameItems = (
  a: readonly TableOfContentsItem[],
  b: readonly TableOfContentsItem[]
) =>
  a.length === b.length &&
  a.every(
    (item, index) =>
      item.id === b[index]?.id &&
      item.title === b[index]?.title &&
      item.level === b[index]?.level
  );

/**
 * Reads the headings in a container, such as rendered Markdown, as items for a `TableOfContents`.
 * It skips headings without an `id`, and reads them again when the content changes.
 */
export const useHeadings = (
  container: RefObject<HTMLElement | null>,
  { selector = "h2, h3" }: UseHeadingsOptions = {}
) => {
  const [items, setItems] = useState<TableOfContentsItem[]>([]);

  useEffect(() => {
    const element = container.current;

    const read = (content: HTMLElement) => {
      const next = [...content.querySelectorAll<HTMLElement>(selector)].flatMap(
        (heading) =>
          heading.id === ""
            ? []
            : [
                {
                  id: heading.id,
                  level:
                    Number(heading.getAttribute("aria-level")) ||
                    Number(heading.tagName.slice(1)) ||
                    2,
                  title: heading.textContent.trim(),
                },
              ]
      );

      setItems((previous) => (sameItems(previous, next) ? previous : next));
    };

    const observer = element
      ? new MutationObserver(() => {
          read(element);
        })
      : undefined;

    if (element) {
      read(element);
      observer?.observe(element, {
        attributeFilter: ["id"],
        characterData: true,
        childList: true,
        subtree: true,
      });
    }

    return () => {
      observer?.disconnect();
    };
  }, [container, selector]);

  return items;
};
