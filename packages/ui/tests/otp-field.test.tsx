import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import {
  Field,
  FieldLabel,
  OtpField,
  OtpFieldSeparator,
  OtpFieldSlot,
} from "../src/index.ts";

describe(OtpField, () => {
  afterEach(() => {
    cleanup();
  });

  it("renders one named slot for each character, and the first asks for a one-time code", () => {
    render(
      <Field>
        <FieldLabel>Sign-in code</FieldLabel>
        <OtpField length={6} />
      </Field>
    );

    const slots = screen.getAllByRole("textbox");

    expect(slots).toHaveLength(6);
    expect(screen.getByRole("textbox", { name: "Sign-in code" })).toBe(
      slots[0]
    );
    expect(screen.getByRole("textbox", { name: "Character 2 of 6" })).toBe(
      slots[1]
    );
    expect(slots[0]?.getAttribute("autocomplete")).toBe("one-time-code");
    expect(slots[0]?.getAttribute("inputmode")).toBe("numeric");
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
    expect(document.activeElement).toBe(
      screen.getByRole("textbox", { name: "Character 4 of 4" })
    );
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
      screen
        .getAllByRole<HTMLInputElement>("textbox")
        .map((slot) => slot.value)
        .join("")
    ).toBe("482913");
  });

  it("marks every slot invalid when its field is invalid", () => {
    render(
      <Field invalid>
        <FieldLabel>Sign-in code</FieldLabel>
        <OtpField length={4} defaultValue="1111" />
      </Field>
    );

    for (const slot of screen.getAllByRole("textbox")) {
      expect(slot.getAttribute("aria-invalid")).toBe("true");
    }
  });

  it("composes slots and a separator, and keeps a custom slot name", () => {
    render(
      <Field>
        <FieldLabel>Invite code</FieldLabel>
        <OtpField length={4} validationType="alphanumeric">
          <OtpFieldSlot />
          <OtpFieldSlot aria-label="Zeichen 2 von 4" />
          <OtpFieldSeparator />
          <OtpFieldSlot />
          <OtpFieldSlot />
        </OtpField>
      </Field>
    );

    expect(screen.getByRole("separator")).toBeTruthy();
    expect(
      screen.getByRole("textbox", { name: "Zeichen 2 von 4" })
    ).toBeTruthy();
    expect(
      screen.getByRole("textbox", { name: "Character 3 of 4" })
    ).toBeTruthy();
  });

  it("ignores letters in a numeric code", () => {
    render(
      <Field>
        <FieldLabel>Sign-in code</FieldLabel>
        <OtpField length={4} />
      </Field>
    );

    const first = screen.getByRole<HTMLInputElement>("textbox", {
      name: "Sign-in code",
    });

    fireEvent.change(first, { target: { value: "a" } });

    expect(first.value).toBe("");
  });
});
