import { act, cleanup, render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";

import { PurchaseSuccess } from "../src/blocks/purchase-success.tsx";
import { StreakMilestone } from "../src/blocks/streak-milestone.tsx";
import {
  Celebration,
  FeedbackProvider,
  Toaster,
  dismissToast,
  toast,
} from "../src/index.ts";

const vibrate = vi.fn<(pattern: VibratePattern) => boolean>(() => true);

describe("a feedback setting that changes", () => {
  beforeEach(() => {
    vibrate.mockClear();
    Object.defineProperty(navigator, "vibrate", {
      configurable: true,
      value: vibrate,
    });
  });

  afterEach(() => {
    act(() => {
      dismissToast();
    });
    cleanup();
    vi.useRealTimers();
    Reflect.deleteProperty(navigator, "vibrate");
  });

  const screens: [string, ReactElement][] = [
    [
      "a celebration",
      <Celebration key="1" open onOpenChange={() => {}} title="Level 5!" />,
    ],
    ["a purchase screen", <PurchaseSuccess key="2" plan="Plus" perks={[]} />],
    [
      "a streak screen",
      <StreakMilestone key="3" streak={7} week={[]} today={0} />,
    ],
  ];

  it.each(screens)("does not play the cue of %s again", (_name, element) => {
    vi.useFakeTimers();

    const { rerender } = render(
      <FeedbackProvider haptics volume={0.2}>
        {element}
      </FeedbackProvider>
    );

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(vibrate).toHaveBeenCalledOnce();

    rerender(
      <FeedbackProvider haptics volume={0.4}>
        {element}
      </FeedbackProvider>
    );
    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(vibrate).toHaveBeenCalledOnce();
  });

  it("does not play the cue of an open toast again", async () => {
    const { rerender } = render(
      <FeedbackProvider haptics volume={0.2}>
        <Toaster />
      </FeedbackProvider>
    );

    act(() => {
      toast({ title: "Saved", tone: "success" });
    });
    await screen.findByText("Saved");

    expect(vibrate).toHaveBeenCalledOnce();

    rerender(
      <FeedbackProvider haptics volume={0.4}>
        <Toaster />
      </FeedbackProvider>
    );

    expect(vibrate).toHaveBeenCalledOnce();
  });

  it("applies to the next cue", () => {
    const { rerender } = render(
      <FeedbackProvider>
        <Celebration open={false} onOpenChange={() => {}} title="Level 5!" />
      </FeedbackProvider>
    );

    // The setting and the cue change in the same render.
    rerender(
      <FeedbackProvider haptics>
        <Celebration open onOpenChange={() => {}} title="Level 5!" />
      </FeedbackProvider>
    );

    expect(vibrate).toHaveBeenCalledOnce();
  });
});
