import { cleanup, render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import type { ComponentProps } from "react";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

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
  DirectionProvider,
  useDataTable,
} from "../src/index.ts";
import type { DataTableColumnDef } from "../src/index.ts";

interface Learner {
  id: string;
  name: string;
  league: string;
  xp: number;
}

const names = [
  "Ada",
  "Bea",
  "Cai",
  "Dev",
  "Eli",
  "Fay",
  "Gus",
  "Hal",
  "Ivy",
  "Jo",
  "Kai",
  "Lu",
];

const learners: Learner[] = names.map((name, index) => ({
  id: name.toLowerCase(),
  league: index % 3 === 0 ? "Ruby" : "Gold",
  name,
  xp: ((index * 7) % 12) * 100 + 50,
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
  { accessorKey: "name", header: "Name" },
  { accessorKey: "league", header: "League" },
  { accessorKey: "xp", header: "XP", meta: { align: "end" } },
];

const getRowId = (learner: Learner) => learner.id;

const Learners = ({
  pageSize = 5,
  sheet = false,
}: {
  pageSize?: number;
  sheet?: boolean;
}) => {
  const table = useDataTable({
    columns,
    data: learners,
    getRowId,
    initialState: { pagination: { pageIndex: 0, pageSize } },
  });

  return (
    <DataTable table={table}>
      <DataTableToolbar>
        <DataTableSearch aria-label="Search learners" />
        <DataTableColumnToggle sheet={sheet} />
      </DataTableToolbar>
      <DataTableContent aria-label="Learners" />
      <DataTableFooter>
        <DataTableSelectionCount />
        <DataTablePagination aria-label="Learner pages" />
      </DataTableFooter>
    </DataTable>
  );
};

const NameSearch = () => {
  const table = useDataTable({ columns, data: learners, getRowId });

  return (
    <DataTable table={table}>
      <DataTableSearch column="name" aria-label="Search names" />
      <DataTableContent aria-label="Learners" />
    </DataTable>
  );
};

/* Counts how often each row's checkbox renders, by its name. */
const checkboxRenders = new Map<string, number>();

const renderCounted = (props: ComponentProps<"span">) => {
  const name = props["aria-label"] ?? "";
  checkboxRenders.set(name, (checkboxRenders.get(name) ?? 0) + 1);

  return <span {...props} />;
};

const countingColumns: DataTableColumnDef<Learner>[] = [
  {
    cell: ({ row }) => (
      <DataTableSelectRow
        row={row}
        aria-label={`Select ${row.original.name}`}
        render={renderCounted}
      />
    ),
    id: "select",
  },
];

const CountedLearners = () => {
  const table = useDataTable({
    columns: countingColumns,
    data: learners,
    getRowId,
  });

  return (
    <DataTable table={table}>
      <DataTableContent aria-label="Learners" />
    </DataTable>
  );
};

/** The names in the Name column, from top to bottom. */
const shownNames = () =>
  within(screen.getByRole("table", { name: "Learners" }))
    .getAllByRole("row")
    .slice(1)
    .map((row) => within(row).getAllByRole("cell")[1]?.textContent);

describe("data table", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("shows the first page of rows in a named table", () => {
    render(<Learners />);

    expect(screen.getByRole("table", { name: "Learners" })).toBeTruthy();
    expect(screen.getAllByRole("columnheader")).toHaveLength(4);
    expect(shownNames()).toStrictEqual(["Ada", "Bea", "Cai", "Dev", "Eli"]);
    expect(screen.getByRole("columnheader", { name: "XP" }).className).toMatch(
      /\btext-end\b/u
    );
  });

  it("sorts a column up, then down, then back, and sets aria-sort", async () => {
    render(<Learners pageSize={20} />);

    const header = screen.getByRole("columnheader", { name: "Name" });
    const button = within(header).getByRole("button", { name: "Name" });

    const pressAndRead = async () => {
      await userEvent.click(button);

      return [header.getAttribute("aria-sort"), shownNames()[0]];
    };

    expect(header.getAttribute("aria-sort")).toBeNull();
    await expect(pressAndRead()).resolves.toStrictEqual(["ascending", "Ada"]);
    await expect(pressAndRead()).resolves.toStrictEqual(["descending", "Lu"]);
    await expect(pressAndRead()).resolves.toStrictEqual([null, "Ada"]);
  });

  it("sorts with the keyboard", async () => {
    render(<Learners pageSize={20} />);

    const header = screen.getByRole("columnheader", { name: "XP" });
    within(header).getByRole("button", { name: "XP" }).focus();
    await userEvent.keyboard("{Enter}");

    // Numbers sort from the largest first.
    expect(header.getAttribute("aria-sort")).toBe("descending");
    expect(within(header).getByRole("button").dataset.sorted).toBe("desc");

    await userEvent.keyboard(" ");

    expect(header.getAttribute("aria-sort")).toBe("ascending");
  });

  it("does not sort a column that turns sorting off", () => {
    render(<Learners />);

    const header = screen.getByRole("columnheader", {
      name: "Select all rows on this page",
    });

    expect(within(header).queryByRole("button")).toBeNull();
  });

  it("filters the rows as people type, and says when nothing matches", async () => {
    render(<Learners />);

    await userEvent.type(
      screen.getByRole("searchbox", { name: "Search learners" }),
      "ru"
    );

    expect(shownNames()).toStrictEqual(["Ada", "Dev", "Gus", "Jo"]);

    await userEvent.type(
      screen.getByRole("searchbox", { name: "Search learners" }),
      "x"
    );

    expect(screen.getByRole("cell", { name: "No results." })).toBeTruthy();
  });

  it("filters one column", async () => {
    render(<NameSearch />);

    // "Gold" is a league, not a name, so no row matches.
    await userEvent.type(
      screen.getByRole("searchbox", { name: "Search names" }),
      "gold"
    );

    expect(screen.getByRole("cell", { name: "No results." })).toBeTruthy();
  });

  it("selects one row, and counts it", async () => {
    render(<Learners />);

    await userEvent.click(screen.getByRole("checkbox", { name: "Select Bea" }));

    expect(
      screen
        .getByRole("checkbox", { name: "Select Bea" })
        .getAttribute("aria-checked")
    ).toBe("true");
    expect(
      screen.getByRole("checkbox", { name: "Select Bea" }).closest("tr")
        ?.dataset.selected
    ).toBe("");
    expect(screen.getByText("1 of 12 rows selected")).toBeTruthy();
    expect(
      screen
        .getByRole("checkbox", { name: "Select all rows on this page" })
        .getAttribute("aria-checked")
    ).toBe("mixed");
  });

  it("renders only the checkbox of the row that changes", async () => {
    const user = userEvent.setup();
    render(<CountedLearners />);
    checkboxRenders.clear();

    await user.click(screen.getByRole("checkbox", { name: "Select Bea" }));

    expect(
      screen.getByRole("checkbox", { name: "Select Bea" }).ariaChecked
    ).toBe("true");
    expect([...checkboxRenders.keys()]).toStrictEqual(["Select Bea"]);
  });

  it("selects every row on the page from the header", async () => {
    render(<Learners />);

    await userEvent.click(
      screen.getByRole("checkbox", { name: "Select all rows on this page" })
    );

    expect(screen.getByText("5 of 12 rows selected")).toBeTruthy();
    expect(
      screen
        .getByRole("checkbox", { name: "Select all rows on this page" })
        .getAttribute("aria-checked")
    ).toBe("true");
  });

  it("selects a range with Shift and a click", async () => {
    render(<Learners />);

    const user = userEvent.setup();
    await user.click(screen.getByRole("checkbox", { name: "Select Ada" }));
    await user.keyboard("{Shift>}");
    await user.click(screen.getByRole("checkbox", { name: "Select Dev" }));
    await user.keyboard("{/Shift}");

    expect(screen.getByText("4 of 12 rows selected")).toBeTruthy();
  });

  it("selects a row with the keyboard", async () => {
    render(<Learners />);

    screen.getByRole("checkbox", { name: "Select Cai" }).focus();
    await userEvent.keyboard(" ");

    expect(screen.getByText("1 of 12 rows selected")).toBeTruthy();
  });

  it("hides and shows columns from the column list", async () => {
    render(<Learners />);

    await userEvent.click(screen.getByRole("button", { name: "Columns" }));

    const list = await screen.findByRole("group", { name: "Show columns" });
    const league = within(list).getByRole("checkbox", { name: "League" });

    // The selection column cannot hide, so it is not in the list.
    expect(within(list).getAllByRole("checkbox")).toHaveLength(3);
    expect(league.getAttribute("aria-checked")).toBe("true");

    await userEvent.click(league);

    expect(screen.queryByRole("columnheader", { name: "League" })).toBeNull();

    await userEvent.click(league);

    expect(screen.getByRole("columnheader", { name: "League" })).toBeTruthy();
  });

  it("keeps the last column that shows", async () => {
    render(<Learners />);

    await userEvent.click(screen.getByRole("button", { name: "Columns" }));

    const list = await screen.findByRole("group", { name: "Show columns" });
    await userEvent.click(within(list).getByRole("checkbox", { name: "Name" }));
    await userEvent.click(
      within(list).getByRole("checkbox", { name: "League" })
    );

    expect(
      Object.hasOwn(
        within(list).getByRole("checkbox", { name: "XP" }).dataset,
        "disabled"
      )
    ).toBeTruthy();
  });

  it("shows the column list in a bottom sheet on a phone", async () => {
    vi.stubGlobal(
      "matchMedia",
      vi.fn<(query: string) => Partial<MediaQueryList>>(() => ({
        addEventListener: vi.fn<MediaQueryList["addEventListener"]>(),
        matches: true,
        removeEventListener: vi.fn<MediaQueryList["removeEventListener"]>(),
      }))
    );

    render(<Learners sheet={undefined} />);

    await userEvent.click(screen.getByRole("button", { name: "Columns" }));

    const sheet = await screen.findByRole("dialog", { name: "Show columns" });

    expect(
      within(sheet).getByRole("checkbox", { name: "League" })
    ).toBeTruthy();
  });

  it("starts on page 1, with Previous turned off", () => {
    render(<Learners />);

    const pages = screen.getByRole("navigation", { name: "Learner pages" });

    expect(
      within(pages)
        .getByRole("button", { name: "Previous" })
        .getAttribute("aria-disabled")
    ).toBe("true");
    expect(
      within(pages)
        .getByRole("button", { name: "Page 1" })
        .getAttribute("aria-current")
    ).toBe("page");
    expect(within(pages).getByText("Page 1 of 3")).toBeTruthy();
  });

  it("moves between pages with Next, the page buttons, and Previous", async () => {
    render(<Learners />);

    const pages = screen.getByRole("navigation", { name: "Learner pages" });

    const press = async (name: string) => {
      await userEvent.click(within(pages).getByRole("button", { name }));

      return shownNames()[0];
    };

    await expect(press("Next")).resolves.toBe("Fay");
    await expect(press("Page 3")).resolves.toBe("Kai");
    await expect(press("Previous")).resolves.toBe("Fay");
  });

  it("keeps Next dimmed and still on the last page", async () => {
    render(<Learners />);

    const pages = screen.getByRole("navigation", { name: "Learner pages" });
    const next = within(pages).getByRole("button", { name: "Next" });
    await userEvent.click(
      within(pages).getByRole("button", { name: "Page 3" })
    );

    expect(next.getAttribute("aria-disabled")).toBe("true");

    await userEvent.click(next);

    expect(shownNames()).toStrictEqual(["Kai", "Lu"]);
    expect(next.getAttribute("role")).toBeNull();
  });

  it("goes back to the first page when a search changes the rows", async () => {
    render(<Learners />);

    await userEvent.click(screen.getByRole("button", { name: "Page 3" }));
    await userEvent.type(
      screen.getByRole("searchbox", { name: "Search learners" }),
      "a"
    );

    expect(
      screen
        .getByRole("button", { name: "Page 1" })
        .getAttribute("aria-current")
    ).toBe("page");
  });

  it("skips pages with a gap when there are many", () => {
    render(<Learners pageSize={1} />);

    const pages = screen.getByRole("navigation", { name: "Learner pages" });

    expect(within(pages).getByRole("button", { name: "Page 12" })).toBeTruthy();
    expect(within(pages).queryByRole("button", { name: "Page 8" })).toBeNull();
    expect(within(pages).getByText("More pages")).toBeTruthy();
  });

  it("mirrors the page arrows in a right-to-left layout", () => {
    render(
      <DirectionProvider direction="rtl">
        <div dir="rtl">
          <Learners />
        </div>
      </DirectionProvider>
    );

    const next = screen.getByRole("button", { name: "Next" });

    expect(next.querySelector("svg")?.getAttribute("class")).toMatch(
      /rtl:scale-x-100/u
    );
  });
});
