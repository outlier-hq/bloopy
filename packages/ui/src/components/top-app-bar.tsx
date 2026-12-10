"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { useEffect, useRef } from "react";

import { cn } from "../lib/cn.ts";
import { showCutOffText } from "../lib/cut-off-text.ts";
import { definePart } from "../lib/part.tsx";

/* The nearest ancestor that scrolls, or `null` when the page itself scrolls. */
const findScroller = (element: HTMLElement) => {
  let parent = element.parentElement;

  while (parent !== null && parent !== document.body) {
    const { overflowY } = getComputedStyle(parent);

    if (overflowY === "auto" || overflowY === "scroll") {
      return parent;
    }

    parent = parent.parentElement;
  }

  return null;
};

export type TopAppBarProps = useRender.ComponentProps<"header">;

/**
 * The bar at the top of a phone screen, with a back button, a title, and actions. It sticks to the
 * top of the page or of the nearest scroll area, and keeps clear of the notch. Once content
 * scrolls under it, it sets `data-scrolled` and shows an edge.
 */
export const TopAppBar = definePart(
  "TopAppBar",
  ({ className, children, render, ...props }: TopAppBarProps) => {
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
      const bar = ref.current;
      const scroller = bar === null ? null : findScroller(bar);
      const target = scroller ?? window;

      const update = () => {
        const top = scroller === null ? window.scrollY : scroller.scrollTop;

        bar?.toggleAttribute("data-scrolled", top > 0);
      };

      update();
      target.addEventListener("scroll", update, { passive: true });

      return () => {
        target.removeEventListener("scroll", update);
      };
    }, []);

    return useRender({
      defaultTagName: "header",
      props: mergeProps<"header">(
        {
          children,
          className: cn(
            "bg-background sticky top-0 z-40 grid min-h-16 w-full grid-cols-[1fr_minmax(0,auto)_1fr] items-center gap-2 border-b-2 border-transparent px-2 pt-[env(safe-area-inset-top,0px)]",
            "ease-smooth data-scrolled:border-border transition-[border-color] duration-(--duration-release)",
            className
          ),
        },
        props
      ),
      ref,
      render,
    });
  }
);

export type TopAppBarStartProps = useRender.ComponentProps<"div">;

/** Holds the back button or a menu button, at the start of the bar. */
export const TopAppBarStart = definePart(
  "TopAppBarStart",
  ({ className, render, ...props }: TopAppBarStartProps) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          className: cn(
            "col-start-1 row-start-1 flex items-center gap-1 justify-self-start",
            className
          ),
        },
        props
      ),
      render,
    })
);

export type TopAppBarTitleProps = useRender.ComponentProps<"h1">;

/**
 * The name of the screen, in the middle of the bar. A long title ends with an ellipsis. It is an
 * `h1`. Pass `render={<h2 />}` when the page already has one.
 */
export const TopAppBarTitle = definePart(
  "TopAppBarTitle",
  ({ className, render, ...props }: TopAppBarTitleProps) =>
    useRender({
      defaultTagName: "h1",
      props: mergeProps<"h1">(
        {
          className: cn(
            "font-display col-start-2 row-start-1 min-w-0 truncate text-center text-xl leading-tight font-semibold",
            className
          ),
          onPointerEnter: showCutOffText,
        },
        props
      ),
      render,
    })
);

export type TopAppBarEndProps = useRender.ComponentProps<"div">;

/** Holds one to three actions, such as Search and Settings, at the end of the bar. */
export const TopAppBarEnd = definePart(
  "TopAppBarEnd",
  ({ className, render, ...props }: TopAppBarEndProps) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          className: cn(
            "col-start-3 row-start-1 flex items-center gap-1 justify-self-end",
            className
          ),
        },
        props
      ),
      render,
    })
);
