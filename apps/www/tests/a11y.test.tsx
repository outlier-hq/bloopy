import axe from "axe-core";
import type { ImpactValue, Result } from "axe-core";
import { afterAll, describe, expect, it } from "vite-plus/test";
import { server } from "vite-plus/test/browser";

import { routes } from "../src/docs/nav.ts";
import { openOverlay, overlays } from "./overlays.ts";
import { leave, visit } from "./site.tsx";
import type { Mode, Visit } from "./site.tsx";

/*
 * Runs axe-core on every page of the site, in light and dark mode, and on a set of pages right to
 * left. It also opens each overlay demo, such as a dialog or a menu, and runs axe-core with the
 * overlay open. A serious or critical violation fails the test. To skip a rule, add it to
 * `exceptions` for one page or one open overlay, with the reason. Never turn a rule off for every
 * page.
 */

const failing = new Set<ImpactValue>(["serious", "critical"]);

/** A rule to skip on one page, or on one demo while its overlay is open. */
type Exception = ({ path: string } | { demo: string }) & {
  mode?: Mode;
  /** Skip the rule only in this browser, such as `webkit`. */
  browser?: string;
  rule: string;
  reason: string;
};

/*
 * While a combobox's list is open, Base UI hides the rest of the page from screen readers with
 * aria-hidden, and focus stays in the input. Tab closes the list instead of moving into the hidden
 * page, so the focusable elements under aria-hidden cannot be reached.
 */
const comboboxReason =
  "The list hides the page while focus stays in the input, and Tab closes the list.";

const exceptions: Exception[] = [
  "autocomplete",
  "combobox",
  "combobox-groups",
  "combobox-multiple",
].map((demo): Exception => ({
  demo,
  reason: comboboxReason,
  rule: "aria-hidden-focus",
}));

exceptions.push({
  browser: "webkit",
  demo: "menubar",
  reason:
    "In WebKit, Base UI gives its focus guards role=button for VoiceOver, and an open menu puts them inside the menubar.",
  rule: "aria-required-children",
});

/** The axe rule settings for a page, or for a demo with its overlay open: exceptions turned off. */
const rulesFor = ({ path, mode }: Visit, demo?: string) =>
  Object.fromEntries(
    exceptions.flatMap((exception) =>
      ("demo" in exception
        ? exception.demo === demo
        : exception.path === path && demo === undefined) &&
      (exception.mode === undefined || exception.mode === mode) &&
      (exception.browser === undefined || exception.browser === server.browser)
        ? [[exception.rule, { enabled: false }]]
        : []
    )
  );

/** A short report of each violation: the rule, its impact, and the first few elements. */
const describeViolations = (violations: Result[]) =>
  violations.map((violation) => ({
    help: violation.help,
    impact: violation.impact,
    nodes: violation.nodes.slice(0, 5).map((node) => ({
      summary: node.failureSummary,
      target: node.target.join(" "),
    })),
    rule: violation.id,
  }));

/** Runs axe-core on the page as it is, and returns its serious and critical violations. */
const checkPage = async (page: Visit, demo?: string) => {
  // Base UI's focus guards are hidden sentinels around a popup that keep focus inside it. In
  // WebKit they get role="button" on purpose, so VoiceOver's cursor moves through them. They are
  // not content, so leave them out.
  const context = {
    exclude: [["[data-base-ui-focus-guard]"]],
    include: [["html"]],
  };

  const results = await axe.run(context, {
    resultTypes: ["violations"],
    rules: rulesFor(page, demo),
    runOnly: {
      type: "tag",
      values: [
        "wcag2a",
        "wcag2aa",
        "wcag21a",
        "wcag21aa",
        "wcag22aa",
        "best-practice",
      ],
    },
  });

  return describeViolations(
    results.violations.filter((violation) =>
      failing.has(violation.impact ?? null)
    )
  );
};

/** Visits a page and returns its serious and critical violations, as a short report. */
const seriousViolations = async (page: Visit) => {
  await visit(page);

  return await checkPage(page);
};

/** Visits a page, opens one demo's overlay, and returns the violations with it open. */
const overlayViolations = async (page: Visit, demo: string) => {
  await visit(page);

  const frame = document.querySelector<HTMLElement>(`[data-demo="${demo}"]`);

  if (frame === null) {
    throw new Error(`${page.path} has no demo "${demo}".`);
  }

  await openOverlay(frame);

  return await checkPage(page, demo);
};

const modes: Mode[] = ["light", "dark"];

/* Every page, plus one unknown path for the "not found" page. */
const paths = [...routes, "/not-a-page"];

/* Pages that mirror the most: forms, overlays, navigation, and a whole screen. */
const rtlPaths = [
  "/",
  "/docs/right-to-left",
  "/docs/field",
  "/docs/slider",
  "/docs/tabs",
  "/docs/carousel",
  "/docs/sheet",
  "/docs/breadcrumb",
  "/docs/pagination",
  "/docs/sidebar",
  "/docs/lesson-complete",
  "/docs/welcome",
  "/docs/purchase-success",
  "/docs/streak-milestone",
];

describe("accessibility", () => {
  afterAll(() => {
    leave();
  });

  describe.each(modes)("%s mode", (mode) => {
    it.each(paths)("%s", async (path) => {
      await expect(seriousViolations({ mode, path })).resolves.toStrictEqual(
        []
      );
    });
  });

  describe("right to left", () => {
    it.each(rtlPaths)("%s", async (path) => {
      await expect(
        seriousViolations({ direction: "rtl", mode: "light", path })
      ).resolves.toStrictEqual([]);
    });
  });

  describe.each(modes)("open overlays in %s mode", (mode) => {
    it.each(overlays)("$demo", async ({ demo, path }) => {
      await expect(
        overlayViolations({ mode, path }, demo)
      ).resolves.toStrictEqual([]);
    });
  });
});
