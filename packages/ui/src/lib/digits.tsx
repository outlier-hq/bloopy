import type { ReactNode } from "react";

/*
 * Matches one decimal digit in any script, such as 7 or the Arabic-Indic ٧.
 * It has no `g` flag, so `test` does not remember where it stopped.
 */
const digit = /\p{Nd}/u;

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
          <span key={index} className="inline-block w-[1ch] text-center">
            {character}
          </span>
        ) : (
          character
        )
      )}
    </span>
  );
};
