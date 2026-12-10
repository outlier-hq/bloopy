"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";
import { usePress } from "../lib/use-press.ts";

export type SwitchProps = Omit<
  ComponentProps<typeof BaseSwitch.Root>,
  "className"
> & {
  className?: string;
  /** Plays the toggle sound when the switch changes. Needs a FeedbackProvider. */
  cue?: boolean;
};

/**
 * An on and off switch. The thumb is a chunky ball that stretches while pressed and springs to
 * the other side.
 */
export const Switch = ({
  className,
  cue = true,
  onCheckedChange,
  ...props
}: SwitchProps) => {
  const { play } = useFeedback();
  const pressProps = usePress(false);

  return (
    <BaseSwitch.Root
      className={cn(
        "group/switch focus-ring hit-area bg-muted relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full p-1",
        // When off, the `--input` edge shows where the track is. The muted fill alone is too faint (1.1:1).
        "shadow-[inset_0_0_0_2px_var(--input),inset_0_3px_0_0_color-mix(in_oklch,var(--foreground),transparent_92%)] transition-colors duration-200",
        "data-checked:bg-primary data-checked:shadow-[inset_0_3px_0_0_var(--primary-edge)]",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      onCheckedChange={(checked, details) => {
        if (cue) {
          play(checked ? "toggle-on" : "toggle-off");
        }

        onCheckedChange?.(checked, details);
      }}
      {...mergeProps(pressProps, props)}
    >
      <BaseSwitch.Thumb
        className={cn(
          "bg-knob block h-6 w-6 rounded-full shadow-[0_3px_0_0_var(--knob-edge)]",
          // On the primary track, the knob takes `--knob-on`, so it stands out in every theme.
          "data-checked:bg-knob-on data-checked:shadow-[0_3px_0_0_var(--knob-on-edge)]",
          "ease-spring transition-[translate,scale] duration-(--duration-release)",
          "data-checked:translate-x-6",
          // Stretch from 24px to 28px toward the middle while pressed. Scale and translate keep the
          // animation on the compositor, where a width change would lay out the page each frame.
          "group-data-pressed/switch:translate-x-0.5 group-data-pressed/switch:scale-x-[1.1667] group-data-pressed/switch:data-checked:translate-x-5.5",
          // In a right-to-left layout the thumb starts on the right, so it moves the other way.
          "rtl:group-data-pressed/switch:-translate-x-0.5 rtl:data-checked:-translate-x-6 rtl:group-data-pressed/switch:data-checked:-translate-x-5.5"
        )}
      />
    </BaseSwitch.Root>
  );
};
