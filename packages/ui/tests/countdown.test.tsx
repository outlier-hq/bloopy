import { act, cleanup, render, screen } from "@testing-library/react";
import { useEffect, useState } from "react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";

import { Countdown, FeedbackProvider } from "../src/index.ts";
import type { CountdownProps } from "../src/index.ts";

const mockVibrate = () => {
  const vibrate = vi.fn<(pattern: VibratePattern) => boolean>(() => true);
  Object.defineProperty(navigator, "vibrate", {
    configurable: true,
    value: vibrate,
  });

  return vibrate;
};

/* Screen readers read the time from a hidden span, and the digit cells beside it are hidden from them. */
const spokenTime = (timer: HTMLElement) =>
  timer.querySelector(".sr-only")?.textContent;

const shownTime = (timer: HTMLElement) =>
  timer.querySelector(".sr-only")?.previousElementSibling?.textContent;

/* The app owns the clock: it lowers the seconds left once a second, unless it is paused. */
const Quiz = ({
  start,
  paused = false,
  ...props
}: Omit<CountdownProps, "value" | "max"> & {
  start: number;
  paused?: boolean;
}) => {
  const [left, setLeft] = useState(start);

  useEffect(() => {
    const timer = paused
      ? undefined
      : setInterval(() => {
          setLeft((seconds) => Math.max(seconds - 1, 0));
        }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, [paused]);

  return (
    <FeedbackProvider haptics>
      <Countdown value={left} max={start} label="Time left" {...props} />
    </FeedbackProvider>
  );
};

/* One act per second, so React renders each second as it would in a browser. */
const wait = (seconds: number) => {
  for (let second = 0; second < seconds; second += 1) {
    act(() => {
      vi.advanceTimersByTime(1000);
    });
  }
};

/* The countdown's live region comes last. The ring inside it keeps its own, which stays empty. */
const region = (container: HTMLElement) =>
  [...container.querySelectorAll("[aria-live]")].at(-1)?.textContent;

describe("countdown", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    Reflect.deleteProperty(navigator, "vibrate");
  });

  it("is a timer named by its label, with the time as text", () => {
    render(<Countdown value={90} max={120} label="Time left" />);
    const timer = screen.getByRole("timer", { name: "Time left" });

    expect(timer.textContent).toContain("1:30");
    expect(timer.getAttribute("aria-live")).toBeNull();
  });

  it("hides the ring from screen readers", () => {
    render(<Countdown value={30} max={30} aria-label="Question timer" />);

    expect(screen.queryByRole("progressbar")).toBeNull();
    expect(screen.getByRole("timer", { name: "Question timer" })).toBeTruthy();
  });

  it("shows hours, minutes, and seconds as text", () => {
    render(
      <Countdown variant="text" value={3725} max={86_400} label="Ends in" />
    );

    const timer = screen.getByRole("timer", { name: "Ends in" });

    expect(shownTime(timer)).toBe("1:02:05");
    expect(spokenTime(timer)).toBe("1:02:05");
  });

  it("shows a fraction of a second as the next whole second", () => {
    render(<Countdown variant="text" value={4.2} max={10} />);

    expect(shownTime(screen.getByRole("timer"))).toBe("0:05");
  });

  it("drains the ring as time passes", () => {
    const { container } = render(<Quiz start={20} />);
    const fill = () => container.querySelectorAll("path")[1];

    expect(fill()?.style.strokeDashoffset).toBe("0");

    wait(5);

    expect(fill()?.style.strokeDashoffset).toBe("25");
  });

  it("turns to the warning color in the last quarter", () => {
    render(<Quiz start={20} />);
    const timer = screen.getByRole("timer");

    wait(14);

    expect(Object.hasOwn(timer.dataset, "warning")).toBeFalsy();

    wait(1);

    expect(Object.hasOwn(timer.dataset, "warning")).toBeTruthy();
  });

  it("tells screen readers the time at set points, not every second", () => {
    const { container } = render(<Quiz start={40} />);

    wait(9);

    expect(region(container)).toBe("");

    wait(1);

    expect(region(container)).toBe("30 seconds left");

    wait(1);

    expect(region(container)).toBe("30 seconds left");

    wait(19);

    expect(region(container)).toBe("10 seconds left");

    wait(10);

    expect(region(container)).toBe("Time's up");
  });

  it("uses the announcement the app passes", () => {
    const { container } = render(
      <Quiz
        start={3}
        announceAt={[2]}
        getAnnouncement={(seconds) => `Noch ${seconds}`}
      />
    );

    wait(1);

    expect(region(container)).toBe("Noch 2");
  });

  it("calls onComplete once when the time runs out", () => {
    const onComplete = vi.fn<() => void>();
    render(<Quiz start={3} onComplete={onComplete} />);

    wait(2);

    expect(onComplete).not.toHaveBeenCalled();

    wait(5);

    expect(onComplete).toHaveBeenCalledOnce();
  });

  it("ticks and bumps in the last seconds only", () => {
    const vibrate = mockVibrate();
    const { container } = render(<Quiz start={8} />);

    wait(2);

    expect(vibrate).not.toHaveBeenCalled();
    expect(container.innerHTML).not.toContain("animate-bump");

    wait(1);

    expect(vibrate).toHaveBeenCalledOnce();
    expect(container.innerHTML).toContain("animate-bump");

    wait(5);

    // A tick at 5, 4, 3, 2, and 1 second left, and none at zero.
    expect(vibrate).toHaveBeenCalledTimes(5);
  });

  it("stays silent without the cue", () => {
    const vibrate = mockVibrate();
    render(<Quiz start={3} cue={false} />);

    wait(3);

    expect(vibrate).not.toHaveBeenCalled();
  });

  it("stops while the app pauses the clock", () => {
    const { rerender } = render(<Quiz start={30} />);

    wait(5);
    rerender(<Quiz start={30} paused />);
    wait(10);

    expect(screen.getByRole("timer").textContent).toContain("0:25");

    rerender(<Quiz start={30} />);
    wait(5);

    expect(screen.getByRole("timer").textContent).toContain("0:20");
  });
});
