"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { Children, useMemo } from "react";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";
import { AvatarSizeContext, avatarSizes } from "./avatar.tsx";
import type { AvatarSize } from "./avatar.tsx";

/* How far each avatar tucks under the one before it. `-ms-` mirrors right to left. */
const overlaps: Record<AvatarSize, string> = {
  lg: "[&>*:not(:first-child)]:-ms-4",
  md: "[&>*:not(:first-child)]:-ms-3",
  sm: "[&>*:not(:first-child)]:-ms-2",
  xl: "[&>*:not(:first-child)]:-ms-6",
};

/* A smaller font for a count of four or more characters, such as "+1.2K", so it stays inside the circle. */
const longCounts: Record<AvatarSize, string> = {
  lg: "text-sm",
  md: "text-[0.625rem]",
  sm: "text-[0.5rem]",
  xl: "text-xl",
};

export type AvatarGroupProps = Omit<
  useRender.ComponentProps<"div">,
  "aria-label"
> & {
  /**
   * Required. One sentence that screen readers read for the whole group, such as "3 friends are
   * learning this". They do not read each name.
   */
  label: string;
  /** The most avatars to show. The rest become a "+N" count. Shows every avatar by default. */
  max?: number;
  /**
   * How many people there are in all, when you pass only some of their avatars. The "+N" count
   * shows the people that have no avatar on screen.
   */
  total?: number;
  /** The size of every avatar in the group and of the count. */
  size?: AvatarSize;
};

/**
 * A stack of overlapping `Avatar`s, such as the friends who learn the same course. Each avatar
 * has a ring in the surface color. Pass `max` to show a "+N" count for the rest. Set
 * `--avatar-ring` to the color of the surface behind the group, for example
 * `[--avatar-ring:var(--background)]`.
 */
export const AvatarGroup = definePart(
  "AvatarGroup",
  ({
    label,
    max,
    total,
    size = "md",
    className,
    children,
    render,
    ...props
  }: AvatarGroupProps) => {
    // oxlint-disable-next-line react/no-react-children -- The group counts its avatars to show "+N" for the rest.
    const avatars = Children.toArray(children);

    const shown =
      max === undefined ? avatars : avatars.slice(0, Math.max(1, max));

    const { locale } = useLocale();

    /* "+1204" would spill out of the circle, so large counts read "+1.2K". */
    const compact = useMemo(
      () =>
        new Intl.NumberFormat(locale, {
          maximumFractionDigits: 1,
          notation: "compact",
        }),
      [locale]
    );

    const rest = Math.max(0, (total ?? avatars.length) - shown.length);
    const count = `+${compact.format(rest)}`;

    const element = useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          "aria-label": label,
          children: (
            <>
              {shown}
              {rest > 0 ? (
                <span
                  // Keeps the plus before the number in a right-to-left layout.
                  dir="ltr"
                  className={cn(
                    "bg-muted text-muted-foreground font-display inline-flex shrink-0 items-center justify-center rounded-full border-[color:var(--avatar-ring,var(--card))] font-semibold tabular-nums",
                    avatarSizes[size],
                    count.length > 3 && longCounts[size]
                  )}
                >
                  {count}
                </span>
              ) : null}
            </>
          ),
          className: cn("flex items-center", overlaps[size], className),
          // An `img` element cannot hold the avatars. The role makes them one image with one name.
          role: "img",
        },
        props
      ),
      render,
    });

    return <AvatarSizeContext value={size}>{element}</AvatarSizeContext>;
  }
);
