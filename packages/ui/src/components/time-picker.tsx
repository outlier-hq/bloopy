"use client";

import { Field as BaseField } from "@base-ui/react/field";
import { useId, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import { showCutOffText } from "../lib/cut-off-text.ts";
import { useLocale } from "../lib/locale.tsx";
import { usePress } from "../lib/use-press.ts";
import { useSheetQuery } from "../lib/use-sheet-query.ts";
import { Button } from "./button.tsx";
import { PopoverContent, Popover, PopoverTrigger } from "./popover.tsx";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "./sheet.tsx";
import {
  WheelPicker,
  WheelPickerGroup,
  WheelPickerItem,
} from "./wheel-picker.tsx";

/** The time the wheels show before people pick one: 9:00. */
const startTime = { hours: 9, minutes: 0 };

/* A time of day, in hours (0 to 23) and minutes. */
interface Time {
  hours: number;
  minutes: number;
}

const pad = (value: number) => String(value).padStart(2, "0");

/* The time as `HH:mm`, the format of `<input type="time">`. */
const toTimeString = ({ hours, minutes }: Time) =>
  `${pad(hours)}:${pad(minutes)}`;

/* Reads `HH:mm`. A wrong string reads as the start time, so the wheels always have a row. */
const parseTime = (value: string | null): Time => {
  const match = /^(?<hours>\d{1,2}):(?<minutes>\d{2})/u.exec(value ?? "");
  const hours = Number(match?.groups?.hours ?? Number.NaN);
  const minutes = Number(match?.groups?.minutes ?? Number.NaN);

  if (hours >= 0 && hours < 24 && minutes >= 0 && minutes < 60) {
    return { hours, minutes };
  }

  return startTime;
};

/* A date on a fixed day at the time, for `Intl.DateTimeFormat`. */
const dateAt = ({ hours, minutes }: Time) =>
  new Date(2000, 0, 1, hours, minutes);

/** How a language writes the time: a 12-hour clock or not, and where the AM and PM go. */
interface Clock {
  /** `h12` counts 12, 1, ... 11. `h11` counts 0 to 11. `h23` counts 0 to 23. */
  cycle: "h11" | "h12" | "h23";
  /** The AM and PM words, such as "AM" and "PM", or "午前" and "午後". */
  periods: [string, string];
  /** Whether AM and PM come before the hour, as in Japanese and Korean. */
  periodFirst: boolean;
  /** The mark between the hours and the minutes, such as ":" or ".". */
  separator: string;
}

const clockOf = (
  locale: string | undefined,
  hour12: boolean | undefined
): Clock => {
  const detected = new Intl.DateTimeFormat(locale, {
    hour: "numeric",
  }).resolvedOptions().hourCycle;

  const twelve = hour12 ?? (detected === "h11" || detected === "h12");
  let cycle: Clock["cycle"] = "h23";

  if (twelve) {
    cycle = detected === "h11" ? "h11" : "h12";
  }

  const format = new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    hourCycle: twelve ? "h12" : "h23",
    minute: "2-digit",
  });

  const morning = format.formatToParts(dateAt({ hours: 9, minutes: 30 }));
  const evening = format.formatToParts(dateAt({ hours: 21, minutes: 30 }));
  const types = morning.map((part) => part.type);
  const hourAt = types.indexOf("hour");
  const periodAt = types.indexOf("dayPeriod");

  return {
    cycle,
    periodFirst: periodAt !== -1 && periodAt < hourAt,
    periods: [
      morning.find((part) => part.type === "dayPeriod")?.value ?? "AM",
      evening.find((part) => part.type === "dayPeriod")?.value ?? "PM",
    ],
    separator:
      morning[hourAt + 1]?.type === "literal"
        ? morning[hourAt + 1].value.trim()
        : ":",
  };
};

/* The hours on the wheel, in the order of a clock face, as hour-of-day numbers for the period. */
const hoursOf = (cycle: Clock["cycle"]) => {
  if (cycle === "h23") {
    return Array.from({ length: 24 }, (_, hour) => hour);
  }

  // 12, 1, 2, ... 11 on a 12-hour clock. 0, 1, ... 11 on the h11 clock.
  return Array.from({ length: 12 }, (_, index) =>
    cycle === "h12" && index === 0 ? 12 : index
  );
};

/* The number on the hour wheel for an hour of the day. */
const wheelHour = (hours: number, cycle: Clock["cycle"]) => {
  if (cycle === "h23") {
    return hours;
  }

  const hour = hours % 12;

  return cycle === "h12" && hour === 0 ? 12 : hour;
};

/* The minutes on the wheel. A minute off the step, such as 08:32, gets its own row. */
const minutesOf = (step: number, current: number) => {
  const size = Math.max(1, Math.min(60, Math.round(step)));

  const minutes = Array.from(
    { length: Math.ceil(60 / size) },
    (_, index) => index * size
  );

  return minutes.includes(current)
    ? minutes
    : [...minutes, current].toSorted((a, b) => a - b);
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

  // Not `prop ?? own`: a controlled value can be `null`, which means no time.
  if (prop === undefined) {
    return [own, set] as const;
  }

  return [prop, set] as const;
};

export interface TimePickerProps {
  /** The picked time as `HH:mm` on a 24-hour clock, such as `"07:30"`, when you control it. `null` means none yet. */
  value?: string | null;
  /** The time it starts with, when it controls itself. */
  defaultValue?: string | null;
  /** Called with the new time as `HH:mm` when a wheel comes to rest on another row. */
  onValueChange?: (value: string) => void;
  /** Whether the wheels are open, when you control it. */
  open?: boolean;
  /** Whether the wheels start open, when it controls itself. */
  defaultOpen?: boolean;
  /** Called when the wheels open or close. */
  onOpenChange?: (open: boolean) => void;
  /** The minutes between two rows of the minute wheel, such as `5` or `15`. */
  minuteStep?: number;
  /**
   * Shows a 12-hour clock with an AM and PM wheel (`true`), or a 24-hour clock (`false`). By
   * default it follows the language.
   */
  hour12?: boolean;
  /** What the trigger shows before a time is picked. */
  placeholder?: ReactNode;
  /** Names the wheels for screen readers, and titles the sheet on phones. */
  title?: string;
  /** Stops people from opening the wheels. */
  disabled?: boolean;
  /**
   * The language of the time, such as `"en-GB"`. It sets the clock and the format on the trigger.
   * It defaults to the `locale` of the `LocaleProvider`, and then to the browser's.
   */
  locale?: string;
  /**
   * Shows the wheels in a bottom sheet. By default it is a sheet on phones (screens narrower than
   * 640px, and touch screens shorter than 500px) and a popover everywhere else.
   */
  sheet?: boolean;
  /** Plays a soft tick as each row passes the band. Needs a FeedbackProvider. */
  cue?: boolean;
  /** Submits the time as `HH:mm` with a form, under this name. */
  name?: string;
  /** The id of the trigger. */
  id?: string;
  /** Classes for the trigger. */
  className?: string;
}

interface TimePickerTriggerProps {
  sheet: boolean;
  id: string | undefined;
  disabled: boolean;
  className: string | undefined;
  /** The time as `HH:mm`, or an empty string. */
  timeString: string;
  /** The formatted time, or the placeholder. */
  label: ReactNode;
}

/*
 * The field: a button in the soft well of `Input`, with a chunky clock icon that sinks when
 * pressed, as on `DatePicker`. The name also reads the time, such as "Reminder, 7:30 AM".
 */
const TimePickerTrigger = ({
  sheet,
  id,
  disabled,
  className,
  timeString,
  label,
}: TimePickerTriggerProps) => {
  const pressProps = usePress(false);
  const labelId = useId();
  const Trigger = sheet ? SheetTrigger : PopoverTrigger;

  const control = (
    <BaseField.Control
      value={timeString}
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
        "group/time-picker border-input bg-card text-foreground flex h-12 w-full min-w-0 cursor-pointer items-center justify-between gap-3 rounded-lg border-2 ps-4 pe-2 text-start text-base font-semibold select-none",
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
          "min-w-0 flex-1 truncate tabular-nums",
          timeString === "" && "text-muted-foreground"
        )}
        onPointerEnter={showCutOffText}
      >
        {label}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "bg-primary-soft text-primary-ink flex size-8 shrink-0 items-center justify-center rounded-full",
          "shadow-[0_var(--press-depth-sm)_0_0_color-mix(in_oklch,var(--primary-soft),var(--primary)_30%)]",
          "ease-spring transition-[translate,box-shadow] duration-(--duration-release)",
          "group-data-pressed/time-picker:translate-y-(--press-depth-sm) group-data-pressed/time-picker:shadow-none group-data-pressed/time-picker:duration-(--duration-press) group-data-pressed/time-picker:ease-out",
          "group-data-disabled/time-picker:bg-border group-data-disabled/time-picker:text-muted-foreground group-data-disabled/time-picker:shadow-none"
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
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7.5V12l3 2" />
        </svg>
      </span>
    </Trigger>
  );
};

interface TimeWheelsProps {
  time: Time;
  clock: Clock;
  minuteStep: number;
  locale: string | undefined;
  title: string;
  cue: boolean;
  onChange: (time: Time) => void;
}

/*
 * The hour, minute, and AM and PM wheels. A time reads hours first, from left to right, in every
 * language, so the group stays left to right in a right-to-left layout.
 */
const TimeWheels = ({
  time,
  clock,
  minuteStep,
  locale,
  title,
  cue,
  onChange,
}: TimeWheelsProps) => {
  const { messages } = useLocale();
  const evening = time.hours >= 12;

  const hourFormat = useMemo(
    () =>
      new Intl.NumberFormat(locale, {
        minimumIntegerDigits: clock.cycle === "h23" ? 2 : 1,
        useGrouping: false,
      }),
    [locale, clock.cycle]
  );

  const minuteFormat = useMemo(
    () =>
      new Intl.NumberFormat(locale, {
        minimumIntegerDigits: 2,
        useGrouping: false,
      }),
    [locale]
  );

  const periodWheel = clock.cycle !== "h23" && (
    <WheelPicker
      aria-label={messages.timePicker.period}
      cue={cue}
      value={evening ? "pm" : "am"}
      onValueChange={(period) => {
        const hour = time.hours % 12;
        onChange({ ...time, hours: period === "pm" ? hour + 12 : hour });
      }}
    >
      <WheelPickerItem value="am">{clock.periods[0]}</WheelPickerItem>
      <WheelPickerItem value="pm">{clock.periods[1]}</WheelPickerItem>
    </WheelPicker>
  );

  return (
    // A field of its own: in an app's `Field`, the wheels would take its label and its value.
    <BaseField.Root className="contents">
      <WheelPickerGroup
        dir="ltr"
        aria-label={title}
        className="mx-auto w-full max-w-72"
      >
        {clock.periodFirst && periodWheel}
        <WheelPicker
          aria-label={messages.timePicker.hours}
          cue={cue}
          value={String(wheelHour(time.hours, clock.cycle))}
          onValueChange={(value) => {
            const hour = Number(value) % (clock.cycle === "h23" ? 24 : 12);
            onChange({
              ...time,
              hours: clock.cycle === "h23" || !evening ? hour : hour + 12,
            });
          }}
        >
          {hoursOf(clock.cycle).map((hour) => (
            <WheelPickerItem key={hour} value={String(hour)}>
              {hourFormat.format(hour)}
            </WheelPickerItem>
          ))}
        </WheelPicker>
        <span
          aria-hidden="true"
          className="font-display text-primary-ink relative text-xl font-semibold"
        >
          {clock.separator}
        </span>
        <WheelPicker
          aria-label={messages.timePicker.minutes}
          cue={cue}
          value={String(time.minutes)}
          onValueChange={(value) => {
            onChange({ ...time, minutes: Number(value) });
          }}
        >
          {minutesOf(minuteStep, time.minutes).map((minute) => (
            <WheelPickerItem key={minute} value={String(minute)}>
              {minuteFormat.format(minute)}
            </WheelPickerItem>
          ))}
        </WheelPicker>
        {!clock.periodFirst && periodWheel}
      </WheelPickerGroup>
    </BaseField.Root>
  );
};

/* Focuses the chosen hour, so the arrow keys spin it at once. */
const hourToFocus = (popup: HTMLElement | null) =>
  popup?.querySelector<HTMLElement>('[role="radio"][aria-checked="true"]') ??
  true;

/**
 * A field for picking a time of day, such as a daily reminder. The trigger sits in the same soft
 * well as `Input`. It opens hour and minute wheels, with an AM and PM wheel where the language
 * uses a 12-hour clock, in a popover on a desktop and in a bottom sheet on a phone. The time
 * changes as each wheel comes to rest. Put it in a `Field` with a `FieldLabel` to name it.
 */
export const TimePicker = ({
  value: valueProp,
  defaultValue = null,
  onValueChange,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  minuteStep = 1,
  hour12,
  placeholder: placeholderProp,
  title: titleProp,
  disabled = false,
  locale: localeProp,
  sheet,
  cue = true,
  name,
  id,
  className,
}: TimePickerProps) => {
  const phone = useSheetQuery(sheet === undefined);
  const asSheet = sheet ?? phone;
  const popupRef = useRef<HTMLDivElement>(null);
  const [value, setValue] = useControllable(valueProp, defaultValue);
  const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange);
  const { locale: providerLocale, messages } = useLocale();
  const locale = localeProp ?? providerLocale;
  const title = titleProp ?? messages.timePicker.title;
  const clock = useMemo(() => clockOf(locale, hour12), [locale, hour12]);
  const time = parseTime(value);
  const timeString = value === null ? "" : toTimeString(time);

  const format = useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        hour: "numeric",
        hourCycle: clock.cycle,
        minute: "2-digit",
      }),
    [locale, clock.cycle]
  );

  const placeholder =
    placeholderProp === undefined
      ? messages.timePicker.placeholder
      : placeholderProp;

  const change = (next: Time) => {
    const nextString = toTimeString(next);

    if (nextString !== timeString) {
      setValue(nextString);
      onValueChange?.(nextString);
    }
  };

  // Done keeps the time on the wheels, so the start time counts when people do not spin.
  const done = () => {
    change(time);
    setOpen(false);
  };

  const focusHour = () => hourToFocus(popupRef.current);

  const trigger = (
    <TimePickerTrigger
      sheet={asSheet}
      id={id}
      disabled={disabled}
      className={className}
      timeString={timeString}
      label={value === null ? placeholder : format.format(dateAt(time))}
    />
  );

  const hiddenInput = name !== undefined && (
    <input type="hidden" name={name} value={timeString} />
  );

  const wheels = (
    <TimeWheels
      time={time}
      clock={clock}
      minuteStep={minuteStep}
      locale={locale}
      title={title}
      cue={cue}
      onChange={change}
    />
  );

  if (asSheet) {
    return (
      <Sheet open={open} onOpenChange={setOpen}>
        {trigger}
        {hiddenInput}
        <SheetContent ref={popupRef} initialFocus={focusHour}>
          <SheetTitle>{title}</SheetTitle>
          {wheels}
          <Button block onClick={done}>
            {messages.timePicker.done}
          </Button>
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
        initialFocus={focusHour}
        align="start"
        className="flex w-72 max-w-[calc(100vw-1rem)] flex-col gap-3 p-3"
      >
        {wheels}
        <Button block size="sm" onClick={done}>
          {messages.timePicker.done}
        </Button>
      </PopoverContent>
    </Popover>
  );
};
