import { act, cleanup, render, screen } from "@testing-library/react";
import { Profiler } from "react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";

import {
  Achievement,
  AchievementBadge,
  Celebration,
  FeedbackProvider,
  Mascot,
  NumberTicker,
  Progress,
  StreakCounter,
  XpBar,
  confetti,
} from "../src/index.ts";

describe("reward kit", () => {
  beforeEach(() => {
    // Reduced motion, so confetti returns at once. jsdom has no matchMedia.
    vi.stubGlobal(
      "matchMedia",
      vi.fn<(query: string) => Pick<MediaQueryList, "matches">>(() => ({
        matches: true,
      }))
    );
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("shows the XP gained when the value goes up", () => {
    const { rerender } = render(<XpBar value={40} max={100} level={3} />);

    expect(screen.queryByText("+15 XP")).toBeNull();

    rerender(<XpBar value={55} max={100} level={3} />);

    expect(screen.getByText("+15 XP")).toBeTruthy();
    expect(
      screen.getByRole("progressbar", { name: "Level 3 experience" })
    ).toBeTruthy();
  });

  it("announces each XP gain from a live region that stays in the page", () => {
    const { container, rerender } = render(<XpBar value={40} max={100} />);
    const region = container.querySelector("[aria-live]");

    expect(region?.textContent).toBe("");

    rerender(<XpBar value={50} max={100} />);

    expect(container.querySelector("[aria-live]")).toBe(region);
    expect(region?.textContent).toBe("+10 XP, 50 of 100");

    rerender(<XpBar value={60} max={100} />);

    expect(region?.textContent).toBe("+10 XP, 60 of 100");
  });

  it("slides the progress fill with translate", () => {
    const { container } = render(<Progress value={25} aria-label="Lesson" />);
    const fill = container.querySelector<HTMLElement>("[aria-hidden=true]");

    expect(fill?.style.translate).toContain("-75%");
    expect(fill?.style.width).toBe("");
  });

  it("keeps a streak still when it appears, and wiggles it when it changes", () => {
    const { container, rerender } = render(<StreakCounter count={3} />);

    expect(container.innerHTML).not.toContain("animate-wiggle");
    expect(container.innerHTML).not.toContain("animate-bump");

    rerender(<StreakCounter count={4} />);

    expect(container.innerHTML).toContain("animate-wiggle");
    expect(container.innerHTML).toContain("animate-bump");
  });

  it("pops a medal only when it unlocks on screen", () => {
    const { container, rerender } = render(
      <AchievementBadge icon="🔥" unlocked={false} />
    );

    rerender(<AchievementBadge icon="🔥" unlocked />);

    expect(container.innerHTML).toContain("animate-pop-in");

    cleanup();
    const unlocked = render(<AchievementBadge icon="🔥" unlocked />);

    expect(unlocked.container.innerHTML).not.toContain("animate-pop-in");
    expect(unlocked.container.innerHTML).not.toContain("animate-shimmer");
  });

  it("describes the streak for screen readers", () => {
    render(<StreakCounter count={12} active={false} />);

    expect(
      screen.getByRole("status", { name: "12 day streak, not done today" })
    ).toBeTruthy();
  });

  it("says whether an achievement is locked", () => {
    render(<Achievement title="On fire" icon="🔥" progress={0.5} />);

    expect(screen.getByText(", locked")).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe(
      "50"
    );
  });

  it("opens a celebration with a continue button", async () => {
    render(<Celebration open onOpenChange={() => {}} title="Level 5!" />);

    await expect(
      screen.findByRole("dialog", { name: "Level 5!" })
    ).resolves.toBeTruthy();
    expect(screen.getByRole("button", { name: "Continue" })).toBeTruthy();
  });

  it("skips confetti when motion is reduced", () => {
    confetti();

    expect(document.querySelector("canvas")).toBeNull();
  });

  it("hides a decorative mascot from screen readers", () => {
    const { container } = render(<Mascot />);

    expect(container.querySelector("svg")?.getAttribute("aria-hidden")).toBe(
      "true"
    );
  });
});

/* The digits people see. The sizer is invisible, and the final value is for screen readers. */
/* The number on screen: the live count while it counts, and the number at rest otherwise. */
const visibleNumber = (container: HTMLElement) =>
  [
    ...container.querySelectorAll<HTMLElement>(
      ":scope > span > [aria-hidden='true']:not(.invisible)"
    ),
  ].find(
    (element) =>
      element.style.visibility !== "hidden" && element.childElementCount > 0
  );

const visibleText = (container: HTMLElement) =>
  visibleNumber(container)?.textContent;

const visibleCells = (container: HTMLElement) =>
  visibleNumber(container)?.querySelectorAll("span.w-\\[1ch\\]");

const stubReducedMotion = (matches: boolean) => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn<
      (
        query: string
      ) => Pick<
        MediaQueryList,
        "matches" | "addEventListener" | "removeEventListener"
      >
    >(() => ({
      addEventListener: vi.fn<MediaQueryList["addEventListener"]>(),
      matches,
      removeEventListener: vi.fn<MediaQueryList["removeEventListener"]>(),
    }))
  );
};

describe(NumberTicker, () => {
  let frames: FrameRequestCallback[] = [];

  /* Runs the frames that are waiting, at the given time in milliseconds. */
  const runFrames = (time: number) => {
    const waiting = frames;
    frames = [];
    act(() => {
      for (const frame of waiting) {
        frame(time);
      }
    });
  };

  beforeEach(() => {
    frames = [];
    stubReducedMotion(false);
    vi.stubGlobal(
      "requestAnimationFrame",
      vi.fn<(frame: FrameRequestCallback) => number>((frame) => {
        frames.push(frame);

        return frames.length;
      })
    );
    vi.stubGlobal("cancelAnimationFrame", vi.fn<(id: number) => void>());
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    Reflect.deleteProperty(navigator, "vibrate");
  });

  it("counts up to a new value", () => {
    const { container, rerender } = render(
      <NumberTicker value={0} locale="en-US" />
    );

    rerender(<NumberTicker value={1000} locale="en-US" />);
    runFrames(0);

    expect(visibleText(container)).toBe("0");

    runFrames(300);
    const halfway = Number(visibleText(container)?.replaceAll(",", ""));

    expect(halfway).toBeGreaterThan(0);
    expect(halfway).toBeLessThan(1000);

    runFrames(900);

    expect(visibleText(container)).toBe("1,000");
  });

  it("counts without a React render on each frame", () => {
    let commits = 0;

    const onRender = () => {
      commits += 1;
    };

    const { container, rerender } = render(
      <Profiler id="ticker" onRender={onRender}>
        <NumberTicker value={0} locale="en-US" />
      </Profiler>
    );

    rerender(
      <Profiler id="ticker" onRender={onRender}>
        <NumberTicker value={1000} locale="en-US" />
      </Profiler>
    );
    runFrames(0);
    const before = commits;

    for (const time of [100, 200, 300, 400, 500]) {
      runFrames(time);
    }

    // The number moved, and React did not render it.
    expect(Number(visibleText(container)?.replaceAll(",", ""))).toBeGreaterThan(
      0
    );
    expect(commits).toBe(before);

    runFrames(900);

    expect(visibleText(container)).toBe("1,000");
    // The final number is React's again, and the live copy is empty.
    expect(container.querySelector("[style*='hidden']")).toBeNull();
  });

  it("gives screen readers only the final value", () => {
    const { container, rerender } = render(
      <NumberTicker value={0} locale="en-US" />
    );

    rerender(<NumberTicker value={1500} locale="en-US" />);
    runFrames(0);
    runFrames(300);

    expect(visibleText(container)).not.toBe("1,500");
    expect(screen.getByText("1,500", { selector: ".sr-only" })).toBeTruthy();
    // Everything else is hidden from screen readers.
    expect(
      container.querySelectorAll(":scope > span > :not([aria-hidden='true'])")
    ).toHaveLength(1);
  });

  it("counts from `from` when it appears", () => {
    const { container } = render(
      <NumberTicker from={0} value={25} locale="en-US" />
    );

    expect(visibleText(container)).toBe("0");

    runFrames(0);
    runFrames(900);

    expect(visibleText(container)).toBe("25");
  });

  it("jumps to the value when motion is reduced", () => {
    stubReducedMotion(true);

    const { container, rerender } = render(
      <NumberTicker value={10} locale="en-US" />
    );

    rerender(<NumberTicker value={20} locale="en-US" />);

    // No frame has run, and the new value already shows.
    expect(visibleText(container)).toBe("20");
  });

  it("formats with the locale and options", () => {
    render(
      <NumberTicker value={0.5} locale="en-US" format={{ style: "percent" }} />
    );

    expect(screen.getByText("50%", { selector: ".sr-only" })).toBeTruthy();
  });

  it("puts each digit in a cell of the same width, so the number keeps its width", () => {
    const { container } = render(<NumberTicker value={42} locale="en-US" />);

    expect(
      [...(visibleCells(container) ?? [])].map((cell) => cell.textContent)
    ).toStrictEqual(["4", "2"]);
  });

  it("ticks when the value changes, but not when it appears", () => {
    const vibrate = vi.fn<(pattern: VibratePattern) => boolean>(() => true);
    Object.defineProperty(navigator, "vibrate", {
      configurable: true,
      value: vibrate,
    });

    const { rerender } = render(
      <FeedbackProvider haptics>
        <NumberTicker from={0} value={5} />
      </FeedbackProvider>
    );

    runFrames(0);
    runFrames(900);

    expect(vibrate).not.toHaveBeenCalled();

    rerender(
      <FeedbackProvider haptics>
        <NumberTicker from={0} value={50} />
      </FeedbackProvider>
    );
    runFrames(0);
    runFrames(100);

    expect(vibrate).toHaveBeenCalledWith(4);
  });
});
