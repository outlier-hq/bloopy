"use client";

import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { mergeProps } from "@base-ui/react/merge-props";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import type { FeedbackCue } from "../lib/feedback.tsx";
import { definePart } from "../lib/part.tsx";
import { usePress } from "../lib/use-press.ts";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

export type AccordionProps = WithClassName<
  ComponentProps<typeof BaseAccordion.Root>
>;

/**
 * A stack of questions that open to show their answers. Each header is a chunky surface that
 * shrinks a little when pressed, and its panel slides open.
 */
export const Accordion = definePart(
  "Accordion",
  ({ className, ...props }: AccordionProps) => (
    <BaseAccordion.Root
      className={cn("flex w-full flex-col gap-3", className)}
      {...props}
    />
  )
);

export type AccordionItemProps = WithClassName<
  ComponentProps<typeof BaseAccordion.Item>
>;

/** One header and its panel. Give it a `value` to open it from code. */
export const AccordionItem = definePart(
  "AccordionItem",
  ({ className, ...props }: AccordionItemProps) => (
    <BaseAccordion.Item className={cn("flex flex-col", className)} {...props} />
  )
);

export type AccordionTriggerProps = WithClassName<
  ComponentProps<typeof BaseAccordion.Trigger>
> & {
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
 * The header of an item: a heading with a chunky button inside. The chevron flips when the
 * panel opens.
 */
export const AccordionTrigger = definePart(
  "AccordionTrigger",
  ({ className, children, cue, ...props }: AccordionTriggerProps) => {
    const pressProps = usePress(cue);

    return (
      <BaseAccordion.Header className="m-0">
        <BaseAccordion.Trigger
          className={cn(
            "group/trigger chunky focus-ring bg-card text-card-foreground relative flex min-h-14 w-full cursor-pointer items-center justify-between gap-3 rounded-xl border-2 border-transparent px-5 py-3 text-start text-base font-semibold select-none",
            "hover:bg-muted [-webkit-tap-highlight-color:transparent]",
            "data-panel-open:bg-primary-soft data-panel-open:text-primary-ink data-panel-open:border-transparent",
            "data-disabled:bg-muted data-disabled:text-muted-foreground data-disabled:cursor-not-allowed data-disabled:border-transparent",
            className
          )}
          {...mergeProps(pressProps, props)}
        >
          {children}
          <span
            aria-hidden="true"
            className={cn(
              "bg-muted text-muted-foreground flex size-8 shrink-0 items-center justify-center rounded-full [&_svg]:size-5",
              "ease-spring transition-[rotate,background-color,color] duration-(--duration-release)",
              "group-data-panel-open/trigger:bg-primary group-data-panel-open/trigger:text-primary-foreground group-data-panel-open/trigger:rotate-180"
            )}
          >
            <Chevron />
          </span>
        </BaseAccordion.Trigger>
      </BaseAccordion.Header>
    );
  }
);

export type AccordionPanelProps = WithClassName<
  ComponentProps<typeof BaseAccordion.Panel>
>;

/**
 * The content of an item. Its height animates open and closed. `className` styles the padded box
 * inside the panel.
 */
export const AccordionPanel = definePart(
  "AccordionPanel",
  ({ className, children, ...props }: AccordionPanelProps) => (
    <BaseAccordion.Panel
      className={cn(
        "h-(--accordion-panel-height) overflow-hidden",
        // The height changes the layout, so reduced motion opens and closes it at once.
        "ease-spring transition-[height] duration-(--duration-popup) motion-reduce:transition-none",
        "data-ending-style:h-0 data-ending-style:duration-(--duration-popup-exit) data-starting-style:h-0"
      )}
      {...props}
    >
      <div
        className={cn(
          "text-muted-foreground px-5 pt-3 pb-2 text-base leading-relaxed font-medium",
          className
        )}
      >
        {children}
      </div>
    </BaseAccordion.Panel>
  )
);
