"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";
import { Avatar } from "./avatar.tsx";
import {
  List,
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemEnd,
  ListItemStart,
  ListItemTitle,
} from "./list.tsx";
import type { ListItemProps, ListProps } from "./list.tsx";
import { NumberTicker } from "./number-ticker.tsx";

export type LeaderboardProps = Omit<ListProps, "render">;

/**
 * The gamified table: people ranked by XP, as an ordered list. Fill it with `LeaderboardItem`s,
 * and mark the promotion and demotion zones with `LeaderboardZone`. Give it a name with
 * `aria-label`, such as "Ruby league".
 */
export const Leaderboard = definePart(
  "Leaderboard",
  ({ children, ...props }: LeaderboardProps) => (
    // The order means something, so it is an `ol`.
    <List asChild {...props}>
      <ol>{children}</ol>
    </List>
  )
);

/* The top three get a candy medal, from first to third. */
const medals = [
  "bg-lemon text-candy-foreground",
  "bg-sky text-candy-foreground",
  "bg-tangerine text-candy-foreground",
] as const;

export type LeaderboardItemProps = Omit<ListItemProps, "children"> & {
  /** The person's place, from 1. The top three get a medal. */
  rank: number;
  /** The person's name. It also picks the avatar's color. */
  name: string;
  /** Their XP. When it changes, the number counts to it. */
  xp: number;
  /** The avatar picture. Without it, the avatar shows initials. */
  src?: string;
  /** Marks the person who is looking at the leaderboard. Their row stands out. */
  current?: boolean;
  /** A second line under the name, such as "12 day streak". */
  description?: ReactNode;
  /** The word after the number. It comes from the `LocaleProvider` by default. */
  unit?: string;
  /** Formats the XP, for example `"de-DE"`. The default is the `LocaleProvider`'s, then the browser's. */
  locale?: string;
};

/**
 * One row: the rank, the avatar, the name, and the XP. The current person's row has a grape tint
 * and `aria-current`.
 */
export const LeaderboardItem = definePart(
  "LeaderboardItem",
  ({
    rank,
    name,
    xp,
    src,
    current = false,
    description,
    unit,
    locale,
    className,
    ...props
  }: LeaderboardItemProps) => {
    const { messages } = useLocale();
    const medal = medals.at(rank - 1);

    return (
      <ListItem
        aria-current={current ? "true" : undefined}
        data-current={current ? "" : undefined}
        className={cn(
          "gap-3 ps-3",
          current &&
            "bg-primary-soft group-data-[variant=separate]/list:border-primary-edge/40 group-data-[variant=separate]/list:bg-primary-soft",
          className
        )}
        {...props}
      >
        <span
          className={cn(
            "font-display flex w-8 shrink-0 items-center justify-center text-lg font-semibold tabular-nums",
            medal === undefined
              ? "text-muted-foreground"
              : cn("chunky-static size-8 rounded-full text-base", medal)
          )}
        >
          {rank}
        </span>
        <ListItemStart>
          {/* The name shows next to it, so screen readers skip the avatar. */}
          <Avatar name={name} src={src} aria-hidden="true" />
        </ListItemStart>
        <ListItemContent>
          <ListItemTitle className={cn(current && "text-primary-ink")}>
            {name}
          </ListItemTitle>
          {description === undefined ? null : (
            <ListItemDescription>{description}</ListItemDescription>
          )}
        </ListItemContent>
        <ListItemEnd className="gap-1">
          <NumberTicker
            value={xp}
            locale={locale}
            cue={false}
            className="text-foreground text-base font-semibold"
          />
          <span>{unit ?? messages.leaderboard.unit}</span>
        </ListItemEnd>
      </ListItem>
    );
  }
);

export type LeaderboardZoneTone = "promotion" | "demotion";

const zones: Record<LeaderboardZoneTone, { className: string; arrow: string }> =
  {
    demotion: {
      arrow: "M12 5v14m-6-6 6 6 6-6",
      className: "text-destructive-ink bg-destructive-soft",
    },
    promotion: {
      arrow: "M12 19V5m-6 6 6-6 6 6",
      className: "text-success-ink bg-success-soft",
    },
  };

export type LeaderboardZoneProps = useRender.ComponentProps<"li"> & {
  /** `promotion` sits under the people who move up. `demotion` sits above the people who move down. */
  tone: LeaderboardZoneTone;
};

/**
 * A labeled divider between rows, such as "Promotion zone". It is a plain list item, because
 * an ordered list may only own list items, so screen readers read its label in place.
 */
export const LeaderboardZone = definePart(
  "LeaderboardZone",
  ({ tone, className, children, render, ...props }: LeaderboardZoneProps) => {
    const zone = zones[tone];

    return useRender({
      defaultTagName: "li",
      props: mergeProps<"li">(
        {
          children: (
            <>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="size-4 shrink-0"
              >
                <path d={zone.arrow} />
              </svg>
              <span>{children}</span>
            </>
          ),
          className: cn(
            "flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold",
            "group-data-[variant=separate]/list:rounded-full",
            zone.className,
            className
          ),
        },
        props
      ),
      render,
      // Sets `data-tone`.
      state: { tone },
    });
  }
);
