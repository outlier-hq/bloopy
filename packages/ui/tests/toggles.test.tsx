import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import {
  Chip,
  ChipGroup,
  FeedbackProvider,
  ToggleButton,
} from "../src/index.ts";

const mockVibrate = () => {
  const vibrate = vi.fn<(pattern: VibratePattern) => boolean>(() => true);
  Object.defineProperty(navigator, "vibrate", {
    configurable: true,
    value: vibrate,
  });

  return vibrate;
};

const Topics = ({
  onValueChange,
}: {
  onValueChange?: (value: string[]) => void;
}) => (
  <ChipGroup
    aria-label="Topics"
    defaultValue={["music"]}
    onValueChange={(value) => {
      onValueChange?.(value);
    }}
  >
    <Chip value="music">Music</Chip>
    <Chip value="travel">Travel</Chip>
    <Chip value="food">Food</Chip>
  </ChipGroup>
);

describe("Chip and ChipGroup", () => {
  afterEach(() => {
    cleanup();
    Reflect.deleteProperty(navigator, "vibrate");
  });

  it("picks many chips at once and plays the toggle cue", async () => {
    const vibrate = mockVibrate();
    const onValueChange = vi.fn<(value: string[]) => void>();
    render(
      <FeedbackProvider haptics>
        <Topics onValueChange={onValueChange} />
      </FeedbackProvider>
    );

    await userEvent.click(screen.getByRole("button", { name: "Travel" }));

    expect(screen.getByRole("group", { name: "Topics" })).toBeTruthy();
    expect(onValueChange).toHaveBeenLastCalledWith(["music", "travel"]);
    expect(
      screen.getByRole("button", { name: "Music" }).getAttribute("aria-pressed")
    ).toBe("true");
    expect(
      screen
        .getByRole("button", { name: "Travel" })
        .getAttribute("aria-pressed")
    ).toBe("true");
    expect(vibrate).toHaveBeenCalledOnce();
  });

  it("moves with arrow keys and toggles with Space", async () => {
    const onValueChange = vi.fn<(value: string[]) => void>();
    render(<Topics onValueChange={onValueChange} />);

    screen.getByRole("button", { name: "Music" }).focus();
    await userEvent.keyboard("{ArrowRight} ");

    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Travel" })
    );
    expect(onValueChange).toHaveBeenLastCalledWith(["music", "travel"]);
  });

  it("presses only while held, not while it is on", () => {
    render(<Topics />);
    const music = screen.getByRole("button", { name: "Music" });

    expect(Object.hasOwn(music.dataset, "pressed")).toBeFalsy();

    fireEvent.pointerDown(music, { button: 0 });

    expect(Object.hasOwn(music.dataset, "pressed")).toBeTruthy();

    fireEvent.pointerUp(music);

    expect(Object.hasOwn(music.dataset, "pressed")).toBeFalsy();
    expect(music.getAttribute("aria-pressed")).toBe("true");
  });

  it("works alone with pressed and onPressedChange", async () => {
    const onPressedChange = vi.fn<(pressed: boolean) => void>();
    render(
      <Chip
        onPressedChange={(pressed) => {
          onPressedChange(pressed);
        }}
      >
        Reminders
      </Chip>
    );

    await userEvent.click(screen.getByRole("button", { name: "Reminders" }));

    expect(onPressedChange).toHaveBeenCalledWith(true);
  });
});

describe(ToggleButton, () => {
  afterEach(() => {
    cleanup();
    Reflect.deleteProperty(navigator, "vibrate");
  });

  it("turns on and off with a click and Enter, and plays the toggle cue", async () => {
    const vibrate = mockVibrate();
    render(
      <FeedbackProvider haptics>
        <ToggleButton aria-label="Favorite" size="icon">
          <svg aria-hidden="true" />
        </ToggleButton>
      </FeedbackProvider>
    );
    const favorite = screen.getByRole("button", { name: "Favorite" });

    await userEvent.click(favorite);

    expect(favorite.getAttribute("aria-pressed")).toBe("true");
    expect(Object.hasOwn(favorite.dataset, "pressed")).toBeFalsy();

    await userEvent.keyboard("{Enter}");

    expect(favorite.getAttribute("aria-pressed")).toBe("false");
    expect(vibrate).toHaveBeenCalledTimes(2);
  });

  it("stays silent with cue={false}", async () => {
    const vibrate = mockVibrate();
    render(
      <FeedbackProvider haptics>
        <ToggleButton cue={false}>Follow</ToggleButton>
      </FeedbackProvider>
    );

    await userEvent.click(screen.getByRole("button", { name: "Follow" }));

    expect(vibrate).not.toHaveBeenCalled();
  });
});
