import axe from "axe-core";
import type { ImpactValue, Result } from "axe-core";
import { afterAll, describe, expect, it } from "vite-plus/test";

import { routes } from "../src/docs/nav.ts";
import { leave, visit } from "./site.tsx";
import type { Mode, Visit } from "./site.tsx";

/*
 * Runs axe-core on every page of the site, in light and dark mode, and on a set of pages right to
 * left. A serious or critical violation fails the test. To skip a rule, add it to `exceptions` for
 * one page and mode, with the reason. Never turn a rule off for every page.
 */

const failing = new Set<ImpactValue>(["serious", "critical"]);

interface Exception {
  path: string;
  mode?: Mode;
  rule: string;
  reason: string;
}

/*
 * A scroller with nothing focusable in it fails `scrollable-region-focusable`, because Safari does
 * not let the keyboard scroll it. Chromium and Firefox make such a scroller focusable by
 * themselves. Making these scrollers tab stops changes how the keyboard moves through Bloopy, so it
 * is a design decision, not a test fix. Listed in the pull request that added these tests.
 */
const scrollerReason =
  "Scroller without focusable content: a design decision, see the comment above.";

const exceptions: Exception[] = [
  // The demos move the slides with the dots and the arrow buttons, which the keyboard reaches.
  {
    path: "/docs/carousel",
    reason: scrollerReason,
    rule: "scrollable-region-focusable",
  },
  {
    path: "/docs/pull-to-refresh",
    reason: scrollerReason,
    rule: "scrollable-region-focusable",
  },
  {
    path: "/docs/lesson-complete",
    reason: scrollerReason,
    rule: "scrollable-region-focusable",
  },
];

/** The axe rule settings for a page: its exceptions turned off. */
const rulesFor = ({ path, mode }: Visit) =>
  Object.fromEntries(
    exceptions.flatMap((exception) =>
      exception.path === path &&
      (exception.mode === undefined || exception.mode === mode)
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

/** Visits a page and returns its serious and critical violations, as a short report. */
const seriousViolations = async (page: Visit) => {
  await visit(page);

  const results = await axe.run(document, {
    resultTypes: ["violations"],
    rules: rulesFor(page),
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

const modes: Mode[] = ["light", "dark"];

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
];

describe("accessibility", () => {
  afterAll(() => {
    leave();
  });

  describe.each(modes)("%s mode", (mode) => {
    it.each(routes)("%s", async (path) => {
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
});
