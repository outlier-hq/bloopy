"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import {
  createContext,
  use,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type {
  ComponentProps,
  FocusEvent,
  KeyboardEvent,
  MouseEvent,
  PointerEvent,
} from "react";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";
import type { FeedbackCue } from "../lib/feedback.tsx";
import { definePart } from "../lib/part.tsx";
import { usePress } from "../lib/use-press.ts";
import { listRowStyles, useList } from "./list.tsx";

type WithClassName<T> = Omit<T, "className"> & { className?: string };

/* The gesture numbers. See docs/design/gestures.md. */

/** How far a pointer moves before the row decides between a swipe and a scroll, in pixels. */
const slop = 8;

/** How fast the row follows the pointer past its limit. */
const resistance = 0.25;

/** How far ahead the release looks, in milliseconds of the current speed. */
const projection = 200;

/** How much of the recent movement counts for the speed, in milliseconds. */
const velocityWindow = 100;

/** The shortest stretch of movement that gives a speed, in milliseconds. */
const minimumElapsed = 10;

/** The fastest speed that counts, in pixels per millisecond. */
const maximumVelocity = 3;

/** The side of the row whose actions show: `start` or `end` in the reading direction. */
export type SwipeSide = "start" | "end";

interface Widths {
  start: number;
  end: number;
}

interface SwipeContextValue {
  open: SwipeSide | null;
  setOpen: (side: SwipeSide | null) => void;
  disabled: boolean;
  cue: boolean;
  registerContent: (element: HTMLDivElement | null) => void;
  registerActions: (side: SwipeSide, element: HTMLDivElement | null) => void;
  /** The offset now, and the width of each group of actions. */
  measure: () => { offset: number; widths: Widths };
  /** Moves the row to an offset. `animate` springs it there; otherwise it jumps, as while dragging. */
  move: (offset: number, animate: boolean) => void;
}

const SwipeContext = createContext<SwipeContextValue | undefined>(undefined);

const useSwipe = (part: string) => {
  const context = use(SwipeContext);

  if (context === undefined) {
    throw new Error(`${part} must be inside a SwipeItem.`);
  }

  return context;
};

/* The reading direction from CSS, or from the nearest `dir` where styles are not computed. */
const isRtl = (element: HTMLElement) => {
  const { direction } = getComputedStyle(element);

  return direction === ""
    ? element.closest("[dir]")?.getAttribute("dir") === "rtl"
    : direction === "rtl";
};

/*
 * Where the row is on screen, as an offset. While it springs, this is not the offset it is moving
 * to. Gives `fallback` when the browser has no value.
 */
const liveOffset = (element: HTMLElement, rtl: boolean, fallback: number) => {
  const [x = ""] = getComputedStyle(element).translate.split(" ");
  const pixels = /^-?[\d.]+(?=px$)/u.exec(x)?.[0];

  if (pixels === undefined) {
    return fallback;
  }

  return rtl ? -Number(pixels) : Number(pixels);
};

/* Where the row rests. A positive offset moves it toward the end and shows the start actions. */
const restOffset = (side: SwipeSide | null, widths: Widths) => {
  if (side === "start") {
    return widths.start;
  }

  if (side === "end") {
    return -widths.end;
  }

  return 0;
};

const sideOf = (offset: number): SwipeSide | null => {
  if (offset > 0) {
    return "start";
  }

  if (offset < 0) {
    return "end";
  }

  return null;
};

/* Past the open position on either side, the row moves at a quarter of the pointer's speed. */
const resist = (offset: number, widths: Widths) => {
  if (offset > widths.start) {
    return widths.start + (offset - widths.start) * resistance;
  }

  if (offset < -widths.end) {
    return -widths.end + (offset + widths.end) * resistance;
  }

  return offset;
};

/* The rest point nearest to `offset`, on the side of the row that `offset` is on. */
const nearestRest = (offset: number, widths: Widths) => {
  const open = offset >= 0 ? widths.start : -widths.end;

  return open !== 0 && Math.abs(offset - open) < Math.abs(offset) ? open : 0;
};

interface Sample {
  time: number;
  offset: number;
}

/* The speed of the last samples in pixels per millisecond, or 0 when they are too close together. */
const velocityOf = (samples: Sample[]) => {
  const [first] = samples;
  const last = samples.at(-1);

  if (first === undefined || last === undefined) {
    return 0;
  }

  const elapsed = last.time - first.time;

  // Too few milliseconds give a wild speed, so a drag that short counts as still.
  if (elapsed < minimumElapsed) {
    return 0;
  }

  return Math.max(
    -maximumVelocity,
    Math.min(maximumVelocity, (last.offset - first.offset) / elapsed)
  );
};

export type SwipeItemProps = useRender.ComponentProps<"li"> & {
  /** The side whose actions are showing, when you control it. `null` when the row is closed. */
  open?: SwipeSide | null;
  /** The side that starts open, when the row controls itself. */
  defaultOpen?: SwipeSide | null;
  /** Called when the row opens a side or closes. */
  onOpenChange?: (open: SwipeSide | null) => void;
  /** Stops the swipe. The actions stay reachable with the keyboard. */
  disabled?: boolean;
  /** Plays a tick when the row passes the point where it opens. Needs a FeedbackProvider. */
  cue?: boolean;
};

/**
 * A list row that people swipe to show actions, such as Archive and Delete. Swiping toward the
 * start shows the `end` actions, and swiping toward the end shows the `start` actions. Both
 * mirror right to left. The actions are buttons in the tab order, so the keyboard and screen
 * readers reach them without swiping. Put it in a `List`, which keeps one row open at a time.
 */
export const SwipeItem = definePart(
  "SwipeItem",
  ({
    className,
    open: openProp,
    defaultOpen = null,
    onOpenChange,
    disabled = false,
    cue = true,
    onBlur,
    onKeyDown,
    children,
    render,
    ...props
  }: SwipeItemProps) => {
    const [uncontrolled, setUncontrolled] = useState(defaultOpen);
    const open = openProp === undefined ? uncontrolled : openProp;
    const list = useList();
    const item = useRef<HTMLLIElement>(null);
    const content = useRef<HTMLDivElement | null>(null);
    const offset = useRef(0);

    const actions = useRef<Record<SwipeSide, HTMLDivElement | null>>({
      end: null,
      start: null,
    });

    const setOpen = useCallback(
      (side: SwipeSide | null) => {
        if (openProp === undefined) {
          setUncontrolled(side);
        }

        onOpenChange?.(side);
      },
      [onOpenChange, openProp]
    );

    const measure = useCallback(
      () => ({
        offset: offset.current,
        widths: {
          end: actions.current.end?.offsetWidth ?? 0,
          start: actions.current.start?.offsetWidth ?? 0,
        },
      }),
      []
    );

    const move = useCallback((next: number, animate: boolean) => {
      offset.current = next;
      const element = content.current;

      if (element) {
        element.toggleAttribute("data-swiping", !animate);
        element.style.setProperty("--swipe-x", `${next}px`);
      }
    }, []);

    const registerContent = useCallback((element: HTMLDivElement | null) => {
      content.current = element;
    }, []);

    const registerActions = useCallback(
      (side: SwipeSide, element: HTMLDivElement | null) => {
        actions.current[side] = element;
      },
      []
    );

    // Spring to the rest point of the open side whenever it changes.
    useLayoutEffect(() => {
      move(restOffset(open, measure().widths), true);
    }, [measure, move, open]);

    // Keep one row open in the list, and close it when people press anywhere outside it.
    useEffect(() => {
      const close = () => {
        setOpen(null);
      };

      const onPointerDown = (event: globalThis.PointerEvent) => {
        const inside =
          event.target instanceof Node &&
          item.current?.contains(event.target) === true;

        if (!inside) {
          close();
        }
      };

      if (open !== null) {
        list?.claim(close);
        document.addEventListener("pointerdown", onPointerDown, true);
      }

      return () => {
        list?.release(close);
        document.removeEventListener("pointerdown", onPointerDown, true);
      };
    }, [list, open, setOpen]);

    const context = useMemo<SwipeContextValue>(
      () => ({
        cue,
        disabled,
        measure,
        move,
        open,
        registerActions,
        registerContent,
        setOpen,
      }),
      [
        cue,
        disabled,
        measure,
        move,
        open,
        registerActions,
        registerContent,
        setOpen,
      ]
    );

    const handleBlur = (event: FocusEvent<HTMLLIElement>) => {
      // Focus that leaves the row closes it. Focus that leaves the window does not.
      if (
        event.relatedTarget !== null &&
        !event.currentTarget.contains(event.relatedTarget)
      ) {
        setOpen(null);
      }

      onBlur?.(event);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLLIElement>) => {
      if (event.key === "Escape" && open !== null) {
        event.stopPropagation();

        const inActions = Object.values(actions.current).some(
          (group) => group?.contains(document.activeElement) === true
        );

        setOpen(null);

        if (inActions) {
          content.current
            ?.querySelector<HTMLElement>("button, a[href], input, [tabindex]")
            ?.focus();
        }
      }

      onKeyDown?.(event);
    };

    const element = useRender({
      defaultTagName: "li",
      // A plain object, not `mergeProps`: each handler below calls the one from `props` itself.
      props: {
        ...props,
        children,
        className: cn(
          "relative isolate overflow-hidden",
          "group-data-[variant=separate]/list:rounded-[calc(var(--radius-lg)+0.5rem)]",
          className
        ),
        onBlur: handleBlur,
        onKeyDown: handleKeyDown,
      },
      ref: item,
      render,
      state: { open: open ?? undefined },
    });

    return <SwipeContext value={context}>{element}</SwipeContext>;
  }
);

interface Gesture {
  pointer: number;
  x: number;
  y: number;
  /** The offset the drag moves from: where the row was on screen when the drag started. */
  base: number;
  rtl: boolean;
  dragging: boolean;
  widths: Widths;
  /** The rest point the row would go to if released now. A tick plays when it changes. */
  rest: number;
  samples: Sample[];
}

export type SwipeItemContentProps = useRender.ComponentProps<"div">;

/**
 * The part of the row that moves. Put a `ListItemButton`, or `ListItemStart`, `ListItemContent`,
 * and `ListItemEnd`, in it.
 */
export const SwipeItemContent = definePart(
  "SwipeItemContent",
  ({
    className,
    onClickCapture,
    onFocus,
    onLostPointerCapture,
    onPointerCancel,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    render,
    ...props
  }: SwipeItemContentProps) => {
    const { cue, disabled, measure, move, open, registerContent, setOpen } =
      useSwipe("SwipeItemContent");

    const { play } = useFeedback();
    const gesture = useRef<Gesture | undefined>(undefined);
    // The click that the browser sends at the end of a drag.
    const swallowClick = useRef(false);

    const finish = (element: HTMLElement, cancelled: boolean) => {
      const { current } = gesture;
      gesture.current = undefined;

      if (current?.dragging !== true) {
        return;
      }

      swallowClick.current = true;
      delete element.dataset.swiping;

      if (cancelled) {
        move(restOffset(open, current.widths), true);

        return;
      }

      const target = nearestRest(
        measure().offset + velocityOf(current.samples) * projection,
        current.widths
      );

      const side = sideOf(target);

      // Spring there even when the side does not change, such as a small drag of an open row.
      move(target, true);

      if (side !== open) {
        setOpen(side);
      }
    };

    const handleClickCapture = (event: MouseEvent<HTMLDivElement>) => {
      // A click from the keyboard has `detail` 0 and always goes through. The click at the end
      // of a drag does nothing, and a tap on an open row closes it.
      if (event.detail > 0 && swallowClick.current) {
        swallowClick.current = false;
        event.preventDefault();
        event.stopPropagation();
      } else if (event.detail > 0 && open !== null) {
        event.preventDefault();
        event.stopPropagation();
        setOpen(null);
      }

      onClickCapture?.(event);
    };

    const handleFocus = (event: FocusEvent<HTMLDivElement>) => {
      // Moving back to the row with the keyboard closes it.
      if (
        open !== null &&
        gesture.current === undefined &&
        event.target.matches(":focus-visible")
      ) {
        setOpen(null);
      }

      onFocus?.(event);
    };

    const handleLostPointerCapture = (event: PointerEvent<HTMLDivElement>) => {
      // Only the capture that the row took counts. A touch also starts with an implicit capture
      // on the element under the finger, which ends when the row takes over.
      if (
        event.target === event.currentTarget &&
        gesture.current?.pointer === event.pointerId
      ) {
        finish(event.currentTarget, true);
      }

      onLostPointerCapture?.(event);
    };

    const handlePointerCancel = (event: PointerEvent<HTMLDivElement>) => {
      finish(event.currentTarget, true);
      onPointerCancel?.(event);
    };

    const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
      swallowClick.current = false;

      if (!disabled && event.button === 0 && gesture.current === undefined) {
        const { offset, widths } = measure();

        gesture.current = {
          base: offset,
          dragging: false,
          pointer: event.pointerId,
          rest: nearestRest(offset, widths),
          rtl: isRtl(event.currentTarget),
          samples: [],
          widths,
          x: event.clientX,
          y: event.clientY,
        };
      }

      onPointerDown?.(event);
    };

    const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
      onPointerMove?.(event);
      const { current } = gesture;

      if (current?.pointer !== event.pointerId) {
        return;
      }

      const dx = event.clientX - current.x;
      const dy = event.clientY - current.y;

      if (!current.dragging) {
        if (Math.hypot(dx, dy) < slop) {
          return;
        }

        // A mostly vertical move is a scroll. Let the browser have it.
        if (Math.abs(dx) <= Math.abs(dy)) {
          gesture.current = undefined;

          return;
        }

        current.dragging = true;
        // Catch the row where it is, so a drag that starts while it springs does not jump.
        current.base = liveOffset(
          event.currentTarget,
          current.rtl,
          current.base
        );
        event.currentTarget.setPointerCapture(event.pointerId);
      }

      const next = resist(
        current.base + (current.rtl ? -dx : dx),
        current.widths
      );

      move(next, false);
      current.samples.push({ offset: next, time: event.timeStamp });

      while (
        current.samples.length > 2 &&
        event.timeStamp - (current.samples[0]?.time ?? 0) > velocityWindow
      ) {
        current.samples.shift();
      }

      const rest = nearestRest(next, current.widths);

      if (rest !== current.rest) {
        current.rest = rest;

        if (rest !== 0 && cue) {
          play("tick");
        }
      }
    };

    const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
      finish(event.currentTarget, false);
      onPointerUp?.(event);
    };

    return useRender({
      defaultTagName: "div",
      // A plain object, not `mergeProps`: each handler below calls the one from `props` itself.
      props: {
        ...props,
        className: cn(
          listRowStyles,
          "bg-card relative z-10 touch-pan-y has-[>[data-list-button]]:p-0",
          "translate-x-(--swipe-x) [--swipe-x:0px] rtl:-translate-x-(--swipe-x)",
          "ease-spring-soft transition-[translate] duration-(--duration-release) data-swiping:transition-none data-swiping:select-none",
          // In a `separate` list, a plain row is a tile of its own.
          "group-data-[variant=separate]/list:not-has-[>[data-list-button]]:chunky-static group-data-[variant=separate]/list:not-has-[>[data-list-button]]:border-border group-data-[variant=separate]/list:rounded-[calc(var(--radius-lg)+0.5rem)] group-data-[variant=separate]/list:not-has-[>[data-list-button]]:border-2 group-data-[variant=separate]/list:has-[>[data-list-button]]:bg-transparent",
          className
        ),
        onClickCapture: handleClickCapture,
        onFocus: handleFocus,
        onLostPointerCapture: handleLostPointerCapture,
        onPointerCancel: handlePointerCancel,
        onPointerDown: handlePointerDown,
        onPointerMove: handlePointerMove,
        onPointerUp: handlePointerUp,
      },
      ref: registerContent,
      render,
      state: { slot: "swipe-content" },
    });
  }
);

export type SwipeActionsProps = useRender.ComponentProps<"div"> & {
  /** The side the actions sit on: `start` shows when people swipe toward the end, `end` when they swipe toward the start. */
  side: SwipeSide;
};

/**
 * A group of actions on one side of a `SwipeItem`. They show in the order you write them, which
 * is also the tab order, so put the most used action next to the row: last in a `start` group,
 * first in an `end` group.
 */
export const SwipeActions = definePart(
  "SwipeActions",
  ({ className, side, onFocus, render, ...props }: SwipeActionsProps) => {
    const { registerActions, setOpen, open } = useSwipe("SwipeActions");

    return useRender({
      defaultTagName: "div",
      props: mergeProps<"div">(
        {
          className: cn(
            "absolute top-0 bottom-0 flex",
            side === "start" ? "start-0" : "end-0",
            className
          ),
          onFocus: (event: FocusEvent<HTMLDivElement>) => {
            // A focused action must be visible, so its side opens.
            if (open !== side) {
              setOpen(side);
            }

            onFocus?.(event);
          },
        },
        props
      ),
      ref: (element: HTMLDivElement | null) => {
        registerActions(side, element);
      },
      render,
      state: { side },
    });
  }
);

const actionVariants = {
  primary: "bg-primary text-primary-foreground",
  destructive: "bg-destructive text-destructive-foreground",
  success: "bg-success text-success-foreground",
  warning: "bg-warning text-warning-foreground",
  info: "bg-info text-info-foreground",
  neutral: "bg-muted text-foreground",
} as const;

export type SwipeActionVariant = keyof typeof actionVariants;

export type SwipeActionProps = WithClassName<
  ComponentProps<typeof BaseButton>
> & {
  /** The color. Use `destructive` for Delete, `success` for Done or Archive, `neutral` for quiet actions. */
  variant?: SwipeActionVariant;
  /** Closes the row after the action runs. */
  closeOnClick?: boolean;
  /** The feedback cue to play on press. Pass `false` for none. */
  cue?: FeedbackCue | false;
};

/**
 * One action behind the row: a tall colored button with an icon over a short label. Its content
 * shrinks a little when pressed. Give it a text label, so it has a name for screen readers.
 */
export const SwipeAction = definePart(
  "SwipeAction",
  ({
    className,
    variant = "neutral",
    closeOnClick = true,
    cue,
    children,
    ...props
  }: SwipeActionProps) => {
    const { setOpen } = useSwipe("SwipeAction");
    const pressProps = usePress(cue);

    const handlers = {
      onClick: () => {
        if (closeOnClick) {
          setOpen(null);
        }
      },
    };

    return (
      <BaseButton
        className={cn(
          "focus-ring flex min-w-20 cursor-pointer items-center justify-center px-3 text-sm font-semibold select-none [-webkit-tap-highlight-color:transparent] focus-visible:-outline-offset-4",
          "[&_svg]:size-6 [&_svg]:shrink-0",
          "[&>span]:ease-spring [&>span]:transition-[scale] [&>span]:duration-(--duration-release) data-pressed:[&>span]:scale-[0.96] data-pressed:[&>span]:duration-(--duration-press) data-pressed:[&>span]:ease-out",
          "data-disabled:cursor-not-allowed data-disabled:opacity-60",
          actionVariants[variant],
          className
        )}
        {...mergeProps(pressProps, handlers, props)}
      >
        <span className="flex flex-col items-center gap-1">{children}</span>
      </BaseButton>
    );
  }
);
