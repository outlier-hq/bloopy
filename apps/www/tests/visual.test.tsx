import {
  afterAll,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";
import { page, server } from "vite-plus/test/browser";

import { blockDocs } from "../src/docs/blocks.ts";
import { componentDocs } from "../src/docs/components.ts";
import { docLinks } from "../src/docs/nav.ts";
import { presets } from "../src/lib/theme.ts";
import { openOverlay, overlays } from "./overlays.ts";
import { leave, visit } from "./site.tsx";
import type { Mode, Visit } from "./site.tsx";

/*
 * Screenshots each demo on the docs pages and compares it with its reference image in
 * __screenshots__. It also opens each overlay demo, such as a dialog or a menu, and screenshots
 * the open popup. Fonts and anti-aliasing differ between operating systems, so the reference
 * images come from Linux, in the Playwright Docker image. See docs/engineering/browser-tests.md.
 */

/* Every docs page with demos: the components and the blocks. */
const demoPages = docLinks
  .map((link) => link.slug)
  .filter((slug) => componentDocs.has(slug) || blockDocs.has(slug));

/* Pages that show the theme presets well: buttons, surfaces, and the reward kit. */
const presetPages = ["button", "card", "xp-bar"];

/* Pages that mirror the most. */
const rtlPages = [
  "tabs",
  "slider",
  "carousel",
  "breadcrumb",
  "field",
  "lesson-complete",
];

const modes: Mode[] = ["light", "dark"];

/* A seeded random number generator (Park and Miller), so confetti lands the same way each run. */
const seeded = (seed: number) => {
  let state = seed;

  return () => {
    state = (state * 48_271) % 2_147_483_647;

    return (state - 1) / 2_147_483_646;
  };
};

/*
 * The site header sticks to the top of the page, so it would cover a demo that the screenshot
 * scrolls to. Let it scroll away.
 */
const unstickHeader = () => {
  const style = document.createElement("style");
  style.textContent = "#root > header { position: static !important; }";
  document.head.append(style);
};

/** Renders a page and returns the preview panel of each of its demos. */
const visitDemos = async (visitPage: Visit) => {
  await visit(visitPage);

  return [...document.querySelectorAll<HTMLElement>("[data-demo]")];
};

/**
 * Compares each demo with its reference image, in the folder `group`, such as
 * `__screenshots__/visual.test.tsx/dark/button-chromium-linux.png`.
 */
const matchScreenshots = async (frames: HTMLElement[], group: string) => {
  for (const frame of frames) {
    // oxlint-disable-next-line no-await-in-loop -- Screenshots run one at a time.
    await expect
      .element(page.elementLocator(frame))
      .toMatchScreenshot(`${group}/${frame.dataset.demo}`);
  }
};

const linux = server.platform === "linux";

describe.runIf(linux)("visual", () => {
  beforeAll(() => {
    unstickHeader();
    // Calendars show today, and countdowns count from now. Freeze the clock on a fixed day.
    vi.useFakeTimers({
      now: new Date("2026-06-15T09:30:00Z"),
      toFake: ["Date"],
    });
  });

  beforeEach(() => {
    vi.spyOn(Math, "random").mockImplementation(seeded(1));
  });

  afterAll(() => {
    leave();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  describe.each(modes)("%s mode", (mode) => {
    it.each(demoPages)("%s", async (slug) => {
      const frames = await visitDemos({ mode, path: `/docs/${slug}` });

      expect(frames.length).toBeGreaterThan(0);

      await matchScreenshots(frames, mode);
    });
  });

  describe.each(presets.filter((preset) => preset.css !== ""))(
    "$title preset",
    ({ item }) => {
      it.each(
        modes.flatMap((mode) => presetPages.map((slug) => ({ mode, slug })))
      )("$slug in $mode mode", async ({ mode, slug }) => {
        const frames = await visitDemos({
          mode,
          path: `/docs/${slug}`,
          preset: item,
        });

        expect(frames.length).toBeGreaterThan(0);

        await matchScreenshots(frames, `${item}/${mode}`);
      });
    }
  );

  describe.each<{ group: string; visit: Omit<Visit, "path"> }>([
    { group: "open/light", visit: { mode: "light" } },
    { group: "open/dark", visit: { mode: "dark" } },
    { group: "open/rtl", visit: { direction: "rtl", mode: "light" } },
  ])("open overlays in $group", ({ group, visit: settings }) => {
    it.each(overlays)("$demo", async ({ demo, path }) => {
      const frames = await visitDemos({ ...settings, path });
      const frame = frames.find((element) => element.dataset.demo === demo);

      if (frame === undefined) {
        throw new Error(`${path} has no demo "${demo}".`);
      }

      const popup = await openOverlay(frame);

      await expect
        .element(page.elementLocator(popup))
        .toMatchScreenshot(`${group}/${demo}`);
    });
  });

  describe("right to left", () => {
    it.each(rtlPages)("%s", async (slug) => {
      const frames = await visitDemos({
        direction: "rtl",
        mode: "light",
        path: `/docs/${slug}`,
      });

      expect(frames.length).toBeGreaterThan(0);

      await matchScreenshots(frames, "rtl");
    });
  });
});

describe.skipIf(linux)("visual on macOS or Windows", () => {
  it("runs on Linux only", () => {
    expect.unreachable(
      "Screenshots differ between operating systems. Run `vp run test:visual` from the repository root, which runs these tests in Docker."
    );
  });
});
