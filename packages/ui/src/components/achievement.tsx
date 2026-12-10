"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { useState } from "react";
import type { ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";
import { Progress } from "./progress.tsx";

export type AchievementColor =
  | "grape"
  | "bubblegum"
  | "tangerine"
  | "lemon"
  | "mint"
  | "sky";

const colors: Record<AchievementColor, string> = {
  bubblegum: "bg-bubblegum text-candy-foreground",
  grape: "bg-grape text-primary-foreground",
  lemon: "bg-lemon text-candy-foreground",
  mint: "bg-mint text-candy-foreground",
  sky: "bg-sky text-candy-foreground",
  tangerine: "bg-tangerine text-candy-foreground",
};

export type AchievementBadgeProps = Omit<
  useRender.ComponentProps<"span">,
  "color"
> & {
  icon: ReactNode;
  /** The candy color of an unlocked medal. */
  color?: AchievementColor;
  unlocked?: boolean;
  size?: "md" | "lg";
};

/**
 * The medal of an achievement: a candy gumdrop with an icon. Locked medals are gray and show a
 * lock. A medal that unlocks while it is on screen pops in with a shine. A medal that was already
 * unlocked stays still, so a list of medals does not burst on each visit.
 */
export const AchievementBadge = definePart(
  "AchievementBadge",
  ({
    icon,
    color = "grape",
    unlocked = true,
    size = "md",
    className,
    render,
    ...props
  }: AchievementBadgeProps) => {
    // Remember the last state, and whether the medal unlocked since it appeared.
    const [wasUnlocked, setWasUnlocked] = useState(unlocked);
    const [justUnlocked, setJustUnlocked] = useState(false);

    if (unlocked !== wasUnlocked) {
      setWasUnlocked(unlocked);
      setJustUnlocked(unlocked);
    }

    return useRender({
      defaultTagName: "span",
      props: mergeProps<"span">(
        {
          children: (
            <>
              <span
                aria-hidden="true"
                className={cn("flex", !unlocked && "opacity-40")}
              >
                {icon}
              </span>
              {justUnlocked ? (
                <span
                  aria-hidden="true"
                  className="animate-shimmer absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-white/50 to-transparent [animation-delay:300ms] motion-reduce:hidden"
                />
              ) : null}
              {unlocked ? null : (
                <span
                  aria-hidden="true"
                  className="bg-card text-muted-foreground shadow-raised absolute end-0.5 bottom-0.5 flex size-6 items-center justify-center rounded-full [&_svg]:size-3.5"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7 10V8a5 5 0 0 1 10 0v2h.5A1.5 1.5 0 0 1 19 11.5v8a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5v-8A1.5 1.5 0 0 1 6.5 10Zm2.5 0h5V8a2.5 2.5 0 0 0-5 0Z" />
                  </svg>
                </span>
              )}
            </>
          ),
          className: cn(
            "chunky-static relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[38%]",
            size === "md"
              ? "size-16 [&_svg]:size-8"
              : "size-24 [&_svg]:size-12",
            unlocked
              ? cn(colors[color], justUnlocked && "animate-pop-in")
              : "bg-muted text-muted-foreground",
            className
          ),
        },
        props
      ),
      render,
    });
  }
);

export type AchievementProps = Omit<
  useRender.ComponentProps<"div">,
  "title" | "color"
> & {
  title: ReactNode;
  description?: ReactNode;
  icon: ReactNode;
  /** The candy color of the medal once it is unlocked. */
  color?: AchievementColor;
  unlocked?: boolean;
  /** Progress toward a locked achievement, from 0 to 1. */
  progress?: number;
};

/** An achievement row: the medal, its name, what it is for, and progress while it is locked. */
export const Achievement = definePart(
  "Achievement",
  ({
    title,
    description,
    icon,
    color,
    unlocked = false,
    progress,
    className,
    render,
    ...props
  }: AchievementProps) => {
    const { messages } = useLocale();

    return useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          children: (
            <>
              <AchievementBadge icon={icon} color={color} unlocked={unlocked} />
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p className="font-semibold">
                  {title}
                  <span className="sr-only">
                    {unlocked
                      ? messages.achievement.unlocked
                      : messages.achievement.locked}
                  </span>
                </p>
                {description === undefined ? null : (
                  <p className="text-muted-foreground text-sm font-medium">
                    {description}
                  </p>
                )}
                {!unlocked && progress !== undefined ? (
                  <Progress
                    value={Math.round(Math.min(Math.max(progress, 0), 1) * 100)}
                    tone="xp"
                    aria-label={messages.achievement.progress}
                    className="mt-1"
                  />
                ) : null}
              </div>
            </>
          ),
          className: cn("flex items-center gap-4", className),
        },
        props
      ),
      render,
    });
  }
);
