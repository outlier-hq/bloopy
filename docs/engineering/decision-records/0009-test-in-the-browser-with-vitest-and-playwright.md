---
title: "ADR-0009: Test in the browser with Vitest browser mode and Playwright"
status: approved
owner: Founder
updated: 2026-12-09
---

# ADR-0009: Test in the browser with Vitest browser mode and Playwright

| Field | Value |
| --- | --- |
| Status | `approved` by the founder on 2026-12-09. |
| Date | 2026-12-09 |
| Owner | Founder |
| Scope | Bloopy: accessibility and visual regression tests for the components and the site |
| Replaces | None |
| Replaced by | None |
| Revisit when | The browser job takes more than 10 minutes, the screenshots change without a code change, Bloopy needs WebKit or Firefox coverage, or Vite+ stops bundling Vitest browser mode |

## Context

v0.11 is a quality pass before v1. Until now, every test ran in jsdom (`packages/ui/tests`, through `vp test`). jsdom has no layout engine and does not compute colors, so it cannot:

- Check color contrast, focus order in a real layout, or scrollable regions. axe-core turns these rules off in jsdom.
- Show that a change to a token, a theme preset, or a class breaks how a component looks.

The site in `apps/www` already shows every component in demos, in light and dark mode, with five theme presets and a right-to-left switch. That makes it a ready test surface.

Facts, checked on 2026-12-09:

- Vite+ 1.9.0 bundles Vitest 5.1.2 with browser mode, under `vite-plus/test/browser*`. The Playwright provider is an opt-in package, `@vitest/browser-playwright`, at the bundled Vitest version, with `playwright` as its peer.
- Vitest browser mode has `toMatchScreenshot`, which compares an element with a reference image (pixelmatch), retries until two screenshots in a row match, and saves the new image and a diff when it fails. It passes Playwright screenshot options through.
- The latest Playwright is 1.65.2. Microsoft publishes the image `mcr.microsoft.com/playwright:v1.65.2-noble` for `linux/amd64` and `linux/arm64`, with the browsers and their fonts.
- axe-core 4.14.1 is the latest. It has no dependencies and an MPL-2.0 license.
- Screenshots of the same page differ between macOS and Linux (font hinting and anti-aliasing), and can differ by a few pixels between x86-64 and Arm.

## Decision

We will run browser tests with Vitest browser mode and the Playwright provider, in Chromium only, in `apps/www/tests`. The tests render the whole site at a route, with the settings that a visitor picks, rather than each component on its own.

- **Accessibility.** axe-core runs on every route in `apps/www/src/docs/nav.ts`, in light and dark mode, and on 11 pages right to left. It checks the WCAG 2.0, 2.1, and 2.2 A and AA rules and the best practices. A serious or critical violation fails. A rule can be turned off only for one page, with the reason in the test file.
- **Visual regression.** `toMatchScreenshot` compares the preview of each demo in light and dark mode, each theme preset on three pages in both modes, and six pages right to left. Any changed pixel fails.
- **Stable screenshots.** Chromium runs with reduced motion, the `en-US` locale, and the UTC time zone. The tests freeze `Date`, seed `Math.random`, wait for the demos, the fonts, and the animations that end, and unstick the site header.
- **Reference screenshots come from one environment**: the official Playwright image for the pinned Playwright version, on x86-64 Linux. CI runs the job in that image. People run the same image with Docker through `vp run test:visual`. The visual tests fail on macOS and Windows, and `.gitignore` ignores screenshots from them.
- **CI.** A separate `Browser tests` job runs both suites, so `Ready` stays as fast as before. `vp run ready` does not run the browser tests, so it works without a browser. The **Update screenshots** workflow (`workflow_dispatch`) makes the reference screenshots in CI and uploads them as an artifact.

## Alternatives considered

| Option | Advantages | Disadvantages | Why not chosen |
| --- | --- | --- | --- |
| Playwright Test (`@playwright/test`) against `vp dev` or `vp preview` | Its own screenshot assertions and trace viewer. Tests the built site over HTTP. | A second test runner and config next to Vitest. Needs a running server. Its imports do not come through `vite-plus`. | Vitest browser mode does the same work in the toolchain we already use. We found no hard blocker. |
| axe in jsdom (`vitest-axe` or `jest-axe`) | Fast. No browser. | axe turns off color contrast and other layout rules in jsdom. | It misses the violations that matter most for a colorful library. |
| A hosted visual review service (Chromatic, Percy, Argos) | Review screens, approvals in the pull request, many browsers. | A paid account and a third party that receives every screenshot. Chromatic needs Storybook. | Bloopy has no Storybook, and the site already shows every demo. We can add a service later on top of the same tests. |
| Reference screenshots from macOS, with a large tolerance | Contributors on a Mac update them without Docker. | A tolerance large enough for font differences also hides real changes, such as a changed glyph or a thin border. | It would make the test too weak to trust. |
| All three browsers (Chromium, Firefox, WebKit) | Catches engine differences, such as Safari scrolling. | Three times the screenshots and the run time. WebKit on Linux is not Safari. | Chromium first. Revisit for v1 if engine bugs show up. |

## Consequences

**Positive:**

- Contrast, scrollable regions, and accessible names are checked in a real layout on every page and in every mode. The first run found that `Calendar` day names did not contain the number people see, which is now fixed.
- A change to a token, a preset, or a component that changes how a demo looks fails CI, with a diff image in the run's artifacts.
- The tests use the site and its demos, so a new component gets both checks when it gets a demo.

**Negative:**

- The repository stores about 280 reference screenshots (about 5 MB). Each change to a demo's look needs new reference screenshots in the same pull request.
- Contributors need Docker to update the screenshots locally, or they run the **Update screenshots** workflow and commit its artifact.
- On an Apple silicon Mac, Docker emulates x86-64, so a full visual run takes about two minutes.
- The tests check each page as it first renders. Content that opens later, such as dialogs, menus, and popovers, is not checked yet.
- Chromium makes a scroller with nothing focusable in it keyboard-focusable by itself. Safari does not. So `scrollable-region-focusable` flags the carousel, pull to refresh, and lesson complete. These are exceptions until we decide whether Bloopy scrollers become tab stops.

**Follow-up:**

- Decide whether `CarouselContent`, the `PullToRefresh` scroller, and the `LessonComplete` body become keyboard-focusable, and remove their exceptions.
- Add checks for open overlays: open each dialog, menu, and popover demo, then run axe and take a screenshot.
- Consider WebKit for the accessibility tests before v1.
