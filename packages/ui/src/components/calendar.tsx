"use client";

import { useDirection } from "@base-ui/react/direction-provider";
import { mergeProps } from "@base-ui/react/merge-props";
import {
  createContext,
  use,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ButtonHTMLAttributes } from "react";
import { DayPicker } from "react-day-picker";
import type {
  ChevronProps,
  ClassNames,
  DayButtonProps,
  DayPickerProps,
  Labels,
} from "react-day-picker";

import { cn } from "../lib/cn.ts";
import type { FeedbackCue } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";
import type { Messages } from "../lib/locale.tsx";
import { usePress } from "../lib/use-press.ts";
import { buttonStyles } from "./button.tsx";

/* The cue that a day plays when it is pressed. */
const CalendarCueContext = createContext<FeedbackCue | false>("pop");

const classNames: Partial<ClassNames> = {
  button_next: cn(
    buttonStyles({ size: "icon-sm", variant: "secondary" }),
    "aria-disabled:text-muted-foreground aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
  ),
  button_previous: cn(
    buttonStyles({ size: "icon-sm", variant: "secondary" }),
    "aria-disabled:text-muted-foreground aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
  ),
  caption_label:
    "font-display flex items-center gap-1 text-xl leading-none font-semibold text-balance",
  day: "relative flex flex-1 items-center justify-center p-0 text-center",
  dropdown: "absolute inset-0 cursor-pointer opacity-0",
  dropdown_root: "relative",
  dropdowns: "flex items-center gap-2",
  hidden: "invisible",
  month: "flex w-full flex-col gap-3",
  month_caption: "flex h-10 items-center justify-center px-12",
  month_grid: "w-full border-collapse",
  months: "relative flex flex-col gap-6",
  nav: "pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between [&>button]:pointer-events-auto",
  // The range band runs behind the days, from the round start to the round end.
  range_end: "bg-primary-soft rounded-e-full",
  range_middle: "bg-primary-soft first:rounded-s-full last:rounded-e-full",
  range_start: "bg-primary-soft rounded-s-full",
  week: "mt-1 flex w-full",
  weekday:
    "text-muted-foreground flex h-8 flex-1 items-center justify-center text-sm font-extrabold",
  weekdays: "flex",
};

/* A thick round chevron. It points the other way in right-to-left text. */
const Chevron = ({ className, orientation = "left" }: ChevronProps) => {
  const paths = {
    down: "m6 9.5 6 6 6-6",
    left: "m14.5 6-6 6 6 6",
    right: "m9.5 6 6 6-6 6",
    up: "m6 14.5 6-6 6 6",
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={3.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(
        "size-[1.25em] shrink-0",
        (orientation === "left" || orientation === "right") &&
          "rtl:-scale-x-100",
        className
      )}
      aria-hidden="true"
    >
      <path d={paths[orientation]} />
    </svg>
  );
};

/* The previous and next month buttons. They sink when pressed, like an IconButton. */
const NavButton = (props: ButtonHTMLAttributes<HTMLButtonElement>) => {
  const pressProps = usePress();

  return <button type="button" {...mergeProps(pressProps, props)} />;
};

/* One day: a big round bubble. The chosen day is a raised primary bubble that pops in. */
const CalendarDayButton = ({
  className,
  day: _day,
  modifiers,
  ...props
}: DayButtonProps) => {
  const cue = use(CalendarCueContext);
  const pressProps = usePress(cue);
  const ref = useRef<HTMLButtonElement>(null);

  // DayPicker moves focus by marking a day as focused. Its own day button does the same.
  useEffect(() => {
    if (modifiers.focused) {
      ref.current?.focus();
    }
  }, [modifiers.focused]);

  const raised = modifiers.selected && !modifiers.range_middle;

  // Pop only when the day becomes selected, not when a calendar opens with a value.
  const [wasRaised, setWasRaised] = useState(raised);
  const [popped, setPopped] = useState(false);

  if (raised !== wasRaised) {
    setWasRaised(raised);
    setPopped(raised);
  }

  return (
    <button
      ref={ref}
      type="button"
      className={cn(
        "focus-ring relative flex size-11 cursor-pointer items-center justify-center rounded-full text-base font-bold tabular-nums select-none [-webkit-tap-highlight-color:transparent]",
        raised
          ? [
              "chunky bg-primary text-primary-foreground font-extrabold [--chunky-depth:var(--press-depth-sm)] [--chunky-edge:var(--primary-edge)]",
              popped && "animate-pop-in motion-reduce:animate-none",
            ]
          : [
              "text-foreground hover:bg-muted transition-spring",
              "data-pressed:scale-90 data-pressed:duration-(--duration-press) data-pressed:ease-out",

              modifiers.today &&
                "bg-primary-soft text-primary-ink hover:bg-primary-soft font-extrabold",

              modifiers.range_middle &&
                "text-primary-ink hover:bg-[color-mix(in_oklch,var(--primary-soft),var(--primary)_12%)]",

              modifiers.outside && "text-muted-foreground",

              modifiers.disabled &&
                "text-muted-foreground cursor-not-allowed line-through opacity-50 hover:bg-transparent",
            ],
        className
      )}
      {...mergeProps(pressProps, props)}
    />
  );
};

/*
 * The name of a day, such as "Sunday, November 29, 2026". DayPicker's own name says "29th", which
 * does not contain the "29" that people see, so voice control cannot match it (WCAG 2.5.3). The
 * date follows DayPicker's `locale` when the calendar has one, and the `LocaleProvider` otherwise.
 */
const dayLabel =
  (
    words: Messages["calendar"],
    locale: string | undefined
  ): Labels["labelDayButton"] =>
  (date, modifiers, options) => {
    let label = new Intl.DateTimeFormat(locale ?? options?.locale?.code, {
      dateStyle: "full",
      numberingSystem: options?.numerals,
      timeZone: options?.timeZone,
    }).format(date);

    if (modifiers.today) {
      label = words.today(label);
    }

    if (modifiers.selected) {
      label = words.selected(label);
    }

    return label;
  };

export type CalendarProps = DayPickerProps & {
  /** The feedback cue to play when a day is pressed. Pass `false` for none. */
  cue?: FeedbackCue | false;
};

/**
 * A month of big round days. Pressing a day sinks it, and the chosen day pops up as a raised
 * bubble. Today has a soft tint. Built on DayPicker, which gives the grid its keyboard support and
 * screen reader names. Pass `mode="single"` or `mode="range"` with `selected` and `onSelect`.
 */
export const Calendar = ({
  className,
  classNames: classNamesProp,
  components,
  cue = "pop",
  dir,
  labels,
  showOutsideDays = true,
  ...props
}: CalendarProps) => {
  const direction = useDirection();
  const { locale, messages } = useLocale();
  // DayPicker's own `locale` wins over the provider, so the day names match the month.
  const dayLocale = props.locale === undefined ? locale : undefined;

  const labelDayButton = useMemo(
    () => dayLabel(messages.calendar, dayLocale),
    [messages.calendar, dayLocale]
  );

  return (
    <CalendarCueContext value={cue}>
      <DayPicker
        dir={dir ?? direction}
        showOutsideDays={showOutsideDays}
        className={cn("relative w-full min-w-77 select-none", className)}
        classNames={{ ...classNames, ...classNamesProp }}
        labels={{ labelDayButton, ...labels }}
        components={{
          Chevron,
          DayButton: CalendarDayButton,
          NextMonthButton: NavButton,
          PreviousMonthButton: NavButton,
          ...components,
        }}
        {...props}
      />
    </CalendarCueContext>
  );
};
