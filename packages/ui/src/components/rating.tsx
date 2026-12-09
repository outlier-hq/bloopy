"use client";

import { Radio as BaseRadio } from "@base-ui/react/radio";
import { useState } from "react";
import type { ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";
import { usePress } from "../lib/use-press.ts";
import { RadioGroup } from "./radio-group.tsx";
import type { RadioGroupProps } from "./radio-group.tsx";

/**
 * The default icon: a plump star with round tips and a shine. It paints with `currentColor`, and
 * its outline and shine with `--rating-stroke` and `--rating-shine`, which the rating sets.
 */
const Star = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true" className="size-full">
    <path
      d="M14.88 5.74Q16 3.5 17.12 5.74L20 11.5L26.36 12.46Q28.84 12.83 27.06 14.58L22.47 19.1L23.52 25.45Q23.94 27.92 21.71 26.77L16 23.8L10.29 26.77Q8.06 27.92 8.48 25.45L9.53 19.1L4.94 14.58Q3.16 12.83 5.64 12.46L12 11.5Z"
      fill="currentColor"
      stroke="var(--rating-stroke, currentColor)"
      strokeWidth={2}
      strokeLinejoin="round"
    />
    <ellipse
      cx="14"
      cy="10.5"
      rx="1.4"
      ry="2.6"
      transform="rotate(25 14 10.5)"
      fill="var(--rating-shine, transparent)"
    />
  </svg>
);

const star = <Star />;

const sizes = {
  sm: { icon: "size-6", item: "hit-area size-8 rounded-md" },
  md: { icon: "size-10", item: "size-12 rounded-lg" },
} as const;

type Size = keyof typeof sizes;

interface IconProps {
  icon: ReactNode;
  /** How much of the icon is filled, from 0 to 1. */
  fill: number;
  size: Size;
  /** How long the fill waits before it pops in, in milliseconds, so the stars fill one by one. */
  delay?: number;
}

/*
 * One layer of a star: the empty icon, and the filled icon on top, cut to `fill` from the start
 * side. The cut is a box that grows from `start-0`, so a right-to-left layout fills from the right.
 */
const IconLayer = ({
  icon,
  fill,
  size,
  delay = 0,
  part,
}: IconProps & {
  /** The solid edge under the face, or the face itself. */
  part: "edge" | "face";
}) => (
  <>
    <span
      className={cn(
        "absolute inset-0 [&>svg]:size-full",
        part === "face"
          ? "text-muted [--rating-stroke:var(--input)]"
          : "text-card-edge [--rating-stroke:var(--card-edge)]"
      )}
    >
      {icon}
    </span>
    <span
      style={{
        transitionDelay: fill > 0 ? `${delay}ms` : undefined,
        width: `${Math.round(fill * 1000) / 10}%`,
      }}
      className={cn(
        "ease-spring absolute inset-y-0 start-0 overflow-hidden transition-[scale,opacity] duration-(--duration-release) motion-reduce:delay-0!",
        part === "face"
          ? "text-(--rating-fill) [--rating-shine:var(--shine)] [--rating-stroke:var(--rating-edge)]"
          : "text-(--rating-edge) [--rating-stroke:var(--rating-edge)]",
        fill <= 0 && "scale-50 opacity-0"
      )}
    >
      <span
        className={cn(
          "absolute inset-y-0 start-0 block [&>svg]:size-full",
          sizes[size].icon
        )}
      >
        {icon}
      </span>
    </span>
  </>
);

/* An icon with its solid edge under it. The face sinks onto the edge while the item is pressed. */
const ChunkyIcon = ({
  bump,
  ...props
}: IconProps & {
  /** Changes on each pick of this item, so the face bumps again. */
  bump?: number;
}) => (
  <span
    aria-hidden="true"
    className={cn("relative block", sizes[props.size].icon)}
  >
    <span className="absolute inset-0 translate-y-(--rating-depth)">
      <IconLayer {...props} part="edge" />
    </span>
    <span
      key={bump}
      className={cn(
        "ease-spring absolute inset-0 transition-[translate,scale] duration-(--duration-release)",
        "group-data-pressed/rating:translate-y-(--rating-depth) group-data-pressed/rating:scale-x-[1.015] group-data-pressed/rating:scale-y-[0.985] group-data-pressed/rating:duration-(--duration-press) group-data-pressed/rating:ease-out",
        bump !== undefined && "animate-bump motion-reduce:animate-none"
      )}
    >
      <IconLayer {...props} part="face" />
    </span>
  </span>
);

/** How much of the icon at `index` (from 0) a value fills, from 0 to 1. */
const fillAt = (value: number, index: number) =>
  Math.min(Math.max(value - index, 0), 1);

export type RatingProps = Omit<
  RadioGroupProps<number>,
  "value" | "defaultValue" | "onValueChange" | "children" | "readOnly"
> & {
  /** The rating, when you control it. In read-only mode it can be a fraction, such as 4.3. */
  value?: number | null;
  /** The rating at the start, when the rating controls itself. */
  defaultValue?: number;
  /** Called with the new rating when the person picks one. */
  onValueChange?: (
    value: number,
    details: Parameters<
      NonNullable<RadioGroupProps<number>["onValueChange"]>
    >[1]
  ) => void;
  /** The number of icons, and the highest rating. */
  max?: number;
  /**
   * The icon for each item, a star by default. It fills with `currentColor`. To outline it like the
   * star, give it `stroke="var(--rating-stroke)"`. Set the colors with `--rating-fill` and
   * `--rating-edge` on the rating, for example `[--rating-fill:var(--heart)]`.
   */
  icon?: ReactNode;
  size?: Size;
  /**
   * Shows a rating that people cannot change, such as an average. It can fill part of an icon,
   * and screen readers read it as one image named by `getValueLabel`.
   */
  readOnly?: boolean;
  /** The name of each item, for screen readers. By default, "3 stars", in the language of the `LocaleProvider`. */
  getItemLabel?: (value: number, max: number) => string;
  /** The name of a read-only rating. By default, "Rated 4.3 out of 5". */
  getValueLabel?: (value: number, max: number) => string;
};

/**
 * Stars, or any icon, that people press to rate something, such as a lesson. It is a radio group,
 * so arrow keys move between the stars. Each star sinks into its edge when pressed, and the stars
 * up to the chosen one fill. Pass `readOnly` to show an average, which can fill part of a star.
 * Name an interactive rating with `aria-label` or `aria-labelledby`, such as "Rate this lesson".
 */
export const Rating = ({
  className,
  value,
  defaultValue,
  onValueChange,
  max = 5,
  icon = star,
  size = "md",
  readOnly = false,
  getItemLabel: getItemLabelProp,
  getValueLabel: getValueLabelProp,
  ...props
}: RatingProps) => {
  const { messages } = useLocale();
  const getItemLabel = getItemLabelProp ?? messages.rating.item;
  const getValueLabel = getValueLabelProp ?? messages.rating.value;
  const pressProps = usePress(false);
  const [uncontrolled, setUncontrolled] = useState(defaultValue ?? null);
  // Counts each pick, so the chosen star bumps once per pick and not when the rating appears.
  const [picks, setPicks] = useState(0);
  const current = value === undefined ? uncontrolled : value;
  const items = Array.from({ length: max }, (_, index) => index + 1);

  const rootClassName = cn(
    "inline-flex flex-row items-center [--rating-edge:var(--xp-edge)] [--rating-fill:var(--xp)]",
    size === "sm"
      ? "gap-0.5 [--rating-depth:var(--press-depth-sm)]"
      : "gap-1 [--rating-depth:var(--press-depth)]",
    className
  );

  if (readOnly) {
    const shown = Math.min(Math.max(current ?? 0, 0), max);

    return (
      <div
        // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- An `img` element cannot hold the stars. The role makes them one image with one name.
        role="img"
        aria-label={getValueLabel(shown, max)}
        id={props.id}
        className={cn(rootClassName, "pb-(--rating-depth)")}
      >
        {items.map((item) => (
          <ChunkyIcon
            key={item}
            icon={icon}
            fill={fillAt(shown, item - 1)}
            size={size}
          />
        ))}
      </div>
    );
  }

  return (
    <RadioGroup<number | null>
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next, details) => {
        if (next === null) {
          return;
        }

        setUncontrolled(next);
        setPicks(picks + 1);
        onValueChange?.(next, details);
      }}
      className={rootClassName}
      {...props}
    >
      {items.map((item) => (
        <BaseRadio.Root
          key={item}
          value={item}
          aria-label={getItemLabel(item, max)}
          data-filled={current !== null && item <= current ? "" : undefined}
          className={cn(
            "group/rating focus-ring relative inline-flex shrink-0 cursor-pointer items-center justify-center pb-(--rating-depth)",
            "data-disabled:cursor-not-allowed data-disabled:opacity-60",
            sizes[size].item
          )}
          {...pressProps}
        >
          <ChunkyIcon
            icon={icon}
            fill={current !== null && item <= current ? 1 : 0}
            size={size}
            delay={item * 30}
            bump={picks > 0 && item === current ? picks : undefined}
          />
        </BaseRadio.Root>
      ))}
    </RadioGroup>
  );
};
