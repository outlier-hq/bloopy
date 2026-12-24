import { expect } from "vite-plus/test";
import { userEvent } from "vite-plus/test/browser";

import { componentDocs } from "../src/docs/components.ts";
import { settle } from "./site.tsx";

/*
 * The demos that open an overlay: dialogs, sheets, popovers, menus, selects, comboboxes, and the
 * command palette. A page renders them closed, so the browser tests open each one before they
 * check it. Hover cards and tooltips are left out, and so is `autocomplete-async`, which waits on a
 * timer to load its results.
 */

/** How to open a demo's overlay, when a click on its first popup trigger does not. */
type Opener = (frame: HTMLElement) => Promise<void>;

/** Right-clicks the area that opens a context menu. */
const rightClick: Opener = async (frame) => {
  const area = frame.firstElementChild;

  if (!(area instanceof HTMLElement)) {
    throw new TypeError("The context menu demo has no area to right-click.");
  }

  await userEvent.click(area, { button: "right" });
};

/** Presses the button with this text. */
const pressButton =
  (text: string): Opener =>
  async (frame) => {
    const button = [...frame.querySelectorAll("button")].find(
      (element) => element.textContent?.trim() === text
    );

    if (button === undefined) {
      throw new Error(`The demo has no button "${text}".`);
    }

    await userEvent.click(button);
  };

/** Types into the input, for an autocomplete that opens on the first letter. */
const typeLetter: Opener = async (frame) => {
  await userEvent.type(trigger(frame), "a");
};

const overlayDemos = new Map<string, Opener | undefined>([
  ["alert-dialog", undefined],
  ["autocomplete", typeLetter],
  ["coach-marks", pressButton("Take the tour")],
  ["color-picker-popover", undefined],
  ["combobox", undefined],
  ["combobox-groups", undefined],
  ["combobox-multiple", undefined],
  ["command-palette", undefined],
  ["context-menu", rightClick],
  ["date-picker", undefined],
  ["date-picker-range", undefined],
  ["date-picker-sheet", undefined],
  ["dialog", undefined],
  ["menu", undefined],
  ["menu-action-sheet", undefined],
  ["menu-sheet", undefined],
  ["menubar", undefined],
  ["popover", undefined],
  ["select", undefined],
  ["select-groups", undefined],
  ["sheet", undefined],
  ["sheet-snap-points", undefined],
  ["time-picker-sheet", undefined],
  ["wheel-picker-sheet", undefined],
]);

/** Each overlay demo and the docs page that shows it. */
export const overlays = [...componentDocs].flatMap(([slug, doc]) =>
  doc.demos
    .filter((demo) => overlayDemos.has(demo))
    .map((demo) => ({ demo, path: `/docs/${slug}` }))
);

const popupSelector =
  "[role=dialog], [role=alertdialog], [role=menu], [role=listbox]";

/** The first element in a demo that opens a popup. */
const trigger = (frame: HTMLElement) => {
  const element = frame.querySelector<HTMLElement>(
    "[aria-haspopup]:not([aria-haspopup=false]), [role=combobox]"
  );

  if (element === null) {
    throw new Error(`The demo "${frame.dataset.demo}" has no popup trigger.`);
  }

  return element;
};

/**
 * The open popup that a demo put on the page, outside its own frame. A popup can hold another
 * element with a popup role, such as the list in the command palette, so take the outermost, and
 * the newest of those. A list's role sits inside the positioned popup, so take that popup, which
 * Base UI marks with `data-side`.
 */
const openPopup = (frame: HTMLElement) => {
  const popups = [
    ...document.querySelectorAll<HTMLElement>(popupSelector),
  ].filter(
    (element) => !frame.contains(element) && element.getClientRects().length > 0
  );

  const popup = popups.findLast(
    (element) =>
      !popups.some((other) => other !== element && other.contains(element))
  );

  return popup?.closest<HTMLElement>("[data-side]") ?? popup;
};

/** Opens the overlay of a demo, waits until it is still, and returns its popup. */
export const openOverlay = async (frame: HTMLElement) => {
  const demo = frame.dataset.demo ?? "";
  const open = overlayDemos.get(demo);

  await (open === undefined ? userEvent.click(trigger(frame)) : open(frame));

  // Move the pointer off the trigger, so the checks see the colors at rest, not the hover colors.
  await userEvent.hover(document.documentElement, {
    force: true,
    position: { x: 0, y: 0 },
  });
  await expect
    .poll(() => openPopup(frame), {
      message: `The demo "${demo}" did not open a popup.`,
      timeout: 5000,
    })
    .toBeDefined();
  await settle();

  const popup = openPopup(frame);

  if (popup === undefined) {
    throw new Error(`The popup of the demo "${demo}" closed while it settled.`);
  }

  return popup;
};
