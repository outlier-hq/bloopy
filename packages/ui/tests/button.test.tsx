import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import type { SubmitEvent } from "react";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import { Button, FeedbackProvider, IconButton } from "../src/index.ts";

describe(Button, () => {
  afterEach(cleanup);

  it("calls onClick when pressed", async () => {
    const onClick = vi.fn<() => void>();
    render(<Button onClick={onClick}>Bloop</Button>);

    await userEvent.click(screen.getByRole("button", { name: "Bloop" }));

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("keeps custom classes", () => {
    render(<Button className="w-full">Bloop</Button>);

    expect(screen.getByRole("button").className).toContain("w-full");
  });

  it("is pressed only while the pointer holds it down", () => {
    render(<Button>Bloop</Button>);
    const button = screen.getByRole("button");

    fireEvent.pointerDown(button, { button: 0 });

    expect(Object.hasOwn(button.dataset, "pressed")).toBeTruthy();

    fireEvent.pointerUp(button);

    expect(Object.hasOwn(button.dataset, "pressed")).toBeFalsy();
  });

  it("is pressed while Space holds it down", () => {
    render(<Button>Bloop</Button>);
    const button = screen.getByRole("button");

    fireEvent.keyDown(button, { key: " " });

    expect(Object.hasOwn(button.dataset, "pressed")).toBeTruthy();

    fireEvent.keyUp(button, { key: " " });

    expect(Object.hasOwn(button.dataset, "pressed")).toBeFalsy();
  });

  it("does not press when disabled", () => {
    render(<Button disabled>Bloop</Button>);
    const button = screen.getByRole("button");

    fireEvent.pointerDown(button, { button: 0 });

    expect(Object.hasOwn(button.dataset, "pressed")).toBeFalsy();
  });

  it("vibrates on press when haptics are on", () => {
    const vibrate = vi.fn<(pattern: VibratePattern) => boolean>(() => true);
    Object.defineProperty(navigator, "vibrate", {
      configurable: true,
      value: vibrate,
    });
    render(
      <FeedbackProvider haptics>
        <Button>Bloop</Button>
      </FeedbackProvider>
    );

    fireEvent.pointerDown(screen.getByRole("button"), { button: 0 });

    expect(vibrate).toHaveBeenCalledOnce();

    Reflect.deleteProperty(navigator, "vibrate");
  });

  it("waits for a finger to lift before it plays the cue", () => {
    const vibrate = vi.fn<(pattern: VibratePattern) => boolean>(() => true);
    Object.defineProperty(navigator, "vibrate", {
      configurable: true,
      value: vibrate,
    });
    render(
      <FeedbackProvider haptics>
        <Button>Bloop</Button>
      </FeedbackProvider>
    );
    const button = screen.getByRole("button");

    fireEvent.pointerDown(button, { button: 0, pointerType: "touch" });

    expect(Object.hasOwn(button.dataset, "pressed")).toBeTruthy();
    expect(vibrate).not.toHaveBeenCalled();

    fireEvent.pointerUp(button, { pointerType: "touch" });

    expect(vibrate).toHaveBeenCalledOnce();

    Reflect.deleteProperty(navigator, "vibrate");
  });

  it("plays no cue when a touch turns into a scroll", () => {
    const vibrate = vi.fn<(pattern: VibratePattern) => boolean>(() => true);
    Object.defineProperty(navigator, "vibrate", {
      configurable: true,
      value: vibrate,
    });
    render(
      <FeedbackProvider haptics>
        <Button>Bloop</Button>
      </FeedbackProvider>
    );
    const button = screen.getByRole("button");

    fireEvent.pointerDown(button, { button: 0, pointerType: "touch" });
    // The browser cancels the touch when the page starts to scroll.
    fireEvent.pointerCancel(button, { pointerType: "touch" });
    fireEvent.pointerUp(button, { pointerType: "touch" });

    expect(Object.hasOwn(button.dataset, "pressed")).toBeFalsy();
    expect(vibrate).not.toHaveBeenCalled();

    Reflect.deleteProperty(navigator, "vibrate");
  });

  it("lets a block button shrink, so two can share a row", () => {
    render(<Button block>Bloop</Button>);
    const classes = screen.getByRole("button").className.split(" ");

    expect(classes).toContain("w-full");
    expect(classes).toContain("min-w-0");
    expect(classes).not.toContain("shrink-0");
  });

  it("is silent without a feedback provider", () => {
    const vibrate = vi.fn<(pattern: VibratePattern) => boolean>(() => true);
    Object.defineProperty(navigator, "vibrate", {
      configurable: true,
      value: vibrate,
    });
    render(<Button>Bloop</Button>);

    fireEvent.pointerDown(screen.getByRole("button"), { button: 0 });

    expect(vibrate).not.toHaveBeenCalled();

    Reflect.deleteProperty(navigator, "vibrate");
  });
});

describe("a button while its action runs", () => {
  afterEach(cleanup);

  // Bloopy follows Emil Kowalski here: disable the button and say what is happening in its label.
  it("is disabled, says what it is doing, and does not send its form", async () => {
    const onSubmit = vi.fn<(event: SubmitEvent) => void>((event) => {
      event.preventDefault();
    });

    render(
      <form onSubmit={onSubmit}>
        <Button type="submit" disabled>
          Saving…
        </Button>
      </form>
    );

    const button = screen.getByRole("button", { name: "Saving…" });
    await userEvent.click(button);

    expect(button.hasAttribute("disabled")).toBeTruthy();
    expect(onSubmit).not.toHaveBeenCalled();
  });
});

describe(IconButton, () => {
  afterEach(cleanup);

  it("uses its label as the accessible name", () => {
    render(<IconButton aria-label="Like">♥</IconButton>);

    expect(screen.getByRole("button", { name: "Like" }).tagName).toBe("BUTTON");
  });
});
