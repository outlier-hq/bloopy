import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompleteStatus,
  FeedbackProvider,
  Field,
  FieldLabel,
} from "../src/index.ts";

const cities = ["Bandung", "Bangkok", "Barcelona", "Berlin", "Tokyo"];

const mockVibrate = () => {
  const vibrate = vi.fn<(pattern: VibratePattern) => boolean>(() => true);
  Object.defineProperty(navigator, "vibrate", {
    configurable: true,
    value: vibrate,
  });

  return vibrate;
};

const CityPicker = ({
  onValueChange,
}: {
  onValueChange?: (value: string) => void;
}) => (
  <Field>
    <FieldLabel>City</FieldLabel>
    <Autocomplete
      items={cities}
      onValueChange={(value) => {
        onValueChange?.(value);
      }}
    >
      <AutocompleteInput placeholder="Start typing" />
      <AutocompleteContent>
        <AutocompleteEmpty>No city matches.</AutocompleteEmpty>
        <AutocompleteList>
          {(city: string) => (
            <AutocompleteItem key={city} value={city}>
              {city}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  </Field>
);

describe(Autocomplete, () => {
  afterEach(() => {
    cleanup();
    Reflect.deleteProperty(navigator, "vibrate");
  });

  it("is a combobox input named by the field label, with no chevron by default", () => {
    render(<CityPicker />);

    const input = screen.getByRole("combobox", { name: "City" });

    expect(input.tagName).toBe("INPUT");
    expect(screen.queryByRole("button", { name: "City" })).toBeNull();
  });

  it("suggests matches as people type", async () => {
    const user = userEvent.setup();
    render(<CityPicker />);

    const input = screen.getByRole("combobox", { name: "City" });
    await user.type(input, "ban");

    await expect(
      screen.findByRole("option", { name: "Bandung" })
    ).resolves.toBeTruthy();
    expect(screen.getByRole("option", { name: "Bangkok" })).toBeTruthy();
    expect(screen.queryByRole("option", { name: "Tokyo" })).toBeNull();
  });

  it("keeps text that matches no suggestion", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn<(value: string) => void>();
    render(<CityPicker onValueChange={onValueChange} />);

    const input = screen.getByRole("combobox", { name: "City" });
    await user.type(input, "banyuwangi");

    expect(input).toHaveProperty("value", "banyuwangi");
    expect(screen.getByText("No city matches.")).toBeTruthy();
    expect(onValueChange).toHaveBeenLastCalledWith("banyuwangi");
  });

  it("fills the input with a picked suggestion and plays a pop only then", async () => {
    const user = userEvent.setup();
    const vibrate = mockVibrate();
    render(
      <FeedbackProvider haptics>
        <CityPicker />
      </FeedbackProvider>
    );

    const input = screen.getByRole("combobox", { name: "City" });
    await user.type(input, "tok");

    expect(vibrate).not.toHaveBeenCalled();

    await user.keyboard("{ArrowDown}{Enter}");

    expect(input).toHaveProperty("value", "Tokyo");
    expect(vibrate).toHaveBeenCalledOnce();
  });

  it("shows a chevron button with `showTrigger`", () => {
    render(
      <Autocomplete items={cities}>
        <AutocompleteInput aria-label="City" showTrigger />
      </Autocomplete>
    );

    expect(
      screen.getByRole("button", { name: "Show suggestions" })
    ).toBeTruthy();
  });

  it("announces a status, such as a search that is loading", async () => {
    const user = userEvent.setup();
    render(
      <Autocomplete items={[]} filter={null}>
        <AutocompleteInput aria-label="Friend" />
        <AutocompleteContent>
          <AutocompleteStatus>Searching…</AutocompleteStatus>
          <AutocompleteList />
        </AutocompleteContent>
      </Autocomplete>
    );

    await user.type(screen.getByRole("combobox", { name: "Friend" }), "a");

    const status = await screen.findByText("Searching…");

    expect(status.getAttribute("aria-live")).toBe("polite");
  });
});
