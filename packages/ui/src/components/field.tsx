"use client";

import { Field as BaseField } from "@base-ui/react/field";
import { Input as BaseInput } from "@base-ui/react/input";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import {
  createContext,
  use,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type { ChangeEvent, ComponentProps } from "react";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

/** How long typing must pause before screen readers hear the count, in milliseconds. */
const countDelay = 1000;

/*
 * Where the count turns the warning color, when `warningAt` is left out: 20 before the limit, or
 * 20% before a short limit, such as 8 of 10.
 */
const warningRoom = 20;
const warningShare = 0.2;

/*
 * The length and the limit of the text in a field. An `Input` or a `Textarea` writes them, and a
 * `FieldCount` reads them. It is a store, not state, so a key press re-renders only the count.
 */
interface CountSnapshot {
  length: number;
  max: number | undefined;
}

interface CountStore {
  get: () => CountSnapshot;
  setLength: (length: number) => void;
  setMax: (max: number | undefined) => void;
  subscribe: (onChange: () => void) => () => void;
}

const createCountStore = (): CountStore => {
  let snapshot: CountSnapshot = { length: 0, max: undefined };

  const listeners = new Set<() => void>();

  const update = (next: Partial<CountSnapshot>) => {
    snapshot = { ...snapshot, ...next };

    for (const listener of listeners) {
      listener();
    }
  };

  return {
    get: () => snapshot,
    setLength: (length) => {
      if (length !== snapshot.length) {
        update({ length });
      }
    },
    setMax: (max) => {
      if (max !== snapshot.max) {
        update({ max });
      }
    },
    subscribe: (onChange) => {
      listeners.add(onChange);

      return () => {
        listeners.delete(onChange);
      };
    },
  };
};

const CountContext = createContext<CountStore | null>(null);

/* The value of a text control, as React takes it. */
type TextValue = string | number | readonly string[] | undefined;

const lengthOf = (value: TextValue) =>
  value === undefined
    ? value
    : (Array.isArray(value) ? value.join(",") : String(value)).length;

/*
 * Tells the field's count the length of the text and the `maxLength`. Returns the function that
 * reports each change.
 */
const useCountReport = (
  value: TextValue,
  defaultValue: TextValue,
  maxLength: number | undefined
) => {
  const store = use(CountContext);
  // Typing does not change the props, so this changes only when the app sets a value.
  const length = lengthOf(value) ?? lengthOf(defaultValue);

  useLayoutEffect(() => {
    store?.setMax(maxLength);
  }, [store, maxLength]);

  useLayoutEffect(() => {
    if (length !== undefined) {
      store?.setLength(length);
    }
  }, [store, length]);

  return useCallback(
    (text: string) => {
      store?.setLength(text.length);
    },
    [store]
  );
};

export type FieldProps = WithClassName<ComponentProps<typeof BaseField.Root>>;

/** Groups a label, a control, a description, and an error message, and connects them for screen readers. */
export const Field = definePart(
  "Field",
  ({ className, ...props }: FieldProps) => {
    const store = useMemo(() => createCountStore(), []);

    return (
      <CountContext value={store}>
        <BaseField.Root
          className={cn("flex flex-col gap-2", className)}
          {...props}
        />
      </CountContext>
    );
  }
);

export type FieldLabelProps = WithClassName<
  ComponentProps<typeof BaseField.Label>
>;

export const FieldLabel = definePart(
  "FieldLabel",
  ({ className, ...props }: FieldLabelProps) => (
    <BaseField.Label
      className={cn(
        "data-disabled:text-muted-foreground text-base font-semibold",
        className
      )}
      {...props}
    />
  )
);

export type FieldDescriptionProps = WithClassName<
  ComponentProps<typeof BaseField.Description>
>;

export const FieldDescription = definePart(
  "FieldDescription",
  ({ className, ...props }: FieldDescriptionProps) => (
    <BaseField.Description
      className={cn("text-muted-foreground text-sm font-medium", className)}
      {...props}
    />
  )
);

export type FieldErrorProps = WithClassName<
  ComponentProps<typeof BaseField.Error>
>;

/** Shows a validation message. It shakes in so the person notices it. */
export const FieldError = definePart(
  "FieldError",
  ({ className, ...props }: FieldErrorProps) => (
    <BaseField.Error
      className={cn(
        "animate-shake text-destructive-ink flex items-center gap-1.5 text-sm font-semibold motion-reduce:animate-none",
        className
      )}
      {...props}
    />
  )
);

export type InputProps = WithClassName<ComponentProps<typeof BaseInput>>;

/**
 * A text input. It sits in a soft well, the opposite of a raised button, so people can tell
 * what to type in and what to press. The text is 16px, so iOS does not zoom in on focus.
 */
export const Input = definePart(
  "Input",
  ({ className, onValueChange, ...props }: InputProps) => {
    const report = useCountReport(
      props.value,
      props.defaultValue,
      props.maxLength
    );

    return (
      <BaseInput
        onValueChange={(value, details) => {
          report(value);
          onValueChange?.(value, details);
        }}
        className={cn(
          "border-input bg-card text-foreground h-12 w-full min-w-0 rounded-lg border-2 px-4 text-base font-medium",
          "transition-[border-color,box-shadow,background-color] duration-150",
          "placeholder:text-muted-foreground placeholder:font-medium",
          "focus:border-primary outline-none focus:shadow-[0_0_0_4px_color-mix(in_oklch,var(--ring),transparent_55%)]",
          "data-invalid:border-destructive data-invalid:bg-destructive-soft data-invalid:focus:shadow-[0_0_0_4px_color-mix(in_oklch,var(--destructive),transparent_60%)]",
          "data-disabled:bg-muted data-disabled:text-muted-foreground data-disabled:cursor-not-allowed",
          className
        )}
        {...props}
      />
    );
  }
);

export type TextareaProps = WithClassName<ComponentProps<"textarea">>;

/**
 * A text box for longer answers, in the same soft well as `Input`. It grows with its text up to
 * a limit, in browsers that support `field-sizing`. Elsewhere, people can drag it taller.
 */
export const Textarea = definePart(
  "Textarea",
  ({ className, rows = 3, onChange, ...props }: TextareaProps) => {
    const report = useCountReport(
      props.value,
      props.defaultValue,
      props.maxLength
    );

    return (
      <BaseField.Control
        render={
          <textarea
            rows={rows}
            onChange={(event: ChangeEvent<HTMLTextAreaElement>) => {
              report(event.currentTarget.value);
              onChange?.(event);
            }}
            className={cn(
              "border-input bg-card text-foreground block max-h-80 min-h-28 w-full min-w-0 resize-y rounded-lg border-2 px-4 py-3 text-base leading-snug font-medium",
              "field-sizing-content supports-[field-sizing:content]:resize-none",
              "transition-[border-color,box-shadow,background-color] duration-150",
              "placeholder:text-muted-foreground placeholder:font-medium",
              "focus:border-primary outline-none focus:shadow-[0_0_0_4px_color-mix(in_oklch,var(--ring),transparent_55%)]",
              "data-invalid:border-destructive data-invalid:bg-destructive-soft data-invalid:focus:shadow-[0_0_0_4px_color-mix(in_oklch,var(--destructive),transparent_60%)]",
              "data-disabled:bg-muted data-disabled:text-muted-foreground data-disabled:cursor-not-allowed",
              className
            )}
            {...props}
          />
        }
      />
    );
  }
);

export type FieldCountProps = useRender.ComponentProps<"div"> & {
  /**
   * The limit. It defaults to the `maxLength` of the `Input` or `Textarea` in the field. Set
   * `max` without `maxLength` to let people type past the limit, so they can paste and then trim.
   */
  max?: number;
  /** The count, when you count something else, such as words. It defaults to the length of the text. */
  count?: number;
  /**
   * The count where it turns the warning color and starts to tell screen readers how many are
   * left. It defaults to 20 before `max`, or 20% before a short `max`, such as 8 of 10.
   */
  warningAt?: number;
  /** The number format, such as `"ar"`. It defaults to the `locale` of the `LocaleProvider`. */
  locale?: string;
};

/*
 * What screen readers hear: nothing until the count nears the limit, and then the count only
 * after typing pauses, so they do not hear every key.
 */
const useCountAnnouncement = (message: string) => {
  const [announced, setAnnounced] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnnounced(message);
    }, countDelay);

    return () => {
      clearTimeout(timer);
    };
  }, [message]);

  // Far from the limit it says nothing at once, without waiting for the pause.
  return message === "" ? "" : announced;
};

const subscribeToNothing = () => () => {
  // A FieldCount outside a Field has nothing to watch.
};

const noCount = () => ({ length: 0, max: undefined });

/**
 * Shows how many characters are in the field's `Input` or `Textarea` out of its `maxLength`,
 * such as "12/140". Near the limit it turns the warning color, and past it the destructive
 * color. Screen readers hear the limit with the input, and the count only near the limit, after
 * typing pauses. Put it in a `Field`, after the control.
 */
export const FieldCount = definePart(
  "FieldCount",
  ({
    max: maxProp,
    count: countProp,
    warningAt: warningAtProp,
    locale: localeProp,
    className,
    render,
    ...props
  }: FieldCountProps) => {
    const store = use(CountContext);
    const { locale: providerLocale, messages } = useLocale();
    const locale = localeProp ?? providerLocale;

    const snapshot = useSyncExternalStore(
      store?.subscribe ?? subscribeToNothing,
      store?.get ?? noCount,
      store?.get ?? noCount
    );

    const max = maxProp ?? snapshot.max;
    const count = countProp ?? snapshot.length;
    const format = useMemo(() => new Intl.NumberFormat(locale), [locale]);

    const warningAt =
      warningAtProp ??
      (max === undefined
        ? 0
        : max - Math.min(warningRoom, Math.ceil(max * warningShare)));

    let tone: "neutral" | "warning" | "destructive" = "neutral";
    let message = "";

    if (max !== undefined && count > max) {
      tone = "destructive";
      message = messages.fieldCount.over(count - max);
    } else if (max !== undefined && count >= warningAt) {
      tone = "warning";
      message = messages.fieldCount.remaining(max - count);
    }

    const announced = useCountAnnouncement(message);

    return useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          children: max !== undefined && (
            <>
              {/* The tone is the key, so the number bumps when it changes color. */}
              <span
                key={tone}
                aria-hidden="true"
                className={cn(
                  "inline-block",
                  tone !== "neutral" &&
                    "animate-bump motion-reduce:animate-none"
                )}
              >
                {format.format(count)}/{format.format(max)}
              </span>
              <BaseField.Description className="sr-only">
                {messages.fieldCount.limit(max)}
              </BaseField.Description>
              <span className="sr-only" aria-live="polite" aria-atomic="true">
                {announced}
              </span>
            </>
          ),
          className: cn(
            "text-muted-foreground -mt-1 self-end text-sm font-semibold tabular-nums transition-colors duration-150",
            tone === "warning" && "text-warning-ink font-semibold",
            tone === "destructive" && "text-destructive-ink font-semibold",
            className
          ),
        },
        props
      ),
      render,
      // Sets `data-tone`, so apps can style each tone.
      state: { tone },
    });
  }
);
