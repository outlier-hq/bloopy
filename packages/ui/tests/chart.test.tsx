import { cleanup, render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import type { ReactNode } from "react";
import { BarChart, LineChart } from "recharts";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";

import {
  ChartBar,
  ChartContainer,
  ChartLegendContent,
  ChartLine,
  ChartTooltip,
  ChartTooltipContent,
  ChartXAxis,
  ChartYAxis,
  DirectionProvider,
} from "../src/index.ts";
import type { ChartConfig } from "../src/index.ts";

const config = {
  goal: { color: "var(--chart-2)", label: "Daily goal" },
  xp: { color: "var(--chart-1)", label: "XP earned" },
} satisfies ChartConfig;

const week = [
  { day: "Mon", goal: 30, xp: 20 },
  { day: "Tue", goal: 30, xp: 45 },
  { day: "Wed", goal: 30, xp: 1250 },
];

const WeeklyXp = () => (
  <ChartContainer config={config} aria-label="XP this week">
    <BarChart data={week} title="XP this week">
      <ChartXAxis dataKey="day" />
      <ChartYAxis />
      <ChartTooltip />
      <ChartBar dataKey="xp" fill="var(--color-xp)" />
    </BarChart>
  </ChartContainer>
);

/* A chart with no margins and a value axis 40px wide. */
const Scores = () => (
  <ChartContainer config={config} aria-label="Scores">
    <BarChart data={week} margin={{ bottom: 0, left: 0, right: 0, top: 0 }}>
      <ChartYAxis width={40} />
      <ChartBar dataKey="xp" fill="var(--color-xp)" />
    </BarChart>
  </ChartContainer>
);

/* The bar of each day, in data order, from the edge of each candy bar. */
const barsOf = (chart: HTMLElement) =>
  [...chart.querySelectorAll(".recharts-candy-bar")].map((bar) => ({
    height: Number(bar.querySelector("rect")?.getAttribute("height")),
    x: Number(bar.querySelector("rect")?.getAttribute("x")),
  }));

describe("chart", () => {
  beforeEach(() => {
    // Reduced motion, so the bars draw at full height at once. jsdom has no matchMedia.
    vi.stubGlobal(
      "matchMedia",
      vi.fn<
        (
          query: string
        ) => Pick<
          MediaQueryList,
          "matches" | "addEventListener" | "removeEventListener"
        >
      >(() => ({
        addEventListener: vi.fn<MediaQueryList["addEventListener"]>(),
        matches: true,
        removeEventListener: vi.fn<MediaQueryList["removeEventListener"]>(),
      }))
    );
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("turns each series color into a CSS variable", () => {
    render(<WeeklyXp />);
    const chart = screen.getByRole("figure", { name: "XP this week" });

    expect(chart.style.getPropertyValue("--color-xp")).toBe("var(--chart-1)");
    expect(chart.style.getPropertyValue("--color-goal")).toBe("var(--chart-2)");
  });

  it("gives a series with a theme its own color in light and dark mode", () => {
    const { container } = render(
      <ChartContainer
        id="gems"
        aria-label="Gems"
        config={{
          gems: {
            label: "Gems",
            theme: { dark: "var(--sky)", light: "var(--grape)" },
          },
        }}
      >
        <LineChart data={week} />
      </ChartContainer>
    );

    const css = container.querySelector("style")?.textContent ?? "";

    expect(screen.getByRole("figure").dataset.chart).toBe("chart-gems");
    expect(css).toContain(
      '[data-chart="chart-gems"] {\n  --color-gems: var(--grape);'
    );
    expect(css).toContain(
      '.dark [data-chart="chart-gems"] {\n  --color-gems: var(--sky);'
    );
  });

  it("draws a candy bar for each data point, filled with the series color", () => {
    render(<WeeklyXp />);
    const chart = screen.getByRole("figure");
    const bars = chart.querySelectorAll(".recharts-candy-bar");

    expect(bars).toHaveLength(3);
    expect(
      bars[0]?.querySelectorAll("rect")[1]?.style.getPropertyValue("fill")
    ).toBe("var(--color-xp)");
    expect(barsOf(chart).every(({ height }) => height > 0)).toBeTruthy();
  });

  it("is a named chart that takes focus, for the arrow keys", () => {
    render(<WeeklyXp />);

    const surface = within(screen.getByRole("figure")).getByRole(
      "application",
      { name: "XP this week" }
    );

    expect(surface.getAttribute("tabindex")).toBe("0");
  });

  it("runs the first category from the right in a right-to-left layout", () => {
    render(
      <>
        <WeeklyXp />
        <DirectionProvider direction="rtl">
          <WeeklyXp />
        </DirectionProvider>
      </>
    );

    const [ltr, rtl] = screen
      .getAllByRole("figure")
      .map((chart) => barsOf(chart).map((bar) => bar.x));

    expect(ltr?.[0]).toBeLessThan(ltr?.[2] ?? 0);
    expect(rtl?.[0]).toBeGreaterThan(rtl?.[2] ?? 0);
  });

  it("puts the value axis at the start, on the right in a right-to-left layout", () => {
    render(
      <>
        <Scores />
        <DirectionProvider direction="rtl">
          <Scores />
        </DirectionProvider>
      </>
    );

    // The plot area starts after the axis: 40px from the left, or at the left edge.
    const [ltr, rtl] = screen
      .getAllByRole("figure")
      .map((chart) => chart.querySelector("clipPath rect")?.getAttribute("x"));

    expect([ltr, rtl]).toStrictEqual(["40", "0"]);
  });

  it("shows the tooltip for the next data point on an arrow key", async () => {
    const user = userEvent.setup();
    render(<WeeklyXp />);

    await user.tab();

    expect(within(screen.getByRole("figure")).getByRole("application")).toBe(
      document.activeElement
    );

    await user.keyboard("{ArrowRight}");

    await expect(screen.findByText("XP earned")).resolves.toBeTruthy();
    expect(screen.getByText("Mon")).toBeTruthy();
  });

  it("asks for a ChartContainer around its parts", () => {
    vi.spyOn(console, "error").mockReturnValue(undefined);

    expect(() =>
      render(<ChartLegendContent payload={[{ dataKey: "xp", value: "xp" }]} />)
    ).toThrow("Chart parts must be inside a ChartContainer.");

    vi.restoreAllMocks();
  });

  it("draws a thick, round line", () => {
    render(
      <ChartContainer config={config} aria-label="XP trend">
        <LineChart data={week}>
          <ChartLine dataKey="xp" stroke="var(--color-xp)" />
        </LineChart>
      </ChartContainer>
    );

    const curve = screen
      .getByRole("figure")
      .querySelector(".recharts-line-curve");

    expect(curve?.getAttribute("stroke-width")).toBe("4");
    expect(curve?.getAttribute("stroke-linecap")).toBe("round");
  });
});

/* ChartContainer takes one chart. The content parts only need its config. */
const Frame = ({ children }: { children: ReactNode }) => (
  <ChartContainer config={config} aria-label="Frame">
    {children}
  </ChartContainer>
);

describe("chart tooltip content", () => {
  afterEach(cleanup);

  const payload = [
    {
      color: "var(--color-xp)",
      dataKey: "xp",
      graphicalItemId: "xp",
      name: "xp",
      payload: week[2],
      value: 1250,
    },
    {
      color: "var(--color-goal)",
      dataKey: "goal",
      graphicalItemId: "goal",
      name: "goal",
      payload: week[2],
      value: 30,
    },
  ];

  it("shows the label, then each series with its name and value", () => {
    render(
      <Frame>
        <ChartTooltipContent active payload={payload} label="Wed" />
      </Frame>
    );

    const rows = screen.getAllByRole("listitem");

    expect(screen.getByText("Wed")).toBeTruthy();
    expect(rows.map((row) => row.textContent)).toStrictEqual([
      "XP earned1,250",
      "Daily goal30",
    ]);
    expect(
      rows[0]?.querySelector("span")?.style.getPropertyValue("background-color")
    ).toBe("var(--color-xp)");
  });

  it("words the label and hides it on request", () => {
    const { rerender } = render(
      <Frame>
        <ChartTooltipContent
          active
          payload={payload}
          label="Wed"
          labelFormatter={(label) => <>{label}nesday</>}
        />
      </Frame>
    );

    expect(screen.getByText("Wednesday")).toBeTruthy();

    rerender(
      <Frame>
        <ChartTooltipContent active payload={payload} label="Wed" hideLabel />
      </Frame>
    );

    expect(screen.queryByText("Wed")).toBeNull();
  });

  it("shows nothing when no point is active", () => {
    render(
      <Frame>
        <ChartTooltipContent active={false} payload={payload} label="Wed" />
      </Frame>
    );

    expect(screen.queryByRole("list")).toBeNull();
  });
});

describe("chart legend content", () => {
  afterEach(cleanup);

  it("shows a pill with the color and the name of each series", () => {
    render(
      <Frame>
        <ChartLegendContent
          payload={[
            { color: "var(--color-xp)", dataKey: "xp", value: "xp" },
            { color: "var(--color-goal)", dataKey: "goal", value: "goal" },
          ]}
        />
      </Frame>
    );

    expect(
      screen.getAllByRole("listitem").map((item) => item.textContent)
    ).toStrictEqual(["XP earned", "Daily goal"]);
  });
});
