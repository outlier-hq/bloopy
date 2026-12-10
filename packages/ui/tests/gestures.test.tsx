import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { MotionGlobalConfig } from "motion";
import type { ReactNode } from "react";
import {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";

import {
  FeedbackProvider,
  List,
  ListItem,
  ListItemButton,
  ListItemContent,
  ListItemLink,
  ListItemTitle,
  PullToRefresh,
  SwipeAction,
  SwipeActions,
  SwipeItem,
  SwipeItemContent,
} from "../src/index.ts";
import type { SwipeSide } from "../src/index.ts";

const mockVibrate = () => {
  const vibrate = vi.fn<(pattern: VibratePattern) => boolean>(() => true);
  Object.defineProperty(navigator, "vibrate", {
    configurable: true,
    value: vibrate,
  });

  return vibrate;
};

/* jsdom has no layout. Each group of swipe actions is 160px wide. Call it inside a `describe`. */
const mockLayout = () => {
  // A spring after a release ends on the next frame, so a test waits one frame for it.
  beforeAll(() => {
    MotionGlobalConfig.skipAnimations = true;
  });

  beforeEach(() => {
    vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockImplementation(
      function width(this: HTMLElement) {
        return this.dataset.side === undefined ? 0 : 160;
      }
    );
    Object.defineProperty(HTMLElement.prototype, "setPointerCapture", {
      configurable: true,
      value: vi.fn<(id: number) => void>(),
    });
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    Reflect.deleteProperty(navigator, "vibrate");
  });

  afterAll(() => {
    MotionGlobalConfig.skipAnimations = false;
  });
};

describe(List, () => {
  mockLayout();

  it("renders rows as a list, and presses a row", async () => {
    const vibrate = mockVibrate();
    const onClick = vi.fn<() => void>();
    render(
      <FeedbackProvider haptics>
        <List aria-label="Lessons">
          <ListItem>
            <ListItemContent>
              <ListItemTitle>Greetings</ListItemTitle>
            </ListItemContent>
          </ListItem>
          <ListItem>
            <ListItemButton onClick={onClick}>
              <ListItemContent>
                <ListItemTitle>Food</ListItemTitle>
              </ListItemContent>
            </ListItemButton>
          </ListItem>
        </List>
      </FeedbackProvider>
    );

    expect(screen.getByRole("list", { name: "Lessons" })).toBeTruthy();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);

    await userEvent.click(screen.getByRole("button", { name: "Food" }));

    expect(onClick).toHaveBeenCalledOnce();
    expect(vibrate).toHaveBeenCalledOnce();
  });

  it("renders a row as a link", () => {
    render(
      <List>
        <ListItem>
          <ListItemLink href="/food">Food</ListItemLink>
        </ListItem>
      </List>
    );

    expect(
      screen.getByRole("link", { name: "Food" }).getAttribute("href")
    ).toBe("/food");
  });
});

const Inbox = ({
  onOpenChange,
  onArchive,
  onDelete,
  onOpen,
}: {
  onOpenChange?: (open: SwipeSide | null) => void;
  onArchive?: () => void;
  onDelete?: () => void;
  onOpen?: () => void;
}) => (
  <List>
    {["Maya", "Leo"].map((name) => (
      <SwipeItem key={name} onOpenChange={onOpenChange}>
        <SwipeActions side="start">
          <SwipeAction variant="success" onClick={onArchive}>
            Archive {name}
          </SwipeAction>
        </SwipeActions>
        <SwipeItemContent>
          <ListItemButton onClick={onOpen}>{name}</ListItemButton>
        </SwipeItemContent>
        <SwipeActions side="end">
          <SwipeAction variant="destructive" onClick={onDelete}>
            Delete {name}
          </SwipeAction>
        </SwipeActions>
      </SwipeItem>
    ))}
  </List>
);

/* The nearest element that matches, or a failed test. */
const closest = (element: Element, selector: string) => {
  const found = element.closest(selector);

  if (!(found instanceof HTMLElement)) {
    throw new TypeError(`No ${selector} around the element.`);
  }

  return found;
};

const row = (name: string) =>
  closest(screen.getByRole("button", { name }), "li");

const content = (name: string) =>
  closest(screen.getByRole("button", { name }), "[data-slot=swipe-content]");

const drag = (element: HTMLElement, dx: number, dy = 0) => {
  fireEvent.pointerDown(element, {
    button: 0,
    clientX: 200,
    clientY: 100,
    pointerId: 1,
  });

  for (let step = 1; step <= 4; step += 1) {
    fireEvent.pointerMove(element, {
      clientX: 200 + (dx * step) / 4,
      clientY: 100 + (dy * step) / 4,
      pointerId: 1,
    });
  }

  fireEvent.pointerUp(element, {
    clientX: 200 + dx,
    clientY: 100 + dy,
    pointerId: 1,
  });
};

describe(SwipeItem, () => {
  mockLayout();

  it("opens the end actions when swiped toward the start, with a tick", async () => {
    const vibrate = mockVibrate();
    const onOpenChange = vi.fn<(open: SwipeSide | null) => void>();
    render(
      <FeedbackProvider haptics>
        <Inbox onOpenChange={onOpenChange} />
      </FeedbackProvider>
    );

    drag(content("Maya"), -120);

    expect(onOpenChange).toHaveBeenLastCalledWith("end");
    expect(row("Maya").dataset.open).toBe("end");
    await waitFor(() => {
      expect(content("Maya").style.getPropertyValue("--swipe-x")).toBe(
        "-160px"
      );
    });
    expect(vibrate).toHaveBeenCalledWith(4);
  });

  it("springs back when the swipe is short", async () => {
    render(<Inbox />);

    drag(content("Maya"), -50);

    expect(row("Maya").dataset.open).toBeUndefined();
    await waitFor(() => {
      expect(content("Maya").style.getPropertyValue("--swipe-x")).toBe("0px");
    });
  });

  it("catches a row that is still springing, without a jump", () => {
    render(<Inbox />);
    // The release springs toward -160px from -120px. Before the next frame, the row is still at
    // -120px. Catch it there.
    drag(content("Maya"), -120);

    const element = content("Maya");
    fireEvent.pointerDown(element, {
      button: 0,
      clientX: 200,
      clientY: 100,
      pointerId: 1,
    });
    fireEvent.pointerMove(element, {
      clientX: 220,
      clientY: 100,
      pointerId: 1,
    });

    expect(element.style.getPropertyValue("--swipe-x")).toBe("-100px");
  });

  it("ignores a vertical move, which is a scroll", () => {
    render(<Inbox />);

    drag(content("Maya"), -30, 120);

    expect(row("Maya").dataset.open).toBeUndefined();
  });

  it("mirrors right to left", () => {
    render(
      <div dir="rtl">
        <Inbox />
      </div>
    );

    drag(content("Maya"), 120);

    expect(row("Maya").dataset.open).toBe("end");
  });

  it("keeps one row open in a list", () => {
    render(<Inbox />);

    drag(content("Maya"), -120);
    drag(content("Leo"), 120);

    expect(row("Maya").dataset.open).toBeUndefined();
    expect(row("Leo").dataset.open).toBe("start");
  });

  it("does not press the row at the end of a swipe, and a tap closes an open row", async () => {
    const onOpen = vi.fn<() => void>();
    render(<Inbox onOpen={onOpen} />);

    drag(content("Maya"), -120);
    fireEvent.click(screen.getByRole("button", { name: "Maya" }), {
      detail: 1,
    });

    expect(onOpen).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole("button", { name: "Maya" }));

    expect(onOpen).not.toHaveBeenCalled();
    expect(row("Maya").dataset.open).toBeUndefined();
  });

  it("runs an action and closes the row", async () => {
    const onDelete = vi.fn<() => void>();
    render(<Inbox onDelete={onDelete} />);

    drag(content("Maya"), -120);
    await userEvent.click(screen.getByRole("button", { name: "Delete Maya" }));

    expect(onDelete).toHaveBeenCalledOnce();
    expect(row("Maya").dataset.open).toBeUndefined();
  });

  it("opens the side of a focused action, and Escape closes it", async () => {
    render(<Inbox />);

    screen.getByRole("button", { name: "Maya" }).focus();
    await userEvent.tab();

    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Delete Maya" })
    );
    expect(row("Maya").dataset.open).toBe("end");

    await userEvent.keyboard("{Escape}");

    expect(row("Maya").dataset.open).toBeUndefined();
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Maya" })
    );
  });

  it("closes when focus leaves the row", async () => {
    render(<Inbox />);

    act(() => {
      screen.getByRole("button", { name: "Delete Maya" }).focus();
    });

    expect(row("Maya").dataset.open).toBe("end");

    await userEvent.tab();

    expect(row("Maya").dataset.open).toBeUndefined();
  });
});

const touch = (
  element: HTMLElement,
  type: "touchStart" | "touchMove" | "touchEnd",
  y: number
) =>
  fireEvent[type](element, {
    touches: type === "touchEnd" ? [] : [{ clientX: 100, clientY: y }],
  });

const Feed = ({
  onRefresh,
  children,
}: {
  onRefresh: () => Promise<void>;
  children?: ReactNode;
}) => (
  <PullToRefresh onRefresh={onRefresh}>
    {children ?? <p>First post</p>}
  </PullToRefresh>
);

const scroller = () => closest(screen.getByText("First post"), "[aria-busy]");

describe(PullToRefresh, () => {
  mockLayout();

  it("refreshes after a pull past the threshold, and announces it", async () => {
    const vibrate = mockVibrate();

    const { promise, resolve } = Promise.withResolvers<undefined>();

    const onRefresh = vi.fn<() => Promise<void>>(async () => {
      await promise;
    });

    render(
      <FeedbackProvider haptics>
        <Feed onRefresh={onRefresh} />
      </FeedbackProvider>
    );

    const element = scroller();
    touch(element, "touchStart", 0);
    touch(element, "touchMove", 20);
    const moved = touch(element, "touchMove", 220);
    touch(element, "touchEnd", 220);

    // The pull cancels the move, so the browser neither scrolls nor refreshes the page.
    expect(moved).toBeFalsy();
    expect(vibrate).toHaveBeenCalledWith(4);
    expect(screen.getByText("Refreshing")).toBeTruthy();

    await act(async () => {
      resolve(undefined);
      await promise;
    });

    expect(onRefresh).toHaveBeenCalledOnce();

    await waitFor(() => {
      expect(element.getAttribute("aria-busy")).toBe("false");
    });
  });

  it("plays a pop and announces the end of a refresh", async () => {
    const vibrate = mockVibrate();
    render(
      <FeedbackProvider haptics>
        <Feed onRefresh={async () => {}} />
      </FeedbackProvider>
    );

    await userEvent.click(screen.getByRole("button", { name: "Refresh" }));

    expect(scroller().getAttribute("aria-busy")).toBe("true");

    await waitFor(() => {
      expect(screen.getByText("Updated")).toBeTruthy();
    });
    expect(vibrate).toHaveBeenLastCalledWith(10);
  });

  it("springs back without a refresh when the pull is short", () => {
    const onRefresh = vi.fn<() => Promise<void>>(async () => {});
    render(<Feed onRefresh={onRefresh} />);

    const element = scroller();
    touch(element, "touchStart", 0);
    touch(element, "touchMove", 40);
    touch(element, "touchEnd", 40);

    expect(onRefresh).not.toHaveBeenCalled();
  });

  it("moves the content itself, not a variable that the whole list inherits", () => {
    render(<Feed onRefresh={async () => {}} />);

    const element = scroller();
    touch(element, "touchStart", 0);
    touch(element, "touchMove", 20);
    touch(element, "touchMove", 60);

    const moved = closest(screen.getByText("First post"), "div");

    expect(moved.style.translate).toMatch(/^0px? \d/u);
    expect(element.parentElement?.style.getPropertyValue("--pull")).toBe("");
  });

  it("catches content that is still springing back, without a jump", () => {
    render(<Feed onRefresh={async () => {}} />);

    const moved = closest(screen.getByText("First post"), "div");
    const element = scroller();
    // A short pull springs back. Before the next frame, the content is still where it was.
    touch(element, "touchStart", 0);
    touch(element, "touchMove", 60);
    touch(element, "touchEnd", 60);

    const before = Number(
      moved.style.translate.split(" ")[1]?.replace("px", "")
    );

    touch(element, "touchStart", 0);
    touch(element, "touchMove", 20);

    // The finger has moved 12px past the slop, so the content moves on from where it was, not from 0.
    expect(
      Number(moved.style.translate.split(" ")[1]?.replace("px", ""))
    ).toBeGreaterThan(before);
  });

  it("does not pull when the content is scrolled down", () => {
    const onRefresh = vi.fn<() => Promise<void>>(async () => {});
    render(<Feed onRefresh={onRefresh} />);

    const element = scroller();
    element.scrollTop = 80;
    touch(element, "touchStart", 0);
    const moved = touch(element, "touchMove", 220);
    touch(element, "touchEnd", 220);

    expect(moved).toBeTruthy();
    expect(onRefresh).not.toHaveBeenCalled();
  });

  it("refreshes from the Refresh button, for the keyboard", async () => {
    const onRefresh = vi.fn<() => Promise<void>>(async () => {});
    render(<Feed onRefresh={onRefresh} />);

    await userEvent.tab();

    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Refresh" })
    );

    await userEvent.keyboard("{Enter}");

    expect(onRefresh).toHaveBeenCalledOnce();
  });
});
