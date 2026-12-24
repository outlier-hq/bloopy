import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vite-plus/test";

import {
  Countdown,
  Digits,
  Hearts,
  NumberStepper,
  Poll,
  PollOption,
  ProgressRing,
  StreakCounter,
} from "../src/index.ts";
import { writeDigits } from "../src/lib/digits.tsx";

/* The text of each digit cell, in order. */
const cells = (container: HTMLElement) =>
  [...container.querySelectorAll("span.w-\\[1ch\\]")].map(
    (cell) => cell.textContent
  );

describe(Digits, () => {
  afterEach(cleanup);

  it("puts each digit in a cell of the same width", () => {
    const { container } = render(<Digits>1:05</Digits>);

    expect(cells(container)).toStrictEqual(["1", "0", "5"]);
    expect(container.textContent).toBe("1:05");
  });

  it("keeps the cells left to right in right-to-left text", () => {
    const { container } = render(
      <div dir="rtl">
        <Digits>30</Digits>
      </div>
    );

    expect(container.querySelector("[dir='ltr']")?.textContent).toBe("30");
  });

  it("splits a number", () => {
    const { container } = render(<Digits>{120}</Digits>);

    expect(cells(container)).toStrictEqual(["1", "2", "0"]);
  });

  it("splits digits in other scripts", () => {
    const { container } = render(<Digits>١٢</Digits>);

    expect(cells(container)).toStrictEqual(["١", "٢"]);
  });

  it("writes the same cells without React, for a number that changes on each frame", () => {
    for (const text of ["1,000", "1:05", "50%", "١٢", "-3.5"]) {
      const { container } = render(<Digits>{text}</Digits>);
      const written = document.createElement("span");
      writeDigits(written, text);

      expect(written.innerHTML).toBe(container.innerHTML);

      cleanup();
    }
  });

  it("passes other nodes through", () => {
    const { container } = render(
      <Digits>
        <b>12</b>
      </Digits>
    );

    expect(cells(container)).toStrictEqual([]);
    expect(container.innerHTML).toBe("<b>12</b>");
  });
});

/*
 * Fredoka, the display font, has no tabular figures, so `tabular-nums` alone does not stop these
 * numbers from changing width. Each one must use digit cells. The NumberTicker tests check it too.
 */
describe("numbers that change", () => {
  afterEach(cleanup);

  it("keep their width in the countdown", () => {
    const { container } = render(
      <Countdown variant="text" value={65} max={90} />
    );

    expect(cells(container)).toStrictEqual(["1", "0", "5"]);
  });

  it("keep their width in the streak counter", () => {
    const { container } = render(<StreakCounter count={7} />);

    expect(cells(container)).toStrictEqual(["7"]);
  });

  it("keep their width in compact hearts", () => {
    const { container } = render(<Hearts value={3} variant="compact" />);

    expect(cells(container)).toStrictEqual(["3"]);
  });

  it("keep their width in the progress ring", () => {
    const { container } = render(<ProgressRing value={40}>40%</ProgressRing>);

    expect(cells(container)).toStrictEqual(["4", "0"]);
  });

  it("keep their width in a poll's shares", () => {
    const { container } = render(
      <Poll aria-label="Lunch" results={{ pizza: 3, soup: 1 }} revealed>
        <PollOption value="pizza">Pizza</PollOption>
        <PollOption value="soup">Soup</PollOption>
      </Poll>
    );

    expect(cells(container)).toStrictEqual(["7", "5", "2", "5"]);
  });

  // An input cannot hold digit cells, so the stepper shows its number in Nunito, whose digits
  // all have one width.
  it("keep their width in the number stepper", () => {
    const { getByRole } = render(
      <NumberStepper aria-label="Cups" defaultValue={1} />
    );

    expect(getByRole("textbox", { name: "Cups" }).className).toMatch(
      /\bfont-sans\b.*\btabular-nums\b/u
    );
    expect(getByRole("textbox", { name: "Cups" }).className).not.toMatch(
      /font-display/u
    );
  });
});
