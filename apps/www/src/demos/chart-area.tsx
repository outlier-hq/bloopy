import { AreaChart, CartesianGrid } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartArea,
  ChartContainer,
  ChartLegend,
  ChartTooltip,
  ChartTooltipContent,
  ChartXAxis,
  ChartYAxis,
} from "@/components/ui/chart";
import type { ChartConfig } from "@/components/ui/chart";

const minutes = [
  { day: "Mon", lastWeek: 12, thisWeek: 15 },
  { day: "Tue", lastWeek: 8, thisWeek: 20 },
  { day: "Wed", lastWeek: 15, thisWeek: 10 },
  { day: "Thu", lastWeek: 10, thisWeek: 25 },
  { day: "Fri", lastWeek: 5, thisWeek: 18 },
  { day: "Sat", lastWeek: 20, thisWeek: 30 },
  { day: "Sun", lastWeek: 14, thisWeek: 22 },
];

const config = {
  lastWeek: { color: "var(--chart-2)", label: "Last week" },
  thisWeek: { color: "var(--chart-1)", label: "This week" },
} satisfies ChartConfig;

export const Demo = () => (
  <Card className="w-full max-w-lg">
    <CardHeader>
      <CardTitle id="practice-title">Minutes practiced</CardTitle>
      <CardDescription id="practice-summary">
        140 minutes this week, up from 84 last week.
      </CardDescription>
    </CardHeader>
    <CardContent>
      <ChartContainer
        config={config}
        aria-labelledby="practice-title"
        aria-describedby="practice-summary"
      >
        <AreaChart data={minutes} title="Minutes practiced">
          <CartesianGrid vertical={false} />
          <ChartXAxis dataKey="day" />
          <ChartYAxis />
          <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
          <ChartArea
            dataKey="lastWeek"
            stroke="var(--color-lastWeek)"
            fill="var(--color-lastWeek)"
          />
          <ChartArea
            dataKey="thisWeek"
            stroke="var(--color-thisWeek)"
            fill="var(--color-thisWeek)"
          />
          <ChartLegend />
        </AreaChart>
      </ChartContainer>
    </CardContent>
  </Card>
);
