import { act, cleanup, render, screen } from "@testing-library/react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";

import { LessonComplete } from "../src/blocks/lesson-complete.tsx";
import type { LessonCompleteProps } from "../src/blocks/lesson-complete.tsx";
import { PurchaseSuccess } from "../src/blocks/purchase-success.tsx";
import { StreakMilestone } from "../src/blocks/streak-milestone.tsx";
import { Welcome } from "../src/blocks/welcome.tsx";

const lesson: LessonCompleteProps = {
  accuracy: 92,
  level: { level: 4, max: 200, value: 140 },
  seconds: 135,
  streak: 12,
  xp: 30,
};

describe("lesson complete", () => {
  beforeEach(() => {
    // Reduced motion, so the numbers land at once and confetti stays off. jsdom has no matchMedia.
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
        matches: true,
        removeEventListener: vi.fn<MediaQueryList["removeEventListener"]>(),
      }))
    );
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("names the screen by its title and reads the final stats", () => {
    render(<LessonComplete {...lesson} />);

    const screenRegion = screen.getByRole("region", {
      name: "Lesson complete!",
    });

    expect(screenRegion.textContent).toContain("92%");
    expect(screenRegion.textContent).toContain("2 minutes 15 seconds");
  });

  it.each([
    [1, "1 second"],
    [61, "1 minute 1 second"],
    [120, "2 minutes 0 seconds"],
  ])("reads %i seconds as %s", (seconds, spoken) => {
    render(<LessonComplete {...lesson} seconds={seconds} />);

    expect(screen.getByText(spoken)).toBeTruthy();
  });

  it("fills the XP bar and grows the streak after it appears", () => {
    vi.useFakeTimers();
    render(<LessonComplete {...lesson} />);

    const bar = screen.getByRole("progressbar", {
      name: "Level 4 experience",
    });

    expect(bar.getAttribute("aria-valuenow")).toBe("110");
    expect(screen.getByRole("status", { name: "11 day streak" })).toBeTruthy();

    act(() => {
      vi.advanceTimersByTime(1500);
    });

    expect(bar.getAttribute("aria-valuenow")).toBe("140");
    expect(screen.getByRole("status", { name: "12 day streak" })).toBeTruthy();
  });

  it("shows an unlocked achievement", () => {
    render(
      <LessonComplete
        {...lesson}
        achievement={{ icon: "🏅", title: "Perfect week" }}
      />
    );

    expect(screen.getByText("Perfect week").textContent).toContain("unlocked");
  });

  it("continues when the button is pressed", () => {
    const onContinue = vi.fn<() => void>();
    render(<LessonComplete {...lesson} onContinue={onContinue} />);

    act(() => {
      screen.getByRole("button", { name: "Continue" }).click();
    });

    expect(onContinue).toHaveBeenCalledOnce();
  });
});

describe("welcome", () => {
  beforeEach(() => {
    // Reduced motion, so the numbers land at once and confetti stays off. jsdom has no matchMedia.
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
        matches: true,
        removeEventListener: vi.fn<MediaQueryList["removeEventListener"]>(),
      }))
    );
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("names the carousel and each slide by its title", () => {
    render(<Welcome />);

    expect(screen.getByRole("region", { name: "Welcome" })).toBeTruthy();
    expect(
      screen.getByRole("group", { name: "Learn a little every day" })
    ).toBeTruthy();
  });

  it("hides the sign-in button unless onSignIn is passed", () => {
    const onSignIn = vi.fn<() => void>();
    const { rerender } = render(<Welcome />);

    expect(
      screen.queryByRole("button", { name: "I already have an account" })
    ).toBeNull();

    rerender(<Welcome onSignIn={onSignIn} />);

    act(() => {
      screen.getByRole("button", { name: "I already have an account" }).click();
    });

    expect(onSignIn).toHaveBeenCalledOnce();
  });
});

describe("purchase success", () => {
  beforeEach(() => {
    // Reduced motion, so the numbers land at once and confetti stays off. jsdom has no matchMedia.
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
        matches: true,
        removeEventListener: vi.fn<MediaQueryList["removeEventListener"]>(),
      }))
    );
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("names the screen and lists the perks", () => {
    render(
      <PurchaseSuccess
        plan="Plus"
        perks={[{ title: "Unlimited hearts" }, { title: "No ads" }]}
        note="Renews on 20 January."
      />
    );

    expect(
      screen.getByRole("region", { name: "You're all set!" })
    ).toBeTruthy();
    expect(
      screen.getByRole("list", { name: "Unlocked" }).querySelectorAll("li")
    ).toHaveLength(2);
    expect(screen.getByText("Renews on 20 January.")).toBeTruthy();
  });

  it("continues when the button is pressed", () => {
    const onContinue = vi.fn<() => void>();
    render(<PurchaseSuccess plan="Plus" perks={[]} onContinue={onContinue} />);

    act(() => {
      screen.getByRole("button", { name: "Start learning" }).click();
    });

    expect(onContinue).toHaveBeenCalledOnce();
  });
});

describe("streak milestone", () => {
  beforeEach(() => {
    // Reduced motion, so the numbers land at once and confetti stays off. jsdom has no matchMedia.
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
        matches: true,
        removeEventListener: vi.fn<MediaQueryList["removeEventListener"]>(),
      }))
    );
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  const week = ["M", "T", "W", "T", "F", "S", "S"].map((label, index) => ({
    done: index <= 2,
    label,
  }));

  it("grows the streak by a day after it appears", () => {
    vi.useFakeTimers();
    render(<StreakMilestone streak={30} week={week} today={2} />);

    expect(screen.getByRole("region", { name: "30 day streak!" })).toBeTruthy();
    expect(screen.getByRole("status", { name: "29 day streak" })).toBeTruthy();

    act(() => {
      vi.advanceTimersByTime(700);
    });

    expect(screen.getByRole("status", { name: "30 day streak" })).toBeTruthy();
  });

  it("shows Share only when onShare is passed", () => {
    const onShare = vi.fn<() => void>();

    const { rerender } = render(
      <StreakMilestone streak={7} week={week} today={2} />
    );

    expect(screen.queryByRole("button", { name: "Share" })).toBeNull();

    rerender(
      <StreakMilestone streak={7} week={week} today={2} onShare={onShare} />
    );

    act(() => {
      screen.getByRole("button", { name: "Share" }).click();
    });

    expect(onShare).toHaveBeenCalledOnce();
  });
});
