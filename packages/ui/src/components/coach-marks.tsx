"use client";

import { Popover as BasePopover } from "@base-ui/react/popover";
import { useEffect, useRef, useState } from "react";
import type { ComponentProps, ReactNode, RefObject } from "react";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";
import { Button } from "./button.tsx";
import { PopoverArrow, popoverPopupStyles } from "./popover.tsx";
import { Steps } from "./steps.tsx";

/** The element a coach mark points at: a ref, or a function that finds it. */
export type CoachMarkTarget =
  | RefObject<Element | null>
  | (() => Element | null);

export interface CoachMarkStep {
  /** The element this step points at. */
  target: CoachMarkTarget;
  /** A short title, such as "Your streak". */
  title: ReactNode;
  /** One or two sentences about the target. */
  description?: ReactNode;
  /** The side of the target the bubble prefers. It flips when there is no room. */
  side?: ComponentProps<typeof BasePopover.Positioner>["side"];
}

const findTarget = (target: CoachMarkTarget) =>
  "current" in target ? target.current : target();

/* A missing target puts the bubble in the middle of the screen. */
const screenCenter = {
  getBoundingClientRect: () =>
    new DOMRect(window.innerWidth / 2, window.innerHeight / 2, 0, 0),
};

interface Box {
  top: number;
  left: number;
  width: number;
  height: number;
}

/* The space between the target and the edge of the light around it, in pixels. */
const spotlightPadding = 8;

const measure = (element: Element | null): Box | null => {
  if (element === null) {
    return null;
  }

  const box = element.getBoundingClientRect();

  return {
    height: box.height + spotlightPadding * 2,
    left: box.left - spotlightPadding,
    top: box.top - spotlightPadding,
    width: box.width + spotlightPadding * 2,
  };
};

interface Placement {
  step: number;
  target: Element | null;
  box: Box | null;
}

export interface CoachMarksProps {
  /** The steps of the tour, in order. Keep it to three or four. */
  steps: CoachMarkStep[];
  /** Whether the tour shows. The app decides, for example from whether the person has seen it. */
  open: boolean;
  /** Called with `false` when the person finishes or skips the tour, or presses Escape. */
  onOpenChange: (open: boolean) => void;
  /** Called when the person presses Done on the last step, but not when they skip. */
  onComplete?: () => void;
  /** Called when the step changes, with its index from 0. */
  onIndexChange?: (index: number) => void;
  nextLabel?: string;
  backLabel?: string;
  skipLabel?: string;
  doneLabel?: string;
}

/**
 * A short tour that points at parts of a screen, one step at a time. Each step is a bubble next
 * to its target, and the rest of the screen dims around a light on the target. People move with
 * Next and Back, or leave with Skip or Escape. Focus stays in the bubble and returns when the
 * tour ends.
 */
export const CoachMarks = ({
  steps,
  open,
  onOpenChange,
  onComplete,
  onIndexChange,
  nextLabel: nextLabelProp,
  backLabel: backLabelProp,
  skipLabel: skipLabelProp,
  doneLabel: doneLabelProp,
}: CoachMarksProps) => {
  const { messages } = useLocale();
  const nextLabel = nextLabelProp ?? messages.coachMarks.next;
  const backLabel = backLabelProp ?? messages.coachMarks.back;
  const skipLabel = skipLabelProp ?? messages.coachMarks.skip;
  const doneLabel = doneLabelProp ?? messages.coachMarks.done;
  const [step, setStep] = useState(0);
  const [wasOpen, setWasOpen] = useState(open);

  // Each time the tour opens, it starts from the first step.
  if (open !== wasOpen) {
    setWasOpen(open);

    if (open) {
      setStep(0);
    }
  }

  const index = Math.min(step, steps.length - 1);
  const current = steps[index];
  const last = index >= steps.length - 1;
  const [placed, setPlaced] = useState<Placement | null>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  // Apps often pass a new `steps` array on each render. Read it through a ref, so the effect
  // below runs when the step changes, not on every render.
  const stepsRef = useRef(steps);

  useEffect(() => {
    stepsRef.current = steps;
  }, [steps]);

  // Find the target of the step, bring it into view, and follow it as the page scrolls.
  useEffect(() => {
    const target = stepsRef.current[index]?.target;

    const active = open && target !== undefined;
    const element = active ? findTarget(target) : null;
    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setPlaced({ box: measure(element), step: index, target: element });
      });
    };

    if (active) {
      const reduce = window.matchMedia?.(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      element?.scrollIntoView?.({
        behavior: reduce ? "auto" : "smooth",
        block: "center",
        inline: "nearest",
      });

      update();
      window.addEventListener("scroll", update, {
        capture: true,
        passive: true,
      });
      window.addEventListener("resize", update);
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update, { capture: true });
      window.removeEventListener("resize", update);
    };
  }, [open, index]);

  // The bubble waits until the step's target is measured, so it does not jump into place.
  const ready = placed !== null && placed.step === index;
  const box = ready ? placed.box : null;

  const goTo = (next: number) => {
    setStep(next);
    onIndexChange?.(next);
  };

  if (current === undefined) {
    return null;
  }

  return (
    <BasePopover.Root
      open={open}
      modal="trap-focus"
      onOpenChange={(next, details) => {
        // A tap outside the bubble does not end the tour, so a stray tap does not lose it.
        if (!next && details.reason === "outside-press") {
          return;
        }

        onOpenChange(next);
      }}
    >
      <BasePopover.Portal>
        {/* The dim layer. It blocks taps on the page, so people move through the tour first. */}
        <div
          aria-hidden="true"
          data-coach-marks-overlay=""
          className={cn("fixed inset-0 z-50", box === null && "bg-overlay")}
        >
          {box === null ? null : (
            <div
              className="ring-primary ease-spring-soft absolute rounded-xl shadow-[0_0_0_200vmax_var(--overlay)] ring-4 transition-[translate] duration-(--duration-enter)"
              style={{
                height: box.height,
                // The light sits at the physical position of the target, in either direction.
                left: 0,
                top: 0,
                translate: `${box.left}px ${box.top}px`,
                width: box.width,
              }}
            />
          )}
        </div>
        {ready ? (
          <BasePopover.Positioner
            anchor={placed.target ?? screenCenter}
            side={current.side ?? "bottom"}
            sideOffset={spotlightPadding + 12}
            collisionPadding={16}
            className="z-50"
          >
            <BasePopover.Popup
              initialFocus={nextRef}
              className={cn(popoverPopupStyles, "w-80 gap-3")}
            >
              <div className="flex items-center justify-between gap-3">
                <Steps
                  count={steps.length}
                  step={index + 1}
                  variant="dots"
                  className="ms-1"
                />
                <BasePopover.Close
                  render={
                    <Button variant="ghost" size="sm" className="-me-2" />
                  }
                >
                  {skipLabel}
                </BasePopover.Close>
              </div>
              <BasePopover.Title className="text-lg font-extrabold text-balance">
                {current.title}
              </BasePopover.Title>
              {current.description === undefined ? null : (
                <BasePopover.Description className="text-muted-foreground text-base font-semibold text-pretty">
                  {current.description}
                </BasePopover.Description>
              )}
              <div className="mt-1 flex justify-end gap-2">
                {index > 0 ? (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      goTo(index - 1);
                    }}
                  >
                    {backLabel}
                  </Button>
                ) : null}
                <Button
                  ref={nextRef}
                  size="sm"
                  cue={last ? "success" : "press"}
                  onClick={() => {
                    if (last) {
                      onComplete?.();
                      onOpenChange(false);
                    } else {
                      goTo(index + 1);
                    }
                  }}
                >
                  {last ? doneLabel : nextLabel}
                </Button>
              </div>
              <PopoverArrow />
            </BasePopover.Popup>
          </BasePopover.Positioner>
        ) : null}
      </BasePopover.Portal>
    </BasePopover.Root>
  );
};
