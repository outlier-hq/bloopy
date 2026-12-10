import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import { DirectionProvider, FeedbackProvider, Rating } from "../src/index.ts";

const mockVibrate = () => {
  const vibrate = vi.fn<(pattern: VibratePattern) => boolean>(() => true);
  Object.defineProperty(navigator, "vibrate", {
    configurable: true,
    value: vibrate,
  });

  return vibrate;
};

const filled = () =>
  screen
    .getAllByRole("radio")
    .filter((star) => Object.hasOwn(star.dataset, "filled"))
    .map((star) => star.getAttribute("aria-label"));

describe("rating", () => {
  afterEach(() => {
    cleanup();
    Reflect.deleteProperty(navigator, "vibrate");
  });

  it("is a radio group with one named star per point", () => {
    render(<Rating aria-label="Rate this lesson" />);

    expect(
      screen.getByRole("radiogroup", { name: "Rate this lesson" })
    ).toBeTruthy();
    expect(
      screen
        .getAllByRole("radio")
        .map((star) => star.getAttribute("aria-label"))
    ).toStrictEqual(["1 star", "2 stars", "3 stars", "4 stars", "5 stars"]);
    expect(filled()).toStrictEqual([]);
  });

  it("fills the stars up to the one people press", async () => {
    const onValueChange = vi.fn<(value: number) => void>();

    render(
      <Rating
        aria-label="Rate this lesson"
        onValueChange={(value) => {
          onValueChange(value);
        }}
      />
    );

    await userEvent.click(screen.getByRole("radio", { name: "3 stars" }));

    expect(onValueChange).toHaveBeenCalledWith(3);
    expect(
      screen
        .getByRole("radio", { name: "3 stars" })
        .getAttribute("aria-checked")
    ).toBe("true");
    expect(filled()).toStrictEqual(["1 star", "2 stars", "3 stars"]);
  });

  it("follows a controlled value", () => {
    const { rerender } = render(<Rating aria-label="Rate" value={2} />);

    expect(filled()).toStrictEqual(["1 star", "2 stars"]);

    rerender(<Rating aria-label="Rate" value={4} />);

    expect(filled()).toHaveLength(4);
  });

  it("moves with the arrow keys", async () => {
    render(<Rating aria-label="Rate" defaultValue={2} />);

    screen.getByRole("radio", { name: "2 stars" }).focus();
    await userEvent.keyboard("{ArrowRight}");

    expect(document.activeElement).toBe(
      screen.getByRole("radio", { name: "3 stars" })
    );
    expect(filled()).toHaveLength(3);
  });

  it("moves to the next star with the left arrow key right to left", async () => {
    render(
      <div dir="rtl">
        <DirectionProvider direction="rtl">
          <Rating aria-label="Rate" defaultValue={2} />
        </DirectionProvider>
      </div>
    );

    screen.getByRole("radio", { name: "2 stars" }).focus();
    await userEvent.keyboard("{ArrowLeft}");

    expect(filled()).toHaveLength(3);
  });

  it("presses a star while it is pressed", () => {
    render(<Rating aria-label="Rate" />);
    const star = screen.getByRole("radio", { name: "4 stars" });

    fireEvent.pointerDown(star, { button: 0, pointerType: "mouse" });

    expect(Object.hasOwn(star.dataset, "pressed")).toBeTruthy();

    fireEvent.pointerUp(star, { pointerType: "mouse" });

    expect(Object.hasOwn(star.dataset, "pressed")).toBeFalsy();
  });

  it("bumps the chosen star only after a pick", async () => {
    const { container } = render(<Rating aria-label="Rate" defaultValue={3} />);

    expect(container.innerHTML).not.toContain("animate-bump");

    await userEvent.click(screen.getByRole("radio", { name: "5 stars" }));

    expect(container.querySelectorAll(".animate-bump")).toHaveLength(1);
  });

  it("plays a pop when the rating changes", async () => {
    const vibrate = mockVibrate();

    render(
      <FeedbackProvider haptics>
        <Rating aria-label="Rate" />
      </FeedbackProvider>
    );

    await userEvent.click(screen.getByRole("radio", { name: "2 stars" }));

    expect(vibrate).toHaveBeenCalledOnce();
  });

  it("uses the item labels the app passes", () => {
    render(
      <Rating
        aria-label="Rate"
        max={3}
        getItemLabel={(value, max) => `${value} von ${max}`}
      />
    );

    expect(screen.getByRole("radio", { name: "3 von 3" })).toBeTruthy();
  });

  describe("read only", () => {
    it("is one image named by the average", () => {
      render(<Rating readOnly value={4.3} />);

      expect(
        screen.getByRole("img", { name: "Rated 4.3 out of 5" })
      ).toBeTruthy();
      expect(screen.queryAllByRole("radio")).toHaveLength(0);
    });

    it("fills part of a star for a fraction", () => {
      const { container } = render(<Rating readOnly value={4.3} />);

      const widths = [
        ...container.querySelectorAll<HTMLElement>("[style]"),
      ].flatMap((layer) => layer.style.width || []);

      // An edge and a face for each star: four full stars, then 30% of the fifth.
      expect(widths.slice(0, 10)).toStrictEqual([
        ...Array.from({ length: 8 }, () => "100%"),
        "30%",
        "30%",
      ]);
    });

    it("keeps the value in range", () => {
      render(<Rating readOnly value={9} max={5} />);

      expect(
        screen.getByRole("img", { name: "Rated 5 out of 5" })
      ).toBeTruthy();
    });
  });
});
