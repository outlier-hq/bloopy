import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import { FeedbackProvider, Hearts, ProgressRing, Steps } from "../src/index.ts";

const mockVibrate = () => {
  const vibrate = vi.fn<(pattern: VibratePattern) => boolean>(() => true);
  Object.defineProperty(navigator, "vibrate", {
    configurable: true,
    value: vibrate,
  });

  return vibrate;
};

const ring = (value: number) => (
  <FeedbackProvider haptics>
    <ProgressRing value={value} max={20} aria-label="Daily goal">
      {value}
    </ProgressRing>
  </FeedbackProvider>
);

const hearts = (value: number) => (
  <FeedbackProvider haptics>
    <Hearts value={value} max={5} />
  </FeedbackProvider>
);

describe("goals and lives", () => {
  afterEach(() => {
    cleanup();
    Reflect.deleteProperty(navigator, "vibrate");
  });

  describe("progress ring", () => {
    it("reads as a progress bar with its value", () => {
      render(
        <ProgressRing value={12} max={20} label="Daily goal">
          12/20
        </ProgressRing>
      );
      const progress = screen.getByRole("progressbar", { name: "Daily goal" });

      expect(progress.getAttribute("aria-valuenow")).toBe("12");
      expect(progress.getAttribute("aria-valuetext")).toBe("12 of 20");
    });

    it("draws the fill with the dash offset", () => {
      const { container } = render(
        <ProgressRing value={25} aria-label="Daily goal" />
      );

      const [, fill] = container.querySelectorAll("path");

      expect(fill?.style.strokeDashoffset).toBe("75");
    });

    it("bumps and announces when the goal is met on screen", () => {
      const { container, rerender } = render(ring(15));
      const region = container.querySelector("[aria-live]");

      expect(region?.textContent).toBe("");
      expect(container.innerHTML).not.toContain("animate-bump");

      rerender(ring(20));

      expect(container.querySelector("[aria-live]")).toBe(region);
      expect(region?.textContent).toBe("Goal complete");
      expect(container.innerHTML).toContain("animate-bump");
    });

    it("plays the cue once when the goal is met", () => {
      const vibrate = mockVibrate();
      const { rerender } = render(ring(15));

      rerender(ring(20));
      rerender(ring(20));

      expect(vibrate).toHaveBeenCalledOnce();
    });

    it("stays still when it starts full", () => {
      const vibrate = mockVibrate();
      const { container } = render(ring(20));

      expect(container.innerHTML).not.toContain("animate-bump");
      expect(vibrate).not.toHaveBeenCalled();
    });
  });

  describe("hearts", () => {
    it("names the lives for screen readers", () => {
      render(<Hearts value={3} max={5} />);
      const meter = screen.getByRole("meter", { name: "Lives" });

      expect(meter.getAttribute("aria-valuenow")).toBe("3");
      expect(meter.getAttribute("aria-valuetext")).toBe("3 of 5 lives");
    });

    it("stays still when it appears", () => {
      const { container } = render(<Hearts value={3} />);

      expect(container.innerHTML).not.toMatch(/animate-/u);
    });

    it("pops a lost heart off, shakes, and announces", () => {
      const { container, rerender } = render(hearts(3));
      const region = container.querySelector("[aria-live]");

      rerender(hearts(2));

      expect(container.querySelectorAll(".animate-pop-out")).toHaveLength(1);
      expect(container.innerHTML).toContain("animate-shake");
      expect(region?.textContent).toBe("2 of 5 lives");
    });

    it("plays the cue when a life is lost", () => {
      const vibrate = mockVibrate();
      const { rerender } = render(hearts(3));

      rerender(hearts(2));

      expect(vibrate).toHaveBeenCalledOnce();
    });

    it("pops a heart in without a cue when a life comes back", () => {
      const vibrate = mockVibrate();
      const { container, rerender } = render(hearts(2));

      rerender(hearts(3));

      expect(container.innerHTML).toContain("animate-pop-in");
      expect(container.innerHTML).not.toContain("animate-pop-out");
      expect(vibrate).not.toHaveBeenCalled();
    });

    it("keeps one heart and a lost heart in the compact variant", () => {
      const { container, rerender } = render(
        <Hearts value={4} variant="compact" />
      );

      rerender(<Hearts value={3} variant="compact" />);
      rerender(<Hearts value={2} variant="compact" />);

      expect(container.querySelectorAll("svg")).toHaveLength(2);
      expect(container.querySelectorAll(".animate-pop-out")).toHaveLength(1);
    });

    it("shows one heart and the count in the compact variant", () => {
      const { container } = render(<Hearts value={4} variant="compact" />);

      expect(container.querySelectorAll("svg")).toHaveLength(1);
      expect(screen.getByText("4")).toBeTruthy();
    });
  });

  describe("steps", () => {
    it("marks the current step", () => {
      render(<Steps count={4} step={2} aria-label="Sign up" />);
      const items = screen.getAllByRole("listitem");

      expect(screen.getByRole("list", { name: "Sign up" })).toBeTruthy();
      expect(items).toHaveLength(4);
      expect(items[1]?.getAttribute("aria-current")).toBe("step");
      expect(items[2]?.getAttribute("aria-current")).toBeNull();
    });

    it("says which steps are done", () => {
      render(<Steps count={4} step={2} />);

      expect(
        screen.getAllByRole("listitem").map((item) => item.textContent)
      ).toStrictEqual([
        "Step 1 of 4, done",
        "Step 2 of 4",
        "Step 3 of 4",
        "Step 4 of 4",
      ]);
    });

    it("uses the labels for screen readers", () => {
      render(
        <Steps
          count={3}
          step={3}
          variant="dots"
          labels={["Goal", "Level", "Reminders"]}
        />
      );

      expect(
        screen.getAllByRole("listitem").map((item) => item.textContent)
      ).toStrictEqual(["Goal, done", "Level, done", "Reminders"]);
    });

    it("keeps the step in range", () => {
      render(<Steps count={3} step={9} />);

      expect(
        screen.getAllByRole("listitem")[2]?.getAttribute("aria-current")
      ).toBe("step");
    });
  });
});
