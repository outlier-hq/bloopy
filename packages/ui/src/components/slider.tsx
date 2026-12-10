"use client";

import { Slider as BaseSlider } from "@base-ui/react/slider";
import { useRef } from "react";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";
import { useSliderTouch } from "../lib/use-slider-touch.ts";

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
export const Slider = <
  Value extends number | readonly number[] = number | readonly number[],
>({
  className,
  thumbLabel,
  cue = true,
  onValueChange,
  defaultValue,
  value,
  orientation = "horizontal",
  ...props
}: SliderProps<Value>) => {
  const { play } = useFeedback();
  const touch = useSliderTouch(orientation);
  const { locale } = useLocale();
  const lastTick = useRef(0);
  const values = value ?? defaultValue;
  const thumbs = Array.isArray(values) ? values.length : 1;

  return (
    <BaseSlider.Root<Value>
      className={cn(
        // A finger on the track can still scroll the page. See useSliderTouch.
        "w-full touch-pan-y select-none data-disabled:opacity-50 data-[orientation=vertical]:touch-pan-x",
        className
      )}
      defaultValue={defaultValue}
      value={value}
      locale={locale}
      orientation={orientation}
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
      <BaseSlider.Control {...touch} className="flex h-11 w-full items-center">
        <BaseSlider.Track className="bg-muted relative h-4 w-full rounded-full shadow-[inset_0_3px_0_0_color-mix(in_oklch,var(--foreground),transparent_92%)]">
          <BaseSlider.Indicator className="bg-primary rounded-full shadow-[inset_0_2px_0_0_var(--shine)]" />
          {Array.from({ length: thumbs }, (_, index) => (
            <BaseSlider.Thumb
              // Thumbs have no identity other than their position.
              // oxlint-disable-next-line react/no-array-index-key
              key={index}
              index={thumbs > 1 ? index : undefined}
              aria-label={thumbLabel}
              className={cn(
                "border-primary bg-knob size-7 cursor-grab touch-none rounded-full border-[3px] shadow-[0_3px_0_0_var(--primary-edge)]",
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
};
