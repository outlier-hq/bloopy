import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { useState } from "react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import {
  Calendar,
  DatePicker,
  DirectionProvider,
  FeedbackProvider,
  Field,
  FieldLabel,
} from "../src/index.ts";

// A fixed today, so the tests do not depend on the date they run.
const today = new Date(2026, 11, 9);

const mockVibrate = () => {
  const vibrate = vi.fn<(pattern: VibratePattern) => boolean>(() => true);
  Object.defineProperty(navigator, "vibrate", {
    configurable: true,
    value: vibrate,
  });

  return vibrate;
};

const stubPhone = (matches: boolean) => {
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

const removeVibrate = () => {
  Reflect.deleteProperty(navigator, "vibrate");
};

const day = (name: RegExp) => screen.getByRole("button", { name });

const Rtl = ({ children }: { children: ReactNode }) => (
  <div dir="rtl">
    <DirectionProvider direction="rtl">{children}</DirectionProvider>
  </div>
);

/* A calendar that opens with December 14 selected. */
const PickerWithValue = () => {
  const [selected, setSelected] = useState<Date | undefined>(
    new Date(2026, 11, 14)
  );

  return (
    <Calendar
      mode="single"
      today={today}
      defaultMonth={today}
      selected={selected}
      onSelect={setSelected}
    />
  );
};

describe("calendar", () => {
  afterEach(() => {
    cleanup();
    removeVibrate();
  });

  it("shows the month as a grid of days, with today marked", () => {
    render(<Calendar mode="single" today={today} defaultMonth={today} />);

    expect(screen.getByRole("grid", { name: "December 2026" })).toBeTruthy();
    expect(day(/^Today, Wednesday, December 9, 2026/u)).toBeTruthy();
    expect(
      screen.getByRole("button", { name: "Go to the Next Month" })
    ).toBeTruthy();
  });

  it("moves focus between days with the arrow keys", async () => {
    render(<Calendar mode="single" today={today} defaultMonth={today} />);

    day(/December 9,/u).focus();
    await userEvent.keyboard("{ArrowRight}");

    expect(document.activeElement).toBe(day(/December 10,/u));

    await userEvent.keyboard("{ArrowDown}");

    expect(document.activeElement).toBe(day(/December 17,/u));
  });

  it("picks a day, marks it selected, and plays the pop cue", async () => {
    const vibrate = mockVibrate();
    const onSelect = vi.fn<(date: Date | undefined) => void>();

    const Picker = () => {
      const [selected, setSelected] = useState<Date>();

      return (
        <Calendar
          mode="single"
          today={today}
          defaultMonth={today}
          selected={selected}
          onSelect={(date) => {
            setSelected(date);
            onSelect(date);
          }}
        />
      );
    };

    render(
      <FeedbackProvider haptics>
        <Picker />
      </FeedbackProvider>
    );

    await userEvent.click(day(/December 14,/u));

    expect(onSelect).toHaveBeenCalledWith(new Date(2026, 11, 14));
    expect(vibrate).toHaveBeenCalledWith(10);
    expect(
      screen.getByRole("gridcell", { name: "14" }).getAttribute("aria-selected")
    ).toBe("true");
  });

  it("pops a day when someone picks it, not when the calendar opens with a value", async () => {
    render(<PickerWithValue />);

    // The day from the first value is selected, and still.
    expect(day(/December 14,/u).className).toContain("bg-primary");
    expect(day(/December 14,/u).className).not.toContain("animate-pop-in");

    await userEvent.click(day(/December 20,/u));

    expect(day(/December 20,/u).className).toContain("animate-pop-in");
    expect(day(/December 14,/u).className).not.toContain("animate-pop-in");
  });

  it("moves to the next day with the left arrow key, right to left", async () => {
    render(
      <Rtl>
        <Calendar mode="single" today={today} defaultMonth={today} />
      </Rtl>
    );

    expect(screen.getByRole("grid").closest("[dir]")?.getAttribute("dir")).toBe(
      "rtl"
    );

    day(/December 9,/u).focus();
    await userEvent.keyboard("{ArrowLeft}");

    expect(document.activeElement).toBe(day(/December 10,/u));
  });
});

const Controlled = () => {
  const [value, setValue] = useState<Date | null>(new Date(2027, 1, 3));

  return (
    <DatePicker
      sheet={false}
      locale="en-US"
      formatOptions={{ day: "numeric", month: "long" }}
      value={value}
      onValueChange={setValue}
    />
  );
};

describe("date picker", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    removeVibrate();
  });

  it("opens a calendar in a popover, picks a day with the keyboard, and closes", async () => {
    const vibrate = mockVibrate();
    const onValueChange = vi.fn<(value: Date) => void>();

    render(
      <FeedbackProvider haptics>
        <DatePicker
          sheet={false}
          locale="en-US"
          onValueChange={onValueChange}
          calendarProps={{ today }}
        />
      </FeedbackProvider>
    );

    const trigger = screen.getByRole("button", { name: /Pick a date/u });
    await userEvent.click(trigger);

    const popup = await screen.findByRole("dialog", { name: "Pick a date" });

    expect(screen.getByRole("grid", { name: "December 2026" })).toBeTruthy();

    await waitFor(() => {
      expect(document.activeElement).toBe(day(/December 9,/u));
    });

    await userEvent.keyboard("{ArrowRight}{Enter}");

    expect(onValueChange).toHaveBeenCalledWith(new Date(2026, 11, 10));
    expect(vibrate).toHaveBeenCalledWith(10);

    await waitFor(() => {
      expect(popup.isConnected).toBeFalsy();
    });

    expect(trigger.textContent).toContain("Dec 10, 2026");
  });

  it("does not play a cue when cue is false", async () => {
    const vibrate = mockVibrate();

    render(
      <FeedbackProvider haptics>
        <DatePicker
          sheet={false}
          cue={false}
          defaultOpen
          calendarProps={{ today }}
        />
      </FeedbackProvider>
    );

    await screen.findByRole("dialog");
    await userEvent.click(day(/December 12,/u));

    expect(vibrate).not.toHaveBeenCalled();
  });

  it("follows a controlled value and opens on its month", async () => {
    render(<Controlled />);

    const trigger = screen.getByRole("button", { name: /February 3/u });
    await userEvent.click(trigger);

    await expect(
      screen.findByRole("grid", { name: "February 2027" })
    ).resolves.toBeTruthy();

    await userEvent.click(day(/February 20,/u));

    await waitFor(() => {
      expect(trigger.textContent).toContain("February 20");
    });
  });

  it("slides up a sheet with a title", async () => {
    render(<DatePicker sheet title="Start date" calendarProps={{ today }} />);

    await userEvent.click(screen.getByRole("button", { name: /Pick a date/u }));

    const sheet = await screen.findByRole("dialog", { name: "Start date" });

    expect(sheet.querySelector('[role="grid"]')).toBeTruthy();

    await userEvent.click(day(/December 24,/u));

    await waitFor(() => {
      expect(screen.queryByRole("dialog")).toBeNull();
    });

    expect(
      screen.getByRole("button", { name: /Pick a date|Dec/u }).textContent
    ).toContain("24");
  });

  it("is a sheet on a phone and a popover elsewhere", async () => {
    stubPhone(true);
    const { unmount } = render(<DatePicker title="Birthday" />);

    await userEvent.click(screen.getByRole("button", { name: /Pick a date/u }));

    const sheet = await screen.findByRole("dialog", { name: "Birthday" });

    expect(sheet.textContent).toContain("Birthday");

    unmount();
    stubPhone(false);
    render(<DatePicker title="Birthday" />);

    await userEvent.click(screen.getByRole("button", { name: /Pick a date/u }));

    const popover = await screen.findByRole("dialog", { name: "Birthday" });

    // The popover takes its name from aria-label, so it shows no title.
    expect(popover.textContent).not.toContain("Birthday");
  });

  it("takes its name from a FieldLabel and reads the date", () => {
    render(
      <Field>
        <FieldLabel nativeLabel={false} render={<div />}>
          Start date
        </FieldLabel>
        <DatePicker
          locale="en-US"
          sheet={false}
          defaultValue={new Date(2026, 11, 9)}
        />
      </Field>
    );

    expect(
      screen.getByRole("button", { name: "Start date Dec 9, 2026" })
    ).toBeTruthy();
  });

  it("submits the date with a form", () => {
    const { container } = render(
      <form>
        <DatePicker
          name="start"
          sheet={false}
          defaultValue={new Date(2026, 0, 5)}
        />
      </form>
    );

    const form = container.querySelector("form");

    expect(form && new FormData(form).get("start")).toBe("2026-01-05");
  });

  it("does not open when disabled", async () => {
    render(<DatePicker sheet={false} disabled />);

    const trigger = screen.getByRole("button", { name: /Pick a date/u });

    expect(trigger.hasAttribute("disabled")).toBeTruthy();

    await userEvent.click(trigger);

    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
