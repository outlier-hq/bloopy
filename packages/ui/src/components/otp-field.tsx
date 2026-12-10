"use client";

import { OTPField as BaseOTPField } from "@base-ui/react/otp-field";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";

export type OtpFieldProps = Omit<
  ComponentProps<typeof BaseOTPField.Root>,
  "className"
> & {
  className?: string;
};

/**
 * A row of big slots for a one-time code, such as a sign-in code from an email. It fills from a
 * paste or from the code that the phone suggests, and it shakes when its `Field` is invalid.
 * Leave out `children` to get one slot for each character of `length`.
 */
export const OtpField = definePart(
  "OtpField",
  ({ className, length, children, ...props }: OtpFieldProps) => (
    <BaseOTPField.Root
      length={length}
      className={cn(
        "flex w-full max-w-max items-center gap-2",
        "data-invalid:animate-shake data-invalid:motion-reduce:animate-none",
        className
      )}
      {...props}
    >
      {children ??
        Array.from({ length }, (_, index) => <OtpFieldSlot key={index} />)}
    </BaseOTPField.Root>
  )
);

export type OtpFieldSlotProps = Omit<
  ComponentProps<typeof BaseOTPField.Input>,
  "className"
> & {
  className?: string;
};

/**
 * One character of an OtpField, in the soft well of `Input`. The text is 24px, so iOS does not
 * zoom in, and the focused slot lifts so people can see where the next character goes.
 *
 * The first slot takes its name from the field label. Each other slot is named "Character 2 of 6"
 * and so on, in the language of the `LocaleProvider`. Pass `aria-label` to name it yourself.
 */
export const OtpFieldSlot = definePart(
  "OtpFieldSlot",
  ({ className, ...props }: OtpFieldSlotProps) => {
    const { messages } = useLocale();

    return (
      <BaseOTPField.Input
        className={cn(
          "border-input bg-card text-foreground font-display caret-primary h-14 w-12 min-w-0 shrink rounded-lg border-2 p-0 text-center text-2xl font-semibold",
          "outline-none",
          "ease-spring transition-[scale,border-color,box-shadow,background-color] duration-(--duration-release)",
          "focus:border-primary focus:shadow-[0_0_0_4px_color-mix(in_oklch,var(--ring),transparent_55%)] motion-safe:focus:scale-105",
          "data-invalid:border-destructive data-invalid:bg-destructive-soft data-invalid:text-destructive-ink data-invalid:focus:shadow-[0_0_0_4px_color-mix(in_oklch,var(--destructive),transparent_60%)]",
          "data-disabled:bg-muted data-disabled:text-muted-foreground data-disabled:cursor-not-allowed",
          className
        )}
        render={(inputProps, state) => {
          // Base UI names every slot after the field label. Give each later slot its place in the code,
          // so a screen reader says which character it is on.
          const named =
            state.index === 0 || inputProps["aria-label"] !== undefined
              ? inputProps
              : {
                  ...inputProps,
                  "aria-label": messages.otpField.character(
                    state.index + 1,
                    state.length
                  ),
                  "aria-labelledby": undefined,
                };

          return <input {...named} />;
        }}
        {...props}
      />
    );
  }
);

export type OtpFieldSeparatorProps = Omit<
  ComponentProps<typeof BaseOTPField.Separator>,
  "className"
> & {
  className?: string;
};

/** A short round dash that splits a code into groups, such as `123-456`. */
export const OtpFieldSeparator = definePart(
  "OtpFieldSeparator",
  ({ className, ...props }: OtpFieldSeparatorProps) => (
    <BaseOTPField.Separator
      className={cn("bg-input h-1 w-3 shrink-0 rounded-full", className)}
      {...props}
    />
  )
);
