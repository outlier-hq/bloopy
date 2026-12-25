import "@fontsource-variable/fredoka";
import "@fontsource-variable/nunito";
import "../src/styles.css";
import { createRoot } from "react-dom/client";
import type { Root } from "react-dom/client";
import { expect } from "vite-plus/test";

import { App } from "../src/app.tsx";
import { pageCss, parseChoice } from "../src/lib/theme.ts";

/*
 * Helpers for the browser tests. They render the whole site at a route, the way a visitor sees
 * it, with the settings that the site keeps in localStorage.
 */

export type Mode = "light" | "dark";

export interface Visit {
  /** A site path, such as `/docs/button`. */
  path: string;
  mode: Mode;
  direction?: "ltr" | "rtl";
  /** A theme preset's registry item, such as `theme-lagoon`. */
  preset?: string;
}

let root: Root | undefined;
let container: HTMLElement | undefined;
const startUrl = window.location.href;

/*
 * WebKit throws when a page calls history.replaceState() more than 100 times in 10 seconds, so
 * change the URL only when it differs.
 */
const goTo = (url: string) => {
  if (window.location.href !== new URL(url, window.location.href).href) {
    window.history.replaceState(null, "", url);
  }
};

/** Removes the page and the settings, so the next visit starts clean. */
const clear = () => {
  root?.unmount();
  root = undefined;
  container?.remove();
  container = undefined;
  window.localStorage.clear();
  document.querySelector("style#bloopy-theme")?.remove();
  document.documentElement.className = "";
  document.documentElement.removeAttribute("dir");
  document.documentElement.removeAttribute("style");
};

/** Removes the page and the settings, and goes back to the test runner's URL. */
export const leave = () => {
  clear();
  goTo(startUrl);
};

/*
 * How to wait for the page. The default checks every 50 ms, which adds up over hundreds of visits.
 */
const waiting = { interval: 5, timeout: 15_000 };

/** Renders the site at a path and waits until its demos, fonts, and animations are ready. */
export const visit = async ({ path, mode, direction, preset }: Visit) => {
  clear();

  // The same settings a visitor picks in the site header. index.html is not loaded, so set its
  // attributes here.
  window.localStorage.setItem("bloopy:theme", mode);

  if (direction !== undefined) {
    window.localStorage.setItem("bloopy:direction", direction);
  }

  if (preset !== undefined) {
    window.localStorage.setItem("bloopy:theme-choice", `preset=${preset}`);
  }

  // What the script in index.html does before the first paint, so colors do not fade in.
  const html = document.documentElement;
  html.lang = "en";
  html.classList.toggle("dark", mode === "dark");
  html.style.colorScheme = mode;
  html.dir = direction ?? "ltr";
  const themeCss = pageCss(parseChoice(`preset=${preset ?? "theme"}`));

  if (themeCss !== "") {
    const style = document.createElement("style");
    style.id = "bloopy-theme";
    style.textContent = themeCss;
    document.head.append(style);
  }

  document.title = "Bloopy";
  goTo(path);

  container = document.createElement("div");
  container.id = "root";
  document.body.append(container);
  root = createRoot(container);
  root.render(<App />);

  await expect
    .poll(() => document.querySelector("main") !== null, waiting)
    .toBeTruthy();
  await expect
    .poll(
      () => document.querySelectorAll("[data-demo-loading]").length,
      waiting
    )
    .toBe(0);
  await document.fonts.ready;
  await settle();
  await nextFrames();
};

/*
 * Waits two frames, so ResizeObserver callbacks run and React commits what they set. A scroll
 * area, for one, makes its viewport focusable only after it measures that the content overflows.
 */
const nextFrames = async () => {
  for (let frame = 0; frame < 2; frame += 1) {
    // oxlint-disable-next-line no-await-in-loop, promise/avoid-new -- Each frame waits for the one before it, and requestAnimationFrame has no promise API.
    await new Promise((resolve) => {
      requestAnimationFrame(resolve);
    });
  }
};

/** Waits for the transitions and animations that end, such as a dialog opening. */
export const settle = async () => {
  const finite = document
    .getAnimations()
    .filter(
      (animation) =>
        animation.effect?.getComputedTiming().iterations !==
        Number.POSITIVE_INFINITY
    );

  await Promise.allSettled(
    finite.map(async (animation) => await animation.finished)
  );
};
