import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DirectionProvider,
  Progress,
  Slider,
  Switch,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  XpBar,
  useDirection,
} from "../src/index.ts";

const Rtl = ({ children }: { children: ReactNode }) => (
  <div dir="rtl">
    <DirectionProvider direction="rtl">{children}</DirectionProvider>
  </div>
);

const ShowDirection = () => <p>{useDirection()}</p>;

describe("right to left", () => {
  afterEach(() => {
    cleanup();
  });

  it("gives components the direction", () => {
    render(
      <>
        <ShowDirection />
        <Rtl>
          <ShowDirection />
        </Rtl>
      </>
    );

    expect(
      screen.getAllByRole("paragraph").map((line) => line.textContent)
    ).toStrictEqual(["ltr", "rtl"]);
  });

  it("moves a slider toward the start with the right arrow key", () => {
    const onValueChange = vi.fn<(value: number | readonly number[]) => void>();

    render(
      <Rtl>
        <Slider
          defaultValue={50}
          thumbLabel="Volume"
          onValueChange={onValueChange}
        />
      </Rtl>
    );

    fireEvent.keyDown(screen.getByRole("slider", { name: "Volume" }), {
      key: "ArrowRight",
    });

    expect(onValueChange.mock.calls[0]?.[0]).toBe(49);
  });

  it("moves to the next tab with the left arrow key", async () => {
    render(
      <Rtl>
        <Tabs defaultValue="learn">
          <TabsList>
            <TabsTab value="learn">Learn</TabsTab>
            <TabsTab value="practice">Practice</TabsTab>
            <TabsTab value="shop">Shop</TabsTab>
          </TabsList>
          <TabsPanel value="learn">Learn panel</TabsPanel>
        </Tabs>
      </Rtl>
    );

    screen.getByRole("tab", { name: "Learn" }).focus();
    await userEvent.keyboard("{ArrowLeft}");

    expect(document.activeElement).toBe(
      screen.getByRole("tab", { name: "Practice" })
    );
  });

  it("mirrors the switch thumb and the bar fills", () => {
    render(
      <Rtl>
        <Switch aria-label="Sound" defaultChecked />
        <Progress aria-label="Lesson" value={40} />
        <XpBar value={20} max={50} />
      </Rtl>
    );

    const thumb = screen.getByRole("switch", {
      name: "Sound",
    }).firstElementChild;

    expect(thumb?.className).toMatch(/rtl:data-checked:-translate-x-6/u);

    for (const bar of screen.getAllByRole("progressbar")) {
      expect(bar.firstElementChild?.className).toMatch(/rtl:-scale-x-100/u);
    }
  });

  it("puts the dialog close button at the end", () => {
    render(
      <Rtl>
        <Dialog open>
          <DialogContent>
            <DialogTitle>Quit the lesson?</DialogTitle>
          </DialogContent>
        </Dialog>
      </Rtl>
    );

    const close = screen.getByRole("button", { name: "Close" });

    expect(close.className).toMatch(/\bend-4\b/u);
    expect(close.className).not.toMatch(/\bright-4\b/u);
  });
});

/*
 * Components use logical sides (`ps-4`, `me-2`, `start-0`, `text-start`), so they mirror in a
 * right-to-left layout. These physical classes are on purpose.
 */
const allowed = new Map([
  // The fill sits inside a track that mirrors with `rtl:-scale-x-100`.
  ["progress.tsx", ["-left-8"]],
  ["xp-bar.tsx", ["-left-8", "left-0", "right-0"]],
  // Base UI measures the active tab from the physical left edge.
  ["tabs.tsx", ["left-0"]],
  // `offsetLeft` measures the chosen segment from the physical left edge.
  ["segmented-control.tsx", ["left-0"]],
  // The toast spans the full width, and the swipe directions are physical.
  ["toast.tsx", ["left-0", "right-0", "left-4", "right-4"]],
  // A shine that sweeps across a round medal.
  ["achievement.tsx", ["left-0"]],
]);

const physical =
  /^-?(?:left|right|ml|mr|pl|pr|scroll-ml|scroll-mr|scroll-pl|scroll-pr|border-l|border-r|rounded-l|rounded-r|rounded-tl|rounded-tr|rounded-bl|rounded-br)-(?:\d|px|full|auto|\[|\()|^(?:text|float|clear)-(?:left|right)$/u;

/* The utility without its variants: `rtl:data-checked:-translate-x-6` becomes `-translate-x-6`. */
const utility = (token: string) => {
  let depth = 0;
  let start = 0;

  for (let index = 0; index < token.length; index += 1) {
    const character = token[index];

    if (character === "[" || character === "(") {
      depth += 1;
    } else if (character === "]" || character === ")") {
      depth -= 1;
    } else if (character === ":" && depth === 0) {
      start = index + 1;
    }
  }

  return token.slice(start).replace(/^!/u, "");
};

describe("component classes", () => {
  const folder = path.join(import.meta.dirname, "../src/components");

  it("use logical sides, so they mirror right to left", () => {
    const found: string[] = [];

    for (const file of readdirSync(folder)) {
      const source = readFileSync(path.join(folder, file), "utf-8");
      const strings = source.match(/"[^"\n]*"/gu) ?? [];

      for (const token of strings.flatMap((text) =>
        text.slice(1, -1).split(/\s+/u)
      )) {
        const base = utility(token);
        // Popup sides such as `data-[side=left]` are physical by definition.
        const sided = /data-\[side=(?:left|right)\]/u.test(token);

        if (
          physical.test(base) &&
          !sided &&
          !(allowed.get(file) ?? []).includes(base)
        ) {
          found.push(`${file}: ${token}`);
        }
      }
    }

    expect(found).toStrictEqual([]);
  });
});
