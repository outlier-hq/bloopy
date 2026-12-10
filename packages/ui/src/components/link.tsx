"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";

const tones = {
  primary: "text-primary-ink decoration-primary/40 hover:decoration-primary",
  neutral:
    "text-muted-foreground decoration-muted-foreground/40 hover:decoration-muted-foreground",
  success: "text-success-ink decoration-success/50 hover:decoration-success",
  warning: "text-warning-ink decoration-warning/60 hover:decoration-warning",
  info: "text-info-ink decoration-info/50 hover:decoration-info",
  destructive:
    "text-destructive-ink decoration-destructive/40 hover:decoration-destructive",
} as const;

export type LinkTone = keyof typeof tones;

/**
 * The look of a Bloopy link, for a link that cannot use `Link`, such as one inside a component
 * that renders its own `a`. `Prose` gives the links in Markdown the same look.
 */
export const linkStyles = ({
  tone = "primary",
  visited = false,
}: { tone?: LinkTone; visited?: boolean } = {}) =>
  cn(
    "focus-ring rounded-md font-semibold underline decoration-2 underline-offset-3 hover:decoration-3",
    "ease-smooth transition-[text-decoration-color,text-decoration-thickness] duration-(--duration-exit)",
    tones[tone],
    visited && "visited:text-bubblegum-ink visited:decoration-bubblegum/50"
  );

export type LinkProps = useRender.ComponentProps<"a"> & {
  /** The color of the text and the underline. */
  tone?: LinkTone;
  /**
   * Opens the link in a new tab, with `rel="noopener noreferrer"`. It adds an arrow icon, and
   * tells screen readers that the link opens a new tab, in the language of the `LocaleProvider`.
   */
  external?: boolean;
  /** Shows links that people already opened in another color, for long lists of links. */
  visited?: boolean;
  /** What screen readers hear after an external link. The default is "(opens in a new tab)". */
  newTabLabel?: string;
};

/**
 * A link inside text, such as "Forgot password?". It is always underlined, and the underline
 * gets thicker on hover. It renders an `a`. Pass `render={<NextLink href="/x" />}` to use your
 * router's link.
 */
export const Link = definePart(
  "Link",
  ({
    tone = "primary",
    external = false,
    visited = false,
    newTabLabel,
    className,
    render,
    children,
    ...props
  }: LinkProps) => {
    const { messages } = useLocale();

    return useRender({
      defaultTagName: "a",
      props: mergeProps<"a">(
        {
          className: cn(linkStyles({ tone, visited }), className),
          ...(external
            ? { rel: "noopener noreferrer", target: "_blank" }
            : undefined),
        },
        props,
        {
          children: external ? (
            <>
              {children}
              <svg
                viewBox="0 0 16 16"
                aria-hidden="true"
                className="ms-0.5 inline size-[0.8em] align-[-0.05em] rtl:-scale-x-100"
              >
                <path
                  d="M6 3.5h6.5V10M12.25 3.75 3.5 12.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.25}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {/* The space is inside, so it does not show before punctuation after the link. */}
              <span className="sr-only">
                {" "}
                {newTabLabel ?? messages.link.newTab}
              </span>
            </>
          ) : (
            children
          ),
        }
      ),
      render,
    });
  }
);
