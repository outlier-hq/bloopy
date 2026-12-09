import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const lessons = [
  { accuracy: "100%", name: "Greetings", time: "4:12", unit: 1, xp: 15 },
  { accuracy: "92%", name: "At the café", time: "6:48", unit: 1, xp: 12 },
  { accuracy: "85%", name: "Numbers 1–10", time: "5:05", unit: 2, xp: 10 },
  { accuracy: "100%", name: "Family", time: "7:30", unit: 2, xp: 15 },
];

export const Demo = () => (
  <Table className="min-w-lg">
    <TableCaption>Lessons finished this week</TableCaption>
    <TableHeader>
      <TableRow>
        <TableHead>Lesson</TableHead>
        <TableHead>Unit</TableHead>
        <TableHead className="text-end">Time</TableHead>
        <TableHead className="text-end">Accuracy</TableHead>
        <TableHead className="text-end">XP</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {lessons.map((lesson) => (
        <TableRow key={lesson.name}>
          <TableCell className="font-extrabold whitespace-nowrap">
            {lesson.name}
          </TableCell>
          <TableCell>
            <Badge tone="neutral">Unit {lesson.unit}</Badge>
          </TableCell>
          <TableCell className="text-end">{lesson.time}</TableCell>
          <TableCell className="text-end">{lesson.accuracy}</TableCell>
          <TableCell className="text-end">+{lesson.xp}</TableCell>
        </TableRow>
      ))}
    </TableBody>
    <TableFooter>
      <TableRow>
        <TableCell colSpan={4}>Total</TableCell>
        <TableCell className="text-end">+52</TableCell>
      </TableRow>
    </TableFooter>
  </Table>
);
