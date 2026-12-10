import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, beforeAll, describe, expect, it, vi } from "vite-plus/test";

import {
  Field,
  FieldLabel,
  OtpField,
  OtpFieldSeparator,
  OtpFieldSlot,
} from "../src/index.ts";

describe(OtpField, () => {
  beforeAll(() => {
    // input-otp looks for a password manager badge at a point. jsdom has no layout.
    document.elementFromPoint = () => null;
  });

  afterEach(() => {
    cleanup();
  });

  it("is one text box named by the field label, with a slot for each character", () => {
    const { container } = render(
      <Field>
        <FieldLabel>Sign-in code</FieldLabel>
        <OtpField length={6} />
      </Field>
    );

    const input = screen.getByRole("textbox", { name: "Sign-in code" });

    expect(screen.getAllByRole("textbox")).toHaveLength(1);
    expect(input.getAttribute("maxlength")).toBe("6");
    expect(input.getAttribute("autocomplete")).toBe("one-time-code");
    expect(input.getAttribute("inputmode")).toBe("numeric");
    expect(container.querySelectorAll("[aria-hidden='true']")).toHaveLength(6);
  });

  it("moves to the next slot as people type and reports the full code", async () => {
    const onValueComplete = vi.fn<(value: string) => void>();
    render(
      <Field>
        <FieldLabel>Sign-in code</FieldLabel>
        <OtpField
          length={4}
          onValueComplete={(value) => {
            onValueComplete(value);
          }}
        />
      </Field>
    );

    await userEvent.click(
      screen.getByRole("textbox", { name: "Sign-in code" })
    );
    await userEvent.keyboard("1234");

    expect(onValueComplete).toHaveBeenCalledWith("1234");
    expect(
      screen.getByRole<HTMLInputElement>("textbox", { name: "Sign-in code" })
        .value
    ).toBe("1234");
  });

  it("fills every slot from a paste", async () => {
    const onValueChange = vi.fn<(value: string) => void>();
    render(
      <Field>
        <FieldLabel>Sign-in code</FieldLabel>
        <OtpField
          length={6}
          onValueChange={(value) => {
            onValueChange(value);
          }}
        />
      </Field>
    );

    await userEvent.click(
      screen.getByRole("textbox", { name: "Sign-in code" })
    );
    await userEvent.paste("482913");

    expect(onValueChange).toHaveBeenLastCalledWith("482913");
    expect(
      screen.getByRole<HTMLInputElement>("textbox", { name: "Sign-in code" })
        .value
    ).toBe("482913");
  });

  it("marks the text box invalid when its field is invalid", () => {
    render(
      <Field invalid>
        <FieldLabel>Sign-in code</FieldLabel>
        <OtpField length={4} defaultValue="1111" />
      </Field>
    );

    expect(
      screen
        .getByRole("textbox", { name: "Sign-in code" })
        .getAttribute("aria-invalid")
    ).toBe("true");
  });

  it("composes slots and a separator, and shows each character in its slot", () => {
    const { container } = render(
      <Field>
        <FieldLabel>Invite code</FieldLabel>
        <OtpField length={4} validationType="alphanumeric" defaultValue="ab12">
          <OtpFieldSlot index={0} />
          <OtpFieldSlot index={1} />
          <OtpFieldSeparator data-testid="separator" />
          <OtpFieldSlot index={2} />
          <OtpFieldSlot index={3} />
        </OtpField>
      </Field>
    );

    expect(screen.getByTestId("separator")).toBeTruthy();
    expect(
      [...container.querySelectorAll("[aria-hidden='true'][data-filled]")].map(
        (slot) => slot.textContent
      )
    ).toStrictEqual(["a", "b", "1", "2"]);
  });

  it("ignores letters in a numeric code", () => {
    render(
      <Field>
        <FieldLabel>Sign-in code</FieldLabel>
        <OtpField length={4} />
      </Field>
    );

    const input = screen.getByRole<HTMLInputElement>("textbox", {
      name: "Sign-in code",
    });

    fireEvent.change(input, { target: { value: "a" } });

    expect(input.value).toBe("");
  });
});
