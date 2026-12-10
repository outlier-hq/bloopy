"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import { Slider as BaseSlider } from "@base-ui/react/slider";
import { useRender } from "@base-ui/react/use-render";
import { useId, useLayoutEffect, useRef, useState } from "react";
import type { RefObject } from "react";

import { cn } from "../lib/cn.ts";
import { useFeedback } from "../lib/feedback.tsx";
import { useLocale } from "../lib/locale.tsx";
import type { Messages } from "../lib/locale.tsx";
import { usePress } from "../lib/use-press.ts";
import { useSliderTouch } from "../lib/use-slider-touch.ts";
import { RadioGroup } from "./radio-group.tsx";

/* ---------------------------------------------------------------------------------------------
 * Color math. The value is an sRGB hex code, and the custom sliders are hue, saturation, and
 * lightness, which cover exactly the colors a hex code can hold.
 * ------------------------------------------------------------------------------------------- */

interface Hsl {
  h: number;
  s: number;
  l: number;
}

const hexPattern = /^#?(?<digits>[\da-f]{3}|[\da-f]{6})$/iu;

/**
 * Turns `#abc`, `abc`, `#aabbcc`, or `aabbcc` into `#aabbcc` in lowercase. Returns `null` for
 * anything else.
 */
export const normalizeHex = (input: string) => {
  const digits = hexPattern.exec(input.trim())?.groups?.digits?.toLowerCase();

  if (digits === undefined) {
    return null;
  }

  return digits.length === 3
    ? `#${digits.replaceAll(/(?<digit>.)/gu, "$<digit>$<digit>")}`
    : `#${digits}`;
};

const toHex = (channels: number[]) =>
  `#${channels
    .map((channel) =>
      Math.round(Math.min(Math.max(channel, 0), 1) * 255)
        .toString(16)
        .padStart(2, "0")
    )
    .join("")}`;

const hexToHsl = (hex: string): Hsl => {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map(
    (start) => Number.parseInt(hex.slice(start, start + 2), 16) / 255
  );

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;

  if (d === 0) {
    return { h: 0, l: Math.round(l * 100), s: 0 };
  }

  const s = d / (1 - Math.abs(2 * l - 1));
  let h = 0;

  if (max === r) {
    h = ((g - b) / d) % 6;
  } else if (max === g) {
    h = (b - r) / d + 2;
  } else {
    h = (r - g) / d + 4;
  }

  return {
    h: Math.round((h * 60 + 360) % 360),
    l: Math.round(l * 100),
    s: Math.round(s * 100),
  };
};

const hslToHex = ({ h, s, l }: Hsl) => {
  const sat = s / 100;
  const light = l / 100;

  const channel = (n: number) => {
    const k = (n + h / 30) % 12;

    return (
      light -
      sat * Math.min(light, 1 - light) * Math.max(-1, Math.min(k - 3, 9 - k, 1))
    );
  };

  return toHex([channel(0), channel(8), channel(4)]);
};

const palette = new Set([
  "grape",
  "bubblegum",
  "tangerine",
  "lemon",
  "mint",
  "sky",
  "cherry",
]);

/** A palette name such as `grape` becomes `var(--grape)`. Any other CSS color stays as it is. */
const cssColor = (color: string) =>
  palette.has(color) ? `var(--${color})` : color;

/*
 * The palette in the default light theme. A swatch uses it until the browser reads the real color
 * of the current theme, and where it cannot, as on a server.
 */
const paletteFallback = new Map([
  ["bubblegum", "#ff99c2"],
  ["grape", "#815ae4"],
  ["lemon", "#f6d653"],
  ["mint", "#60e0a8"],
  ["sky", "#68ccf5"],
  ["tangerine", "#ffa14b"],
]);

const transparentPattern = /(?:,\s*0\)|\/\s*0\))$/u;

const channelPattern =
  /^(?:color\(srgb (?<r>[\d.e+-]+) (?<g>[\d.e+-]+) (?<b>[\d.e+-]+)|rgba?\((?<r8>[\d.]+),? (?<g8>[\d.]+),? (?<b8>[\d.]+))/u;

/*
 * The hex code of any CSS color, such as `var(--grape)`, as it looks inside `host`, so a theme
 * class on a parent counts. The browser mixes the color into sRGB, and the probe reads it back.
 * The probe paints a background, which does not inherit: a color the browser cannot resolve, such
 * as an unknown variable, reads as transparent instead of the text color.
 */
const resolveColor = (color: string, host: HTMLElement) => {
  const hex = normalizeHex(color);

  if (hex !== null) {
    return hex;
  }

  const probe = document.createElement("span");

  probe.style.display = "none";
  probe.style.backgroundColor = `color-mix(in srgb, ${cssColor(color)} 100%, transparent)`;

  // The browser drops a color it cannot read, such as color-mix in an old browser.
  if (probe.style.backgroundColor === "") {
    return null;
  }

  host.append(probe);

  const computed = getComputedStyle(probe).backgroundColor;

  probe.remove();

  const groups = channelPattern.exec(computed)?.groups;

  if (groups === undefined || transparentPattern.test(computed)) {
    return null;
  }

  if (groups.r !== undefined) {
    return toHex([groups.r, groups.g, groups.b].map(Number));
  }

  return toHex([groups.r8, groups.g8, groups.b8].map((n) => Number(n) / 255));
};

/* Custom properties for `style`, such as `{ "--swatch": "var(--grape)" }`. */
const cssVariables = (variables: Record<`--${string}`, string>) =>
  Object.fromEntries(Object.entries(variables));

const fallbackHex = (color: string) =>
  normalizeHex(color) ?? paletteFallback.get(color) ?? null;

/*
 * The hex code of each swatch in the current theme. It reads the colors again when the theme
 * changes, such as a `dark` class on `<html>`.
 */
const useSwatchHexes = (
  colors: string[],
  hostRef: RefObject<HTMLElement | null>
) => {
  const [resolved, setResolved] = useState<(string | null)[] | null>(null);
  const key = colors.join("|");

  useLayoutEffect(() => {
    // The host is there after the first render. The body is a fallback that never theme-scopes.
    const host = hostRef.current ?? document.body;

    const read = () => {
      const next = key
        .split("|")
        .map((color) => resolveColor(color, host) ?? fallbackHex(color));

      setResolved((previous) =>
        previous !== null && previous.join(",") === next.join(",")
          ? previous
          : next
      );
    };

    read();

    const observer = new MutationObserver(read);

    const options = {
      attributeFilter: ["class", "style", "data-theme"],
      attributes: true,
    };

    observer.observe(document.documentElement, options);
    observer.observe(document.body, options);

    return () => {
      observer.disconnect();
    };
  }, [hostRef, key]);

  return resolved ?? colors.map(fallbackHex);
};

/* ---------------------------------------------------------------------------------------------
 * ColorSwatch
 * ------------------------------------------------------------------------------------------- */

const swatchSizes = {
  sm: "size-6 border-2 [--chunky-depth:var(--press-depth-sm)]",
  md: "size-8 border-[3px] [--chunky-depth:var(--press-depth-sm)]",
  lg: "size-12 border-[3px] [--chunky-depth:var(--press-depth-sm)]",
} as const;

export type ColorSwatchProps = Omit<
  useRender.ComponentProps<"span">,
  "color"
> & {
  /** A palette name, such as `"grape"`, or any CSS color, such as `"#ff8800"`. */
  color: string;
  size?: keyof typeof swatchSizes;
  /** The name of the color for screen readers. Leave it out when text next to it says the color. */
  label?: string;
};

/**
 * A round blob of one color, on a solid edge, to show a color people picked, such as a team color
 * next to its name. It is not pressable.
 */
export const ColorSwatch = ({
  color,
  size = "md",
  label,
  className,
  style,
  render,
  ...props
}: ColorSwatchProps) =>
  useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        "aria-hidden": label === undefined ? true : undefined,
        "aria-label": label,
        className: cn(
          "chunky-static border-card inline-block shrink-0 rounded-full bg-(--swatch) [--chunky-edge:color-mix(in_oklch,var(--swatch),black_28%)]",
          swatchSizes[size],
          className
        ),
        role: label === undefined ? undefined : "img",
        style: { ...cssVariables({ "--swatch": cssColor(color) }), ...style },
      },
      props
    ),
    render,
  });

/* ---------------------------------------------------------------------------------------------
 * ColorPicker
 * ------------------------------------------------------------------------------------------- */

export interface ColorPickerSwatch {
  /**
   * The color name that screen readers hear, such as "Team red". A palette color without one
   * uses its name in the current language, such as "Grape".
   */
  label?: string;
  /** A palette name, such as `"grape"`, or any CSS color, such as `"#ff8800"` or `"var(--brand)"`. */
  color: string;
}

/** The six palette colors. They follow the theme, so they change with a theme preset or dark mode. */
export const colorPickerSwatches: ColorPickerSwatch[] = [
  { color: "grape" },
  { color: "bubblegum" },
  { color: "tangerine" },
  { color: "lemon" },
  { color: "mint" },
  { color: "sky" },
];

/** The words of the color picker, for screen readers and the hex field. */
export interface ColorPickerLabels {
  swatches: string;
  hue: string;
  saturation: string;
  lightness: string;
  hex: string;
}

/* The start of the custom section when no color is picked yet: a friendly grape. */
const startHsl: Hsl = { h: 262, l: 62, s: 72 };

/*
 * A gradient across the track. The thumb center stops 1rem from each end, so each color sits under
 * the thumb center that gives it, and the ends stay flat.
 */
const trackGradient = (colors: string[]) =>
  `linear-gradient(to right, ${colors
    .map((color, index) => {
      const at = `calc(1rem + (100% - 2rem) * ${index / (colors.length - 1)})`;

      return `${color} ${at}`;
    })
    .join(", ")})`;

interface ColorSliderProps {
  label: string;
  value: number;
  max: number;
  unit: "degrees" | "percent";
  /** The colors along the track, from the start to the end. */
  track: string[];
  /** The color the thumb shows. */
  color: string;
  disabled: boolean;
  onChange: (value: number, timeStamp: number) => void;
}

/*
 * One slider of the custom section: a thick track painted with what each position gives, and a
 * knob filled with the picked color. Base UI gives it the keys and the slider role. The track is
 * mirrored right to left, as the slider is.
 */
const ColorSlider = ({
  label,
  value,
  max,
  unit,
  track,
  color,
  disabled,
  onChange,
}: ColorSliderProps) => {
  const touch = useSliderTouch();

  return (
    <BaseSlider.Root<number>
      value={value}
      min={0}
      max={max}
      disabled={disabled}
      onValueChange={(next, details) => {
        onChange(next, details.event.timeStamp);
      }}
      className="w-full touch-pan-y select-none data-disabled:opacity-50"
    >
      <BaseSlider.Control
        {...touch}
        className="relative flex h-11 w-full items-center px-4"
      >
        <span
          aria-hidden="true"
          className="border-border absolute inset-x-0 top-1/2 h-7 -translate-y-1/2 rounded-full border-2 shadow-[inset_0_3px_0_0_color-mix(in_oklch,var(--foreground),transparent_88%)] rtl:-scale-x-100"
          style={{ background: trackGradient(track) }}
        />
        <BaseSlider.Track className="relative h-7 w-full">
          <BaseSlider.Thumb
            aria-label={label}
            getAriaValueText={(_formatted, current) =>
              unit === "degrees" ? `${current} degrees` : `${current}%`
            }
            className={cn(
              "border-knob size-9 cursor-grab touch-none rounded-full border-4 bg-(--thumb) shadow-[0_3px_0_0_var(--knob-edge)]",
              "ease-spring transition-[scale] duration-(--duration-release)",
              "has-focus-visible:outline-ring has-focus-visible:outline-3 has-focus-visible:outline-offset-3",
              "data-dragging:scale-115 data-dragging:cursor-grabbing"
            )}
            style={cssVariables({ "--thumb": color })}
          />
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  );
};

export type ColorPickerProps = Omit<
  useRender.ComponentProps<"div">,
  "defaultValue" | "onChange"
> & {
  /** The picked color as a hex code, such as `"#815ae4"`, when you control it. `null` is no color. */
  value?: string | null;
  /** The color at the start, when the picker controls itself. */
  defaultValue?: string | null;
  /** Called with the new color as a lowercase hex code, such as `"#815ae4"`. */
  onValueChange?: (value: string) => void;
  /**
   * The colors to pick from. By default, the six palette colors, which follow the theme. A swatch
   * gives the hex code of its color in the current theme.
   */
  swatches?: ColorPickerSwatch[];
  /** Shows sliders for hue, saturation, and lightness, and a hex field, to mix any color. */
  custom?: boolean;
  disabled?: boolean;
  /** Submits the hex code with a form, under this name. */
  name?: string;
  /** Plays a pop when people pick a swatch, and ticks while they slide. Needs a FeedbackProvider. */
  cue?: boolean;
  /** The words for screen readers and the hex field. Pass them to translate the words. */
  labels?: Partial<ColorPickerLabels>;
};

/* A value from the props as a normalized hex code, or `null` for no color or a code that is not valid. */
const hexOrNull = (input: string | null | undefined) =>
  input === null || input === undefined ? null : normalizeHex(input);

interface ColorPickerCustomProps {
  value: string | null;
  disabled: boolean;
  cue: boolean;
  labels: ColorPickerLabels;
  onChange: (hex: string) => void;
}

/*
 * The custom section: hue, saturation, and lightness sliders, a preview, and a hex field. It keeps
 * its own hue and saturation, which a gray hex code cannot hold, so a slider does not jump back.
 */
const ColorPickerCustom = ({
  value,
  disabled,
  cue,
  labels,
  onChange,
}: ColorPickerCustomProps) => {
  const { play } = useFeedback();
  const lastTick = useRef(0);
  const hexId = useId();

  const [hsl, setHsl] = useState<Hsl & { hex: string | null }>({
    ...startHsl,
    hex: null,
  });

  // What people type in the hex field, and the value it was typed over.
  const [draft, setDraft] = useState<{ text: string; base: string | null }>({
    base: null,
    text: "",
  });

  const shown =
    value === null || value === hsl.hex
      ? hsl
      : { ...hexToHsl(value), hex: value };

  const { h, s, l } = shown;
  const current = `hsl(${h} ${s}% ${l}%)`;
  const text = draft.base === value ? draft.text : (value ?? "");

  const slide = (part: keyof Hsl) => (next: number, timeStamp: number) => {
    const nextHsl = { ...shown, [part]: next };
    const hex = hslToHex(nextHsl);

    setHsl({ ...nextHsl, hex });

    // At most one tick every 40ms, so a fast drag does not buzz.
    if (cue && timeStamp - lastTick.current > 40) {
      lastTick.current = timeStamp;
      play("tick");
    }

    onChange(hex);
  };

  const commit = () => {
    const hex = normalizeHex(text);

    // A code that is not valid goes back to the picked color.
    setDraft({ base: null, text: "" });

    if (hex !== null) {
      onChange(hex);
    }
  };

  return (
    <div className="flex flex-col gap-1">
      <ColorSlider
        label={labels.hue}
        value={h}
        max={360}
        unit="degrees"
        color={current}
        disabled={disabled}
        track={[0, 60, 120, 180, 240, 300, 360].map(
          (hue) => `hsl(${hue} 90% 55%)`
        )}
        onChange={slide("h")}
      />
      <ColorSlider
        label={labels.saturation}
        value={s}
        max={100}
        unit="percent"
        color={current}
        disabled={disabled}
        track={[`hsl(${h} 0% ${l}%)`, `hsl(${h} 100% ${l}%)`]}
        onChange={slide("s")}
      />
      <ColorSlider
        label={labels.lightness}
        value={l}
        max={100}
        unit="percent"
        color={current}
        disabled={disabled}
        track={[
          `hsl(${h} ${s}% 0%)`,
          `hsl(${h} ${s}% 50%)`,
          `hsl(${h} ${s}% 100%)`,
        ]}
        onChange={slide("l")}
      />
      <div className="mt-2 flex items-center gap-3">
        <ColorSwatch color={value ?? current} size="lg" />
        <label
          htmlFor={hexId}
          className="text-muted-foreground shrink-0 text-sm font-extrabold"
        >
          {labels.hex}
        </label>
        <input
          id={hexId}
          type="text"
          dir="ltr"
          disabled={disabled}
          value={text}
          placeholder="#815ae4"
          maxLength={7}
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          className={cn(
            "border-input bg-card text-foreground h-12 w-full min-w-0 rounded-lg border-2 px-4 font-mono text-base font-semibold",
            "shadow-[inset_0_3px_0_0_var(--muted)] transition-[border-color,box-shadow] duration-150",
            "placeholder:text-muted-foreground",
            "focus:border-primary outline-none focus:shadow-[inset_0_3px_0_0_var(--muted),0_0_0_4px_color-mix(in_oklch,var(--ring),transparent_55%)]",
            "disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed"
          )}
          onChange={(event) => {
            const typed = event.currentTarget.value;
            const hex = normalizeHex(typed);

            // Apply a full six-digit code as people type. Three digits wait for Enter or blur,
            // since they may be the start of six.
            if (hex !== null && typed.replace("#", "").length === 6) {
              setDraft({ base: hex, text: typed });
              onChange(hex);
            } else {
              setDraft({ base: value, text: typed });
            }
          }}
          onBlur={commit}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              commit();
            }
          }}
        />
      </div>
    </div>
  );
};

/**
 * Lets people pick a color, such as an avatar or a team color. Big round swatches sit in a radio
 * group, so arrow keys move between them. Pass `custom` for sliders and a hex field to mix any
 * color. Name the picker with `aria-label` or `aria-labelledby`.
 */
/* The picker's own words from the locale. */
const pick = (words: Messages["colorPicker"]): ColorPickerLabels => ({
  hex: words.hex,
  hue: words.hue,
  lightness: words.lightness,
  saturation: words.saturation,
  swatches: words.swatches,
});

/* The labels people passed, without keys set to `undefined`, so those keep the locale's word. */
const withoutUndefined = (labels: Partial<ColorPickerLabels> | undefined) =>
  Object.fromEntries(
    Object.entries(labels ?? {}).filter(([, word]) => word !== undefined)
  );

export const ColorPicker = ({
  value: valueProp,
  defaultValue = null,
  onValueChange,
  swatches = colorPickerSwatches,
  custom = false,
  disabled = false,
  name,
  cue = true,
  labels,
  className,
  render,
  ...props
}: ColorPickerProps) => {
  const { messages } = useLocale();
  const words = messages.colorPicker;
  const rootRef = useRef<HTMLDivElement>(null);
  const [own, setOwn] = useState(() => hexOrNull(defaultValue));
  const value = valueProp === undefined ? own : hexOrNull(valueProp);

  const hexes = useSwatchHexes(
    swatches.map((swatch) => swatch.color),
    rootRef
  );

  // The swatch people picked last. It stays checked when the theme changes its hex code.
  const [picked, setPicked] = useState<{ index: number; hex: string } | null>(
    null
  );

  let checked = value === null ? -1 : hexes.indexOf(value);

  if (checked === -1 && picked !== null && picked.hex === value) {
    checked = picked.index;
  }

  const change = (next: string) => {
    setOwn(next);

    if (next !== value) {
      onValueChange?.(next);
    }
  };

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        children: (
          <>
            <RadioGroup<number | null>
              aria-label={labels?.swatches ?? words.swatches}
              value={checked === -1 ? null : checked}
              disabled={disabled}
              cue={cue}
              onValueChange={(index) => {
                const hex = index === null ? null : hexes[index];

                if (index === null || hex === null || hex === undefined) {
                  return;
                }

                setPicked({ hex, index });
                change(hex);
              }}
              // Six columns, so the palette stays one row. A swatch shrinks in a narrow popover, and its
              // hit area stays 44px.
              className="grid grid-cols-6 gap-2"
            >
              {swatches.map((swatch, index) => (
                <ColorPickerSwatchRadio
                  // Swatches have no identity other than their place and color.
                  // oxlint-disable-next-line react/no-array-index-key
                  key={`${index}-${swatch.color}`}
                  index={index}
                  swatch={swatch}
                  unavailable={hexes[index] === null}
                />
              ))}
            </RadioGroup>
            {custom ? (
              <ColorPickerCustom
                value={value}
                disabled={disabled}
                cue={cue}
                labels={{ ...pick(words), ...withoutUndefined(labels) }}
                onChange={change}
              />
            ) : null}
            {name === undefined ? null : (
              <input type="hidden" name={name} value={value ?? ""} />
            )}
          </>
        ),
        className: cn("flex w-full max-w-sm flex-col gap-5", className),
        role: "group",
      },
      props
    ),
    ref: rootRef,
    render,
    state: { disabled },
  });
};

/*
 * One swatch: a chunky round radio in its color, with a check in a white bubble when it is picked,
 * so the choice does not rely on color alone.
 */
const ColorPickerSwatchRadio = ({
  index,
  swatch,
  unavailable,
}: {
  index: number;
  swatch: ColorPickerSwatch;
  unavailable: boolean;
}) => {
  const pressProps = usePress(false);
  const { messages } = useLocale();
  const words = messages.colorPicker;

  const paletteName = new Map(
    Object.entries({
      bubblegum: words.bubblegum,
      grape: words.grape,
      lemon: words.lemon,
      mint: words.mint,
      sky: words.sky,
      tangerine: words.tangerine,
    })
  ).get(swatch.color);

  return (
    <BaseRadio.Root
      value={index}
      aria-label={swatch.label ?? paletteName ?? swatch.color}
      disabled={unavailable ? true : undefined}
      className={cn(
        "chunky focus-ring hit-area border-card relative inline-flex aspect-square w-full max-w-12 cursor-pointer items-center justify-center justify-self-center rounded-full border-[3px] bg-(--swatch)",
        "[--chunky-edge:color-mix(in_oklch,var(--swatch),black_28%)]",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50"
      )}
      style={cssVariables({ "--swatch": cssColor(swatch.color) })}
      {...pressProps}
    >
      <BaseRadio.Indicator className="bg-knob text-candy-foreground ease-spring flex size-6 items-center justify-center rounded-full transition-[scale] duration-(--duration-release) data-ending-style:scale-0 data-starting-style:scale-0">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4"
          aria-hidden="true"
        >
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        </svg>
      </BaseRadio.Indicator>
    </BaseRadio.Root>
  );
};
