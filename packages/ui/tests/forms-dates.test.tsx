import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { useState } from "react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";

import {
  Button,
  DateField,
  DatePicker,
  Field,
  FieldCount,
  FieldError,
  FieldLabel,
  Form,
  Input,
  Textarea,
  TimePicker,
} from "../src/index.ts";
import type { DatePickerRange } from "../src/index.ts";

/* jsdom has no matchMedia. A desktop screen, so pickers open in a popover. */
const stubDesktop = () => {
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
      matches: query.includes("min-width"),
      removeEventListener: vi.fn<MediaQueryList["removeEventListener"]>(),
    }))
  );

  // jsdom has no layout, so the wheels cannot scroll.
  Object.defineProperty(HTMLElement.prototype, "scrollTo", {
    configurable: true,
    value: vi.fn<(options: ScrollToOptions) => void>(),
  });
};

const tearDown = () => {
  cleanup();
  vi.unstubAllGlobals();
};

describe(FieldCount, () => {
  afterEach(tearDown);

  it("counts the text against the maxLength and tells screen readers the limit", async () => {
    render(
      <Field>
        <FieldLabel>Bio</FieldLabel>
        <Input maxLength={20} />
        <FieldCount />
      </Field>
    );

    await userEvent.type(screen.getByRole("textbox"), "Hello");

    expect(screen.getByText("5/20")).toBeTruthy();
    expect(
      screen.getByRole("textbox", {
        description: "You can enter up to 20 characters.",
      })
    ).toBeTruthy();
  });

  it("turns the warning tone near the limit and the destructive tone past it", async () => {
    render(
      <Field>
        <FieldLabel>Note</FieldLabel>
        <Textarea defaultValue="1234567" />
        <FieldCount max={10} data-testid="count" />
      </Field>
    );

    const count = screen.getByTestId("count");

    expect(count.dataset.tone).toBe("neutral");

    await userEvent.type(screen.getByRole("textbox"), "8");

    expect(count.dataset.tone).toBe("warning");

    await userEvent.type(screen.getByRole("textbox"), "9012");

    expect(count.dataset.tone).toBe("destructive");
    expect(screen.getByText("12/10")).toBeTruthy();
  });

  it("speaks only near the limit, after typing pauses", async () => {
    render(
      <Field>
        <FieldLabel>Username</FieldLabel>
        <Input maxLength={10} />
        <FieldCount />
      </Field>
    );

    await userEvent.type(screen.getByRole("textbox"), "abc");

    expect(screen.queryByText("7 characters left")).toBeNull();

    await userEvent.type(screen.getByRole("textbox"), "defgh");

    await waitFor(
      () => {
        expect(screen.getByText("2 characters left")).toBeTruthy();
      },
      { timeout: 2000 }
    );
  });
});

describe(TimePicker, () => {
  beforeEach(stubDesktop);
  afterEach(tearDown);

  it("shows hour, minute, and AM and PM wheels on a 12-hour clock", () => {
    render(
      <TimePicker locale="en-US" minuteStep={15} sheet={false} defaultOpen />
    );

    expect(screen.getByRole("radiogroup", { name: "Hours" })).toBeTruthy();
    expect(
      screen.getAllByRole("radio").filter((radio) => radio.textContent === "45")
    ).toHaveLength(1);
    expect(screen.getByRole("radio", { name: "PM" })).toBeTruthy();
  });

  it("shows no AM and PM wheel on a 24-hour clock", () => {
    render(<TimePicker locale="de" sheet={false} defaultOpen />);

    expect(
      within(screen.getByRole("radiogroup", { name: "Hours" })).getAllByRole(
        "radio"
      )
    ).toHaveLength(24);
    expect(screen.queryByRole("radiogroup", { name: "AM or PM" })).toBeNull();
  });

  it("formats the time on the trigger and submits it as HH:mm", () => {
    const { container } = render(
      <Field>
        <FieldLabel asChild nativeLabel={false}>
          <div>Reminder</div>
        </FieldLabel>
        <TimePicker locale="en-US" defaultValue="19:30" name="reminder" />
      </Field>
    );

    expect(
      screen.getByRole("button", { name: /^Reminder 7:30\sPM$/u })
    ).toBeTruthy();
    expect(
      container.querySelector<HTMLInputElement>('input[name="reminder"]')?.value
    ).toBe("19:30");
  });

  it("keeps its wheels out of the app's field", () => {
    render(
      <Field>
        <FieldLabel asChild nativeLabel={false}>
          <div>Reminder</div>
        </FieldLabel>
        <TimePicker locale="en-US" sheet={false} defaultOpen />
      </Field>
    );

    expect(
      screen.getByRole("radio", { checked: true, name: "9" })
    ).toBeTruthy();
    expect(screen.queryByRole("radio", { name: "Reminder" })).toBeNull();
  });

  it("changes the time with the arrow keys", async () => {
    const onValueChange = vi.fn<(value: string) => void>();

    render(
      <TimePicker
        locale="en-US"
        defaultValue="11:30"
        sheet={false}
        defaultOpen
        onValueChange={onValueChange}
      />
    );

    screen.getByRole("radio", { checked: true, name: "11" }).focus();
    await userEvent.keyboard("{ArrowUp}");

    expect(onValueChange).toHaveBeenLastCalledWith("10:30");

    await userEvent.click(screen.getByRole("radio", { name: "PM" }));

    expect(onValueChange).toHaveBeenLastCalledWith("22:30");
  });
});

const Birthday = ({
  locale = "en-GB",
  onValueChange,
}: {
  locale?: string;
  onValueChange?: (value: string) => void;
}) => (
  <Field name="birthday">
    <FieldLabel>Date of birth</FieldLabel>
    <DateField
      locale={locale}
      autoComplete="bday"
      min="1900-01-01"
      required
      onValueChange={onValueChange}
    />
    <FieldError />
  </Field>
);

describe(DateField, () => {
  afterEach(tearDown);

  it("orders the boxes as the language does", () => {
    render(<Birthday locale="en-US" />);

    const boxes = screen.getAllByRole("textbox");

    expect(screen.getByRole("group", { name: "Date of birth" })).toBeTruthy();
    expect(boxes.map((box) => box.getAttribute("autocomplete"))).toStrictEqual([
      "bday-month",
      "bday-day",
      "bday-year",
    ]);
  });

  it("moves on when a box is full and back with Backspace", async () => {
    const onValueChange = vi.fn<(value: string) => void>();
    render(<Birthday onValueChange={onValueChange} />);

    await userEvent.click(screen.getByRole("textbox", { name: "Day" }));
    await userEvent.keyboard("9");

    expect(document.activeElement).toBe(
      screen.getByRole("textbox", { name: "Month" })
    );

    await userEvent.keyboard("031990");

    expect(onValueChange).toHaveBeenLastCalledWith("1990-03-09");

    await userEvent.clear(screen.getByRole("textbox", { name: "Month" }));
    await userEvent.keyboard("{Backspace}");

    expect(document.activeElement).toBe(
      screen.getByRole("textbox", { name: "Day" })
    );
  });

  it("fills every box from a pasted date", async () => {
    const onValueChange = vi.fn<(value: string) => void>();
    render(<Birthday onValueChange={onValueChange} />);

    await userEvent.click(screen.getByRole("textbox", { name: "Day" }));
    await userEvent.paste("1990-03-09");

    expect(onValueChange).toHaveBeenLastCalledWith("1990-03-09");
  });

  it("blocks a submit until the date is real, then submits it as ISO", async () => {
    const onFormSubmit = vi.fn<(values: Record<string, string>) => void>();

    render(
      <Form onFormSubmit={onFormSubmit}>
        <Birthday />
        <Button type="submit">Save</Button>
      </Form>
    );

    const day = screen.getByRole("textbox", { name: "Day" });
    await userEvent.type(day, "30");
    await userEvent.type(screen.getByRole("textbox", { name: "Month" }), "02");
    await userEvent.type(screen.getByRole("textbox", { name: "Year" }), "2000");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    expect(screen.getByText("Enter a real date.")).toBeTruthy();
    expect(onFormSubmit).not.toHaveBeenCalled();

    await userEvent.clear(day);
    await userEvent.type(day, "29");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    expect(onFormSubmit).toHaveBeenCalledWith(
      { birthday: "2000-02-29" },
      expect.anything()
    );
  });

  it("says when a date is before min", async () => {
    render(
      <Form>
        <Birthday />
        <Button type="submit">Save</Button>
      </Form>
    );

    await userEvent.click(screen.getByRole("textbox", { name: "Day" }));
    await userEvent.paste("01/01/1899");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    expect(
      screen.getByText("Enter a date on or after 1 Jan 1900.")
    ).toBeTruthy();
  });
});

const lastWeek: DatePickerRange = {
  from: new Date(2026, 11, 3),
  to: new Date(2026, 11, 9),
};

describe("date picker with a range", () => {
  beforeEach(stubDesktop);
  afterEach(tearDown);

  it("shows the range on the trigger in the reader's format", () => {
    render(
      <DatePicker
        mode="range"
        locale="en-US"
        sheet={false}
        defaultValue={lastWeek}
      />
    );

    expect(screen.getByRole("button").textContent).toMatch(
      /^Dec 3\s–\s9, 2026$/u
    );
  });

  it("picks a first and a last day, in either order, then closes", async () => {
    const onValueChange = vi.fn<(value: DatePickerRange) => void>();

    const Picker = () => {
      const [open, setOpen] = useState(true);

      return (
        <DatePicker
          mode="range"
          sheet={false}
          open={open}
          onOpenChange={setOpen}
          calendarProps={{ today: new Date(2026, 11, 9) }}
          onValueChange={onValueChange}
        />
      );
    };

    render(<Picker />);

    expect(screen.getAllByRole("grid")).toHaveLength(2);

    fireEvent.click(screen.getByRole("button", { name: /December 14, 2026/u }));

    expect(screen.getByText("Now pick the last day")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /December 10, 2026/u }));

    expect(onValueChange).toHaveBeenCalledWith({
      from: new Date(2026, 11, 10),
      to: new Date(2026, 11, 14),
    });
    await waitFor(() => {
      expect(screen.queryByRole("grid")).toBeNull();
    });
  });

  it("picks a preset with one press", async () => {
    const onValueChange = vi.fn<(value: DatePickerRange) => void>();

    render(
      <DatePicker
        mode="range"
        sheet={false}
        defaultOpen
        presets={[{ label: "Last 7 days", value: lastWeek }]}
        onValueChange={onValueChange}
      />
    );

    await userEvent.click(screen.getByRole("button", { name: "Last 7 days" }));

    expect(onValueChange).toHaveBeenCalledWith(lastWeek);
  });
});
