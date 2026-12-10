import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";

import { ColorPicker, Slider, useSliderTouch } from "../src/index.ts";

const parentOf = (element: Element) => {
  const parent = element.parentElement;

  if (!parent) {
    throw new Error("The element has no parent.");
  }

  return parent;
};

const renderSlider = () => {
  render(<Slider defaultValue={50} thumbLabel="Volume" cue={false} />);
  const input = screen.getByRole("slider", { name: "Volume" });
  // The input sits in the thumb, in the track, in the control.
  const thumb = parentOf(input);
  const track = parentOf(thumb);
  const control = parentOf(track);
  const value = () => input.getAttribute("aria-valuenow");

  return { control, thumb, track, value };
};

const finger = (x: number, y = 20) => ({
  button: 0,
  buttons: 1,
  clientX: x,
  clientY: y,
  pointerId: 1,
  pointerType: "touch",
});

describe(useSliderTouch, () => {
  /* jsdom has no layout. Every box is 200px wide and 44px tall, from the top left corner. */
  beforeEach(() => {
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(
      DOMRect.fromRect({ height: 44, width: 200, x: 0, y: 0 })
    );

    for (const name of [
      "setPointerCapture",
      "releasePointerCapture",
      "hasPointerCapture",
    ]) {
      Object.defineProperty(HTMLElement.prototype, name, {
        configurable: true,
        value: vi.fn<() => boolean>(() => false),
      });
    }
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  describe(Slider, () => {
    it("lets the page scroll over the track on a touch screen", () => {
      const { control, thumb } = renderSlider();
      const root = parentOf(control);

      expect(root.className).toContain("touch-pan-y");
      expect(root.className).not.toContain("touch-none");
      expect(thumb.className).toContain("touch-none");
    });

    it("waits for a finger on the track, and jumps there on a tap", () => {
      const { track, value } = renderSlider();

      fireEvent.pointerDown(track, finger(150));
      // Base UI also starts a press on the touchstart that follows.
      fireEvent.touchStart(track, {
        changedTouches: [{ clientX: 150, clientY: 20, identifier: 1 }],
      });

      expect(value()).toBe("50");

      fireEvent.pointerUp(document, { ...finger(150), buttons: 0 });

      expect(value()).toBe("75");
    });

    it("does not move when the finger goes up or down the page", () => {
      const { track, value } = renderSlider();

      fireEvent.pointerDown(track, finger(150));
      fireEvent.pointerMove(document, finger(152, 40));
      fireEvent.pointerCancel(document, finger(152, 40));

      expect(value()).toBe("50");

      // The next tap is a fresh press.
      fireEvent.pointerUp(document, { ...finger(152, 40), buttons: 0 });

      expect(value()).toBe("50");
    });

    it("drags once the finger moves along the slider", () => {
      const { track, value } = renderSlider();

      fireEvent.pointerDown(track, finger(100));
      fireEvent.pointerMove(document, finger(104));

      expect(value()).toBe("50");

      fireEvent.pointerMove(document, finger(120));

      expect(value()).toBe("60");

      fireEvent.pointerMove(document, finger(160));

      expect(value()).toBe("80");
    });

    it("jumps at once for a mouse", () => {
      const { track, value } = renderSlider();

      fireEvent.pointerDown(track, { ...finger(150), pointerType: "mouse" });

      expect(value()).toBe("75");
    });
  });

  describe(ColorPicker, () => {
    it("lets the page scroll over its sliders on a touch screen", () => {
      render(
        <ColorPicker aria-label="Team color" custom defaultValue="#7c3aed" />
      );
      const hue = screen.getByRole("slider", { name: "Hue" });
      const thumb = parentOf(hue);
      const root = thumb.closest('[class*="touch-pan-y"]');

      expect(root).not.toBeNull();
      expect(thumb.className).toContain("touch-none");
    });
  });
});
