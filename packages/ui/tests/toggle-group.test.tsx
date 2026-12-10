import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import {
  DirectionProvider,
  FeedbackProvider,
  ToggleGroup,
  ToggleGroupItem,
} from "../src/index.ts";
import type { ToggleGroupProps } from "../src/index.ts";

const mockVibrate = () => {
  const vibrate = vi.fn<(pattern: VibratePattern) => boolean>(() => true);
  Object.defineProperty(navigator, "vibrate", {
    configurable: true,
    value: vibrate,
  });

  return vibrate;
};

const TextStyle = (props: Partial<Omit<ToggleGroupProps, "render">>) => (
  <ToggleGroup aria-label="Text style" size="icon" {...props}>
    <ToggleGroupItem value="bold" aria-label="Bold">
      B
    </ToggleGroupItem>
    <ToggleGroupItem value="italic" aria-label="Italic">
      I
    </ToggleGroupItem>
    <ToggleGroupItem value="underline" aria-label="Underline" size="sm">
      U
    </ToggleGroupItem>
  </ToggleGroup>
);

const pressed = (name: string) =>
  screen.getByRole("button", { name }).getAttribute("aria-pressed");

describe(ToggleGroup, () => {
  afterEach(() => {
    cleanup();
    Reflect.deleteProperty(navigator, "vibrate");
  });

  it("keeps one item on, lets people turn it off, and plays the toggle cue", async () => {
    const vibrate = mockVibrate();
    const onValueChange = vi.fn<(value: string[]) => void>();

    render(
      <FeedbackProvider haptics>
        <TextStyle
          onValueChange={(value) => {
            onValueChange(value);
          }}
        />
      </FeedbackProvider>
    );

    await userEvent.click(screen.getByRole("button", { name: "Bold" }));
    await userEvent.click(screen.getByRole("button", { name: "Italic" }));

    expect(onValueChange).toHaveBeenLastCalledWith(["italic"]);
    expect(pressed("Bold")).toBe("false");

    await userEvent.click(screen.getByRole("button", { name: "Italic" }));

    expect(onValueChange).toHaveBeenLastCalledWith([]);
    expect(vibrate).toHaveBeenCalledTimes(3);
  });

  it("is a named group", () => {
    render(<TextStyle />);

    expect(screen.getByRole("group", { name: "Text style" })).toBeTruthy();
  });

  it("keeps several items on with `multiple`", async () => {
    render(<TextStyle multiple defaultValue={["bold"]} />);

    await userEvent.click(screen.getByRole("button", { name: "Underline" }));

    expect(pressed("Bold")).toBe("true");
    expect(pressed("Underline")).toBe("true");
  });

  it("is one tab stop, and the arrow keys move in the reading direction", async () => {
    const user = userEvent.setup();
    render(
      <DirectionProvider direction="rtl">
        <TextStyle multiple />
      </DirectionProvider>
    );

    await user.tab();

    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Bold" })
    );

    await user.keyboard("{ArrowLeft} ");

    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Italic" })
    );
    expect(pressed("Italic")).toBe("true");
  });

  it("moves with the up and down arrows when vertical", async () => {
    const user = userEvent.setup();
    render(<TextStyle orientation="vertical" />);

    expect(
      screen.getByRole("group", { name: "Text style" }).dataset.orientation
    ).toBe("vertical");

    await user.tab();
    await user.keyboard("{ArrowDown}");

    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Italic" })
    );
  });

  it("passes the size and tone to its items, and an item may change its size", () => {
    render(<TextStyle tone="success" />);

    const bold = screen.getByRole("button", { name: "Bold" });
    const underline = screen.getByRole("button", { name: "Underline" });

    expect(bold.className).toContain("size-12");
    expect(bold.className).toContain("aria-pressed:bg-success");
    expect(underline.className).toContain("h-10");
  });

  it("disables every item", async () => {
    const onValueChange = vi.fn<(value: string[]) => void>();
    render(
      <TextStyle
        disabled
        onValueChange={(value) => {
          onValueChange(value);
        }}
      />
    );

    await userEvent.click(screen.getByRole("button", { name: "Bold" }));

    expect(onValueChange).not.toHaveBeenCalled();
  });
});
