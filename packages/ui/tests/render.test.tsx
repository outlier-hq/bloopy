import { cleanup, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it } from "vite-plus/test";

import {
  Badge,
  Card,
  CardTitle,
  EmptyState,
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "../src/index.ts";
import type * as Bloopy from "../src/index.ts";

type Exports = typeof Bloopy;

/** The exported parts (functions named in PascalCase) whose props have no `render`. */
type PartsWithoutRender = {
  [Name in Extract<keyof Exports, string>]: Name extends Capitalize<Name>
    ? Exports[Name] extends (
        props: infer Props,
        ...rest: never[]
      ) => ReactNode | Promise<ReactNode>
      ? "render" extends keyof Props
        ? never
        : Name
      : never
    : never;
}[Extract<keyof Exports, string>];

const noElement =
  "It renders no element of its own. It only holds state or context for the parts inside it.";

const collection =
  "It renders its children once for each item, and no element around them.";

const responsive =
  "It renders a different element on a phone (a sheet) and on a desktop (a popup), so one `render` cannot fit both.";

const recharts =
  "Recharts renders it with its own props, so it takes no DOM props.";

const wholeControl =
  "It is a whole control with its own props: a trigger and a popup, or a sheet on a phone. Its parts are not exported, so there is no one element to swap.";

const resizable =
  "react-resizable-panels renders the element and takes its own props.";

/*
 * Every exported part that renders its own element takes `render`, as Base UI parts do, so people
 * can swap the element or compose it, such as `<Card render={<a href="/lesson" />} />`. These
 * parts do not, and each one says why.
 *
 * TypeScript checks this list against the exports. A new part without `render` is a type error
 * here until it takes `render` or joins the list with a reason. A part that gains `render` must
 * leave the list.
 */
const withoutRender: Record<PartsWithoutRender, string> = {
  AlertDialog: noElement,
  Autocomplete: noElement,
  BloopyProvider: noElement,
  CSPProvider: noElement,
  AutocompleteCollection: collection,
  Calendar:
    "react-day-picker renders the month grid and takes its own props, so there is no one element to swap.",
  Celebration: noElement,
  Digits:
    "It renders text and one cell per digit, not one element, so there is no element to swap.",
  ChartArea: recharts,
  ChartBar: recharts,
  ChartLegend: recharts,
  ChartLegendContent: recharts,
  ChartLine: recharts,
  ChartTooltip: recharts,
  ChartTooltipContent: recharts,
  ChartXAxis: recharts,
  ChartYAxis: recharts,
  CoachMarks: noElement,
  Combobox: noElement,
  ComboboxCollection: collection,
  ComboboxValue:
    "It renders the text of the chosen value, and no element around it.",
  CommandPalette: noElement,
  CommandPaletteCollection: collection,
  CommandPaletteContent: responsive,
  ContextMenu: noElement,
  DatePicker: wholeControl,
  Dialog: noElement,
  DirectionProvider: noElement,
  FeedbackProvider: noElement,
  Leaderboard:
    "It is always an `ol`, because the order of the people is what it means.",
  LocaleProvider: noElement,
  Menu: noElement,
  MenuContent: responsive,
  MenuItem: responsive,
  MenubarContent: responsive,
  MenubarMenu: noElement,
  NativeSelect:
    "Its props go to the native `select`, which must stay a `select` to open the system picker.",
  PollOption:
    "It is a button before people vote and a result row after, so one `render` cannot fit both.",
  Popover: noElement,
  PreviewCard: noElement,
  ResizableHandle: resizable,
  ResizablePanel: resizable,
  ResizablePanelGroup: resizable,
  Select: noElement,
  Sheet: noElement,
  Textarea:
    "Its props go to the native `textarea`, which must stay a `textarea` so the field can label it and count its text.",
  TimePicker: wholeControl,
  Toaster: noElement,
  ToolbarToggle:
    "It uses its own `render` to make a toolbar button that is also a toggle.",
  Tooltip: noElement,
  TooltipProvider: noElement,
};

describe(render, () => {
  afterEach(cleanup);

  it("gives a reason for each part without `render`", () => {
    const reasons = Object.values(withoutRender);

    expect(reasons.filter((reason) => !reason.endsWith("."))).toStrictEqual([]);
  });

  it("renders a card as a link", () => {
    render(
      // oxlint-disable-next-line jsx-a11y/control-has-associated-label -- The card fills the link.
      <Card render={<a href="/lesson" />}>
        {/* oxlint-disable-next-line jsx-a11y/heading-has-content -- The title fills the heading. */}
        <CardTitle render={<h2 />}>Lesson 1</CardTitle>
      </Card>
    );

    const link = screen.getByRole("link", { name: "Lesson 1" });

    expect(link.getAttribute("href")).toBe("/lesson");
    expect(link.className).toContain("rounded-");
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe(
      "Lesson 1"
    );
  });

  it("keeps the classes and props of both the part and the element", () => {
    render(
      <Badge
        tone="success"
        className="mine"
        // oxlint-disable-next-line jsx-a11y/control-has-associated-label -- The badge fills the link.
        render={<a href="/streak" className="theirs" />}
      >
        Streak
      </Badge>
    );

    const { className } = screen.getByRole("link", { name: "Streak" });

    expect(className).toContain("mine");
    expect(className).toContain("theirs");
    expect(className).toContain("bg-success-soft");
  });

  it("swaps a section and a table row", () => {
    render(
      <>
        <EmptyState render={<section aria-label="Nothing here" />} />
        <Table>
          <TableBody>
            <TableRow render={<tr aria-label="First row" />}>
              <TableCell>1</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </>
    );

    expect(screen.getByRole("region", { name: "Nothing here" })).toBeTruthy();
    expect(screen.getByRole("row", { name: "First row" })).toBeTruthy();
  });
});
