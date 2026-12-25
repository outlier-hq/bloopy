import { afterAll, describe, expect, it } from "vite-plus/test";
import { page, userEvent } from "vite-plus/test/browser";

import { leave, visit } from "./site.tsx";

/*
 * The search results load only when someone reaches for search. These tests check that people can
 * type before the results arrive, and that the text stays when they do.
 */

const input = () => page.getByRole("combobox", { name: "Search the docs" });

describe("site search", () => {
  afterAll(leave);

  it("keeps what people type while the results load, and opens the first match", async () => {
    await visit({ mode: "light", path: "/" });

    await userEvent.keyboard("/");

    // The plain input is there at once. It becomes a combobox when the results load.
    await expect
      .poll(() => document.activeElement?.getAttribute("aria-label"))
      .toBe("Search the docs");

    await userEvent.keyboard("tooltip");

    await expect.element(input()).toHaveValue("tooltip");
    await expect
      .element(page.getByRole("option", { name: /^Tooltip/u }).first())
      .toBeVisible();

    await userEvent.keyboard("{Enter}");

    await expect
      .poll(() => window.location.pathname)
      .toMatch(/\/docs\/tooltip$/u);
  });
});
