"use client";

import { useMemo } from "react";
import type { KeyboardEvent, PointerEvent } from "react";

import { useFeedback } from "./feedback.tsx";
import type { FeedbackCue } from "./feedback.tsx";

const isDisabled = (element: HTMLElement) =>
  element.matches(':disabled, [data-disabled], [aria-disabled="true"]');

/**
 * Makes an element press like a Bloopy control. It sets `data-pressed` while a pointer or the
 * Space or Enter key holds it down, and plays a feedback cue.
 * Styles press the element with the `chunky` utility. `data-pressed` also works on iOS, where
 * `:active` needs a touch listener.
 *
 * A mouse, a pen, or a key plays the cue at once. A finger plays it when it lifts, because a touch
 * that turns into a scroll is not a press. The browser cancels that touch, and the cue never plays.
 *
 * Pass `false` to press without a cue. Pass an `attribute` to set `data-<attribute>` instead of
 * `data-pressed`, for an element whose `data-pressed` already means something else.
 */
export const usePress = (
  cue: FeedbackCue | false = "press",
  attribute = "pressed"
) => {
  const { play } = useFeedback();

  return useMemo(() => {
    // The cue that waits for a finger to lift.
    let waitingCue: FeedbackCue | undefined;

    const playCue = () => {
      if (cue !== false) {
        play(cue);
      }
    };

    const press = (element: HTMLElement) => {
      if (isDisabled(element)) {
        return false;
      }

      element.setAttribute(`data-${attribute}`, "");

      return true;
    };

    const release = (event: { currentTarget: HTMLElement }) => {
      waitingCue = undefined;
      event.currentTarget.removeAttribute(`data-${attribute}`);
    };

    return {
      onBlur: release,
      onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
        if (
          (event.key === " " || event.key === "Enter") &&
          !event.repeat &&
          press(event.currentTarget)
        ) {
          playCue();
        }
      },
      onKeyUp: release,
      onPointerCancel: release,
      onPointerDown: (event: PointerEvent<HTMLElement>) => {
        if (event.button !== 0 || !press(event.currentTarget)) {
          return;
        }

        if (event.pointerType === "touch") {
          waitingCue = cue === false ? undefined : cue;
        } else {
          playCue();
        }
      },
      onPointerLeave: release,
      onPointerUp: (event: PointerEvent<HTMLElement>) => {
        if (waitingCue !== undefined) {
          play(waitingCue);
        }

        release(event);
      },
    };
  }, [attribute, cue, play]);
};
