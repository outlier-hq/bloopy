import {
  DataTable,
  DataTableContent,
  useDataTable,
} from "@/components/ui/data-table";
import type { DataTableColumnDef } from "@/components/ui/data-table";
import { TableCaption } from "@/components/ui/table";

interface Lesson {
  name: string;
  unit: number;
  minutes: number;
  accuracy: number;
}

const lessons: Lesson[] = [
  { accuracy: 100, minutes: 4, name: "Greetings", unit: 1 },
  { accuracy: 92, minutes: 7, name: "At the café", unit: 1 },
  { accuracy: 85, minutes: 5, name: "Numbers 1–10", unit: 2 },
  { accuracy: 97, minutes: 8, name: "Family", unit: 2 },
  { accuracy: 78, minutes: 6, name: "Colors", unit: 3 },
];

const columns: DataTableColumnDef<Lesson>[] = [
  {
    accessorKey: "name",
    cell: ({ row }) => (
      <span className="font-extrabold whitespace-nowrap">
        {row.original.name}
      </span>
    ),
    header: "Lesson",
  },
  { accessorKey: "unit", header: "Unit", meta: { align: "end" } },
  {
    accessorKey: "minutes",
    cell: ({ row }) => `${row.original.minutes} min`,
    header: "Time",
    meta: { align: "end" },
  },
  {
    accessorKey: "accuracy",
    cell: ({ row }) => `${row.original.accuracy}%`,
    header: "Accuracy",
    meta: { align: "end" },
  },
];

/** Only sorting: no toolbar, selection, or pagination. Press a header to sort by it. */
export const Demo = () => {
  const table = useDataTable({ columns, data: lessons });

  return (
    <DataTable table={table}>
      <DataTableContent className="min-w-md">
        <TableCaption>Lessons this week. Press a header to sort.</TableCaption>
      </DataTableContent>
    </DataTable>
  );
};
