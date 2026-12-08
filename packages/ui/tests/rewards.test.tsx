import { cleanup, render, screen } from "@testing-library/react";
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
  Celebration,
  Mascot,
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
