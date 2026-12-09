import { Field as BaseField } from "@base-ui/react/field";
import { useId, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { PropsBase } from "react-day-picker";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";
import { usePress } from "../lib/use-press.ts";
import { useSheetQuery } from "../lib/use-sheet-query.ts";
import { Calendar } from "./calendar.tsx";
import { PopoverContent, Popover, PopoverTrigger } from "./popover.tsx";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "./sheet.tsx";

/* The date as `YYYY-MM-DD` in local time, the format of `<input type="date">`. */
const toDateString = (date: Date) =>
  [
    String(date.getFullYear()).padStart(4, "0"),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");

const sameDay = (a: Date | null, b: Date | null) =>
  a !== null && b !== null && toDateString(a) === toDateString(b);

/** The calendar props that the date picker passes through, such as `disabled` days. */
export type DatePickerCalendarProps = Omit<
  PropsBase,
  "mode" | "required" | "selected" | "onSelect" | "defaultMonth"
>;

export interface DatePickerProps {
  /** The picked date, when you control it. `null` means no date yet. */
  value?: Date | null;
  /** The date it starts with, when it controls itself. */
  defaultValue?: Date | null;
  /** Called when people pick a day. */
  onValueChange?: (value: Date) => void;
  /** Whether the calendar is open, when you control it. */
  open?: boolean;
  /** Whether the calendar starts open, when it controls itself. */
  defaultOpen?: boolean;
  /** Called when the calendar opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /** What the trigger shows before a date is picked. */
  placeholder?: ReactNode;
  /** Names the calendar for screen readers, and titles the sheet on phones. */
  title?: string;
  /** Stops people from opening the calendar. */
  disabled?: boolean;
  /**
   * The language of the date on the trigger, such as `"en-GB"`. It defaults to the `locale` of the
   * `LocaleProvider`, and then to the browser's.
   */
  locale?: Intl.LocalesArgument;
  /** How the trigger formats the date. */
  formatOptions?: Intl.DateTimeFormatOptions;
  /**
   * Shows the calendar in a bottom sheet. By default it is a sheet on phones (screens narrower
   * than 640px, and touch screens shorter than 500px) and a popover everywhere else.
   */
  sheet?: boolean;
  /** Plays a pop when people pick a day. Needs a FeedbackProvider. */
  cue?: boolean;
  /** Submits the date as `YYYY-MM-DD` with a form, under this name. */
  name?: string;
  /** The id of the trigger. */
  id?: string;
  /** Classes for the trigger. */
  className?: string;
  /**
   * Props for the calendar, such as `disabled` days, `startMonth`, `endMonth`, `weekStartsOn`, or
   * a DayPicker `locale` to translate the month and the weekdays.
   */
  calendarProps?: DatePickerCalendarProps;
}

const defaultFormat: Intl.DateTimeFormatOptions = { dateStyle: "medium" };

interface DatePickerTriggerProps {
  sheet: boolean;
  id: string | undefined;
  disabled: boolean;
  className: string | undefined;
  /** The date as `YYYY-MM-DD`, or an empty string. */
  dateString: string;
  /** The formatted date, or the placeholder. */
  label: ReactNode;
}

/*
 * The field: a button in the soft well of `Input` and `Select`, with a chunky calendar icon that
 * sinks when pressed. Field.Control registers it with a Field, so a FieldLabel names it. The name
 * also reads the date, so people hear "Start date, Dec 9, 2026", not only "Start date".
 */
const DatePickerTrigger = ({
  sheet,
  id,
  disabled,
  className,
  dateString,
  label,
}: DatePickerTriggerProps) => {
  const pressProps = usePress(false);
  const labelId = useId();
  const Trigger = sheet ? SheetTrigger : PopoverTrigger;

  const control = (
    <BaseField.Control
      value={dateString}
      disabled={disabled}
      render={(props) => {
        const labelledBy = props["aria-labelledby"];

        return (
          <button
            {...props}
            type="button"
            aria-labelledby={
              labelledBy === undefined ? undefined : `${labelledBy} ${labelId}`
            }
          />
        );
      }}
    />
  );

  return (
    <Trigger
      id={id}
      disabled={disabled}
      render={control}
      className={cn(
        "group/date-picker border-input bg-card text-foreground flex h-12 w-full min-w-0 cursor-pointer items-center justify-between gap-3 rounded-lg border-2 ps-4 pe-2 text-start text-base font-semibold select-none",
        "shadow-[inset_0_3px_0_0_var(--muted)] transition-[border-color,box-shadow,background-color] duration-150 [-webkit-tap-highlight-color:transparent]",
        "data-popup-open:border-primary hover:border-[color-mix(in_oklch,var(--input),var(--primary)_35%)]",
        "focus-visible:border-primary outline-none focus-visible:shadow-[inset_0_3px_0_0_var(--muted),0_0_0_4px_color-mix(in_oklch,var(--ring),transparent_55%)]",
        "data-invalid:border-destructive data-invalid:bg-destructive-soft",
        "data-disabled:bg-muted data-disabled:text-muted-foreground data-disabled:hover:border-input data-disabled:cursor-not-allowed",
        className
      )}
      {...pressProps}
    >
      <span
        id={labelId}
        className={cn(
          "min-w-0 flex-1 truncate",
          dateString === "" && "text-muted-foreground"
        )}
      >
        {label}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "bg-primary-soft text-primary-ink flex size-8 shrink-0 items-center justify-center rounded-full",
          "shadow-[0_var(--press-depth-sm)_0_0_color-mix(in_oklch,var(--primary-soft),var(--primary)_30%)]",
          "ease-spring transition-[translate,box-shadow] duration-(--duration-release)",
          "group-data-pressed/date-picker:translate-y-(--press-depth-sm) group-data-pressed/date-picker:shadow-none group-data-pressed/date-picker:duration-(--duration-press) group-data-pressed/date-picker:ease-out",
          "group-data-disabled/date-picker:bg-border group-data-disabled/date-picker:text-muted-foreground group-data-disabled/date-picker:shadow-none"
        )}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4"
        >
          <rect x="3.5" y="5" width="17" height="15.5" rx="4" />
          <path d="M3.5 10h17M8 3v4M16 3v4" />
        </svg>
      </span>
    </Trigger>
  );
};

/* State that the caller may control: the prop wins, and the own state follows each change. */
const useControllable = <T,>(
  prop: T | undefined,
  initial: T,
  onChange?: (next: T) => void
) => {
  const [own, setOwn] = useState(initial);

  const set = (next: T) => {
    setOwn(next);
    onChange?.(next);
  };

  // Not `prop ?? own`: a controlled value can be `null`, which means no date.
  if (prop === undefined) {
    return [own, set] as const;
  }

  return [prop, set] as const;
};

/* Focuses the chosen day, or today, so the arrow keys work at once. */
const dayToFocus = (popup: HTMLElement | null) =>
  popup?.querySelector<HTMLElement>('[role="gridcell"] button[tabindex="0"]') ??
  true;

/**
 * A field for picking one day. The trigger sits in the same soft well as `Input` and `Select`.
 * It opens a calendar in a popover on a desktop and in a bottom sheet on a phone. Picking a day
 * closes the calendar and plays a pop. Put it in a `Field` with a `FieldLabel` to name it.
 */
export const DatePicker = ({
  value: valueProp,
  defaultValue = null,
  onValueChange,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  placeholder: placeholderProp,
  title: titleProp,
  disabled = false,
  locale: localeProp,
  formatOptions = defaultFormat,
  sheet,
  cue = true,
  name,
  id,
  className,
  calendarProps,
}: DatePickerProps) => {
  const phone = useSheetQuery(sheet === undefined);
  const asSheet = sheet ?? phone;
  const popupRef = useRef<HTMLDivElement>(null);
  const [value, setValue] = useControllable(valueProp, defaultValue);
  const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange);
  const { locale: providerLocale, messages } = useLocale();
  const locale = localeProp ?? providerLocale;
  const title = titleProp ?? messages.datePicker.title;

  const placeholder =
    placeholderProp === undefined
      ? messages.datePicker.placeholder
      : placeholderProp;

  const format = useMemo(
    () => new Intl.DateTimeFormat(locale, formatOptions),
    [locale, formatOptions]
  );

  const pick = (day: Date) => {
    if (!sameDay(day, value)) {
      setValue(day);
      onValueChange?.(day);
    }

    setOpen(false);
  };

  const focusDay = () => dayToFocus(popupRef.current);
  const dateString = value === null ? "" : toDateString(value);

  const trigger = (
    <DatePickerTrigger
      sheet={asSheet}
      id={id}
      disabled={disabled}
      className={className}
      dateString={dateString}
      label={value === null ? placeholder : format.format(value)}
    />
  );

  const hiddenInput = name !== undefined && (
    <input type="hidden" name={name} value={dateString} />
  );

  const calendar = (
    <Calendar
      {...calendarProps}
      mode="single"
      required
      selected={value ?? undefined}
      defaultMonth={value ?? undefined}
      onSelect={pick}
      cue={cue && "pop"}
    />
  );

  if (asSheet) {
    return (
      <Sheet open={open} onOpenChange={setOpen}>
        {trigger}
        {hiddenInput}
        <SheetContent ref={popupRef} initialFocus={focusDay}>
          <SheetTitle>{title}</SheetTitle>
          <div className="mx-auto w-full max-w-sm">{calendar}</div>
          {/* Swiping and the backdrop are hard to reach with a screen reader on a touch screen. */}
          <SheetClose className="sr-only">{messages.sheet.close}</SheetClose>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      {trigger}
      {hiddenInput}
      <PopoverContent
        ref={popupRef}
        aria-label={title}
        initialFocus={focusDay}
        align="start"
        className="max-w-[calc(100vw-1rem)] p-3"
      >
        {calendar}
      </PopoverContent>
    </Popover>
  );
};
