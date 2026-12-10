import type { PointerEvent } from "react";

/* True when the text of the element, or of an element inside it, does not fit. */
const isCutOff = (element: Element): boolean =>
  element.scrollWidth > element.clientWidth ||
  element.scrollHeight > element.clientHeight ||
  [...element.children].some(isCutOff);

/**
 * A `pointerenter` handler for text that ends with an ellipsis, such as a long title. While the
 * text is cut off, it puts the full text in a `title`, so the browser shows it on hover. When the
 * text fits, it takes the `title` away again, so a short title gets no tooltip. It never replaces
 * a `title` that you pass.
 */
export const showCutOffText = ({
  currentTarget,
}: PointerEvent<HTMLElement>) => {
  const { dataset } = currentTarget;

  if (currentTarget.hasAttribute("title") && dataset.cutOff === undefined) {
    return;
  }

  if (isCutOff(currentTarget)) {
    currentTarget.title = currentTarget.textContent;
    dataset.cutOff = "";
  } else {
    currentTarget.removeAttribute("title");
    delete dataset.cutOff;
  }
};
