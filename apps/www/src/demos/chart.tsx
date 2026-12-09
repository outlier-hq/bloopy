import { BarChart, CartesianGrid } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartBar,
  ChartContainer,
  ChartTooltip,
  ChartXAxis,
  ChartYAxis,
} from "@/components/ui/chart";
import type { ChartConfig } from "@/components/ui/chart";

const week = [
  { day: "Mon", xp: 40 },
  { day: "Tue", xp: 85 },
  { day: "Wed", xp: 30 },
  { day: "Thu", xp: 120 },
  { day: "Fri", xp: 65 },
  { day: "Sat", xp: 150 },
  { day: "Sun", xp: 95 },
];

const config = {
  xp: { color: "var(--chart-1)", label: "XP" },
} satisfies ChartConfig;

export const Demo = () => (
  <Card className="w-full max-w-lg">
    <CardHeader>
      <CardTitle id="weekly-xp-title">Weekly XP</CardTitle>
      {/* The text alternative: what the chart shows, in words. */}
      <CardDescription id="weekly-xp-summary">
        585 XP this week. Your best day was Saturday, with 150 XP.
      </CardDescription>
    </CardHeader>
    <CardContent>
      <ChartContainer
        config={config}
        aria-labelledby="weekly-xp-title"
        aria-describedby="weekly-xp-summary"
      >
        <BarChart data={week} title="Weekly XP">
          <CartesianGrid vertical={false} />
          <ChartXAxis dataKey="day" />
          <ChartYAxis />
          <ChartTooltip />
          <ChartBar dataKey="xp" fill="var(--color-xp)" />
        </BarChart>
      </ChartContainer>
    </CardContent>
  </Card>
);
