"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { NumberField as BaseNumberField } from "@base-ui/react/number-field";
import { useRef } from "react";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";
import { usePress } from "../lib/use-press.ts";
import { buttonStyles } from "./button.tsx";

/* Typing a number is not a step, so it plays no cue. */
const stepReasons = new Set<string>([
  "increment-press",
  "decrement-press",
  "keyboard",
  "wheel",
  "scrub",
]);

export type NumberStepperProps = Omit<
  BaseNumberField.Root.Props,
  "className" | "aria-label"
> & {
  className?: string;
  /** Names the number when there is no visible label. Inside a `Field`, use `FieldLabel`. */
  "aria-label"?: string;
  /** The accessible name of the minus button. */
  decrementLabel?: string;
  /** The accessible name of the plus button. */
  incrementLabel?: string;
  /** Plays a tick at each step. Needs a FeedbackProvider. */
  cue?: boolean;
};

const MinusIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={4}
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M5.5 12h13" />
  </svg>
);

const PlusIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={4}
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M12 5.5v13M5.5 12h13" />
  </svg>
);

/**
 * A number with big round minus and plus buttons on each side. Each button shrinks a little when pressed,
 * and turns gray at `min` or `max`. Hold a button to keep stepping.
 */
export const NumberStepper = definePart(
  "NumberStepper",
  ({
    className,
    "aria-label": ariaLabel,
    decrementLabel,
    incrementLabel,
    cue = true,
    onValueChange,
    locale,
    ...props
  }: NumberStepperProps) => {
    const { locale: providerLocale, messages } = useLocale();
    const { play } = useFeedback();
    const pressProps = usePress(false);
    const lastTick = useRef(0);

    const buttonClass = cn(
      buttonStyles({ size: "icon", variant: "soft" }),
      "[&_svg]:size-5",
      // At min or max, Base UI disables the button without data-disabled.
      "disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed"
    );

    return (
      <BaseNumberField.Root
        className={cn("flex w-fit flex-col gap-2", className)}
        locale={locale ?? providerLocale}
        onValueChange={(value, details) => {
          // At most one tick every 40ms, so holding a button does not buzz.
          if (
            cue &&
            stepReasons.has(details.reason) &&
            details.event.timeStamp - lastTick.current > 40
          ) {
            lastTick.current = details.event.timeStamp;
            play("tick");
          }

          onValueChange?.(value, details);
        }}
        {...props}
      >
        <BaseNumberField.Group className="flex items-center gap-3">
          <BaseNumberField.Decrement
            className={buttonClass}
            {...mergeProps(pressProps, {
              "aria-label": decrementLabel ?? messages.numberStepper.decrement,
            })}
          >
            <MinusIcon />
          </BaseNumberField.Decrement>
          <BaseNumberField.Input
            aria-label={ariaLabel}
            className={cn(
              // Nunito, not the display font: an input cannot hold `Digits` cells, and Fredoka's digits
              // differ in width, so a held button would make the number jitter. Nunito's do not.
              "border-input bg-card text-foreground h-12 w-20 min-w-0 rounded-lg border-2 px-2 text-center font-sans text-2xl font-semibold tabular-nums",
              "transition-[border-color,box-shadow,background-color] duration-150",
              "focus:border-primary outline-none focus:shadow-[0_0_0_4px_color-mix(in_oklch,var(--ring),transparent_55%)]",
              "data-invalid:border-destructive data-invalid:bg-destructive-soft",
              "data-disabled:bg-muted data-disabled:text-muted-foreground data-disabled:cursor-not-allowed"
            )}
          />
          <BaseNumberField.Increment
            className={buttonClass}
            {...mergeProps(pressProps, {
              "aria-label": incrementLabel ?? messages.numberStepper.increment,
            })}
          >
            <PlusIcon />
          </BaseNumberField.Increment>
        </BaseNumberField.Group>
      </BaseNumberField.Root>
    );
  }
);
