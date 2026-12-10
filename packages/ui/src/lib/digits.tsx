import type { ReactNode } from "react";

/*
 * Matches one decimal digit in any script, such as 7 or the Arabic-Indic ٧.
 * It has no `g` flag, so `test` does not remember where it stopped.
 */
const digit = /\p{Nd}/u;

/* The cell of one digit: as wide as the font's zero. */
const cell = "inline-block w-[1ch] text-center";

export interface DigitsProps {
  /** The number or text to show. A string or a number is split into cells. */
  children?: ReactNode;
}

/**
 * Gives each digit a cell of the same width, so a number that changes keeps its width.
 * `tabular-nums` does this only when the font has tabular figures, and Fredoka has none.
 * Each cell is `1ch` wide, the width of the font's zero. Other characters, such as `:` and `,`,
 * keep their own width. It splits a string or a number, and passes any other node through.
 *
 * The cells sit in a left-to-right span. In right-to-left text, the browser orders each cell like
 * a punctuation mark, so without it "30" shows as "03". A plain number reads left to right there too.
 *
 * Some screen readers read the cells one by one. Where they read the number, hide the cells with
 * `aria-hidden` and put the plain text next to them in an `sr-only` span.
 */
export const Digits = ({ children }: DigitsProps): ReactNode => {
  // oxlint-disable-next-line anti-slop/no-runtime-typeof -- `children` is any React node by contract. Only text can be split.
  if (typeof children !== "string" && typeof children !== "number") {
    return children;
  }

  return (
    <span dir="ltr">
      {Array.from(String(children), (character, index) =>
        digit.test(character) ? (
          // A cell has no identity other than its position.
          // oxlint-disable-next-line react/no-array-index-key
          <span key={index} className={cell}>
            {character}
          </span>
        ) : (
          character
        )
      )}
    </span>
  );
};

/**
 * Writes `text` into `element` as `Digits` renders it, without React. Use it for a number that
 * changes on every animation frame, where a React render per frame costs too much. Write only
 * into an element that React renders without children.
 */
export const writeDigits = (element: HTMLElement, text: string) => {
  const line = element.ownerDocument.createElement("span");
  line.dir = "ltr";

  for (const character of text) {
    if (digit.test(character)) {
      const box = element.ownerDocument.createElement("span");
      box.className = cell;
      box.textContent = character;
      line.append(box);
    } else {
      line.append(character);
    }
  }

  element.replaceChildren(line);
};
