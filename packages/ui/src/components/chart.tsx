"use client";

import { useDirection } from "@base-ui/react/direction-provider";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { createContext, use, useId, useMemo } from "react";
import type { ComponentProps, ComponentType, ReactNode } from "react";
import {
  Area,
  Bar,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type {
  BarRectangleItem,
  LegendPayload,
  TooltipPayloadEntry,
  VerticalAlignmentType,
} from "recharts";

import { cn } from "../lib/cn.ts";
import { useLocale } from "../lib/locale.tsx";

/**
 * Names and colors each series of a chart, by its data key. A color is any CSS color, usually a
 * Bloopy token such as `"var(--chart-1)"`. Pass `theme` instead to give light and dark mode
 * their own colors. The chart sets `--color-<key>` for each one, so marks use
 * `fill="var(--color-<key>)"`.
 */
export type ChartConfig = Record<
  string,
  {
    /** The name people read in the tooltip and the legend. */
    label?: ReactNode;
    /** An icon in place of the colored dot in the tooltip and the legend. */
    icon?: ComponentType;
  } & (
    | { color?: string; theme?: never }
    | { color?: never; theme: Record<"light" | "dark", string> }
  )
>;

const ChartContext = createContext<{ config: ChartConfig } | undefined>(
  undefined
);

const useChart = () => {
  const context = use(ChartContext);

  if (context === undefined) {
    throw new Error("Chart parts must be inside a ChartContainer.");
  }

  return context;
};

/** The `--color-<key>` variables for the series that have one `color`. */
const colorVariables = (config: ChartConfig) =>
  Object.fromEntries(
    Object.entries(config).flatMap(([key, item]) =>
      item.color === undefined ? [] : [[`--color-${key}`, item.color]]
    )
  );

/** The `--color-<key>` rules for the series that have a `theme`, for light and dark mode. */
const ChartStyle = ({ id, config }: { id: string; config: ChartConfig }) => {
  const themed = Object.entries(config).flatMap(([key, item]) =>
    item.theme === undefined ? [] : [[key, item.theme] as const]
  );

  if (themed.length === 0) {
    return null;
  }

  const rule = (selector: string, mode: "light" | "dark") =>
    `${selector} {\n${themed.map(([key, theme]) => `  --color-${key}: ${theme[mode]};`).join("\n")}\n}`;

  return (
    <style>
      {[
        rule(`[data-chart="${id}"]`, "light"),
        rule(`.dark [data-chart="${id}"]`, "dark"),
      ].join("\n")}
    </style>
  );
};

const defaultDimension = { height: 200, width: 320 };

export type ChartContainerProps = Omit<
  useRender.ComponentProps<"figure">,
  "children"
> & {
  config: ChartConfig;
  /** One Recharts chart, such as `<BarChart>`. It fills the container. */
  children: ComponentProps<typeof ResponsiveContainer>["children"];
  /**
   * The size the chart draws at before the browser measures the container, such as during
   * server rendering.
   */
  initialDimension?: { width: number; height: number };
};

/**
 * The frame of a chart: a `figure` that sizes a Recharts chart to fit, gives each series in
 * `config` its color variable, and styles the axes, the grid, and the cursor with Bloopy tokens.
 * Name it with `aria-label` or `aria-labelledby`.
 */
export const ChartContainer = ({
  id,
  className,
  style,
  children,
  config,
  initialDimension = defaultDimension,
  render,
  ...props
}: ChartContainerProps) => {
  const generated = useId();
  const chartId = `chart-${(id ?? generated).replaceAll(/[^\w-]/gu, "")}`;
  const context = useMemo(() => ({ config }), [config]);

  const element = useRender({
    defaultTagName: "figure",
    props: mergeProps<"figure">(
      {
        children: (
          <>
            <ChartStyle id={chartId} config={config} />
            <ResponsiveContainer initialDimension={initialDimension}>
              {children}
            </ResponsiveContainer>
          </>
        ),
        className: cn(
          "flex aspect-[4/3] w-full justify-center text-xs font-bold tabular-nums sm:aspect-video",
          // A sideways drag moves the tooltip on a touch screen. Scrolling and zooming still work.
          "touch-pan-y touch-pinch-zoom",
          "[&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground",
          "[&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border [&_.recharts-cartesian-grid_line]:[stroke-width:2]",
          "[&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-curve.recharts-tooltip-cursor]:[stroke-width:3] [&_.recharts-curve.recharts-tooltip-cursor]:[stroke-linecap:round]",
          "[&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:stroke-transparent",
          "[&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border",
          "[&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-sector[stroke='#fff']]:stroke-transparent",
          "[&_.recharts-dot[stroke='#fff']]:stroke-card",
          // Recharts places SVG text for left-to-right. ChartXAxis and ChartYAxis do the mirroring.
          "[&_.recharts-surface]:[direction:ltr]",
          // The chart takes focus to move through the data with the arrow keys.
          "[&_.recharts-layer]:outline-none [&_.recharts-sector]:outline-none",
          "[&_.recharts-surface]:rounded-lg [&_.recharts-surface]:outline-3 [&_.recharts-surface]:outline-offset-4 [&_.recharts-surface]:outline-transparent [&_.recharts-surface:focus-visible]:outline-(--ring)",
          className
        ),
        style: { ...colorVariables(config), ...style },
      },
      props
    ),
    render,
    state: { chart: chartId, slot: "chart" },
  });

  return <ChartContext value={context}>{element}</ChartContext>;
};

/** A row of the chart's data, such as one day. A row can carry its own `fill`. */
type DataPoint = Readonly<Partial<Record<string, string | number>>> & {
  fill?: string;
};

/** The row of data that a tooltip or legend item was drawn from. */
const pointOf = (item: TooltipPayloadEntry | LegendPayload) =>
  // SAFETY: Recharts types the row as `any`, because it is the app's own data. It is an object.
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- See SAFETY above.
  (item.payload ?? {}) as DataPoint;

/**
 * The config of the series that a tooltip or legend item belongs to. Its name is the value under
 * `key` in the row of data, as with `nameKey`, or `key` itself.
 */
const seriesOf = (
  config: ChartConfig,
  item: TooltipPayloadEntry | LegendPayload,
  key: string
) => {
  const value = pointOf(item)[key];
  const name = Object.keys(config).find((series) => series === value);

  return config[name ?? key];
};

interface TooltipLabelProps {
  config: ChartConfig;
  payload: readonly TooltipPayloadEntry[];
  label?: string | number;
  labelKey?: string;
  labelFormatter?: ChartTooltipContentProps["labelFormatter"];
  className?: string;
}

/** The label of a tooltip: the category, such as a day, or the name of a series. */
const TooltipLabel = ({
  config,
  payload,
  label,
  labelKey,
  labelFormatter,
  className,
}: TooltipLabelProps) => {
  const [first] = payload;

  const series =
    first === undefined
      ? undefined
      : seriesOf(config, first, labelKey ?? String(first.dataKey ?? "value"));

  const value =
    labelKey === undefined && label !== undefined
      ? (config[label]?.label ?? label)
      : series?.label;

  if (value === undefined) {
    return null;
  }

  return (
    <div className={cn("font-display text-sm font-semibold", className)}>
      {labelFormatter?.(value, payload) ?? value}
    </div>
  );
};

/** A value in the reader's number format. A range shows both ends. */
const formatValue = (
  value: NonNullable<TooltipPayloadEntry["value"]>,
  locale: string | undefined
) =>
  [value]
    .flat()
    .map((part) => part.toLocaleString(locale))
    .join("–");

export type ChartTooltipProps = ComponentProps<typeof Tooltip>;

/**
 * Shows the values at the pointer, at the focused data point, or under a finger. It shows
 * `ChartTooltipContent` unless you pass `content`, and opens toward the start of the line in a
 * right-to-left layout.
 */
export const ChartTooltip = (props: ChartTooltipProps) => {
  const rtl = useDirection() === "rtl";

  return (
    <Tooltip
      content={<ChartTooltipContent />}
      reverseDirection={{ x: rtl }}
      {...props}
    />
  );
};

type Indicator = "dot" | "line" | "dashed";

const indicatorStyles: Record<Indicator, string> = {
  dashed: "w-0 border-s-3 border-dashed",
  dot: "size-3 rounded-full",
  line: "w-1.5 rounded-full",
};

export interface ChartTooltipContentProps {
  className?: string;
  /** Set by `ChartTooltip`. */
  active?: boolean;
  /** Set by `ChartTooltip`: the series at the active point. */
  payload?: readonly TooltipPayloadEntry[];
  /** Set by `ChartTooltip`: the category of the active point, such as a day. */
  label?: string | number;
  /** Words the label yourself, such as a full date. */
  labelFormatter?: (
    label: ReactNode,
    payload: readonly TooltipPayloadEntry[]
  ) => ReactNode;
  /** Renders one row yourself. */
  formatter?: (
    value: TooltipPayloadEntry["value"],
    name: TooltipPayloadEntry["name"],
    item: TooltipPayloadEntry,
    index: number,
    payload: readonly TooltipPayloadEntry[]
  ) => ReactNode;
  labelClassName?: string;
  /** The mark next to each series: a dot, a line, or a dashed line. */
  indicator?: Indicator;
  hideLabel?: boolean;
  hideIndicator?: boolean;
  /** The data key that names each row, when the name is in the data instead of the config. */
  nameKey?: string;
  /** The data key that holds the label. */
  labelKey?: string;
  /** One color for every indicator. */
  color?: string;
}

interface TooltipRowProps {
  item: TooltipPayloadEntry;
  config: ChartConfig;
  nameKey?: string;
  indicator: Indicator;
  hideIndicator: boolean;
  color?: string;
  /** The label, in the row, when the tooltip has one series and no dot. */
  nestedLabel?: ReactNode;
}

/** One series in the tooltip: its mark, its name, and its value. */
const TooltipRow = ({
  item,
  config,
  nameKey,
  indicator,
  hideIndicator,
  color,
  nestedLabel,
}: TooltipRowProps) => {
  const { locale } = useLocale();

  const series = seriesOf(
    config,
    item,
    nameKey ?? String(item.name ?? item.dataKey ?? "value")
  );

  // A data point can carry its own color, as in a chart with one bar for each course.
  const indicatorColor = color ?? pointOf(item).fill ?? item.color;

  const Icon = series?.icon;

  const mark =
    Icon === undefined ? (
      <span
        aria-hidden="true"
        className={cn("shrink-0", indicatorStyles[indicator])}
        style={{ backgroundColor: indicatorColor, borderColor: indicatorColor }}
      />
    ) : (
      <Icon />
    );

  return (
    <li
      className={cn(
        "flex gap-2",
        indicator === "dot" ? "items-center" : "items-stretch"
      )}
    >
      {hideIndicator ? null : mark}
      <div className="flex flex-1 items-end justify-between gap-4">
        <div className="grid gap-1">
          {nestedLabel}
          <span className="text-muted-foreground">
            {series?.label ?? item.name}
          </span>
        </div>
        {item.value === undefined ? null : (
          <span className="font-extrabold tabular-nums">
            {formatValue(item.value, locale)}
          </span>
        )}
      </div>
    </li>
  );
};

const noTooltipItems: readonly TooltipPayloadEntry[] = [];

/**
 * A popover bubble with the label and one row for each series: its colored mark, its name from
 * the config, and its value in tabular figures.
 */
export const ChartTooltipContent = ({
  active = false,
  payload = noTooltipItems,
  className,
  indicator = "dot",
  hideLabel = false,
  hideIndicator = false,
  label,
  labelFormatter,
  labelClassName,
  formatter,
  color,
  nameKey,
  labelKey,
}: ChartTooltipContentProps) => {
  const { config } = useChart();
  const [first] = payload;

  if (!active || first === undefined) {
    return null;
  }

  const tooltipLabel = hideLabel ? null : (
    <TooltipLabel
      config={config}
      payload={payload}
      label={label}
      labelKey={labelKey}
      labelFormatter={labelFormatter}
      className={labelClassName}
    />
  );

  const nested = payload.length === 1 && indicator !== "dot";

  return (
    <div
      className={cn(
        "chunky-static border-border bg-popover text-popover-foreground grid min-w-36 gap-2 rounded-xl border-2 px-3 py-2.5 text-sm font-bold",
        "ease-spring transition-[scale,opacity] duration-(--duration-tooltip) starting:scale-[0.97] starting:opacity-0 motion-reduce:starting:scale-100",
        className
      )}
    >
      {nested ? null : tooltipLabel}
      <ul className="grid gap-1.5">
        {payload
          .filter((item) => item.type !== "none")
          .map((item, index) =>
            formatter !== undefined && item.value !== undefined ? (
              <li
                key={item.graphicalItemId}
                className="flex items-center gap-2"
              >
                {formatter(item.value, item.name, item, index, payload)}
              </li>
            ) : (
              <TooltipRow
                key={item.graphicalItemId}
                item={item}
                config={config}
                nameKey={nameKey}
                indicator={indicator}
                hideIndicator={hideIndicator}
                color={color}
                nestedLabel={nested ? tooltipLabel : undefined}
              />
            )
          )}
      </ul>
    </div>
  );
};

export type ChartLegendProps = ComponentProps<typeof Legend>;

/** Names the series under the chart. It shows `ChartLegendContent` unless you pass `content`. */
export const ChartLegend = (props: ChartLegendProps) => (
  <Legend content={<ChartLegendContent />} {...props} />
);

export interface ChartLegendContentProps {
  className?: string;
  /** Set by `ChartLegend`: one entry for each series. */
  payload?: readonly LegendPayload[];
  /** Set by `ChartLegend`: whether the legend is above or below the chart. */
  verticalAlign?: VerticalAlignmentType;
  hideIcon?: boolean;
  /** The data key that names each series, when the name is in the data instead of the config. */
  nameKey?: string;
}

const noLegendItems: readonly LegendPayload[] = [];

/** A row of soft pills, one for each series, with its color and its name from the config. */
export const ChartLegendContent = ({
  className,
  hideIcon = false,
  payload = noLegendItems,
  verticalAlign = "bottom",
  nameKey,
}: ChartLegendContentProps) => {
  const { config } = useChart();

  if (payload.length === 0) {
    return null;
  }

  return (
    <ul
      className={cn(
        "flex flex-wrap items-center justify-center gap-2",
        verticalAlign === "top" ? "pb-3" : "pt-3",
        className
      )}
    >
      {payload
        .filter((item) => item.type !== "none")
        .map((item) => {
          const key = nameKey ?? String(item.dataKey ?? item.value ?? "value");
          const series = seriesOf(config, item, key);
          const Icon = series?.icon;

          const mark =
            Icon === undefined ? (
              <span
                aria-hidden="true"
                className="size-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: item.color }}
              />
            ) : (
              <Icon />
            );

          return (
            <li
              key={key}
              className="bg-muted flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold"
            >
              {hideIcon ? null : mark}
              {series?.label ?? item.value}
            </li>
          );
        })}
    </ul>
  );
};

type CandyBarProps = Pick<
  BarRectangleItem,
  "x" | "y" | "width" | "height" | "radius"
> & { fill?: string };

/**
 * A candy bar: a rounded fill on a darker edge that sits just under it, like a raised Bloopy
 * surface, with a shine along the top. The edge hangs below the baseline, so the top of the fill
 * stays on the value.
 */
const CandyBar = ({ x, y, width, height, fill, radius }: CandyBarProps) => {
  const left = Math.min(x, x + width);
  const top = Math.min(y, y + height);
  const w = Math.abs(width);
  const h = Math.abs(height);
  const [corner = 0] = [radius ?? 0].flat();
  const rounded = Math.min(corner, w / 2, h / 2);
  const shineInset = Math.max(rounded, 4);

  return (
    <g className="recharts-candy-bar">
      <rect
        x={left}
        y={top}
        width={w}
        height={h}
        rx={rounded}
        style={{
          fill: `color-mix(in oklch, ${fill} 70%, black)`,
          transform: "translateY(var(--press-depth-sm))",
        }}
      />
      <rect
        x={left}
        y={top}
        width={w}
        height={h}
        rx={rounded}
        style={{ fill }}
      />
      {w > shineInset * 2 + 4 && h > 12 ? (
        <rect
          x={left + shineInset}
          y={top + 3}
          width={w - shineInset * 2}
          height={3}
          rx={1.5}
          style={{ fill: "var(--shine)" }}
        />
      ) : null}
    </g>
  );
};

export type ChartBarProps = ComponentProps<typeof Bar>;

/**
 * A Recharts `Bar` drawn as chunky candy bars that spring up. Pass `fill="var(--color-<key>)"`.
 * With reduced motion, the bars appear without the spring.
 */
export const ChartBar = (props: ChartBarProps) => (
  <Bar
    radius={10}
    maxBarSize={44}
    // oxlint-disable-next-line anti-slop/no-shape-in-symbol-names -- Recharts names this prop.
    shape={CandyBar}
    animationEasing="spring"
    animationDuration={700}
    {...props}
  />
);

const activeDot = { r: 7, stroke: "var(--card)", strokeWidth: 3 };

export type ChartLineProps = ComponentProps<typeof Line>;

/**
 * A Recharts `Line` with a thick, round stroke and a ringed dot on the active point. Pass
 * `stroke="var(--color-<key>)"`. With reduced motion, the line appears at once.
 */
export const ChartLine = (props: ChartLineProps) => (
  <Line
    type="monotone"
    strokeWidth={4}
    strokeLinecap="round"
    strokeLinejoin="round"
    dot={false}
    activeDot={activeDot}
    animationEasing="ease-out"
    animationDuration={900}
    {...props}
  />
);

export type ChartAreaProps = ComponentProps<typeof Area>;

/**
 * A Recharts `Area` with a thick, round edge over a soft wash of its color. Pass
 * `stroke` and `fill` as `"var(--color-<key>)"`. With reduced motion, the area appears at once.
 */
export const ChartArea = (props: ChartAreaProps) => (
  <Area
    type="monotone"
    strokeWidth={4}
    strokeLinecap="round"
    strokeLinejoin="round"
    fillOpacity={0.2}
    activeDot={activeDot}
    animationEasing="ease-out"
    animationDuration={900}
    {...props}
  />
);

export type ChartXAxisProps = ComponentProps<typeof XAxis>;

/**
 * A Recharts `XAxis` with no lines, only soft labels. In a right-to-left layout it runs from the
 * right, so time and order follow the reading direction, and the arrow keys follow it too.
 */
export const ChartXAxis = (props: ChartXAxisProps) => {
  const rtl = useDirection() === "rtl";

  return (
    <XAxis
      axisLine={false}
      tickLine={false}
      tickMargin={10}
      reversed={rtl}
      {...props}
    />
  );
};

export type ChartYAxisProps = ComponentProps<typeof YAxis>;

/**
 * A Recharts `YAxis` with no lines, only soft labels, as wide as its longest label. It sits at
 * the start: on the left, or on the right in a right-to-left layout.
 */
export const ChartYAxis = (props: ChartYAxisProps) => {
  const rtl = useDirection() === "rtl";

  return (
    <YAxis
      axisLine={false}
      tickLine={false}
      tickMargin={8}
      width="auto"
      orientation={rtl ? "right" : "left"}
      {...props}
    />
  );
};
