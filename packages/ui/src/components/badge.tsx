import type { ComponentProps } from "react";

import { cn } from "../lib/cn.ts";

const tones = {
  primary: {
    soft: "bg-primary-soft text-primary-ink",
    solid: "bg-primary text-primary-foreground",
  },
  neutral: {
    soft: "bg-muted text-muted-foreground",
    solid: "bg-foreground text-background",
  },
  success: {
    soft: "bg-success-soft text-success-ink",
    solid: "bg-success text-success-foreground",
  },
  warning: {
    soft: "bg-warning-soft text-warning-ink",
    solid: "bg-warning text-warning-foreground",
  },
  info: {
    soft: "bg-info-soft text-info-ink",
    solid: "bg-info text-info-foreground",
  },
  destructive: {
    soft: "bg-destructive-soft text-destructive-ink",
    solid: "bg-destructive text-destructive-foreground",
  },
  xp: { soft: "bg-xp-soft text-xp-ink", solid: "bg-xp text-xp-foreground" },
  streak: {
    soft: "bg-streak-soft text-streak-ink",
    solid: "bg-streak text-streak-foreground",
  },
} as const;

export type BadgeTone = keyof typeof tones;

export type BadgeProps = ComponentProps<"span"> & {
  tone?: BadgeTone;
  /** `soft` is a pastel tint. `solid` is a full candy fill for counts and alerts. */
  variant?: "soft" | "solid";
};

/** A small pill for a status, a count, or a label. It does not press. */
export const Badge = ({
  className,
  tone = "primary",
  variant = "soft",
  ...props
}: BadgeProps) => (
  <span
    className={cn(
      "inline-flex h-7 shrink-0 items-center gap-1 rounded-full px-3 text-sm font-extrabold whitespace-nowrap [&_svg]:size-4",
      variant === "solid" && "shadow-[inset_0_2px_0_0_var(--shine)]",
      tones[tone][variant],
      className
    )}
    {...props}
  />
);
