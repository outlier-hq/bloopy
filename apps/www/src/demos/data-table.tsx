import { Badge } from "@/components/ui/badge";
import type { BadgeTone } from "@/components/ui/badge";
import {
  DataTable,
  DataTableColumnToggle,
  DataTableContent,
  DataTableFooter,
  DataTablePagination,
  DataTableSearch,
  DataTableSelectAll,
  DataTableSelectRow,
  DataTableSelectionCount,
  DataTableToolbar,
  useDataTable,
} from "@/components/ui/data-table";
import type { DataTableColumnDef } from "@/components/ui/data-table";

type League = "Bronze" | "Silver" | "Gold" | "Ruby";

interface Learner {
  id: string;
  name: string;
  league: League;
  streak: number;
  xp: number;
}

const leagueTones: Record<League, BadgeTone> = {
  Bronze: "streak",
  Gold: "xp",
  Ruby: "destructive",
  Silver: "neutral",
};

const leagues: League[] = ["Gold", "Silver", "Ruby", "Bronze"];

const names = [
  "Ana",
  "Bilal",
  "Chen",
  "Dewi",
  "Emeka",
  "Farah",
  "Goran",
  "Hana",
  "Ines",
  "Jun",
  "Kofi",
  "Lena",
  "Mateo",
  "Nadia",
  "Omar",
  "Priya",
  "Quinn",
  "Rafael",
  "Sora",
  "Tomás",
  "Uma",
  "Vik",
  "Wren",
  "Yusuf",
];

// Kept outside the component, so the table does not redo its work on every render.
const learners: Learner[] = names.map((name, index) => ({
  id: name.toLowerCase(),
  league: leagues[index % leagues.length] ?? "Bronze",
  name,
  streak: (index * 11) % 60,
  xp: 300 + ((index * 379) % 2900),
}));

const columns: DataTableColumnDef<Learner>[] = [
  {
    cell: ({ row }) => (
      <DataTableSelectRow
        row={row}
        aria-label={`Select ${row.original.name}`}
      />
    ),
    enableHiding: false,
    enableSorting: false,
    header: () => <DataTableSelectAll />,
    id: "select",
  },
  {
    accessorKey: "name",
    cell: ({ row }) => (
      <span className="font-extrabold whitespace-nowrap">
        {row.original.name}
      </span>
    ),
    header: "Name",
  },
  {
    accessorKey: "league",
    cell: ({ row }) => (
      <Badge tone={leagueTones[row.original.league]}>
        {row.original.league}
      </Badge>
    ),
    header: "League",
  },
  {
    accessorKey: "streak",
    cell: ({ row }) => `${row.original.streak} days`,
    header: "Streak",
    meta: { align: "end" },
  },
  {
    accessorKey: "xp",
    cell: ({ row }) => row.original.xp.toLocaleString("en-US"),
    header: "XP",
    meta: { align: "end" },
  },
];

const getRowId = (learner: Learner) => learner.id;

export const Demo = () => {
  const table = useDataTable({
    columns,
    data: learners,
    getRowId,
    initialState: { pagination: { pageIndex: 0, pageSize: 6 } },
  });

  return (
    <DataTable table={table}>
      <DataTableToolbar>
        <DataTableSearch
          aria-label="Search learners"
          placeholder="Search learners"
        />
        <DataTableColumnToggle />
      </DataTableToolbar>
      <DataTableContent aria-label="Learners" className="min-w-xl" />
      <DataTableFooter>
        <DataTableSelectionCount />
        <DataTablePagination aria-label="Learner pages" />
      </DataTableFooter>
    </DataTable>
  );
};
