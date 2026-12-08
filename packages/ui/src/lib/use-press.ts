import { useMemo } from "react";
import type { KeyboardEvent, PointerEvent } from "react";

import { useFeedback } from "./feedback.tsx";
import type { FeedbackCue } from "./feedback.tsx";

const isDisabled = (element: HTMLElement) =>
  element.matches(':disabled, [data-disabled], [aria-disabled="true"]');

const release = (event: { currentTarget: HTMLElement }) => {
  delete event.currentTarget.dataset.pressed;
};

/**
 * Makes an element press like a Bloopy control. It sets `data-pressed` while a pointer or the
 * Space or Enter key holds it down, and plays a feedback cue at that moment.
 * Styles sink the element with the `chunky` utility. `data-pressed` also works on iOS, where
 * `:active` needs a touch listener.
 *
 * Pass `false` to press without a cue.
 */
export const usePress = (cue: FeedbackCue | false = "press") => {
  const { play } = useFeedback();

  return useMemo(() => {
    const press = (element: HTMLElement) => {
      if (isDisabled(element)) {
        return;
      }

      element.dataset.pressed = "";

      if (cue !== false) {
        play(cue);
      }
    };

    return {
      onBlur: release,
      onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
        if ((event.key === " " || event.key === "Enter") && !event.repeat) {
          press(event.currentTarget);
        }
      },
      onKeyUp: release,
      onPointerCancel: release,
      onPointerDown: (event: PointerEvent<HTMLElement>) => {
        if (event.button === 0) {
          press(event.currentTarget);
        }
      },
      onPointerLeave: release,
      onPointerUp: release,
    };
  }, [cue, play]);
};
