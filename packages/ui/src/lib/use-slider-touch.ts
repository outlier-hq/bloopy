"use client";

import type { PointerEvent as ReactPointerEvent } from "react";
import { useEffect, useRef } from "react";

/** How far a finger moves on the track before it counts as a drag or a scroll. */
const decideAfter = 8;

interface Press {
  x: number;
  y: number;
  pointerId: number;
}

type Orientation = "horizontal" | "vertical";

const send = (
  control: HTMLElement,
  type: "pointerdown" | "pointerup",
  { x, y, pointerId }: Press
) =>
  control.dispatchEvent(
    new PointerEvent(type, {
      bubbles: true,
      button: 0,
      buttons: type === "pointerdown" ? 1 : 0,
      cancelable: true,
      clientX: x,
      clientY: y,
      isPrimary: true,
      pointerId,
      pointerType: "touch",
    })
  );

const onThumb = (control: HTMLElement, target: EventTarget | null) =>
  target instanceof Node &&
  [...control.querySelectorAll('input[type="range"]')].some(
    (input) => input.parentElement?.contains(target) === true
  );

/**
 * Lets the page scroll over a slider on a touch screen (ADR-0012, option D). A finger on the
 * track waits until it has moved 8px. A move along the slider starts a drag, a move across it
 * scrolls the page, and a tap jumps to the spot on release. A finger on a thumb, a mouse, and a
 * pen drag at once, as before.
 *
 * Spread the result on `Slider.Control`, give the root `touch-pan-y` (`touch-pan-x` when
 * vertical), and give each thumb `touch-none`.
 */
export const useSliderTouch = (orientation: Orientation = "horizontal") => {
  const ref = useRef<HTMLDivElement>(null);
  const press = useRef<Press | null>(null);
  const passing = useRef(false);
  const stop = useRef<(() => void) | null>(null);

  useEffect(() => {
    const control = ref.current;

    // Base UI also starts a press on `touchstart`. Hold it back while the finger decides.
    const holdTouch = (event: TouchEvent) => {
      if (press.current) {
        event.stopImmediatePropagation();
      }
    };

    control?.addEventListener("touchstart", holdTouch, {
      capture: true,
      passive: true,
    });

    return () => {
      control?.removeEventListener("touchstart", holdTouch, { capture: true });
      stop.current?.();
    };
  }, []);

  /** Hands the press to Base UI, as if the finger had just touched down there. */
  const pass = (control: HTMLElement, at: Press, release: boolean) => {
    passing.current = true;
    send(control, "pointerdown", at);
    passing.current = false;

    if (release) {
      send(control, "pointerup", at);
    }
  };

  const onPointerDown = (
    event: ReactPointerEvent<HTMLDivElement> & {
      preventBaseUIHandler: () => void;
    }
  ) => {
    const control = ref.current;

    if (
      passing.current ||
      !control ||
      event.pointerType !== "touch" ||
      event.button !== 0 ||
      onThumb(control, event.target)
    ) {
      return;
    }

    event.preventBaseUIHandler();
    stop.current?.();

    const start = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
    };

    press.current = start;
    const doc = control.ownerDocument;

    const move = (moved: PointerEvent) => {
      if (moved.pointerId !== start.pointerId) {
        return;
      }

      const along = Math.abs(
        orientation === "horizontal"
          ? moved.clientX - start.x
          : moved.clientY - start.y
      );

      const across = Math.abs(
        orientation === "horizontal"
          ? moved.clientY - start.y
          : moved.clientX - start.x
      );

      if (Math.max(along, across) < decideAfter) {
        return;
      }

      end();

      if (along > across) {
        pass(control, { ...start, x: moved.clientX, y: moved.clientY }, false);
      }
    };

    const up = (released: PointerEvent) => {
      if (released.pointerId !== start.pointerId) {
        return;
      }

      end();
      pass(control, start, true);
    };

    const cancel = (cancelled: PointerEvent) => {
      if (cancelled.pointerId === start.pointerId) {
        end();
      }
    };

    const end = () => {
      press.current = null;
      doc.removeEventListener("pointermove", move);
      doc.removeEventListener("pointerup", up);
      doc.removeEventListener("pointercancel", cancel);
      stop.current = null;
    };

    doc.addEventListener("pointermove", move);
    doc.addEventListener("pointerup", up);
    doc.addEventListener("pointercancel", cancel);
    stop.current = end;
  };

  return { onPointerDown, ref };
};
