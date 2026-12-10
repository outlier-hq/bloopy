import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import {
  Button,
  ButtonGroup,
  ButtonGroupSeparator,
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "../src/index.ts";

// The menu reads the screen size to choose between a dropdown and a sheet. jsdom has no screen.
const stubDesktop = () => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn<
      (
        query: string
      ) => Pick<
        MediaQueryList,
        "matches" | "addEventListener" | "removeEventListener"
      >
    >(() => ({
      addEventListener: vi.fn<MediaQueryList["addEventListener"]>(),
      matches: false,
      removeEventListener: vi.fn<MediaQueryList["removeEventListener"]>(),
    }))
  );
};

describe(ButtonGroup, () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("is a named group of buttons that each take a tab stop", async () => {
    const user = userEvent.setup();
    const onPrevious = vi.fn<() => void>();
    render(
      <ButtonGroup aria-label="Lessons">
        <Button onClick={onPrevious}>Previous</Button>
        <Button>Next</Button>
      </ButtonGroup>
    );

    const group = screen.getByRole("group", { name: "Lessons" });

    expect(group.dataset.orientation).toBe("horizontal");

    await user.tab();
    await user.keyboard("{Enter}");

    expect(onPrevious).toHaveBeenCalledOnce();

    await user.tab();

    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Next" })
    );
  });

  it("squares the inner corners with logical sides, so it mirrors right to left", () => {
    render(
      <ButtonGroup aria-label="Lessons">
        <Button>Previous</Button>
        <Button>Next</Button>
      </ButtonGroup>
    );

    const { className } = screen.getByRole("group");

    expect(className).toContain("*:not-first:rounded-s-none");
    expect(className).toContain("*:not-last:rounded-e-none");
  });

  it("runs the separator across the group", () => {
    const { rerender } = render(
      <ButtonGroup aria-label="Save">
        <Button>Save</Button>
        <ButtonGroupSeparator />
        <Button>More</Button>
      </ButtonGroup>
    );

    expect(screen.getByRole("separator").getAttribute("aria-orientation")).toBe(
      "vertical"
    );

    rerender(
      <ButtonGroup aria-label="Save" orientation="vertical">
        <Button>Save</Button>
        <ButtonGroupSeparator />
        <Button>More</Button>
      </ButtonGroup>
    );

    expect(screen.getByRole("separator").getAttribute("aria-orientation")).toBe(
      "horizontal"
    );
    expect(screen.getByRole("group").className).toContain("flex-col");
  });

  it("holds a split button that opens a menu", async () => {
    const user = userEvent.setup();
    stubDesktop();
    render(
      <ButtonGroup aria-label="Publish">
        <Button>Publish</Button>
        <ButtonGroupSeparator />
        <Menu>
          <MenuTrigger asChild>
            <Button aria-label="More ways to publish" />
          </MenuTrigger>
          <MenuContent>
            <MenuItem>Schedule for later</MenuItem>
          </MenuContent>
        </Menu>
      </ButtonGroup>
    );

    await user.click(
      screen.getByRole("button", { name: "More ways to publish" })
    );

    await expect(
      screen.findByRole("menuitem", { name: "Schedule for later" })
    ).resolves.toBeTruthy();
  });
});
