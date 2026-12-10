"use client";

import { Field as BaseField } from "@base-ui/react/field";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import {
  OTPInput,
  OTPInputContext,
  REGEXP_ONLY_CHARS,
  REGEXP_ONLY_DIGITS,
  REGEXP_ONLY_DIGITS_AND_CHARS,
} from "input-otp";
import { createContext, use, useRef } from "react";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import { definePart } from "../lib/part.tsx";

/* Which characters each `validationType` accepts, and the phone keyboard that fits. */
const patterns = {
  alpha: REGEXP_ONLY_CHARS,
  alphanumeric: REGEXP_ONLY_DIGITS_AND_CHARS,
  none: undefined,
  numeric: REGEXP_ONLY_DIGITS,
} as const;

const inputModes = {
  alpha: "text",
  alphanumeric: "text",
  none: "text",
  numeric: "numeric",
} as const;

export type OtpFieldValidationType = keyof typeof patterns;

/* Whether the field is invalid, and whether the slots hide their characters. */
const OtpFieldInvalidContext = createContext(false);
const OtpFieldMaskContext = createContext(false);

export type OtpFieldProps = Omit<
  ComponentProps<"input">,
  | "children"
  | "className"
  | "defaultValue"
  | "maxLength"
  | "onChange"
  | "pattern"
  | "value"
> & {
  className?: string;
  /** How many characters the code has. */
  length: number;
  /** The code, when you control it. */
  value?: string;
  /** The code at first, when the field keeps its own state. */
  defaultValue?: string;
  /** Called when the code changes. */
  onValueChange?: (value: string) => void;
  /** Called when every slot is filled. */
  onValueComplete?: (value: string) => void;
  /** Which characters the code takes. It also picks the phone keyboard. */
  validationType?: OtpFieldValidationType;
  /** Submits the form when every slot is filled. */
  autoSubmit?: boolean;
  /** Hides the characters, as a password field does. */
  mask?: boolean;
  /**
   * `OtpFieldSlot`s, each with its `index`, and `OtpFieldSeparator`s. Leave it out for one slot
   * per character.
   */
  children?: ReactNode;
};

/**
 * A row of big slots for a one-time code, such as a sign-in code from an email. It is built on
 * input-otp: one real text box sits over the slots, so a paste, the code that the phone suggests,
 * and a password manager all fill it at once. It shakes when its `Field` is invalid.
 */
export const OtpField = definePart(
  "OtpField",
  ({
    className,
    length,
    value,
    defaultValue,
    onValueChange,
    onValueComplete,
    validationType = "numeric",
    autoSubmit = false,
    mask = false,
    children,
    ref,
    ...props
  }: OtpFieldProps) => {
    // The text box, so `autoSubmit` can reach its form.
    const inputRef = useRef<HTMLInputElement>(null);

    return (
      <BaseField.Control
        ref={ref}
        render={(controlProps, state) => {
          // The field listens to `input` events, because input-otp calls `onChange` with the code.
          const { onChange: onFieldChange, ...fieldProps } = controlProps;
          const invalid = state.valid === false;

          const inputProps = mergeProps<"input">(fieldProps, props, {
            onFocus: (event) => {
              inputRef.current = event.currentTarget;
            },
          });

          return (
            <OtpFieldInvalidContext value={invalid}>
              <OtpFieldMaskContext value={mask}>
                <OTPInput
                  {...inputProps}
                  maxLength={length}
                  value={value}
                  defaultValue={defaultValue}
                  onInput={(event) => {
                    // A phone can fill the code without focus, so keep the box from its input too.
                    inputRef.current = event.currentTarget;
                    onFieldChange?.(event);
                  }}
                  onChange={(next) => {
                    onValueChange?.(next);
                  }}
                  onComplete={(code: string) => {
                    onValueComplete?.(code);

                    if (autoSubmit) {
                      inputRef.current?.form?.requestSubmit();
                    }
                  }}
                  pattern={patterns[validationType]}
                  inputMode={inputModes[validationType]}
                  autoComplete="one-time-code"
                  aria-invalid={invalid || undefined}
                  containerClassName={cn(
                    "flex w-full max-w-max items-center gap-2 has-disabled:cursor-not-allowed",
                    invalid && "animate-shake motion-reduce:animate-none",
                    className
                  )}
                >
                  {children === undefined
                    ? Array.from({ length }, (_, index) => (
                        <OtpFieldSlot key={index} index={index} />
                      ))
                    : children}
                </OTPInput>
              </OtpFieldMaskContext>
            </OtpFieldInvalidContext>
          );
        }}
      />
    );
  }
);

export type OtpFieldSlotProps = useRender.ComponentProps<"div"> & {
  /** The slot's place in the code, from 0. */
  index: number;
};

/**
 * One character of an OtpField, in the soft well of `Input`. The text is 24px, so it reads at a
 * glance, and the slot that takes the next character lifts and shows a caret. The slots are only
 * a picture of the code. Screen readers use the one text box under them.
 */
export const OtpFieldSlot = definePart(
  "OtpFieldSlot",
  ({ className, index, render, ...props }: OtpFieldSlotProps) => {
    const { slots } = use(OTPInputContext);
    const invalid = use(OtpFieldInvalidContext);
    const mask = use(OtpFieldMaskContext);
    const slot = slots[index];
    const char = slot?.char ?? null;

    return useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          "aria-hidden": true,
          className: cn(
            "border-input bg-card text-foreground font-display relative flex h-14 w-12 min-w-0 shrink items-center justify-center rounded-lg border-2 text-2xl font-semibold",
            "ease-spring transition-[scale,border-color,box-shadow,background-color] duration-(--duration-release)",
            "data-active:border-primary data-active:shadow-[0_0_0_4px_color-mix(in_oklch,var(--ring),transparent_55%)] motion-safe:data-active:scale-105",
            "data-invalid:border-destructive data-invalid:bg-destructive-soft data-invalid:text-destructive-ink data-invalid:data-active:shadow-[0_0_0_4px_color-mix(in_oklch,var(--destructive),transparent_60%)]",
            className
          ),
          children: (
            <>
              {char !== null && (mask ? "•" : char)}
              {slot?.hasFakeCaret && (
                <span className="bg-primary h-7 w-0.5 rounded-full" />
              )}
            </>
          ),
        },
        props
      ),
      render,
      state: {
        active: slot?.isActive,
        filled: char !== null,
        invalid,
      },
    });
  }
);

export type OtpFieldSeparatorProps = useRender.ComponentProps<"div">;

/** A short round dash that splits a code into groups, such as `123-456`. */
export const OtpFieldSeparator = definePart(
  "OtpFieldSeparator",
  ({ className, render, ...props }: OtpFieldSeparatorProps) =>
    useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          "aria-hidden": true,
          className: cn("bg-input h-1 w-3 shrink-0 rounded-full", className),
        },
        props
      ),
      render,
    })
);
