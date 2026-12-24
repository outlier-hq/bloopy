import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import type { ReactNode } from "react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";

import {
  DirectionProvider,
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "../src/index.ts";

const Panels = ({
  orientation,
}: {
  orientation?: "horizontal" | "vertical";
}) => (
  <ResizablePanelGroup orientation={orientation}>
    <ResizablePanel defaultSize="50%" minSize="20%">
      Lessons
    </ResizablePanel>
    <ResizableHandle withHandle aria-label="Resize the lesson list" />
    <ResizablePanel defaultSize="50%">Notes</ResizablePanel>
  </ResizablePanelGroup>
);

const Direction = ({
  direction,
  children,
}: {
  direction: "ltr" | "rtl";
  children: ReactNode;
}) => (
  <div dir={direction}>
    <DirectionProvider direction={direction}>{children}</DirectionProvider>
  </div>
);

const panelId = (text: string) =>
  screen.getByText(text).closest("[data-panel]")?.id;

const handle = () =>
  screen.getByRole("separator", { name: "Resize the lesson list" });

const value = () => Number(handle().getAttribute("aria-valuenow"));

// react-resizable-panels sets the values after its first layout.
const laidOut = async () => {
  await waitFor(() => {
    expect(handle().getAttribute("aria-valuenow")).toBe("50");
  });
};

// jsdom has no layout. Lay the children of each group out in a row or a column: each panel is
// 400px long and each handle 4px, so react-resizable-panels can measure and order them. A row
// starts at the right in a right-to-left layout, as a flex row does.
const length = (element: Element): number => {
  if (!(element instanceof HTMLElement)) {
    return 0;
  }

  if ("panel" in element.dataset) {
    return 400;
  }

  if ("separator" in element.dataset) {
    return 4;
  }

  return [...element.children].reduce(
    (total, child) => total + length(child),
    0
  );
};

const isVertical = (element: Element | null) =>
  element instanceof HTMLElement && element.dataset.orientation === "vertical";

const box = (element: Element) => {
  const group = element.parentElement;
  const inGroup = group !== null && "group" in group.dataset;
  const siblings = inGroup ? [...group.children] : [];

  const offset = siblings
    .slice(0, siblings.indexOf(element))
    .reduce((total, sibling) => total + length(sibling), 0);

  const vertical = inGroup ? isVertical(group) : isVertical(element);

  if (vertical) {
    return DOMRect.fromRect({ height: length(element), width: 400, y: offset });
  }

  const rightToLeft = group?.closest("[dir]")?.getAttribute("dir") === "rtl";

  const x =
    inGroup && rightToLeft ? length(group) - offset - length(element) : offset;

  return DOMRect.fromRect({ height: 400, width: length(element), x });
};

const measure = (
  name: "offsetLeft" | "offsetTop" | "offsetWidth" | "offsetHeight",
  read: (rect: DOMRect) => number
) => {
  vi.spyOn(HTMLElement.prototype, name, "get").mockImplementation(function get(
    this: HTMLElement
  ) {
    return read(box(this));
  });
};

const fakeLayout = () => {
  measure("offsetLeft", (rect) => rect.x);
  measure("offsetTop", (rect) => rect.y);
  measure("offsetWidth", (rect) => rect.width);
  measure("offsetHeight", (rect) => rect.height);
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(
    function getBoundingClientRect(this: Element) {
      return box(this);
    }
  );
};

describe("resizable", () => {
  beforeEach(() => {
    fakeLayout();
    // jsdom has no ResizeObserver, and never resizes anything.
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe = vi.fn<() => void>();
        unobserve = vi.fn<() => void>();
        disconnect = vi.fn<() => void>();
      }
    );
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("is a focusable separator with the size of the first panel", async () => {
    render(<Panels />);
    await laidOut();

    expect(handle().tabIndex).toBe(0);
    expect(handle().getAttribute("aria-orientation")).toBe("vertical");
    expect(handle().getAttribute("aria-valuemin")).toBe("20");
    expect(handle().getAttribute("aria-valuemax")).toBe("100");
    expect(handle().getAttribute("aria-controls")).toBe(panelId("Lessons"));
  });

  it("runs across the group when the panels stack", async () => {
    render(<Panels orientation="vertical" />);
    await laidOut();

    expect(handle().getAttribute("aria-orientation")).toBe("horizontal");
  });

  it("resizes with the arrow keys, Home, and End", async () => {
    render(<Panels />);
    await laidOut();

    fireEvent.keyDown(handle(), { key: "ArrowRight" });

    expect(value()).toBeGreaterThan(50);

    fireEvent.keyDown(handle(), { key: "Home" });

    expect(value()).toBe(20);

    fireEvent.keyDown(handle(), { key: "End" });

    expect(value()).toBe(100);
  });

  it("moves the line the way the arrow points in a right-to-left layout", async () => {
    render(
      <Direction direction="rtl">
        <Panels />
      </Direction>
    );
    await laidOut();

    // The first panel sits on the right. The handle resizes the panel on its left, so the left
    // arrow makes that panel smaller and moves the line to the left.
    expect(handle().getAttribute("aria-controls")).toBe(panelId("Notes"));

    fireEvent.keyDown(handle(), { key: "ArrowLeft" });

    expect(value()).toBeLessThan(50);
  });

  it("follows a change of direction after it mounts", async () => {
    const { rerender } = render(
      <Direction direction="ltr">
        <Panels />
      </Direction>
    );

    await laidOut();

    expect(handle().getAttribute("aria-controls")).toBe(panelId("Lessons"));

    rerender(
      <Direction direction="rtl">
        <Panels />
      </Direction>
    );
    await laidOut();

    expect(handle().getAttribute("aria-controls")).toBe(panelId("Notes"));
  });

  it("keeps the up and down arrows for stacked panels in a right-to-left layout", async () => {
    render(
      <Direction direction="rtl">
        <Panels orientation="vertical" />
      </Direction>
    );
    await laidOut();

    fireEvent.keyDown(handle(), { key: "ArrowDown" });

    expect(value()).toBeGreaterThan(50);
  });
});
