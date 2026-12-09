import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import {
  Button,
  FeedbackProvider,
  Field,
  FieldError,
  FieldLabel,
  Form,
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "../src/index.ts";

const mockVibrate = () => {
  const vibrate = vi.fn<(pattern: VibratePattern) => boolean>(() => true);
  Object.defineProperty(navigator, "vibrate", {
    configurable: true,
    value: vibrate,
  });

  return vibrate;
};

const TimeZone = ({
  onSubmit,
}: {
  onSubmit?: (values: Record<string, string>) => void;
}) => (
  <Form
    onFormSubmit={(values) => {
      onSubmit?.(values);
    }}
  >
    <Field name="timeZone">
      <FieldLabel>Time zone</FieldLabel>
      <NativeSelect required defaultValue="">
        <NativeSelectOption value="" disabled>
          Pick a time zone
        </NativeSelectOption>
        <NativeSelectOptGroup label="Asia">
          <NativeSelectOption value="Asia/Jakarta">Jakarta</NativeSelectOption>
          <NativeSelectOption value="Asia/Tokyo">Tokyo</NativeSelectOption>
        </NativeSelectOptGroup>
      </NativeSelect>
      <FieldError match="valueMissing">Pick a time zone.</FieldError>
    </Field>
    <Button type="submit">Save</Button>
  </Form>
);

describe(NativeSelect, () => {
  afterEach(() => {
    cleanup();
    Reflect.deleteProperty(navigator, "vibrate");
  });

  it("is a native select named by the field label, with groups", () => {
    render(<TimeZone />);

    const select = screen.getByRole("combobox", { name: "Time zone" });

    expect(select.tagName).toBe("SELECT");
    expect(select).toHaveProperty("name", "timeZone");
    expect(screen.getByRole("group", { name: "Asia" })).toBeTruthy();
  });

  it("shows the field error when nothing is picked, then submits the value", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn<(values: Record<string, string>) => void>();
    render(<TimeZone onSubmit={onSubmit} />);

    await user.click(screen.getByRole("button", { name: "Save" }));

    const select = screen.getByRole("combobox", { name: "Time zone" });

    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByText("Pick a time zone.")).toBeTruthy();
    expect(select.getAttribute("aria-invalid")).toBe("true");

    await user.selectOptions(select, "Asia/Tokyo");
    await user.click(screen.getByRole("button", { name: "Save" }));

    expect(onSubmit).toHaveBeenCalledWith({ timeZone: "Asia/Tokyo" });
  });

  it("plays a pop when the value changes, and calls onChange", () => {
    const vibrate = mockVibrate();
    const onChange = vi.fn<() => void>();
    render(
      <FeedbackProvider haptics>
        <NativeSelect aria-label="Goal" defaultValue="5" onChange={onChange}>
          <NativeSelectOption value="5">5 minutes</NativeSelectOption>
          <NativeSelectOption value="10">10 minutes</NativeSelectOption>
        </NativeSelect>
      </FeedbackProvider>
    );

    fireEvent.change(screen.getByRole("combobox", { name: "Goal" }), {
      target: { value: "10" },
    });

    expect(onChange).toHaveBeenCalledOnce();
    expect(vibrate).toHaveBeenCalledWith(10);
  });

  it("disables the select", () => {
    render(
      <NativeSelect aria-label="Goal" disabled>
        <NativeSelectOption value="5">5 minutes</NativeSelectOption>
      </NativeSelect>
    );

    expect(screen.getByRole("combobox", { name: "Goal" })).toHaveProperty(
      "disabled",
      true
    );
  });
});
