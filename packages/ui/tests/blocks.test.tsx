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
