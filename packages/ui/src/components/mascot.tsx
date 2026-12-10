"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import { definePart } from "../lib/part.tsx";

export type MascotMood = "happy" | "cheer" | "wow" | "sad" | "sleepy";

export type MascotColor =
  | "grape"
  | "bubblegum"
  | "tangerine"
  | "lemon"
  | "mint"
  | "sky";

export type MascotProps = Omit<useRender.ComponentProps<"svg">, "children"> & {
  mood?: MascotMood;
  color?: MascotColor;
  /** Floats and blinks. Turns off with reduced motion. */
  animated?: boolean;
  /** Describes the mascot for screen readers. Leave it out when the mascot is decoration. */
  label?: string;
};

const body =
  "M60 10C70 10 78 15 86 21C100 31 106 46 106 64C106 92 86 108 60 108C34 108 14 92 14 64C14 46 21 31 35 21C42 15 50 10 60 10Z";

const mouths: Record<MascotMood, ReactNode> = {
  cheer: (
    <>
      <path d="M48 74Q60 94 72 74Z" fill="var(--candy-foreground)" />
      <path d="M53 83Q60 90 67 83Q60 79 53 83Z" fill="var(--bubblegum)" />
    </>
  ),
  happy: (
    <path
      d="M51 76Q60 85 69 76"
      fill="none"
      stroke="var(--candy-foreground)"
      strokeWidth={4.5}
      strokeLinecap="round"
    />
  ),
  sad: (
    <path
      d="M51 84Q60 76 69 84"
      fill="none"
      stroke="var(--candy-foreground)"
      strokeWidth={4.5}
      strokeLinecap="round"
    />
  ),
  sleepy: (
    <ellipse cx="60" cy="81" rx="4" ry="3.5" fill="var(--candy-foreground)" />
  ),
  wow: <ellipse cx="60" cy="82" rx="6" ry="8" fill="var(--candy-foreground)" />,
};

const OpenEyes = ({ animated }: { animated: boolean }) => (
  <g
    className={cn(
      "origin-[60px_62px]",
      animated && "motion-safe:animate-blink"
    )}
  >
    <ellipse cx="45" cy="60" rx="6.5" ry="8.5" fill="var(--candy-foreground)" />
    <ellipse cx="75" cy="60" rx="6.5" ry="8.5" fill="var(--candy-foreground)" />
    <circle cx="47.5" cy="56.5" r="2.4" fill="white" />
    <circle cx="77.5" cy="56.5" r="2.4" fill="white" />
  </g>
);

const ClosedEyes = () => (
  <g
    fill="none"
    stroke="var(--candy-foreground)"
    strokeWidth={4.5}
    strokeLinecap="round"
  >
    <path d="M38 61Q45 66 52 61" />
    <path d="M68 61Q75 66 82 61" />
  </g>
);

const HappyEyes = () => (
  <g
    fill="none"
    stroke="var(--candy-foreground)"
    strokeWidth={4.5}
    strokeLinecap="round"
  >
    <path d="M38 62Q45 53 52 62" />
    <path d="M68 62Q75 53 82 62" />
  </g>
);

/**
 * Bloop, the Bloopy mascot: a soft candy blob. Use it in empty states, celebrations, and
 * onboarding, not as decoration on every screen.
 */
export const Mascot = definePart(
  "Mascot",
  ({
    mood = "happy",
    color = "grape",
    animated = false,
    label,
    className,
    render,
    ...props
  }: MascotProps) =>
    useRender({
      defaultTagName: "svg",
      props: mergeProps<"svg">(
        {
          "aria-hidden": label === undefined ? true : undefined,
          "aria-label": label,
          children: (
            <>
              <path
                d={body}
                transform="translate(0 6)"
                fill={`var(--${color}-edge)`}
              />
              <path d={body} fill={`var(--${color})`} />
              <ellipse
                cx="40"
                cy="34"
                rx="13"
                ry="7"
                transform="rotate(-32 40 34)"
                fill="white"
                opacity={0.45}
              />
              <ellipse
                cx="33"
                cy="76"
                rx="7.5"
                ry="4.5"
                fill="var(--bubblegum)"
                opacity={0.55}
              />
              <ellipse
                cx="87"
                cy="76"
                rx="7.5"
                ry="4.5"
                fill="var(--bubblegum)"
                opacity={0.55}
              />
              {mood === "sleepy" ? <ClosedEyes /> : null}
              {mood === "cheer" ? <HappyEyes /> : null}
              {mood === "sleepy" || mood === "cheer" ? null : (
                <OpenEyes animated={animated} />
              )}
              {mouths[mood]}
            </>
          ),
          className: cn(
            "size-24 overflow-visible",
            animated && "motion-safe:animate-float",
            className
          ),
          role: label === undefined ? undefined : "img",
          viewBox: "0 0 120 120",
        },
        props
      ),
      render,
    })
);
