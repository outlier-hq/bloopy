import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";

import {
  Avatar,
  IconButton,
  Indicator,
  Link,
  PointsCounter,
  SkipLink,
  Stat,
  StatChange,
  StatGroup,
  StatLabel,
  StatValue,
  TabBar,
  TabBarItem,
  Timeline,
  TimelineContent,
  TimelineDot,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from "../src/index.ts";

/* jsdom has no matchMedia. Reduced motion, so numbers land at once. */
const stubScreen = () => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn<
      (
        query: string
      ) => Pick<
        MediaQueryList,
        "matches" | "addEventListener" | "removeEventListener"
      >
    >((query) => ({
      addEventListener: vi.fn<MediaQueryList["addEventListener"]>(),
      matches: query.includes("reduce"),
      removeEventListener: vi.fn<MediaQueryList["removeEventListener"]>(),
    }))
  );
};

const Bell = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="8" />
  </svg>
);

describe(Link, () => {
  afterEach(() => {
    cleanup();
  });

  it("renders an underlined link", () => {
    render(<Link href="/reset">Forgot password?</Link>);

    const link = screen.getByRole("link", { name: "Forgot password?" });

    expect(link.getAttribute("href")).toBe("/reset");
    expect(link.className).toContain("underline");
    expect(link.getAttribute("target")).toBeNull();
  });

  it("opens an external link in a new tab and says so", () => {
    render(
      <Link href="https://example.com" external>
        Help center
      </Link>
    );

    const link = screen.getByRole("link", {
      // jsdom drops the space at the start of the hidden text. Browsers keep it.
      name: /^Help center ?\(opens in a new tab\)$/u,
    });

    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
  });

  it("renders the router's link", () => {
    // oxlint-disable-next-line jsx-a11y/anchor-has-content, jsx-a11y/control-has-associated-label -- Link gives it the children.
    render(
      <Link asChild>
        <a data-router="" href="/learn">
          Learn
        </a>
      </Link>
    );

    expect(
      Object.hasOwn(
        screen.getByRole("link", { name: "Learn" }).dataset,
        "router"
      )
    ).toBeTruthy();
  });
});

describe(SkipLink, () => {
  afterEach(() => {
    cleanup();
  });

  it("moves focus to the main content", async () => {
    render(
      <>
        <SkipLink />
        <button type="button">Menu</button>
        <main id="main">Lesson</main>
      </>
    );

    await userEvent.tab();
    const link = screen.getByRole("link", { name: "Skip to content" });

    expect(document.activeElement).toBe(link);

    await userEvent.keyboard("{Enter}");

    expect(document.activeElement).toBe(screen.getByRole("main"));
    expect(screen.getByRole("main").getAttribute("tabindex")).toBe("-1");
  });

  it("goes to another target", () => {
    render(<SkipLink href="#lesson">Skip to the lesson</SkipLink>);

    expect(
      screen
        .getByRole("link", { name: "Skip to the lesson" })
        .getAttribute("href")
    ).toBe("#lesson");
  });
});

describe(Indicator, () => {
  afterEach(() => {
    cleanup();
  });

  it("shows a count and names it", () => {
    render(
      <Indicator count={3} label="3 unread">
        <IconButton aria-label="Inbox">
          <Bell />
        </IconButton>
      </Indicator>
    );

    expect(screen.getByText("3").getAttribute("aria-hidden")).toBe("true");
    expect(screen.getByText("3 unread")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Inbox" })).toBeTruthy();
  });

  it("caps a big count", () => {
    render(<Indicator count={120} />);

    expect(screen.getByText("99+")).toBeTruthy();
    expect(screen.getByText("More than 99 new")).toBeTruthy();
  });

  it("hides at 0 unless showZero", () => {
    const { container, rerender } = render(<Indicator count={0} />);

    expect(container.querySelector("[data-slot=indicator]")).toBeNull();

    rerender(<Indicator count={0} showZero />);

    expect(screen.getByText("0")).toBeTruthy();
  });

  it("pops when the count changes, and not before", () => {
    const { container, rerender } = render(<Indicator count={2} />);
    const badge = () => container.querySelector("[data-slot=indicator]");

    expect(badge()?.className).not.toContain("animate-bump");

    rerender(<Indicator count={3} />);

    expect(badge()?.className).toContain("animate-bump");
  });

  it("puts an online dot on an avatar and on a tab", () => {
    render(
      <>
        <Indicator tone="success" placement="bottom-end" round label="Online">
          <Avatar name="Ade Putri" />
        </Indicator>
        <TabBar aria-label="Main">
          <TabBarItem
            icon={
              <Indicator count={4} label={null}>
                <Bell />
              </Indicator>
            }
            label="Inbox"
          />
        </TabBar>
      </>
    );

    expect(screen.getByText("Online")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Inbox" })).toBeTruthy();
  });
});

describe(Timeline, () => {
  afterEach(() => {
    cleanup();
  });

  it("lists events in order with their dates and states", () => {
    render(
      <Timeline aria-label="Order status">
        <TimelineItem state="done">
          <TimelineDot />
          <TimelineContent>
            <TimelineTitle>Ordered</TimelineTitle>
            <TimelineTime dateTime="2026-12-09">Dec 9</TimelineTime>
          </TimelineContent>
        </TimelineItem>
        <TimelineItem state="current">
          <TimelineDot />
          <TimelineContent>
            <TimelineTitle>On the way</TimelineTitle>
          </TimelineContent>
        </TimelineItem>
        <TimelineItem state="upcoming">
          <TimelineDot />
          <TimelineContent>
            <TimelineTitle>Delivered</TimelineTitle>
          </TimelineContent>
        </TimelineItem>
      </Timeline>
    );

    const items = screen.getAllByRole("listitem");

    expect(items.map((item) => item.textContent)).toStrictEqual([
      "DoneOrderedDec 9",
      "NowOn the way",
      "Coming upDelivered",
    ]);
    expect(screen.getByText("Dec 9").getAttribute("datetime")).toBe(
      "2026-12-09"
    );
  });
});

describe(Stat, () => {
  afterEach(() => {
    cleanup();
  });

  it("reads the label with its value and change", () => {
    render(
      <StatGroup>
        <Stat>
          <StatLabel>Total XP</StatLabel>
          <StatValue>1,240</StatValue>
          <StatChange trend="up">+12% this week</StatChange>
        </Stat>
      </StatGroup>
    );

    expect(screen.getByRole("term").textContent).toBe("Total XP");
    expect(
      screen.getAllByRole("definition").map((item) => item.textContent)
    ).toStrictEqual(["1,240", "Up +12% this week"]);
  });
});

describe(PointsCounter, () => {
  beforeEach(() => {
    stubScreen();
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("names the amount", () => {
    render(<PointsCounter value={120} icon={<Bell />} label="120 gems" />);

    expect(screen.getByRole("status", { name: "120 gems" })).toBeTruthy();
  });

  it("says points without a label, and pops the icon when it changes", () => {
    const { container, rerender } = render(
      <PointsCounter value={1} icon={<Bell />} cue={false} />
    );

    expect(screen.getByRole("status", { name: "1 point" })).toBeTruthy();
    expect(container.querySelector(".animate-bump")).toBeNull();

    rerender(<PointsCounter value={1500} icon={<Bell />} cue={false} />);

    expect(screen.getByRole("status", { name: "1,500 points" })).toBeTruthy();
    expect(container.querySelector(".animate-bump")).not.toBeNull();
  });
});
