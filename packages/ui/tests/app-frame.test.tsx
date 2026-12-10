import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import {
  Fab,
  IconButton,
  TopAppBar,
  TopAppBarEnd,
  TopAppBarStart,
  TopAppBarTitle,
} from "../src/index.ts";

const Bar = () => (
  <TopAppBar>
    <TopAppBarStart>
      <IconButton variant="ghost" aria-label="Back">
        ←
      </IconButton>
    </TopAppBarStart>
    <TopAppBarTitle>Lessons</TopAppBarTitle>
    <TopAppBarEnd>
      <IconButton variant="ghost" aria-label="Search">
        🔍
      </IconButton>
    </TopAppBarEnd>
  </TopAppBar>
);

describe("top app bar", () => {
  afterEach(() => {
    cleanup();
    Reflect.deleteProperty(window, "scrollY");
  });

  it("is a banner with the screen title as its heading", () => {
    render(<Bar />);

    expect(screen.getByRole("banner")).toBeTruthy();
    expect(
      screen.getByRole("heading", { level: 1, name: "Lessons" })
    ).toBeTruthy();
  });

  it("renders the title as another heading level", () => {
    render(
      <TopAppBar>
        {/* oxlint-disable-next-line jsx-a11y/heading-has-content -- The title passes its children to the h2. */}
        <TopAppBarTitle asChild>
          <h2>Settings</h2>
        </TopAppBarTitle>
      </TopAppBar>
    );

    expect(
      screen.getByRole("heading", { level: 2, name: "Settings" })
    ).toBeTruthy();
  });

  it("puts the actions in reading order: start, title, end", () => {
    render(<Bar />);
    const banner = screen.getByRole("banner");

    expect(
      [...banner.querySelectorAll("button, h1")].map(
        (element) => element.getAttribute("aria-label") ?? element.textContent
      )
    ).toStrictEqual(["Back", "Lessons", "Search"]);
  });

  it("shows an edge once its scroll area scrolls", () => {
    render(
      <div data-testid="scroller" style={{ overflowY: "auto" }}>
        <Bar />
      </div>
    );
    const banner = screen.getByRole("banner");
    const scroller = screen.getByTestId("scroller");

    expect(Object.hasOwn(banner.dataset, "scrolled")).toBeFalsy();

    scroller.scrollTop = 40;
    fireEvent.scroll(scroller);

    expect(Object.hasOwn(banner.dataset, "scrolled")).toBeTruthy();

    scroller.scrollTop = 0;
    fireEvent.scroll(scroller);

    expect(Object.hasOwn(banner.dataset, "scrolled")).toBeFalsy();
  });

  it("shows an edge once the page scrolls", () => {
    render(<Bar />);
    const banner = screen.getByRole("banner");

    // The test DOM has no layout, so set the scroll position by hand.
    Object.defineProperty(window, "scrollY", { configurable: true, value: 80 });
    fireEvent.scroll(window);

    expect(Object.hasOwn(banner.dataset, "scrolled")).toBeTruthy();
  });
});

describe("floating action button", () => {
  afterEach(cleanup);

  it("is a button named by its aria-label when it has only an icon", async () => {
    const onClick = vi.fn<() => void>();
    render(<Fab icon="+" aria-label="New lesson" onClick={onClick} />);

    await userEvent.click(screen.getByRole("button", { name: "New lesson" }));

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("is named by its label when it has one", () => {
    render(<Fab icon="+">New lesson</Fab>);

    expect(screen.getByRole("button", { name: /New lesson/u })).toBeTruthy();
  });

  it("presses like a Bloopy button", () => {
    render(<Fab icon="+" aria-label="New lesson" />);
    const fab = screen.getByRole("button", { name: "New lesson" });

    fireEvent.pointerDown(fab, { button: 0, pointerType: "mouse" });

    expect(Object.hasOwn(fab.dataset, "pressed")).toBeTruthy();

    fireEvent.pointerUp(fab, { pointerType: "mouse" });

    expect(Object.hasOwn(fab.dataset, "pressed")).toBeFalsy();
  });

  it("keeps clear of the home indicator and can be lifted", () => {
    render(<Fab icon="+" aria-label="New lesson" />);

    expect(
      screen.getByRole("button", { name: "New lesson" }).className
    ).toContain("env(safe-area-inset-bottom");
    expect(
      screen.getByRole("button", { name: "New lesson" }).className
    ).toContain("--fab-offset");
  });
});
