"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";

import { cn } from "../lib/cn.ts";
import { definePart } from "../lib/part.tsx";

const headingSizes = {
  sm: "text-lg",
  md: "text-xl",
  lg: "text-2xl sm:text-3xl",
  xl: "text-4xl sm:text-5xl",
  "2xl": "text-5xl sm:text-6xl",
} as const;

export type HeadingSize = keyof typeof headingSizes;

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

/* The size each level gets when `size` is left out. */
const levelSizes: Record<HeadingLevel, HeadingSize> = {
  1: "xl",
  2: "lg",
  3: "md",
  4: "sm",
  5: "sm",
  6: "sm",
};

export type HeadingProps = useRender.ComponentProps<"h2"> & {
  /**
   * The heading level, from 1 to 6. It sets the element (`h1` to `h6`), which screen readers use
   * to list the page's outline. It does not set the size.
   */
  level?: HeadingLevel;
  /** How big the heading looks. Each level has a default, so most headings leave it out. */
  size?: HeadingSize;
};

/**
 * A title in the round display font (Fredoka). `level` picks the element and `size` picks the
 * look, so a section title can be an `h2` that looks small, or an `h1` that looks huge.
 */
export const Heading = definePart(
  "Heading",
  ({ level = 2, size, className, render, ...props }: HeadingProps) =>
    useRender({
      defaultTagName: `h${level}`,
      props: mergeProps<"h2">(
        {
          className: cn(
            "font-display leading-tight font-semibold text-balance",
            headingSizes[size ?? levelSizes[level]],
            className
          ),
        },
        props
      ),
      render,
    })
);

const textSizes = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
} as const;

export type TextSize = keyof typeof textSizes;

const textTones = {
  neutral: "text-muted-foreground",
  primary: "text-primary-ink",
  success: "text-success-ink",
  warning: "text-warning-ink",
  info: "text-info-ink",
  destructive: "text-destructive-ink",
  xp: "text-xp-ink",
  streak: "text-streak-ink",
} as const;

export type TextTone = keyof typeof textTones;

export type TextProps = useRender.ComponentProps<"p"> & {
  size?: TextSize;
  /**
   * The color of the text. Leave it out to take the color around it. `neutral` is the quiet gray
   * for secondary text. The other tones use their `-ink` color, which has 4.5:1 on the page and on
   * its soft tint.
   */
  tone?: TextTone;
};

/**
 * Body text in Nunito, semibold, with lines that do not end on one lonely word. It is a `p`.
 * Pass `render={<span />}` for text inside a line.
 */
export const Text = definePart(
  "Text",
  ({ size = "md", tone, className, render, ...props }: TextProps) =>
    useRender({
      defaultTagName: "p",
      props: mergeProps<"p">(
        {
          className: cn(
            "leading-relaxed font-medium text-pretty",
            textSizes[size],
            tone !== undefined && textTones[tone],
            className
          ),
        },
        props
      ),
      render,
    })
);

/*
 * Prose styles the plain elements of HTML that comes from Markdown or a CMS. Each rule starts with
 * `:where(&)`, so it adds no specificity: a class on an element inside always wins. A `pre` with
 * a `data-slot`, such as the one inside `CodeBlock`, keeps its own look.
 */
const proseStyles = cn(
  "text-base leading-relaxed font-medium text-pretty",
  // Space between blocks. The first and the last block sit flush with the box.
  "[:where(&)>:first-child]:mt-0 [:where(&)>:last-child]:mb-0",
  "[:where(&)_:is(p,ul,ol,blockquote,pre,table,figure,img,video)]:my-5",

  // Headings: the display font, a little tighter, with more space above than below.
  "[:where(&)_:is(h1,h2,h3,h4,h5,h6)]:font-display [:where(&)_:is(h1,h2,h3,h4,h5,h6)]:scroll-mt-6 [:where(&)_:is(h1,h2,h3,h4,h5,h6)]:leading-tight [:where(&)_:is(h1,h2,h3,h4,h5,h6)]:font-semibold [:where(&)_:is(h1,h2,h3,h4,h5,h6)]:text-balance",
  "[:where(&)_h1]:mt-10 [:where(&)_h1]:mb-5 [:where(&)_h1]:text-4xl",
  "[:where(&)_h2]:mt-10 [:where(&)_h2]:mb-4 [:where(&)_h2]:text-2xl sm:[:where(&)_h2]:text-3xl",
  "[:where(&)_h3]:mt-8 [:where(&)_h3]:mb-3 [:where(&)_h3]:text-xl",
  "[:where(&)_:is(h4,h5,h6)]:mt-6 [:where(&)_:is(h4,h5,h6)]:mb-2 [:where(&)_:is(h4,h5,h6)]:text-lg",

  // Inline text. Links look like `Link`.
  "[:where(&)_:is(strong,b)]:font-semibold",
  "[:where(&)_a]:text-primary-ink [:where(&)_a]:focus-ring [:where(&)_a]:decoration-primary/40 [:where(&)_a]:hover:decoration-primary [:where(&)_a]:ease-smooth [:where(&)_a]:rounded-md [:where(&)_a]:font-semibold [:where(&)_a]:underline [:where(&)_a]:decoration-2 [:where(&)_a]:underline-offset-3 [:where(&)_a]:transition-[text-decoration-color,text-decoration-thickness] [:where(&)_a]:duration-(--duration-exit) [:where(&)_a]:hover:decoration-3",
  "[:where(&)_:not(pre)>code]:bg-muted [:where(&)_:not(pre)>code]:text-foreground [:where(&)_:not(pre)>code]:rounded-md [:where(&)_:not(pre)>code]:px-1.5 [:where(&)_:not(pre)>code]:py-0.5 [:where(&)_:not(pre)>code]:font-mono [:where(&)_:not(pre)>code]:text-[0.875em] [:where(&)_:not(pre)>code]:font-medium",
  "[:where(&)_mark]:bg-xp-soft [:where(&)_mark]:text-xp-ink [:where(&)_mark]:rounded-md [:where(&)_mark]:px-1",

  // Lists, with candy markers.
  "[:where(&)_ol]:list-decimal [:where(&)_ol]:ps-6 [:where(&)_ul]:list-disc [:where(&)_ul]:ps-6",
  "[:where(&)_:is(ul,ol)_:is(ul,ol)]:my-2 [:where(&)_li]:my-1.5 [:where(&)_li]:ps-1",
  "[:where(&)_li]:marker:text-primary [:where(&)_ol>li]:marker:text-primary-ink [:where(&)_ol>li]:marker:font-semibold",

  // A quote: a soft tint with a thick bar at the start.
  "[:where(&)_blockquote]:border-primary [:where(&)_blockquote]:bg-primary-soft [:where(&)_blockquote]:text-primary-ink [:where(&)_blockquote]:rounded-e-xl [:where(&)_blockquote]:border-s-4 [:where(&)_blockquote]:px-5 [:where(&)_blockquote]:py-4 [:where(&)_blockquote]:font-semibold",
  "[:where(&)_blockquote>:first-child]:mt-0 [:where(&)_blockquote>:last-child]:mb-0",

  // A code block that looks like `CodeBlock`, without highlighting. Code reads left to right.
  "[:where(&)_pre:not([data-slot])]:chunky-static [:where(&)_pre:not([data-slot])]:border-border [:where(&)_pre:not([data-slot])]:bg-card [:where(&)_pre:not([data-slot])]:text-card-foreground [:where(&)_pre:not([data-slot])]:overflow-x-auto [:where(&)_pre:not([data-slot])]:rounded-2xl [:where(&)_pre:not([data-slot])]:border-2 [:where(&)_pre:not([data-slot])]:p-4 [:where(&)_pre:not([data-slot])]:text-start [:where(&)_pre:not([data-slot])]:font-mono [:where(&)_pre:not([data-slot])]:text-sm [:where(&)_pre:not([data-slot])]:leading-relaxed [:where(&)_pre:not([data-slot])]:[direction:ltr]",

  // A table in a raised card that scrolls sideways on a phone, as `Table` does.
  "[:where(&)_table]:chunky-static [:where(&)_table]:border-border [:where(&)_table]:bg-card [:where(&)_table]:block [:where(&)_table]:w-max [:where(&)_table]:max-w-full [:where(&)_table]:border-separate [:where(&)_table]:border-spacing-0 [:where(&)_table]:overflow-x-auto [:where(&)_table]:rounded-xl [:where(&)_table]:border-2 [:where(&)_table]:tabular-nums",
  "[:where(&)_th]:bg-muted [:where(&)_th]:text-muted-foreground [:where(&)_th]:px-4 [:where(&)_th]:py-3 [:where(&)_th]:text-start [:where(&)_th]:align-middle [:where(&)_th]:text-sm [:where(&)_th]:font-semibold",
  "[:where(&)_td]:border-border [:where(&)_tbody:first-child>tr:first-child>td]:border-t-0 [:where(&)_td]:border-t-2 [:where(&)_td]:px-4 [:where(&)_td]:py-3 [:where(&)_td]:align-middle",

  // Pictures and video in a rounded frame.
  "[:where(&)_:is(img,video)]:border-border [:where(&)_:is(img,video)]:h-auto [:where(&)_:is(img,video)]:max-w-full [:where(&)_:is(img,video)]:rounded-xl [:where(&)_:is(img,video)]:border-2",
  "[:where(&)_figcaption]:text-muted-foreground [:where(&)_figcaption]:mt-2 [:where(&)_figcaption]:text-center [:where(&)_figcaption]:text-sm",

  // A thick, round line, as `Separator` draws.
  "[:where(&)_hr]:bg-border [:where(&)_hr]:my-10 [:where(&)_hr]:h-0.5 [:where(&)_hr]:rounded-full [:where(&)_hr]:border-0"
);

export type ProseProps = useRender.ComponentProps<"div">;

/**
 * Styles HTML that you do not write by hand, such as a rendered Markdown lesson or a help article
 * from a CMS: headings, paragraphs, lists, links, inline code, code blocks, quotes, tables,
 * pictures, and lines. It is a `div`. Pass `render={<article />}` for a whole article.
 */
export const Prose = definePart(
  "Prose",
  ({ className, render, ...props }: ProseProps) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        { className: cn(proseStyles, "min-w-0", className) },
        props
      ),
      render,
    })
);
