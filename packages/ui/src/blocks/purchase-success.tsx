"use client";

import { useEffect, useId, useRef } from "react";
import type { ComponentProps, ReactNode } from "react";

import { Badge } from "../components/badge.tsx";
import { Button } from "../components/button.tsx";
import { confetti } from "../components/confetti.ts";
import {
  List,
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemStart,
  ListItemTitle,
} from "../components/list.tsx";
import { Mascot } from "../components/mascot.tsx";
import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";

export interface PurchasePerk {
  title: ReactNode;
  description?: ReactNode;
  /** An icon. The default is a check mark. */
  icon?: ReactNode;
}

export interface PurchaseSuccessProps extends Omit<
  ComponentProps<"section">,
  "title"
> {
  /** The name of what the person bought, such as a plan. It shows in a badge. */
  plan: ReactNode;
  /** What the purchase unlocked, in a short list. Keep it to three or four. */
  perks: PurchasePerk[];
  title?: ReactNode;
  description?: ReactNode;
  /** A line under the list, such as when the plan renews. */
  note?: ReactNode;
  perksLabel?: string;
  continueLabel?: ReactNode;
  /** Called when the person presses the continue button. */
  onContinue?: () => void;
}

const Check = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={3.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="size-6"
  >
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

/**
 * The screen after a purchase. Bloop cheers, confetti bursts, and a short list shows what the
 * person unlocked. One button takes them back to the app. It fills the screen and keeps clear of
 * the notch and the home indicator.
 */
export const PurchaseSuccess = ({
  plan,
  perks,
  title = "You're all set!",
  description = "Thanks for your support. Here's what you unlocked.",
  note,
  perksLabel = "Unlocked",
  continueLabel = "Start learning",
  onContinue,
  className,
  ...props
}: PurchaseSuccessProps) => {
  const titleId = useId();
  const art = useRef<HTMLDivElement>(null);
  const { play } = useFeedback();

  useEffect(() => {
    play("reward");

    const timer = window.setTimeout(() => {
      confetti({ count: 110, from: art.current, spread: 100 });
    }, 150);

    return () => {
      window.clearTimeout(timer);
    };
  }, [play]);

  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        "bg-background text-foreground flex h-dvh w-full flex-col",
        className
      )}
      {...props}
    >
      <div
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- A scroller must take focus, or Safari does not let the keyboard scroll it (axe `scrollable-region-focusable`).
        tabIndex={0}
        className="focus-ring pt-safe-offset-8 flex min-h-0 flex-1 flex-col items-center gap-6 overflow-y-auto px-5 pb-6 focus-visible:-outline-offset-4"
      >
        <div ref={art} className="animate-pop-in motion-reduce:animate-none">
          <Mascot mood="cheer" color="lemon" animated className="size-32" />
        </div>
        <div className="flex flex-col items-center gap-3 text-center">
          <Badge tone="xp" variant="solid">
            {plan}
          </Badge>
          <h1
            id={titleId}
            className="font-display text-primary-ink text-4xl leading-tight font-semibold text-balance"
          >
            {title}
          </h1>
          <p className="text-muted-foreground text-lg font-bold text-pretty">
            {description}
          </p>
        </div>
        <List aria-label={perksLabel} className="w-full">
          {perks.map((perk, index) => (
            // Perks are a fixed list from props, so the index is a stable key.
            <ListItem key={index}>
              <ListItemStart>
                <span className="bg-success-soft text-success-ink flex size-11 items-center justify-center rounded-full">
                  {perk.icon ?? <Check />}
                </span>
              </ListItemStart>
              <ListItemContent>
                <ListItemTitle>{perk.title}</ListItemTitle>
                {perk.description === undefined ? null : (
                  <ListItemDescription>{perk.description}</ListItemDescription>
                )}
              </ListItemContent>
            </ListItem>
          ))}
        </List>
        {note === undefined ? null : (
          <p className="text-muted-foreground text-center text-sm font-bold text-pretty">
            {note}
          </p>
        )}
      </div>
      <div className="border-border pb-safe-offset-4 border-t-2 px-5 pt-4">
        <Button block size="lg" onClick={onContinue}>
          {continueLabel}
        </Button>
      </div>
    </section>
  );
};
