import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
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

describe(IconButton, () => {
  afterEach(cleanup);

  it("uses its label as the accessible name", () => {
    render(<IconButton aria-label="Like">♥</IconButton>);

    expect(screen.getByRole("button", { name: "Like" }).tagName).toBe("BUTTON");
  });
});
