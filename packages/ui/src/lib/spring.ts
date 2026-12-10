"use client";

import { animateValue, motionValue } from "motion";
import type { AnimationPlaybackControls, MotionValue } from "motion";

/*
 * How long a release takes to look settled, in milliseconds. It matches `--duration-release`, so a
 * row or a pull that springs back takes as long as a press that lets go.
 */
const releaseDuration = 150;

const reducedMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * A number that follows a finger and springs on release. While the finger moves, `follow` sets it
 * at once. On release, `springTo` carries the finger's speed into a spring that does not
 * overshoot, so the motion has no seam. A drag that starts while it springs stops it where it is.
 * With reduced motion, the release is a short ease-out with no carried speed.
 */
export interface GestureValue {
  /** Where the value is now, also while it springs. */
  get: () => number;
  /** Sets the value at once and stops a spring. Call it on each move of the finger. */
  follow: (next: number) => void;
  /** Springs to `target`, starting at the speed the finger had. */
  springTo: (target: number) => void;
  /** Stops the spring where it is. */
  stop: () => void;
}

/** Makes a `GestureValue` that calls `write` with each new value, to set a style. */
export const createGestureValue = (
  initial: number,
  write: (value: number) => void
): GestureValue => {
  const value: MotionValue<number> = motionValue(initial);
  let spring: AnimationPlaybackControls | undefined;

  value.on("change", write);

  const stop = () => {
    spring?.stop();
    spring = undefined;
  };

  return {
    follow: (next) => {
      stop();
      value.set(next);
    },
    get: () => value.get(),
    springTo: (target) => {
      stop();

      if (value.get() === target) {
        write(target);

        return;
      }

      // `animateValue`, not `animate`: it runs one number and is about 14 kB smaller.
      const from = value.get();

      const onUpdate = (next: number) => {
        value.set(next);
      };

      spring = reducedMotion()
        ? animateValue({
            duration: releaseDuration,
            ease: "easeOut",
            keyframes: [from, target],
            onUpdate,
          })
        : animateValue({
            bounce: 0,
            keyframes: [from, target],
            onUpdate,
            type: "spring",
            velocity: value.getVelocity(),
            visualDuration: releaseDuration / 1000,
          });
    },
    stop,
  };
};
