---
title: Browser tests
status: draft
owner: Founder
updated: 2026-12-25
---

# Browser tests

The tests in `packages/ui/tests` run in jsdom. jsdom has no layout and no colors, so it cannot check contrast or how a component looks. The browser tests in `apps/www/tests` fill that gap. They render the real site in a real browser. [ADR-0009](decision-records/0009-test-in-the-browser-with-vitest-and-playwright.md) records why they work this way.

| Test | File | What it checks | Browsers | Where it runs |
| --- | --- | --- | --- | --- |
| Accessibility | `apps/www/tests/a11y.test.tsx` | axe-core on every page of the site, in light and dark mode, and on a set of pages right to left. It also opens each overlay demo and runs axe-core with the overlay open. A serious or critical violation fails. | Chromium and WebKit | Any computer, and CI |
| Site search | `apps/www/tests/search.test.tsx` | People can type in the site search before its results load, and the text stays. It runs with the accessibility tests. | Chromium and WebKit | Any computer, and CI |
| Visual regression | `apps/www/tests/visual.test.tsx` | A screenshot of each demo in light and dark mode, each theme preset on a few pages, a few pages right to left, and the popup of each open overlay in light, dark, and right to left. Any changed pixel fails. | Chromium | Linux only: Docker or CI |

The accessibility tests also run in WebKit, the engine of Safari, because most phone users of a touch-first library are on iOS. A screenshot from WebKit would differ from Chromium's, so the visual tests run only in Chromium.

`vp run ready` does not run the browser tests, so it works without a browser. CI runs them next to `Ready`, in three `Browser tests` jobs at the same time: axe in Chromium, axe in WebKit, and the screenshots.

## Run the accessibility tests

Install Chromium and WebKit for Playwright once:

```sh
vp exec playwright install chromium webkit
```

Then run the tests from the repository root:

```sh
vp run test:a11y
vp run test:a11y -t "/docs/button"   # one page
```

A failure names the browser, such as `a11y (webkit)`, and lists each violation: the axe rule, its impact, and the first elements that fail. WebKit on macOS is close to the WebKit that CI runs on Linux, but not the same.

### Open overlays

A page renders dialogs, sheets, popovers, menus, selects, comboboxes, and the command palette closed. `apps/www/tests/overlays.ts` lists the demos that open one, and opens each: it clicks the demo's first popup trigger, or does what the list says, such as a right-click for a context menu. Then it moves the pointer away, so the checks see the colors at rest, and waits until the popup is still.

When you add a demo that opens an overlay, add it to `overlayDemos`. Its new screenshots fail until you make them.

### When a rule fails

Fix the component or the site. When the violation is a false positive, or the fix needs a design decision, add an entry to `exceptions` in `a11y.test.tsx` for that one page, or for that one demo with its overlay open, with the reason. Give it a `browser` when only one browser fails. Do not turn a rule off for every page. List each new exception in the pull request.

## Run the visual tests

Fonts and anti-aliasing differ between operating systems, so the reference screenshots come from Linux on x86-64, in the official Playwright Docker image. The tests fail on macOS and Windows with a message that points here.

You need Docker (or OrbStack). From the repository root:

```sh
vp run test:visual                    # compare with the reference screenshots
vp run test:visual -t "dark mode"     # only some tests
vp run test:visual --update           # write new reference screenshots
```

The script `apps/www/tests/docker/run.sh` builds a small image from the Playwright image, mounts the repository, and keeps the container's `node_modules` in Docker volumes. It runs the image for x86-64, as CI does. On an Apple silicon Mac, Docker emulates it, so the first run takes a few minutes.

The reference screenshots are in `apps/www/tests/__screenshots__/visual.test.tsx/`, in one folder per group: `light`, `dark`, `rtl`, one folder for each preset, such as `theme-lagoon/dark`, and `open/light`, `open/dark`, and `open/rtl` for the open overlays.

### When a screenshot changes

When a test fails, Vitest saves the new screenshot and a diff in `apps/www/.vitest/`. In CI, download the `browser-test-failures-visual` artifact from the run.

- If the change is a bug, fix it.
- If the change is on purpose, update the reference screenshots with `vp run test:visual --update`, and look at each changed image before you commit it.

A new demo has no reference screenshot, so its test fails until you run the update. When you remove a demo, delete its screenshots.

You can also make the screenshots in CI. Run the **Update screenshots** workflow on your branch from the Actions tab. It makes every reference screenshot from scratch and uploads them as the `screenshots` artifact. Replace the contents of `apps/www/tests/__screenshots__/` with the artifact, and commit it.

### Why the screenshots stay the same

- Chromium runs with reduced motion, the `en-US` locale, and the UTC time zone.
- The tests freeze the date on 2026-06-15 and seed `Math.random`, so calendars, countdowns, and confetti draw the same way each run.
- The tests wait for the demos, the fonts, and the animations that end. Then Vitest takes screenshots until two in a row match.
- The site header does not stick to the top, so it does not cover a demo.

## Update Playwright

The `playwright` version in `pnpm-workspace.yaml` must match the Docker image tag in three places: `.github/workflows/ci.yml`, `.github/workflows/screenshots.yml`, and `apps/www/tests/docker/Dockerfile`. Change all four together. A new Chromium can draw a few pixels differently, so update the reference screenshots in the same pull request.

`@vitest/browser-playwright` must match the Vitest version that `vite-plus` bundles.
