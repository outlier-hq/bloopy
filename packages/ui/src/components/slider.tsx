"use client";

import { Slider as BaseSlider } from "@base-ui/react/slider";
import { useRef } from "react";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";
import { defineGenericPart } from "../lib/part.tsx";
import type { GenericPartProps } from "../lib/part.tsx";

export type SliderProps<
  Value extends number | readonly number[] = number | readonly number[],
> = Omit<BaseSlider.Root.Props<Value>, "className"> & {
  className?: string;
  /** Labels each thumb for screen readers when there is no visible label. */
  thumbLabel?: string;
  /** Plays a tick at each step. Needs a FeedbackProvider. */
  cue?: boolean;
};

/**
 * A slider with a thick candy track and a chunky thumb that grows while you drag it. Pass a
 * number for one thumb or an array for a range.
 */
export const Slider = defineGenericPart(
  "Slider",
  <Value extends number | readonly number[] = number | readonly number[]>({
    className,
    thumbLabel,
    cue = true,
    onValueChange,
    defaultValue,
    value,
    ...props
  }: GenericPartProps<SliderProps<Value>>) => {
    const { play } = useFeedback();
    const { locale } = useLocale();
    const lastTick = useRef(0);
    const values = value ?? defaultValue;
    const thumbs = Array.isArray(values) ? values.length : 1;

    return (
      <BaseSlider.Root<Value>
        className={cn(
          "w-full touch-none select-none data-disabled:opacity-50",
          className
        )}
        defaultValue={defaultValue}
        value={value}
        locale={locale}
        onValueChange={(next, details) => {
          // At most one tick every 40ms, so a fast drag does not buzz.
          if (cue && details.event.timeStamp - lastTick.current > 40) {
            lastTick.current = details.event.timeStamp;
            play("tick");
          }

          onValueChange?.(next, details);
        }}
        {...props}
      >
        <BaseSlider.Control className="flex h-11 w-full items-center">
          <BaseSlider.Track className="bg-muted relative h-4 w-full rounded-full">
            <BaseSlider.Indicator className="bg-primary rounded-full" />
            {Array.from({ length: thumbs }, (_, index) => (
              <BaseSlider.Thumb
                // Thumbs have no identity other than their position.
                // oxlint-disable-next-line react/no-array-index-key
                key={index}
                index={thumbs > 1 ? index : undefined}
                aria-label={thumbLabel}
                className={cn(
                  "border-primary bg-knob shadow-raised size-7 cursor-grab rounded-full border-[3px]",
                  "ease-spring transition-[scale] duration-(--duration-release)",
                  "has-focus-visible:outline-ring has-focus-visible:outline-3 has-focus-visible:outline-offset-3",
                  "data-dragging:scale-115 data-dragging:cursor-grabbing"
                )}
              />
            ))}
          </BaseSlider.Track>
        </BaseSlider.Control>
      </BaseSlider.Root>
    );
  }
);
