"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { useEffect, useRef } from "react";
import type { ReactNode, RefObject } from "react";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";
import { Button } from "./button.tsx";
import { Spinner } from "./spinner.tsx";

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

type Root = Element | RefObject<Element | null> | null;

/* The box to watch the end of the list in. */
const resolveRoot = (root: Root | undefined, end: HTMLElement) => {
  if (root === undefined) {
    return scrollParent(end);
  }

  return root !== null && "current" in root ? root.current : root;
};

/*
 * Calls `load` when the end of the list comes into view. A new observer reports at once. If the
 * end has not moved since the last page, that page added nothing, for example because it failed.
 * Then it waits for a scroll or a press, so a failing request does not repeat forever.
 */
const watchEnd = (
  end: HTMLElement,
  options: IntersectionObserverInit,
  lastOffset: RefObject<number | undefined>,
  load: () => void
) => {
  let first = true;

  const observer = new IntersectionObserver((entries) => {
    const visible = entries.some((entry) => entry.isIntersecting);
    const stuck = first && end.offsetTop === lastOffset.current;
    first = false;

    if (visible && !stuck) {
      lastOffset.current = end.offsetTop;
      load();
    }
  }, options);

  observer.observe(end);

  return observer;
};

export type InfiniteScrollProps = useRender.ComponentProps<"div"> & {
  /** Whether there is more to load. When it is `false`, the end message shows. */
  hasMore: boolean;
  /** Whether a page is loading. Nothing else loads until it is `false` again. */
  loading: boolean;
  /** Loads the next page. Set `loading` while it runs. */
  onLoadMore: () => void;
  /**
   * The box that scrolls. It is found on its own: the nearest ancestor that scrolls, such as a
   * `ScrollArea` or a `PullToRefresh`, or the window. Pass an element or a ref to pick another
   * one, or `null` for the window.
   */
  root?: Root;
  /**
   * How far below the box the end of the list may be when the next page starts to load, as CSS
   * margins. Load sooner on slow networks, so people rarely wait.
   */
  rootMargin?: string;
  /** The text of the button that loads the next page. */
  loadMoreLabel?: ReactNode;
  /** The text on the button, and what screen readers announce, while a page loads. */
  loadingLabel?: string;
  /** What shows at the end of the list. Pass `null` for nothing. */
  endMessage?: ReactNode;
};

/**
 * Loads the next page when people scroll near the end of a list. Wrap the list in it. A Load more
 * button below the list does the same for keyboard and screen reader users, and where the browser
 * cannot watch the scroll. While a page loads, the button shows a spinner and the list is marked
 * busy. When there is no more, an end message shows.
 */
export const InfiniteScroll = definePart(
  "InfiniteScroll",
  ({
    hasMore,
    loading,
    onLoadMore,
    root,
    rootMargin = "0px 0px 400px 0px",
    loadMoreLabel: loadMoreLabelProp,
    loadingLabel: loadingLabelProp,
    endMessage: endMessageProp,
    className,
    children,
    render,
    ...props
  }: InfiniteScrollProps) => {
    const { messages } = useLocale();
    const loadMoreLabel = loadMoreLabelProp ?? messages.infiniteScroll.loadMore;
    const loadingLabel = loadingLabelProp ?? messages.infiniteScroll.loading;

    // `null` hides the end message, so only `undefined` falls back to the words.
    const endMessage =
      endMessageProp === undefined
        ? messages.infiniteScroll.end
        : endMessageProp;

    const sentinel = useRef<HTMLDivElement>(null);
    // Where the end of the list was when the last page was asked for.
    const lastOffset = useRef<number | undefined>(undefined);

    // The latest callback, so a new function each render does not restart the observer. A ref,
    // not `useEffectEvent`, so it works on every React 19 release.
    const onLoadMoreRef = useRef(onLoadMore);

    useEffect(() => {
      onLoadMoreRef.current = onLoadMore;
    }, [onLoadMore]);

    useEffect(() => {
      const end = sentinel.current;

      const observer =
        end === null ||
        !hasMore ||
        loading ||
        typeof IntersectionObserver === "undefined"
          ? undefined
          : watchEnd(
              end,
              { root: resolveRoot(root, end), rootMargin },
              lastOffset,
              () => {
                onLoadMoreRef.current();
              }
            );

      return () => {
        observer?.disconnect();
      };
    }, [hasMore, loading, root, rootMargin]);

    return useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          "aria-busy": loading,
          children: (
            <>
              {children}
              <div
                ref={sentinel}
                className="flex min-h-16 items-center justify-center p-3"
              >
                {hasMore ? (
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={loading}
                    focusableWhenDisabled
                    onClick={() => {
                      if (sentinel.current) {
                        lastOffset.current = sentinel.current.offsetTop;
                      }

                      onLoadMore();
                    }}
                  >
                    {loading ? (
                      <>
                        <Spinner
                          size="sm"
                          label=""
                          aria-hidden="true"
                          className="text-primary-ink"
                        />
                        {loadingLabel}
                      </>
                    ) : (
                      loadMoreLabel
                    )}
                  </Button>
                ) : (
                  endMessage !== null && (
                    <p className="text-muted-foreground text-center text-sm font-semibold text-pretty">
                      {endMessage}
                    </p>
                  )
                )}
              </div>
              <div aria-live="polite" className="sr-only">
                {loading ? loadingLabel : ""}
              </div>
            </>
          ),
          className: cn("flex min-w-0 flex-col", className),
        },
        props
      ),
      render,
      state: { slot: "infinite-scroll" },
    });
  }
);
