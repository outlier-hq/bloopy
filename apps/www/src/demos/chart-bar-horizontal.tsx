import { BarChart } from "recharts";

import {
  ChartBar,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartXAxis,
  ChartYAxis,
} from "@/components/ui/chart";
import type { ChartConfig } from "@/components/ui/chart";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const courses = [
  {
    course: "spanish",
    fill: "var(--color-spanish)",
    lessons: 42,
    name: "Spanish",
  },
  {
    course: "japanese",
    fill: "var(--color-japanese)",
    lessons: 28,
    name: "Japanese",
  },
  { course: "music", fill: "var(--color-music)", lessons: 19, name: "Music" },
  { course: "chess", fill: "var(--color-chess)", lessons: 11, name: "Chess" },
];

const config = {
  chess: { color: "var(--chart-4)", label: "Chess" },
  japanese: { color: "var(--chart-2)", label: "Japanese" },
  lessons: { label: "Lessons" },
  music: { color: "var(--chart-3)", label: "Music" },
  spanish: { color: "var(--chart-1)", label: "Spanish" },
} satisfies ChartConfig;

export const Demo = () => (
  <div className="flex w-full max-w-lg flex-col gap-4">
    <ChartContainer config={config} aria-label="Lessons finished by course">
      <BarChart
        data={courses}
        layout="vertical"
        title="Lessons finished by course"
      >
        <ChartYAxis dataKey="name" type="category" />
        <ChartXAxis dataKey="lessons" type="number" hide />
        <ChartTooltip
          content={<ChartTooltipContent hideLabel nameKey="course" />}
        />
        <ChartBar dataKey="lessons" radius={12} />
      </BarChart>
    </ChartContainer>
    {/* The same numbers as a table, for screen readers and for people who want exact values. */}
    <Table>
      <TableCaption>Lessons finished by course</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Course</TableHead>
          <TableHead className="text-end">Lessons</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {courses.map((row) => (
          <TableRow key={row.course}>
            <TableCell>{row.name}</TableCell>
            <TableCell className="text-end">{row.lessons}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
);
