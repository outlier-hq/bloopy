import { cleanup, render, screen } from "@testing-library/react";
import { createRef } from "react";
import type { ForwardRefExoticComponent, ReactNode } from "react";
import { afterEach, describe, expect, it } from "vite-plus/test";

import * as Bloopy from "../src/index.ts";
import {
  Badge,
  Button,
  Card,
  CardTitle,
  DialogTrigger,
  Dialog,
  EmptyState,
  Slider,
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "../src/index.ts";

type Exports = typeof Bloopy;

/** The exported parts (components named in PascalCase) whose props have no `asChild`. */
type PartsWithoutAsChild = {
  [Name in Extract<keyof Exports, string>]: Name extends Capitalize<Name>
    ? Exports[Name] extends (
        props: infer Props,
        ...rest: never[]
      ) => ReactNode | Promise<ReactNode>
      ? "asChild" extends keyof Props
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
  "It renders a different element on a phone (a sheet) and on a desktop (a popup), so one child cannot fit both.";

const recharts =
  "Recharts renders it with its own props, so it takes no DOM props.";

const wholeControl =
  "It is a whole control with its own props: a trigger and a popup, or a sheet on a phone. Its parts are not exported, so there is no one element to swap.";

const cmdk =
  "cmdk renders it and keeps its own element, so the palette can find each command.";

const resizable =
  "react-resizable-panels renders the element and takes its own props.";

/*
 * Every exported part that renders its own element takes `asChild`, as Radix parts do, so people
 * can swap the element or compose it, such as `<Card asChild><a href="/lesson">…</a></Card>`.
 * These parts do not, and each one says why.
 *
 * TypeScript checks this list against the exports. A new part without `asChild` is a type error
 * here until it takes `asChild` or joins the list with a reason. A part that gains `asChild` must
 * leave the list.
 */
const withoutAsChild: Record<PartsWithoutAsChild, string> = {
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
  CommandPaletteContent: responsive,
  CommandPaletteEmpty: cmdk,
  CommandPaletteGroup: cmdk,
  CommandPaletteInput: cmdk,
  CommandPaletteItem: cmdk,
  CommandPaletteList: cmdk,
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
  OtpField:
    "It is input-otp's one text box over a row of slots, so there is no one element to swap.",
  NativeSelect:
    "Its props go to the native `select`, which must stay a `select` to open the system picker.",
  PollOption:
    "It is a button before people vote and a result row after, so one child cannot fit both.",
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
    "It renders a toolbar button that is also a toggle, so there is no one element to swap.",
  Tooltip: noElement,
  TooltipProvider: noElement,
};

describe("asChild", () => {
  afterEach(cleanup);

  it("gives a reason for each part without `asChild`", () => {
    const reasons = Object.values(withoutAsChild);

    expect(reasons.filter((reason) => !reason.endsWith("."))).toStrictEqual([]);
  });

  it("renders a card as a link", () => {
    render(
      // oxlint-disable-next-line jsx-a11y/control-has-associated-label -- The card fills the link.
      <Card asChild>
        <a href="/lesson">
          {/* oxlint-disable-next-line jsx-a11y/heading-has-content -- The title fills the heading. */}
          <CardTitle asChild>
            <h2>Lesson 1</h2>
          </CardTitle>
        </a>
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
        asChild
        tone="success"
        className="mine"
        // oxlint-disable-next-line jsx-a11y/control-has-associated-label -- The badge fills the link.
      >
        <a href="/streak" className="theirs">
          Streak
        </a>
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
        <EmptyState asChild>
          <section aria-label="Nothing here" />
        </EmptyState>
        <Table>
          <TableBody>
            <TableRow asChild>
              <tr aria-label="First row">
                <TableCell>1</TableCell>
              </tr>
            </TableRow>
          </TableBody>
        </Table>
      </>
    );

    expect(screen.getByRole("region", { name: "Nothing here" })).toBeTruthy();
    expect(screen.getByRole("row", { name: "First row" })).toBeTruthy();
  });
});

const forwardRefType = Symbol.for("react.forward_ref");

/* Whether an export is a `forwardRef` part. React sets `$$typeof` on the part itself. */
const isForwardRef = (
  value: Exports[keyof Exports]
): value is Exports[keyof Exports] & ForwardRefExoticComponent<object> =>
  Object.getOwnPropertyDescriptor(value, "$$typeof")?.value === forwardRefType;

describe("forwardRef", () => {
  afterEach(cleanup);

  it("names each part after its export, so React DevTools shows it", () => {
    const exports = Object.entries(Bloopy);

    const misnamed = exports.filter(
      ([name, value]) =>
        isForwardRef(value) &&
        value.displayName !== name &&
        // An alias, such as `AlertDialogTitle` for `DialogTitle`, keeps the name of its original.
        !exports.some(
          ([other, same]) => same === value && value.displayName === other
        )
    );

    // Almost every part forwards a ref, so the check above is not empty.
    expect(
      exports.filter(([, value]) => isForwardRef(value)).length
    ).toBeGreaterThan(300);
    expect(misnamed.map(([name]) => name)).toStrictEqual([]);
  });

  it("forwards a ref to the element, also through asChild and a generic part", () => {
    const button = createRef<HTMLButtonElement>();
    const card = createRef<HTMLDivElement>();
    const trigger = createRef<HTMLElement>();
    const slider = createRef<HTMLDivElement>();

    render(
      <>
        <Button ref={button}>Save</Button>
        <Card ref={card} />
        <Dialog>
          <DialogTrigger asChild ref={trigger}>
            <Button>Open</Button>
          </DialogTrigger>
        </Dialog>
        <Slider ref={slider} defaultValue={50} thumbLabel="Volume" />
      </>
    );

    expect(button.current?.tagName).toBe("BUTTON");
    expect(card.current?.tagName).toBe("DIV");
    expect(trigger.current?.textContent).toBe("Open");
    expect(slider.current).toBeInstanceOf(HTMLDivElement);
  });
});
