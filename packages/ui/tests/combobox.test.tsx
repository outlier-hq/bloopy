import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  FeedbackProvider,
  Field,
  FieldLabel,
} from "../src/index.ts";

const countries = ["Canada", "Chile", "France", "Japan", "Kenya"];

/* The chip that holds a country, found from its remove button. */
const chipOf = (country: string) =>
  screen.getByRole("button", { name: `Remove ${country}` }).parentElement;

/* Whether the chip pops: only a chip someone added gets `data-added`. */
const popped = (element: HTMLElement | null) =>
  element?.dataset.added !== undefined;

const mockVibrate = () => {
  const vibrate = vi.fn<(pattern: VibratePattern) => boolean>(() => true);
  Object.defineProperty(navigator, "vibrate", {
    configurable: true,
    value: vibrate,
  });

  return vibrate;
};

interface CountryPickerProps {
  onValueChange?: (value: string | null) => void;
  defaultValue?: string;
}

const CountryPicker = ({ onValueChange, defaultValue }: CountryPickerProps) => (
  <Field>
    <FieldLabel>Country</FieldLabel>
    <Combobox
      items={countries}
      defaultValue={defaultValue}
      onValueChange={(value) => {
        onValueChange?.(value);
      }}
    >
      <ComboboxInput placeholder="Search" />
      <ComboboxContent>
        <ComboboxEmpty>No country matches that.</ComboboxEmpty>
        <ComboboxList>
          {(country: string) => (
            <ComboboxItem key={country} value={country}>
              {country}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  </Field>
);

describe("combobox", () => {
  afterEach(() => {
    cleanup();
    Reflect.deleteProperty(navigator, "vibrate");
  });

  it("names the input and the chevron from the field label", () => {
    render(<CountryPicker defaultValue="Japan" />);

    const input = screen.getByRole("combobox", { name: "Country" });

    expect(input.tagName).toBe("INPUT");
    expect(input).toHaveProperty("value", "Japan");
    expect(screen.getByRole("button", { name: "Country" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Clear" })).toBeTruthy();
  });

  it("names its buttons outside a field", () => {
    render(
      <Combobox items={countries} defaultValue="Chile">
        <ComboboxInput aria-label="Country" clearLabel="Remove country" />
      </Combobox>
    );

    expect(screen.getByRole("button", { name: "Show options" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Remove country" })).toBeTruthy();
  });

  it("filters the options as people type", async () => {
    render(<CountryPicker />);

    await userEvent.type(
      screen.getByRole("combobox", { name: "Country" }),
      "ch"
    );

    const options = await screen.findAllByRole("option");

    expect(options.map((option) => option.textContent)).toStrictEqual([
      "Chile",
    ]);
  });

  it("picks an option with the keyboard and plays the pop cue", async () => {
    const vibrate = mockVibrate();
    const onValueChange = vi.fn<(value: string | null) => void>();
    render(
      <FeedbackProvider haptics>
        <CountryPicker onValueChange={onValueChange} />
      </FeedbackProvider>
    );

    const input = screen.getByRole("combobox", { name: "Country" });
    await userEvent.type(input, "a");
    await screen.findByRole("option", { name: "Canada" });
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{Enter}");

    expect(onValueChange).toHaveBeenCalledWith("France");
    expect(vibrate).toHaveBeenCalledOnce();
    expect(input).toHaveProperty("value", "France");
  });

  it("shows a friendly message when nothing matches", async () => {
    render(<CountryPicker />);

    await userEvent.type(
      screen.getByRole("combobox", { name: "Country" }),
      "zzz"
    );

    expect(screen.queryAllByRole("option")).toHaveLength(0);

    const status = await screen.findByRole("status");

    expect(status.textContent).toBe("No country matches that.");
  });

  it("clears the value with the clear button", async () => {
    const onValueChange = vi.fn<(value: string | null) => void>();
    render(
      <CountryPicker defaultValue="Kenya" onValueChange={onValueChange} />
    );

    await userEvent.click(screen.getByRole("button", { name: "Clear" }));

    expect(onValueChange).toHaveBeenCalledWith(null);
    expect(screen.getByRole("combobox", { name: "Country" })).toHaveProperty(
      "value",
      ""
    );
  });

  it("picks several options as chips and removes one", async () => {
    const onValueChange = vi.fn<(value: string[]) => void>();
    render(
      <Combobox
        items={countries}
        multiple
        defaultValue={["Chile"]}
        onValueChange={(value) => {
          onValueChange(value);
        }}
      >
        <ComboboxChips>
          <ComboboxValue>
            {(value: string[]) =>
              value.map((country) => (
                <ComboboxChip key={country}>{country}</ComboboxChip>
              ))
            }
          </ComboboxValue>
          <ComboboxChipsInput aria-label="Countries" />
        </ComboboxChips>
        <ComboboxContent>
          <ComboboxList>
            {(country: string) => (
              <ComboboxItem key={country} value={country}>
                {country}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    );

    await userEvent.type(
      screen.getByRole("combobox", { name: "Countries" }),
      "jap"
    );
    await userEvent.click(await screen.findByRole("option", { name: "Japan" }));

    expect(onValueChange).toHaveBeenLastCalledWith(["Chile", "Japan"]);
    // The chip someone added pops. The chip from the first value stayed still.
    expect([chipOf("Chile"), chipOf("Japan")].map(popped)).toStrictEqual([
      false,
      true,
    ]);

    await userEvent.click(screen.getByRole("button", { name: "Remove Chile" }));

    expect(onValueChange).toHaveBeenLastCalledWith(["Japan"]);
    expect(screen.queryByRole("button", { name: "Remove Chile" })).toBeNull();
  });
});
