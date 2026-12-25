import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { useState } from "react";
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
  FeedbackProvider,
  HoldButton,
  SlideToConfirm,
  WheelPicker,
  WheelPickerGroup,
  WheelPickerItem,
} from "../src/index.ts";

const mockVibrate = () => {
  const vibrate = vi.fn<(pattern: VibratePattern) => boolean>(() => true);
  Object.defineProperty(navigator, "vibrate", {
    configurable: true,
    value: vibrate,
  });

  return vibrate;
};

/* The tick and the success vibrations, from feedback.tsx. */
const tick = 4;
const success = [12, 40, 18];

const Haptics = ({ children }: { children: ReactNode }) => (
  <FeedbackProvider haptics>{children}</FeedbackProvider>
);

/* Call it inside a `describe`. */
const cleanUp = () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
    Reflect.deleteProperty(navigator, "vibrate");
  });
};

const advance = (milliseconds: number) => {
  act(() => {
    vi.advanceTimersByTime(milliseconds);
  });
};

/* Holds Space on a hold button, then lets go. */
const hold = (button: HTMLElement, milliseconds = 1500) => {
  fireEvent.keyDown(button, { key: " " });
  advance(milliseconds);
  fireEvent.keyUp(button, { key: " " });
};

describe(HoldButton, () => {
  cleanUp();

  beforeEach(() => {
    vi.useFakeTimers();
  });

  it('is a button described as "Press and hold"', () => {
    render(<HoldButton>Hold to delete</HoldButton>);

    expect(
      screen.getByRole("button", {
        description: "Press and hold",
        name: "Hold to delete",
      })
    ).toBeTruthy();
  });

  it("translates the description", () => {
    render(<HoldButton holdLabel="Gedrückt halten">Halten</HoldButton>);

    expect(
      screen.getByRole("button", { description: "Gedrückt halten" })
    ).toBeTruthy();
  });

  it("ticks while held, and confirms with the success cue", () => {
    const vibrate = mockVibrate();
    const onConfirm = vi.fn<() => void>();
    render(
      <Haptics>
        <HoldButton onConfirm={onConfirm}>Hold to delete</HoldButton>
      </Haptics>
    );

    const button = screen.getByRole("button");
    fireEvent.keyDown(button, { key: " " });

    expect(Object.hasOwn(button.dataset, "holding")).toBeTruthy();

    advance(1499);

    expect(onConfirm).not.toHaveBeenCalled();
    expect(vibrate.mock.calls).toStrictEqual([[tick], [tick], [tick]]);

    advance(1);

    expect(onConfirm).toHaveBeenCalledOnce();
    expect(vibrate).toHaveBeenLastCalledWith(success);
  });

  it("ends the hold when the app disables it", () => {
    const onConfirm = vi.fn<() => void>();

    const { rerender } = render(
      <HoldButton onConfirm={onConfirm}>Hold to delete</HoldButton>
    );

    const button = screen.getByRole("button");

    fireEvent.pointerDown(button, { button: 0 });
    advance(500);
    rerender(
      <HoldButton disabled onConfirm={onConfirm}>
        Hold to delete
      </HoldButton>
    );

    expect(Object.hasOwn(button.dataset, "holding")).toBeFalsy();

    advance(1500);

    expect(onConfirm).not.toHaveBeenCalled();

    rerender(<HoldButton onConfirm={onConfirm}>Hold to delete</HoldButton>);
    hold(button);

    expect(onConfirm).toHaveBeenCalledOnce();
  });

  it("stays done, without the hold description", () => {
    const onConfirm = vi.fn<() => void>();
    render(<HoldButton onConfirm={onConfirm}>Hold to delete</HoldButton>);

    const button = screen.getByRole("button");
    hold(button);
    hold(button);

    expect(onConfirm).toHaveBeenCalledOnce();
    expect(Object.hasOwn(button.dataset, "done")).toBeTruthy();
    expect(button.getAttribute("aria-describedby")).toBeNull();
  });

  it("does not confirm when released early", () => {
    const onConfirm = vi.fn<() => void>();
    render(<HoldButton onConfirm={onConfirm}>Hold to delete</HoldButton>);

    const button = screen.getByRole("button");
    hold(button, 800);
    advance(2000);

    expect(onConfirm).not.toHaveBeenCalled();
    expect(Object.hasOwn(button.dataset, "holding")).toBeFalsy();
    expect(Object.hasOwn(button.dataset, "done")).toBeFalsy();
  });

  it("ignores the key repeat and cancels with Escape", () => {
    const onConfirm = vi.fn<() => void>();
    render(<HoldButton onConfirm={onConfirm}>Hold to delete</HoldButton>);

    const button = screen.getByRole("button");
    fireEvent.keyDown(button, { key: " " });
    advance(1000);
    fireEvent.keyDown(button, { key: " ", repeat: true });
    fireEvent.keyDown(button, { key: "Escape" });
    advance(2000);

    expect(onConfirm).not.toHaveBeenCalled();
  });

  it("confirms with a held pointer, and a cancelled pointer stops it", () => {
    const onConfirm = vi.fn<() => void>();
    render(
      <HoldButton onConfirm={onConfirm} duration={500}>
        Hold to start
      </HoldButton>
    );

    const button = screen.getByRole("button");
    fireEvent.pointerDown(button, { button: 0, pointerType: "touch" });
    advance(300);
    // The finger starts a scroll.
    fireEvent.pointerCancel(button, { pointerType: "touch" });
    advance(1000);

    expect(onConfirm).not.toHaveBeenCalled();

    fireEvent.pointerDown(button, { button: 0, pointerType: "mouse" });
    advance(500);

    expect(onConfirm).toHaveBeenCalledOnce();
  });

  it("can be held again when a controlled button turns back to not done", () => {
    const onConfirm = vi.fn<() => void>();

    const Controlled = () => {
      const [done, setDone] = useState(false);

      return (
        <>
          <HoldButton
            done={done}
            onConfirm={() => {
              setDone(true);
              onConfirm();
            }}
          >
            Hold to send
          </HoldButton>
          <button
            type="button"
            onClick={() => {
              setDone(false);
            }}
          >
            Reset
          </button>
        </>
      );
    };

    render(<Controlled />);

    const button = screen.getByRole("button", { name: "Hold to send" });
    hold(button);
    hold(button);

    expect(onConfirm).toHaveBeenCalledOnce();

    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    hold(button);

    expect(onConfirm).toHaveBeenCalledTimes(2);
  });

  it("does nothing when disabled", () => {
    const onConfirm = vi.fn<() => void>();
    render(
      <HoldButton disabled onConfirm={onConfirm}>
        Hold to delete
      </HoldButton>
    );

    hold(screen.getByRole("button"));

    expect(onConfirm).not.toHaveBeenCalled();
  });
});

/*
 * Base UI hides an edge-aligned thumb until it measures the track, and jsdom has no layout, so
 * the slider counts as hidden here. In a browser it shows at once.
 */
const getSlider = () => screen.getByRole("slider", { hidden: true });

const valueText = () => getSlider().getAttribute("aria-valuetext");

describe(SlideToConfirm, () => {
  cleanUp();

  it("is a slider named by its label", () => {
    render(<SlideToConfirm label="Slide to pay" />);

    expect(getSlider().getAttribute("aria-label")).toBe("Slide to pay");
    expect(valueText()).toBe("0%");
  });

  it("moves a quarter with each arrow key", () => {
    const onConfirm = vi.fn<() => void>();
    render(<SlideToConfirm label="Slide to pay" onConfirm={onConfirm} />);

    fireEvent.keyDown(getSlider(), { key: "ArrowRight" });

    expect(valueText()).toBe("25%");

    fireEvent.keyDown(getSlider(), { key: "ArrowRight" });
    fireEvent.keyDown(getSlider(), { key: "ArrowLeft" });

    expect(valueText()).toBe("25%");
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it("confirms at the end with the success cue, and stays done", () => {
    const vibrate = mockVibrate();
    const onConfirm = vi.fn<() => void>();
    render(
      <Haptics>
        <SlideToConfirm
          label="Slide to pay"
          doneLabel="Paid"
          onConfirm={onConfirm}
        />
      </Haptics>
    );

    fireEvent.keyDown(getSlider(), { key: "End" });

    expect(onConfirm).toHaveBeenCalledOnce();
    expect(vibrate).toHaveBeenCalledWith(success);
    expect(valueText()).toBe("Paid");

    fireEvent.keyDown(getSlider(), { key: "Home" });

    expect(valueText()).toBe("Paid");
    expect(onConfirm).toHaveBeenCalledOnce();
  });

  it("shows the loading label while loading", () => {
    render(
      <SlideToConfirm label="Slide to pay" done loading loadingLabel="Paying" />
    );

    expect(valueText()).toBe("Paying");
  });

  it("starts again when a controlled slider turns back to not done", () => {
    const { rerender } = render(<SlideToConfirm label="Slide to pay" done />);

    expect(getSlider().getAttribute("aria-valuenow")).toBe("100");

    rerender(<SlideToConfirm label="Slide to pay" done={false} />);

    expect(getSlider().getAttribute("aria-valuenow")).toBe("0");
  });

  it("moves toward the end with the left arrow key right to left", () => {
    render(
      <div dir="rtl">
        <DirectionProvider direction="rtl">
          <SlideToConfirm label="Slide to pay" />
        </DirectionProvider>
      </div>
    );

    fireEvent.keyDown(getSlider(), { key: "ArrowLeft" });

    expect(valueText()).toBe("25%");
  });

  it("does nothing when disabled", () => {
    const onConfirm = vi.fn<() => void>();
    render(
      <SlideToConfirm label="Slide to pay" disabled onConfirm={onConfirm} />
    );

    fireEvent.keyDown(getSlider(), { key: "End" });

    expect(onConfirm).not.toHaveBeenCalled();
  });
});

const hours = ["06", "07", "08", "09", "10"];

const Hours = (props: {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabledHour?: string;
}) => (
  <WheelPicker
    aria-label="Hours"
    value={props.value}
    defaultValue={props.defaultValue}
    onValueChange={(value: string) => {
      props.onValueChange?.(value);
    }}
  >
    {hours.map((hour) => (
      <WheelPickerItem
        key={hour}
        value={hour}
        disabled={hour === props.disabledHour}
      >
        {hour}
      </WheelPickerItem>
    ))}
  </WheelPicker>
);

const checked = () => screen.getByRole("radio", { checked: true });

const scrollTo = vi.fn<(options: ScrollToOptions) => void>();

const getScroller = () => {
  const scroller = screen.getByRole("radiogroup").lastElementChild;

  if (!(scroller instanceof HTMLElement)) {
    throw new TypeError("The wheel has no scroller.");
  }

  return scroller;
};

/* Scrolls the wheel to each row in turn, as a finger would, one frame at a time. */
const spin = (rows: number[]) => {
  const scroller = getScroller();
  fireEvent.pointerDown(scroller);

  for (const row of rows) {
    scroller.scrollTop = row * 44;
    fireEvent.scroll(scroller);
    advance(50);
  }
};

describe(WheelPicker, () => {
  cleanUp();

  beforeEach(() => {
    // jsdom has no layout. Each row is 44px tall, and the scroller does not scroll by itself.
    vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockImplementation(
      function height(this: HTMLElement) {
        return this.getAttribute("role") === "radio" ? 44 : 0;
      }
    );
    scrollTo.mockClear();
    Object.defineProperty(HTMLElement.prototype, "scrollTo", {
      configurable: true,
      value: scrollTo,
    });
  });

  it("is a radio group of rows", () => {
    render(<Hours defaultValue="08" />);

    expect(screen.getByRole("radiogroup", { name: "Hours" })).toBeTruthy();
    expect(screen.getAllByRole("radio")).toHaveLength(5);
    expect(checked().textContent).toBe("08");
  });

  it("moves one row with the arrow keys", async () => {
    const onValueChange = vi.fn<(value: string) => void>();
    render(<Hours defaultValue="08" onValueChange={onValueChange} />);

    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}");

    expect(checked().textContent).toBe("09");
    expect(document.activeElement).toBe(checked());

    await userEvent.keyboard("{ArrowUp}{ArrowUp}");

    expect(checked().textContent).toBe("07");
    expect(onValueChange.mock.calls.map(([value]) => value)).toStrictEqual([
      "09",
      "08",
      "07",
    ]);
  });

  it("jumps with Home, End, Page Up, and Page Down", async () => {
    const onValueChange = vi.fn<(value: string) => void>();
    render(<Hours defaultValue="08" onValueChange={onValueChange} />);

    await userEvent.tab();
    await userEvent.keyboard("{Home}");

    expect(checked().textContent).toBe("06");

    await userEvent.keyboard("{End}");

    expect(checked().textContent).toBe("10");
    expect(document.activeElement).toBe(checked());

    await userEvent.keyboard("{PageUp}{PageDown}");

    expect(onValueChange.mock.calls.map(([value]) => value)).toStrictEqual([
      "06",
      "10",
      "06",
      "10",
    ]);
  });

  it("does not tick or pick a row before people touch it", () => {
    vi.useFakeTimers();
    const vibrate = mockVibrate();
    const onValueChange = vi.fn<(value: string) => void>();
    render(
      <Haptics>
        <Hours onValueChange={onValueChange} />
      </Haptics>
    );

    advance(500);

    expect(vibrate).not.toHaveBeenCalled();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("ticks as rows pass, and picks the row it comes to rest on", () => {
    vi.useFakeTimers();
    const vibrate = mockVibrate();
    const onValueChange = vi.fn<(value: string) => void>();
    render(
      <Haptics>
        <Hours defaultValue="06" onValueChange={onValueChange} />
      </Haptics>
    );

    spin([1, 2]);

    expect(vibrate).toHaveBeenCalledWith(tick);
    expect(
      Object.hasOwn(screen.getByText("08").dataset, "centered")
    ).toBeTruthy();
    expect(onValueChange).not.toHaveBeenCalled();

    advance(200);

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("08");
    expect(checked().textContent).toBe("08");
  });

  it("glides back from a disabled row", () => {
    vi.useFakeTimers();
    const onValueChange = vi.fn<(value: string) => void>();
    render(
      <Hours
        defaultValue="06"
        disabledHour="07"
        onValueChange={onValueChange}
      />
    );

    scrollTo.mockClear();
    spin([1]);
    advance(500);

    expect(onValueChange).not.toHaveBeenCalled();
    expect(scrollTo).toHaveBeenCalledOnce();
  });

  it("follows a controlled value", () => {
    const { rerender } = render(<Hours value="06" />);

    expect(checked().textContent).toBe("06");

    rerender(<Hours value="10" />);

    expect(checked().textContent).toBe("10");
  });

  it("names a group of wheels", () => {
    render(
      <WheelPickerGroup aria-label="Time">
        <Hours defaultValue="08" />
      </WheelPickerGroup>
    );

    expect(screen.getByRole("group", { name: "Time" })).toBeTruthy();
  });
});
