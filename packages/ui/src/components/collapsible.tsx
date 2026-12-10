"use client";

import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import { mergeProps } from "@base-ui/react/merge-props";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import type { FeedbackCue } from "../lib/feedback.tsx";
import { definePart } from "../lib/part.tsx";
import { usePress } from "../lib/use-press.ts";
import { buttonStyles } from "./button.tsx";
import type { ButtonStyleOptions } from "./button.tsx";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

export type CollapsibleProps = WithClassName<
  ComponentProps<typeof BaseCollapsible.Root>
>;

/**
 * One section that opens and closes, such as "Show more" under a tip. For a set of sections where
 * people open one at a time, use `Accordion`.
 */
export const Collapsible = definePart(
  "Collapsible",
  ({ className, ...props }: CollapsibleProps) => (
    <BaseCollapsible.Root
      className={cn("flex flex-col items-start", className)}
      {...props}
    />
  )
);

export type CollapsibleTriggerProps = WithClassName<
  ComponentProps<typeof BaseCollapsible.Trigger>
> &
  Pick<ButtonStyleOptions, "variant" | "size"> & {
    /** The feedback cue to play on press. Pass `false` for none. */
    cue?: FeedbackCue | false;
  };

const Chevron = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="m6 9.5 6 6 6-6"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * The button that opens and closes the panel. It is a chunky `soft` button that shrinks a
 * little when pressed, with a chevron that flips when the panel opens.
 */
export const CollapsibleTrigger = definePart(
  "CollapsibleTrigger",
  ({
    className,
    children,
    variant = "soft",
    size = "sm",
    cue,
    ...props
  }: CollapsibleTriggerProps) => {
    const pressProps = usePress(cue);

    return (
      <BaseCollapsible.Trigger
        className={cn(
          "group/trigger",
          buttonStyles({ size, variant }),
          className
        )}
        {...mergeProps(pressProps, props)}
      >
        {children}
        <span
          aria-hidden="true"
          className="ease-spring flex transition-[rotate] duration-(--duration-release) group-data-panel-open/trigger:rotate-180"
        >
          <Chevron />
        </span>
      </BaseCollapsible.Trigger>
    );
  }
);

export type CollapsiblePanelProps = WithClassName<
  ComponentProps<typeof BaseCollapsible.Panel>
>;

/**
 * The content that opens and closes. Its height animates, and with reduced motion it opens at
 * once. `className` styles the box inside the panel.
 */
export const CollapsiblePanel = definePart(
  "CollapsiblePanel",
  ({ className, children, ...props }: CollapsiblePanelProps) => (
    <BaseCollapsible.Panel
      className={cn(
        "h-(--collapsible-panel-height) w-full overflow-hidden",
        // The height changes the layout, so reduced motion opens and closes it at once.
        "ease-spring transition-[height] duration-(--duration-popup) motion-reduce:transition-none",
        "data-ending-style:h-0 data-ending-style:duration-(--duration-popup-exit) data-starting-style:h-0"
      )}
      {...props}
    >
      <div className={cn("flex flex-col gap-3 pt-3", className)}>
        {children}
      </div>
    </BaseCollapsible.Panel>
  )
);
