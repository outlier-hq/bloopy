"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { MouseEvent } from "react";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";

export type SkipLinkProps = useRender.ComponentProps<"a">;

/*
 * Moves focus to the target, so the next Tab starts there. A `main` cannot take focus by itself,
 * so it gets `tabindex="-1"` first. A target that does not exist leaves the link to the browser.
 */
const focusTarget = (event: MouseEvent<HTMLAnchorElement>) => {
  const { hash } = event.currentTarget;

  const target =
    hash.length > 1
      ? document.querySelector<HTMLElement>(
          `#${CSS.escape(decodeURIComponent(hash.slice(1)))}`
        )
      : null;

  if (target === null) {
    return;
  }

  event.preventDefault();

  if (!target.hasAttribute("tabindex")) {
    target.setAttribute("tabindex", "-1");
  }

  // Focus scrolls the target into view.
  target.focus();
};

/**
 * "Skip to content": a link that lets keyboard users jump past the header and the navigation.
 * It is hidden until it gets focus. Put it first in the page, so it is the first Tab stop. It
 * goes to `#main`, so give your `main` element `id="main"`, or pass another `href`.
 */
export const SkipLink = definePart(
  "SkipLink",
  ({
    href = "#main",
    className,
    render,
    children,
    ...props
  }: SkipLinkProps) => {
    const { messages } = useLocale();

    return useRender({
      defaultTagName: "a",
      props: mergeProps<"a">(
        {
          children: children ?? messages.skipLink.label,
          className: cn(
            "focus-ring bg-primary text-primary-foreground chunky sr-only z-[100] rounded-xl font-semibold",
            // `not-sr-only` sets the padding to 0, so the padding comes after it.
            "focus:start-safe-offset-3 focus:top-safe-offset-3 focus:not-sr-only focus:fixed focus:px-5 focus:py-3",
            className
          ),
          href,
          onClick: focusTarget,
        },
        props
      ),
      render,
    });
  }
);
