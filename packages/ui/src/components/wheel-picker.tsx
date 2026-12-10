"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { useRender } from "@base-ui/react/use-render";
import {
  createContext,
  use,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";

/* The gesture numbers. See docs/design/gestures.md. */

/** How long the scroll must rest before the row in the band becomes the value, in milliseconds. */
const settleDelay = 120;

/** The shortest time between two ticks, in milliseconds, so a fast spin does not buzz. */
const tickGap = 40;

/** How many rows Page Up and Page Down move. */
const pageRows = 5;

/* The keys that jump, and how many rows. Base UI moves one row with the arrow keys. */
const jumps = new Map([
  ["End", Infinity],
  ["Home", -Infinity],
  ["PageDown", pageRows],
  ["PageUp", -pageRows],
]);

/* Whether the wheel sits in a WheelPickerGroup, which draws one band across all its wheels. */
const WheelGroupContext = createContext(false);

const rowsOf = (scroller: HTMLElement) => [
  ...scroller.querySelectorAll<HTMLElement>('[role="radio"]'),
];

/* The scroll position that puts a row in the middle of the band. */
const offsetOf = (scroller: HTMLElement, row: HTMLElement) =>
  row.offsetTop - (scroller.clientHeight - row.offsetHeight) / 2;

/* The index of the row in the band. Rows have one height, so it is the scroll over the row height. */
const centerIndex = (scroller: HTMLElement, rows: HTMLElement[]) => {
  const height = rows[0]?.offsetHeight ?? 0;

  if (height === 0) {
    return -1;
  }

  return Math.min(
    rows.length - 1,
    Math.max(0, Math.round(scroller.scrollTop / height))
  );
};

const markCentered = (rows: HTMLElement[], index: number) => {
  for (const [rowIndex, row] of rows.entries()) {
    row.toggleAttribute("data-centered", rowIndex === index);
  }
};

/*
 * Follows the scroll of a wheel: marks the row in the band, calls `onTick` as rows pass it, and
 * picks the row that the wheel comes to rest on. Returns a function that stops.
 */
const followScroll = (element: HTMLElement, onTick: () => void) => {
  let frame = 0;
  let settleTimer: ReturnType<typeof setTimeout> | undefined;
  let centered = -1;
  let lastTick = 0;
  // Ticks wait for the person to touch the wheel, so it never ticks when the page loads.
  let touched = false;

  const touch = () => {
    touched = true;
  };

  const settle = () => {
    clearTimeout(settleTimer);
    const rows = rowsOf(element);
    const row = rows[centerIndex(element, rows)];

    // Until the person spins the wheel, the scroll is the app's, so it picks nothing.
    if (
      !touched ||
      row === undefined ||
      row.getAttribute("aria-checked") === "true"
    ) {
      return;
    }

    if (Object.hasOwn(row.dataset, "disabled")) {
      // The wheel stopped on a row people cannot pick, so it glides back to the chosen one.
      const checked = rows.find(
        (candidate) => candidate.getAttribute("aria-checked") === "true"
      );

      if (checked !== undefined) {
        element.scrollTo({ top: offsetOf(element, checked) });
      }

      return;
    }

    // A click picks the row through Base UI, which calls onValueChange.
    row.click();
  };

  const mark = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const rows = rowsOf(element);
      const index = centerIndex(element, rows);

      if (index !== centered) {
        markCentered(rows, index);

        const now = performance.now();

        if (touched && centered !== -1 && now - lastTick > tickGap) {
          lastTick = now;
          onTick();
        }

        centered = index;
      }
    });
  };

  const onScroll = () => {
    mark();
    clearTimeout(settleTimer);
    settleTimer = setTimeout(settle, settleDelay);
  };

  // Mark the row in the band, but do not settle: nothing scrolled yet. A settle here could pick
  // the wrong row if people touch the wheel before the timer ends.
  mark();
  element.addEventListener("scroll", onScroll, { passive: true });
  element.addEventListener("scrollend", settle);

  for (const type of ["pointerdown", "wheel", "keydown", "touchstart"]) {
    element.addEventListener(type, touch, { passive: true });
  }

  return () => {
    cancelAnimationFrame(frame);
    clearTimeout(settleTimer);
    element.removeEventListener("scroll", onScroll);
    element.removeEventListener("scrollend", settle);

    for (const type of ["pointerdown", "wheel", "keydown", "touchstart"]) {
      element.removeEventListener(type, touch);
    }
  };
};

const Band = ({ className }: { className?: string }) => (
  <div
    aria-hidden="true"
    className={cn(
      "bg-primary-soft pointer-events-none absolute inset-x-0 top-1/2 h-(--wheel-row) -translate-y-1/2 rounded-lg",
      className
    )}
  />
);

export type WheelPickerProps<Value = string> = Omit<
  BaseRadioGroup.Props<Value>,
  "className"
> & {
  className?: string;
  /** Plays a soft tick each time a row passes the band. Needs a FeedbackProvider. */
  cue?: boolean;
};

/**
 * A phone-style wheel that people spin to pick one value, such as an hour, an age, or a
 * quantity. It scrolls with the platform's own scroll snap, so a finger, a mouse wheel, and a
 * trackpad all spin it. Under the wheel is a Base UI radio group, so the arrow keys, Home, and
 * End work, and screen readers read it as a list of options. Name it with `aria-label`.
 */
export const WheelPicker = <Value = string,>({
  className,
  cue = true,
  value: valueProp,
  defaultValue,
  onValueChange,
  disabled,
  onKeyDown,
  children,
  ...props
}: WheelPickerProps<Value>) => {
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  // `null` keeps the Base UI group controlled while nothing is chosen.
  const value = valueProp ?? uncontrolled ?? null;
  const inGroup = use(WheelGroupContext);
  const { play } = useFeedback();
  const scroller = useRef<HTMLDivElement>(null);
  const placed = useRef(false);

  // Scroll the chosen row into the band when the value changes from outside the scroll: a key, a
  // click on a row, or the app. The first time it jumps; after that it glides.
  useLayoutEffect(() => {
    const element = scroller.current;

    const row = element?.querySelector<HTMLElement>(
      '[role="radio"][aria-checked="true"]'
    );

    if (value === null || !element || !row) {
      return;
    }

    const top = offsetOf(element, row);

    if (Math.abs(element.scrollTop - top) > 1) {
      // `scroll-behavior` on the scroller makes the glide smooth, or instant with reduced motion.
      element.scrollTo(placed.current ? { top } : { behavior: "instant", top });
    }

    placed.current = true;
  }, [value]);

  // Follow the scroll while the wheel is on the page.
  useEffect(() => {
    const element = scroller.current;

    const stop = element
      ? followScroll(element, () => {
          if (cue) {
            play("tick");
          }
        })
      : undefined;

    return () => {
      stop?.();
    };
  }, [cue, play]);

  return (
    <BaseRadioGroup<Value | null>
      className={cn(
        "group/wheel relative h-(--wheel-height) min-w-16 [--wheel-height:calc(var(--wheel-row)*5)] [--wheel-row:2.75rem]",
        "data-disabled:opacity-50",
        className
      )}
      value={value}
      disabled={disabled}
      onValueChange={(next, details) => {
        // A radio always picks a value. The `null` is only the empty state above.
        if (next === null) {
          return;
        }

        if (valueProp === undefined) {
          setUncontrolled(next);
        }

        onValueChange?.(next, details);
      }}
      // Base UI moves with the arrow keys. Home, End, Page Up, and Page Down jump, as in a list.
      onKeyDown={(event) => {
        const jump = jumps.get(event.key);
        const element = scroller.current;

        if (jump !== undefined && element) {
          event.preventDefault();

          const rows = rowsOf(element).filter(
            (row) => !Object.hasOwn(row.dataset, "disabled")
          );

          const { target } = event;

          const from = rows.findIndex(
            (row) => target instanceof Node && row.contains(target)
          );

          const to = Math.min(rows.length - 1, Math.max(0, from + jump));

          const row = Number.isFinite(jump)
            ? rows[to]
            : rows.at(jump > 0 ? -1 : 0);

          // The glide to the band scrolls the row into view, so focus does not jump there first.
          row?.focus({ preventScroll: true });
          row?.click();
        }

        onKeyDown?.(event);
      }}
      {...props}
    >
      {inGroup ? null : <Band />}
      <div
        ref={scroller}
        className={cn(
          "relative h-full snap-y snap-mandatory overflow-y-auto scroll-smooth motion-reduce:scroll-auto",
          "py-[calc((var(--wheel-height)-var(--wheel-row))/2)]",
          "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          // Rows fade toward the top and the bottom, so the band stands out.
          "[mask-image:linear-gradient(to_bottom,transparent,black_35%,black_65%,transparent)]",
          "group-data-disabled/wheel:overflow-hidden"
        )}
      >
        {children}
      </div>
    </BaseRadioGroup>
  );
};

export type WheelPickerItemProps = Omit<
  ComponentProps<typeof BaseRadio.Root>,
  "className"
> & {
  className?: string;
};

/* The text of a row's label, for its hidden bold copy. A label that is not plain text has none. */
const labelText = (children: ReactNode) =>
  // oxlint-disable-next-line anti-slop/no-runtime-typeof -- `children` is any React node by contract. Only text can be copied into `content`.
  typeof children === "string" || typeof children === "number"
    ? String(children)
    : undefined;

/** One row of a `WheelPicker`. Give it a `value` and the words people see. */
export const WheelPickerItem = ({
  className,
  children,
  ...props
}: WheelPickerItemProps) => (
  <BaseRadio.Root
    data-label={labelText(children)}
    className={cn(
      "focus-ring flex h-(--wheel-row) w-full cursor-pointer snap-center flex-col items-center justify-center rounded-lg px-3 select-none focus-visible:-outline-offset-3",
      "font-display text-muted-foreground text-xl font-medium whitespace-nowrap tabular-nums",
      "data-centered:text-primary-ink transition-colors duration-(--duration-exit) data-centered:font-semibold",
      // The centered row is bolder, so wider. A hidden, flat copy of a text label at that weight
      // keeps every row as wide as when it is centered, so a wheel that fits its content does
      // not grow and shrink as it spins.
      "after:invisible after:h-0 after:overflow-hidden after:font-semibold after:content-[attr(data-label)]",
      "data-disabled:cursor-not-allowed data-disabled:opacity-40",
      className
    )}
    {...props}
  >
    {children}
  </BaseRadio.Root>
);

export type WheelPickerGroupProps = useRender.ComponentProps<"div">;

/**
 * Wheels side by side, such as hours and minutes, or a day, a month, and a year. It draws one
 * band across all of them. Name it with `aria-label`, and name each wheel too.
 */
export const WheelPickerGroup = ({
  className,
  children,
  render,
  ...props
}: WheelPickerGroupProps) => {
  const element = useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        children: (
          <>
            <Band />
            {children}
          </>
        ),
        className: cn(
          // The wheels share the width. A separator between them keeps its own width.
          "relative flex items-center gap-1 [--wheel-row:2.75rem] [&>[role=radiogroup]]:flex-1",
          className
        ),
        // A fieldset would add a border and a legend; the group only names the wheels together.
        role: "group",
      },
      props
    ),
    render,
  });

  return <WheelGroupContext value>{element}</WheelGroupContext>;
};
