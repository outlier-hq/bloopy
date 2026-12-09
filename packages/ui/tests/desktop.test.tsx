import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
  DirectionProvider,
  FeedbackProvider,
  Meter,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationStatus,
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
  ScrollArea,
  Separator,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
  ToolbarToggle,
  ToolbarToggleGroup,
} from "../src/index.ts";

const mockVibrate = () => {
  const vibrate = vi.fn<(pattern: VibratePattern) => boolean>(() => true);
  Object.defineProperty(navigator, "vibrate", {
    configurable: true,
    value: vibrate,
  });

  return vibrate;
};

const reset = () => {
  cleanup();
  Reflect.deleteProperty(navigator, "vibrate");
};

describe("table", () => {
  afterEach(reset);

  it("is a table named by its caption, in a card that scrolls", () => {
    render(
      <Table>
        <TableCaption>Scores this week</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead className="text-end">XP</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Ana</TableCell>
            <TableCell className="text-end">1,240</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    const table = screen.getByRole("table", { name: "Scores this week" });

    expect(screen.getAllByRole("columnheader")).toHaveLength(2);
    expect(screen.getByRole("cell", { name: "1,240" })).toBeTruthy();
    expect(table.className).toMatch(/\btabular-nums\b/u);
    expect(table.parentElement?.className).toMatch(/\boverflow-auto\b/u);
  });
});

const Pages = ({ page }: { page: number }) => (
  <Pagination aria-label="Results pages">
    <PaginationContent>
      <PaginationItem>
        <PaginationPrevious href="?page=0" disabled={page === 1} />
      </PaginationItem>
      <PaginationItem>
        <PaginationLink href="?page=1" isActive={page === 1}>
          1
        </PaginationLink>
      </PaginationItem>
      <PaginationItem>
        <PaginationLink href="?page=2" isActive={page === 2}>
          2
        </PaginationLink>
      </PaginationItem>
      <PaginationItem>
        <PaginationEllipsis />
      </PaginationItem>
      <PaginationStatus page={page} total={9} />
      <PaginationItem>
        <PaginationNext href="?page=2" />
      </PaginationItem>
    </PaginationContent>
  </Pagination>
);

describe("pagination", () => {
  afterEach(reset);

  it("is a named navigation landmark that marks the current page", () => {
    render(<Pages page={2} />);

    expect(
      screen.getByRole("navigation", { name: "Results pages" })
    ).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "2" }).getAttribute("aria-current")
    ).toBe("page");
    expect(
      screen.getByRole("link", { name: "1" }).getAttribute("aria-current")
    ).toBeNull();
    expect(screen.getByText("Page 2 of 9")).toBeTruthy();
    expect(screen.getByText("More pages")).toBeTruthy();
  });

  it("turns off Previous on the first page", () => {
    render(<Pages page={1} />);
    const previous = screen.getByRole("link", { name: "Previous" });

    expect(previous.getAttribute("aria-disabled")).toBe("true");
    expect(previous.hasAttribute("href")).toBeFalsy();
    expect(
      screen.getByRole("link", { name: "Next" }).getAttribute("href")
    ).toBe("?page=2");
  });

  it("mirrors the arrows in a right-to-left layout", () => {
    render(<Pages page={2} />);

    const arrow = screen
      .getByRole("link", { name: "Previous" })
      .querySelector("svg");

    expect(arrow?.getAttribute("class")).toMatch(/rtl:-scale-x-100/u);
  });

  it("presses with a cue", () => {
    const vibrate = mockVibrate();
    render(
      <FeedbackProvider haptics>
        <Pages page={2} />
      </FeedbackProvider>
    );
    const link = screen.getByRole("link", { name: "1" });

    fireEvent.pointerDown(link, { button: 0 });

    expect(Object.hasOwn(link.dataset, "pressed")).toBeTruthy();
    expect(vibrate).toHaveBeenCalledOnce();
  });
});

const Editor = ({ onBold }: { onBold?: (pressed: boolean) => void }) => (
  <Toolbar aria-label="Text">
    <ToolbarToggle aria-label="Bold" onPressedChange={onBold}>
      B
    </ToolbarToggle>
    <ToolbarSeparator />
    <ToolbarToggleGroup aria-label="Alignment" defaultValue={["start"]}>
      <ToolbarToggle aria-label="Align start" value="start">
        S
      </ToolbarToggle>
      <ToolbarToggle aria-label="Align end" value="end">
        E
      </ToolbarToggle>
    </ToolbarToggleGroup>
    <ToolbarButton>Undo</ToolbarButton>
  </Toolbar>
);

describe("toolbar", () => {
  afterEach(reset);

  it("is a toolbar with a separator", () => {
    render(<Editor />);

    expect(screen.getByRole("toolbar", { name: "Text" })).toBeTruthy();
    expect(screen.getByRole("separator").getAttribute("aria-orientation")).toBe(
      "vertical"
    );
  });

  it("moves between tools with the arrow keys", async () => {
    render(<Editor />);

    await userEvent.tab();

    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Bold" })
    );

    await userEvent.keyboard("{ArrowRight}");

    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Align start" })
    );
  });

  it("follows the reading direction in right to left", async () => {
    render(
      <div dir="rtl">
        <DirectionProvider direction="rtl">
          <Editor />
        </DirectionProvider>
      </div>
    );

    screen.getByRole("button", { name: "Bold" }).focus();
    await userEvent.keyboard("{ArrowLeft}");

    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Align start" })
    );
  });

  it("turns a toggle on and off, with the toggle cue", async () => {
    const vibrate = mockVibrate();
    const onBold = vi.fn<(pressed: boolean) => void>();
    render(
      <FeedbackProvider haptics>
        <Editor onBold={onBold} />
      </FeedbackProvider>
    );
    const bold = screen.getByRole("button", { name: "Bold" });

    await userEvent.click(bold);

    expect(bold.getAttribute("aria-pressed")).toBe("true");
    expect(onBold.mock.calls[0]?.[0]).toBeTruthy();
    expect(vibrate).toHaveBeenCalledOnce();
  });

  it("keeps one alignment on in a toggle group", async () => {
    render(<Editor />);
    const end = screen.getByRole("button", { name: "Align end" });

    await userEvent.click(end);

    expect(end.getAttribute("aria-pressed")).toBe("true");
    expect(
      screen
        .getByRole("button", { name: "Align start" })
        .getAttribute("aria-pressed")
    ).toBe("false");
  });
});

describe("preview card", () => {
  afterEach(reset);

  it("shows the card for a link", () => {
    render(
      <PreviewCard defaultOpen>
        <PreviewCardTrigger href="/u/ana">Ana</PreviewCardTrigger>
        <PreviewCardContent>Ana has a 40-day streak.</PreviewCardContent>
      </PreviewCard>
    );

    expect(screen.getByRole("link", { name: "Ana" }).getAttribute("href")).toBe(
      "/u/ana"
    );
    expect(screen.getByText("Ana has a 40-day streak.")).toBeTruthy();
  });
});

describe("scroll area", () => {
  afterEach(reset);

  it("holds its content", () => {
    render(
      <ScrollArea className="h-40">
        <p>Unit 1</p>
      </ScrollArea>
    );

    expect(screen.getByText("Unit 1")).toBeTruthy();
  });
});

describe("meter", () => {
  afterEach(reset);

  it("is a meter with a name and a value", () => {
    render(
      <Meter
        label="Storage"
        value={3}
        max={5}
        showValue={(_, value) => `${value} of 5 GB`}
      />
    );

    const meter = screen.getByRole("meter", { name: "Storage" });

    expect(meter.getAttribute("aria-valuenow")).toBe("3");
    expect(meter.getAttribute("aria-valuemax")).toBe("5");
    expect(screen.getByText("3 of 5 GB")).toBeTruthy();
  });

  it("mirrors the fill in a right-to-left layout", () => {
    render(<Meter aria-label="Storage" value={40} />);

    expect(screen.getByRole("meter").innerHTML).toMatch(/rtl:-scale-x-100/u);
  });
});

const ShowMore = ({ children }: { children?: ReactNode }) => (
  <Collapsible>
    <CollapsibleTrigger>Show more</CollapsibleTrigger>
    <CollapsiblePanel>{children ?? "Say the word out loud."}</CollapsiblePanel>
  </Collapsible>
);

describe("collapsible", () => {
  afterEach(reset);

  it("opens and closes its panel", async () => {
    render(<ShowMore />);
    const trigger = screen.getByRole("button", { name: "Show more" });

    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText("Say the word out loud.")).toBeNull();

    await userEvent.click(trigger);

    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("Say the word out loud.")).toBeTruthy();
  });

  it("presses with a cue", () => {
    const vibrate = mockVibrate();
    render(
      <FeedbackProvider haptics>
        <ShowMore />
      </FeedbackProvider>
    );
    const trigger = screen.getByRole("button", { name: "Show more" });

    fireEvent.pointerDown(trigger, { button: 0 });

    expect(Object.hasOwn(trigger.dataset, "pressed")).toBeTruthy();
    expect(vibrate).toHaveBeenCalledOnce();
  });
});

describe("separator", () => {
  afterEach(reset);

  it("is a horizontal or vertical separator", () => {
    render(
      <>
        <Separator />
        <Separator orientation="vertical" />
      </>
    );

    const [horizontal, vertical] = screen.getAllByRole("separator");

    expect(horizontal?.getAttribute("aria-orientation")).toBe("horizontal");
    expect(vertical?.getAttribute("aria-orientation")).toBe("vertical");
  });
});
