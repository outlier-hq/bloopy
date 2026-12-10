"use client";

import { Field as BaseField } from "@base-ui/react/field";
import { mergeProps } from "@base-ui/react/merge-props";
import type { HTMLProps } from "@base-ui/react/types";
import { useRender } from "@base-ui/react/use-render";
import { useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { ClipboardEvent, KeyboardEvent, RefObject } from "react";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";
import type { Messages } from "../lib/locale.tsx";
import { definePart } from "../lib/part.tsx";

type Part = "day" | "month" | "year";

type Parts = Record<Part, string>;

const emptyParts: Parts = { day: "", month: "", year: "" };

/* The most digits in each box. */
const lengths: Record<Part, number> = { day: 2, month: 2, year: 4 };

/* The keys that move to the next box, as people type a date with separators. */
const separators = new Set(["/", ".", "-", " ", ","]);

const isPart = (type: string): type is Part =>
  type === "day" || type === "month" || type === "year";

/* The order of the boxes in a language, such as day, month, year in `en-GB`. */
const orderOf = (locale: string | undefined): Part[] =>
  new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "numeric",
    year: "numeric",
  })
    .formatToParts(new Date(2000, 10, 22))
    .map((part) => part.type)
    .filter(isPart);

const pad = (value: number) => String(value).padStart(2, "0");

/* Reads `YYYY-MM-DD` into the boxes. Anything else leaves them empty. */
const partsOf = (value: string | undefined): Parts => {
  const match = /^(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})$/u.exec(
    value ?? ""
  );

  return match?.groups === undefined
    ? emptyParts
    : {
        day: match.groups.day,
        month: match.groups.month,
        year: match.groups.year,
      };
};

/* The date in the boxes as `YYYY-MM-DD`, or an empty string when they do not make a real date. */
const isoOf = ({ day, month, year }: Parts) => {
  if (year.length !== 4 || day === "" || month === "") {
    return "";
  }

  const date = new Date(Number(year), Number(month) - 1, Number(day));

  const real =
    date.getFullYear() === Number(year) &&
    date.getMonth() === Number(month) - 1 &&
    date.getDate() === Number(day);

  return real ? `${year}-${pad(Number(month))}-${pad(Number(day))}` : "";
};

/*
 * What the hidden input holds: the date, or the boxes as typed while they are not a date. It
 * changes on each key, so a field that shows an error checks again as people fix it.
 */
const rawOf = (parts: Parts) => {
  const iso = isoOf(parts);

  if (iso !== "" || (parts.day + parts.month + parts.year).length === 0) {
    return iso;
  }

  return `${parts.year}-${parts.month}-${parts.day}`;
};

/* Whether a box is full, so typing moves on: two digits, or one that no second digit can follow. */
const isFull = (part: Part, text: string) => {
  if (text.length >= lengths[part]) {
    return true;
  }

  return (
    part !== "year" &&
    text.length === 1 &&
    Number(text) > (part === "day" ? 3 : 1)
  );
};

interface ErrorCheck {
  parts: Parts;
  min: string | undefined;
  max: string | undefined;
  words: Messages["dateField"];
  format: (iso: string) => string;
}

/* The error for the boxes, or an empty string. Empty boxes are left to `required`. */
const errorOf = ({ parts, min, max, words, format }: ErrorCheck) => {
  const filled = [parts.day, parts.month, parts.year].filter(Boolean).length;

  if (filled === 0) {
    return "";
  }

  if (filled < 3) {
    return words.incomplete;
  }

  const iso = isoOf(parts);

  if (iso === "") {
    return words.invalid;
  }

  if (min !== undefined && iso < min) {
    return words.tooEarly(format(min));
  }

  if (max !== undefined && iso > max) {
    return words.tooLate(format(max));
  }

  return "";
};

/* Splits a pasted date, such as "09/03/1990" or "1990-03-09", into the boxes. */
const pastedParts = (text: string, order: Part[]): Parts | null => {
  const numbers = text.match(/\d+/gu);

  if (numbers?.length !== 3) {
    return null;
  }

  // A year first means the ISO order, whatever the language.
  const pastedOrder: Part[] =
    numbers[0].length === 4 ? ["year", "month", "day"] : order;

  const parts = { ...emptyParts };

  for (const [index, part] of pastedOrder.entries()) {
    parts[part] = numbers[index].slice(0, lengths[part]);
  }

  return parts;
};

const boxesOf = (group: RefObject<HTMLDivElement | null>) => [
  ...(group.current?.querySelectorAll<HTMLInputElement>("input[data-part]") ??
    []),
];

/* Moves to a box and puts the caret at its end, or selects its digits. */
const moveTo = (box: HTMLInputElement | undefined, select: boolean) => {
  if (box === undefined) {
    return;
  }

  box.focus();

  if (select) {
    box.select();
  } else {
    box.setSelectionRange(box.value.length, box.value.length);
  }
};

const boxStyles = cn(
  "border-input bg-card text-foreground h-12 min-w-0 rounded-lg border-2 px-3 text-center text-base font-medium tabular-nums",
  "transition-[border-color,box-shadow,background-color] duration-150",
  "focus:border-primary outline-none focus:shadow-[0_0_0_4px_color-mix(in_oklch,var(--ring),transparent_55%)]",
  "group-data-invalid/date-field:border-destructive group-data-invalid/date-field:bg-destructive-soft group-data-invalid/date-field:focus:shadow-[0_0_0_4px_color-mix(in_oklch,var(--destructive),transparent_60%)]",
  "disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed"
);

const boxWidths: Record<Part, string> = {
  day: "w-16",
  month: "w-16",
  year: "w-24",
};

interface DateFieldGroupProps {
  /** The props that Base UI gives the control: its name, value, label, and error. */
  controlProps: HTMLProps;
  invalid: boolean;
  disabled: boolean;
  parts: Parts;
  order: Part[];
  error: string;
  autoComplete: "bday" | "off" | undefined;
  onPartsChange: (parts: Parts) => void;
  groupProps: useRender.ComponentProps<"div">;
}

/*
 * The group of boxes. Base UI's `Field.Control` renders it, and its hidden input carries the
 * date for the field: the name, `required`, and the error. The group takes the field's label and
 * description, so screen readers read "Date of birth, group", then each box.
 */
const DateFieldGroup = ({
  controlProps,
  invalid,
  disabled,
  parts,
  order,
  error,
  autoComplete,
  onPartsChange,
  groupProps: { render, className, ...groupProps },
}: DateFieldGroupProps) => {
  const {
    "aria-labelledby": labelledBy,
    "aria-describedby": describedBy,
    "aria-invalid": ariaInvalid,
    ...inputProps
  } = controlProps;

  const { messages } = useLocale();
  const id = useId();
  const groupRef = useRef<HTMLDivElement>(null);

  // The hidden input holds the error, so Base UI shows it in `FieldError` and the form waits.
  // This runs before the field reads the input, because the group renders inside the control.
  useLayoutEffect(() => {
    groupRef.current
      ?.querySelector<HTMLInputElement>("input[data-date-field-value]")
      ?.setCustomValidity(error);
  }, [error]);

  const change = (part: Part, text: string, box: HTMLInputElement) => {
    const digits = text.replaceAll(/\D/gu, "").slice(0, lengths[part]);
    onPartsChange({ ...parts, [part]: digits });

    // A full box moves on to the next one, but not while people edit its middle.
    if (isFull(part, digits) && box.selectionStart === box.value.length) {
      const boxes = boxesOf(groupRef);
      moveTo(boxes[boxes.indexOf(box) + 1], true);
    }
  };

  const keyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const box = event.currentTarget;
    const boxes = boxesOf(groupRef);
    const index = boxes.indexOf(box);

    if (event.key === "Backspace" && box.value === "" && index > 0) {
      event.preventDefault();
      moveTo(boxes[index - 1], false);
    } else if (separators.has(event.key)) {
      event.preventDefault();

      if (box.value !== "") {
        moveTo(boxes[index + 1], true);
      }
    }
  };

  const paste = (event: ClipboardEvent<HTMLInputElement>) => {
    const pasted = pastedParts(event.clipboardData.getData("text"), order);

    if (pasted !== null) {
      event.preventDefault();
      onPartsChange(pasted);
      moveTo(boxesOf(groupRef).at(-1), false);
    }
  };

  const children = (
    <>
      {order.map((part) => (
        <div key={part} className="flex flex-col gap-1">
          <label
            htmlFor={`${id}-${part}`}
            className="text-muted-foreground text-sm font-semibold"
          >
            {messages.dateField[part]}
          </label>
          <input
            id={`${id}-${part}`}
            data-part={part}
            type="text"
            inputMode="numeric"
            autoComplete={
              autoComplete === "bday" ? `bday-${part}` : autoComplete
            }
            value={parts[part]}
            disabled={disabled}
            aria-invalid={ariaInvalid}
            maxLength={lengths[part]}
            className={cn(boxStyles, boxWidths[part])}
            onChange={(event) => {
              change(part, event.currentTarget.value, event.currentTarget);
            }}
            onKeyDown={keyDown}
            onPaste={paste}
          />
        </div>
      ))}
      <input
        {...inputProps}
        data-date-field-value=""
        type="text"
        aria-hidden="true"
        tabIndex={-1}
        className="sr-only"
        // A click on the label, or a form that finds an error, focuses this input. The first
        // empty box takes the focus instead.
        onFocus={() => {
          const boxes = boxesOf(groupRef);
          moveTo(boxes.find((box) => box.value === "") ?? boxes[0], false);
        }}
      />
    </>
  );

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        "aria-describedby": describedBy,
        "aria-labelledby": labelledBy,
        children,
        className: cn(
          "group/date-field flex flex-wrap items-end gap-3",
          className
        ),
        role: "group",
      },
      groupProps
    ),
    ref: groupRef,
    render,
    // Sets `data-invalid` and `data-disabled`, like the other field controls.
    state: { disabled, invalid },
  });
};

export type DateFieldProps = Omit<
  useRender.ComponentProps<"div">,
  "defaultValue" | "onChange"
> & {
  /** The date as `YYYY-MM-DD`, when you control it. An empty string means no date. */
  value?: string;
  /** The date it starts with, as `YYYY-MM-DD`, when it controls itself. */
  defaultValue?: string;
  /**
   * Called with the date as `YYYY-MM-DD` when the boxes make a real date, and with an empty
   * string when they stop making one.
   */
  onValueChange?: (value: string) => void;
  /** The first date people may enter, as `YYYY-MM-DD`. */
  min?: string;
  /** The last date people may enter, as `YYYY-MM-DD`. */
  max?: string;
  /** Submits the date as `YYYY-MM-DD` with a form, under this name. A `Field`'s `name` wins. */
  name?: string;
  /** Asks for a date before the form submits. */
  required?: boolean;
  /** Stops people from typing. */
  disabled?: boolean;
  /**
   * The language, such as `"en-GB"`. It sets the order of the boxes and the format of the dates
   * in errors. It defaults to the `locale` of the `LocaleProvider`, and then to the browser's.
   */
  locale?: string;
  /** Pass `"bday"` for a birthday, so browsers and password managers can fill it in. */
  autoComplete?: "bday" | "off";
};

/**
 * Three boxes for a date that people know by heart, such as a birthday: a day, a month, and a
 * year, in the order of their language. The boxes open the number keyboard on phones, move on
 * when full, and go back with Backspace. It checks for a real date and for `min` and `max`, and
 * works with `Field` and `Form` like an input. Put it in a `Field` with a `FieldLabel`.
 */
export const DateField = definePart(
  "DateField",
  ({
    value,
    defaultValue,
    onValueChange,
    min,
    max,
    name,
    required,
    disabled,
    locale: localeProp,
    autoComplete,
    ...groupProps
  }: DateFieldProps) => {
    const { locale: providerLocale, messages } = useLocale();
    const locale = localeProp ?? providerLocale;
    const order = useMemo(() => orderOf(locale), [locale]);
    const [parts, setParts] = useState(() => partsOf(value ?? defaultValue));
    const [seenValue, setSeenValue] = useState(value);

    // A new value from the app fills the boxes, unless it is already the date in them.
    if (value !== seenValue) {
      setSeenValue(value);

      if (value !== undefined && value !== isoOf(parts)) {
        setParts(partsOf(value));
      }
    }

    const format = useMemo(() => {
      const dateFormat = new Intl.DateTimeFormat(locale, {
        dateStyle: "medium",
      });

      return (iso: string) => {
        const { day, month, year } = partsOf(iso);

        return dateFormat.format(
          new Date(Number(year), Number(month) - 1, Number(day))
        );
      };
    }, [locale]);

    const error = errorOf({
      format,
      max,
      min,
      parts,
      words: messages.dateField,
    });

    const changeParts = (next: Parts) => {
      setParts(next);

      const iso = isoOf(next);

      if (iso !== isoOf(parts)) {
        onValueChange?.(iso);
      }
    };

    return (
      <BaseField.Control
        value={rawOf(parts)}
        name={name}
        required={required}
        disabled={disabled}
        render={(controlProps, state) => (
          <DateFieldGroup
            controlProps={controlProps}
            invalid={state.valid === false}
            disabled={state.disabled}
            parts={parts}
            order={order}
            error={error}
            autoComplete={autoComplete}
            onPartsChange={changeParts}
            groupProps={groupProps}
          />
        )}
      />
    );
  }
);
