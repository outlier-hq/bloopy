"use client";

import { useDirection } from "@base-ui/react/direction-provider";
import { mergeProps } from "@base-ui/react/merge-props";
import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";
import { defineGenericPart } from "../lib/part.tsx";
import type { GenericPartProps } from "../lib/part.tsx";
import { usePress } from "../lib/use-press.ts";

export type SegmentedControlProps<Value extends string = string> = Omit<
  BaseToggleGroup.Props<Value>,
  | "className"
  | "value"
  | "defaultValue"
  | "onValueChange"
  | "multiple"
  | "orientation"
> & {
  className?: string;
  /** The chosen segment, when you control it. */
  value?: Value;
  /** The segment chosen at first, when the control keeps its own state. */
  defaultValue?: Value;
  /** Called with the new segment. One segment always stays chosen. */
  onValueChange?: (
    value: Value,
    details: BaseToggleGroup.ChangeEventDetails
  ) => void;
  /** Plays a pop when the segment changes. Needs a FeedbackProvider. */
  cue?: boolean;
};

/*
 * Moves the bubble under the chosen segment. The bubble shows, and starts to spring, one frame
 * after its first placement, so it does not slide in from the left when the page loads.
 */
const placeBubble = (element: HTMLElement) => {
  const chosen = element.querySelector<HTMLElement>('[aria-pressed="true"]');

  if (!chosen) {
    return;
  }

  element.style.setProperty("--segment-left", `${chosen.offsetLeft}px`);
  element.style.setProperty("--segment-width", `${chosen.offsetWidth}px`);

  if (element.dataset.placed === undefined) {
    requestAnimationFrame(() => {
      element.dataset.placed = "";
    });
  }
};

/**
 * A pill of segments where exactly one is chosen, such as a difficulty or a daily goal. A raised
 * bubble springs to the chosen segment. Label it with `aria-label` or `aria-labelledby`.
 */
export const SegmentedControl = defineGenericPart(
  "SegmentedControl",
  <Value extends string = string>({
    className,
    value,
    defaultValue,
    onValueChange,
    cue = true,
    children,
    ...props
  }: GenericPartProps<SegmentedControlProps<Value>>) => {
    const { play } = useFeedback();
    const root = useRef<HTMLDivElement>(null);
    const [own, setOwn] = useState(defaultValue);
    const current = value ?? own;

    // Render again when the reading direction changes, so the bubble moves to the mirrored segment.
    useDirection();

    // Move the bubble after each render, because the chosen segment may have changed.
    useLayoutEffect(() => {
      if (root.current) {
        placeBubble(root.current);
      }
    });

    // Move it again when the control resizes, for example when a font loads.
    useEffect(() => {
      const element = root.current;

      const observer =
        element && typeof ResizeObserver !== "undefined"
          ? new ResizeObserver(() => {
              placeBubble(element);
            })
          : undefined;

      if (element) {
        observer?.observe(element);
      }

      return () => {
        observer?.disconnect();
      };
    }, []);

    return (
      <BaseToggleGroup<Value>
        ref={root}
        className={cn(
          "group/segmented bg-muted relative z-0 flex w-full gap-1 rounded-full p-1.5 pb-2.5",
          "data-disabled:opacity-60",
          className
        )}
        value={current === undefined ? [] : [current]}
        onValueChange={(next, details) => {
          const [chosen] = next;

          // Pressing the chosen segment again would leave none chosen. Keep it.
          if (chosen === undefined) {
            return;
          }

          if (value === undefined) {
            setOwn(chosen);
          }

          if (cue) {
            play("pop");
          }

          onValueChange?.(chosen, details);
        }}
        {...props}
      >
        {children}
        <span
          aria-hidden="true"
          className={cn(
            "chunky-static bg-card absolute top-1.5 left-0 -z-1 h-[calc(100%-1rem)] w-(--segment-width) translate-x-(--segment-left) rounded-full",
            "ease-spring duration-(--duration-release)",
            // Press the bubble while the chosen segment is held down.
            "group-has-[[aria-pressed=true][data-held]]/segmented:scale-[0.96]",
            "not-group-data-placed/segmented:opacity-0 group-data-placed/segmented:transition-[translate,width,scale]"
          )}
        />
      </BaseToggleGroup>
    );
  }
);

export type SegmentProps<Value extends string = string> = Omit<
  BaseToggle.Props<Value>,
  "className" | "value"
> & {
  className?: string;
  value: Value;
};

/**
 * One segment of a SegmentedControl. It shrinks a little while held. `usePress` marks it with
 * `data-held`, because Base UI Toggle already uses `data-pressed` to mean "chosen".
 */
export const Segment = defineGenericPart(
  "Segment",
  <Value extends string = string>({
    className,
    ...props
  }: GenericPartProps<SegmentProps<Value>>) => {
    const pressProps = usePress(false, "held");

    return (
      <BaseToggle<Value>
        className={cn(
          "focus-ring text-muted-foreground flex h-11 min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-4 text-base font-semibold whitespace-nowrap transition-[color,scale] duration-150 select-none [-webkit-tap-highlight-color:transparent]",
          "hover:text-foreground aria-pressed:text-primary-ink data-disabled:cursor-not-allowed data-disabled:opacity-50 data-held:scale-95 [&_svg]:size-5",
          className
        )}
        {...mergeProps(pressProps, props)}
      />
    );
  }
);
