import { act, cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import {
  Avatar,
  Button,
  Choice,
  ChoiceGroup,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
  TabBar,
  TabBarItem,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  Toaster,
  dismissToast,
  toast,
} from "../src/index.ts";

describe("surfaces and overlays", () => {
  afterEach(() => {
    act(() => {
      dismissToast();
    });
    cleanup();
  });

  it("shows initials when an avatar has no picture", () => {
    render(<Avatar name="Ada Lovelace" />);

    expect(screen.getByText("AL")).toBeTruthy();
    expect(screen.getByText("Ada Lovelace")).toBeTruthy();
  });

  // `"🦄"[0]` is half of a surrogate pair, which shows as "�".
  it("keeps a whole emoji or accented letter in the initials", () => {
    render(
      <>
        <Avatar name="🦄 Kim" />
        <Avatar name="👩‍💻 Dev" />
        <Avatar name={"e\u0301lise Moreau"} />
      </>
    );

    expect(screen.getByText("🦄K")).toBeTruthy();
    expect(screen.getByText("👩‍💻D")).toBeTruthy();
    expect(screen.getByText("E\u0301M")).toBeTruthy();
  });

  it("marks a checked answer", async () => {
    render(
      <ChoiceGroup aria-label="Fruit">
        <Choice value="apple">Apple</Choice>
        <Choice value="carrot" status="incorrect">
          Carrot
        </Choice>
      </ChoiceGroup>
    );

    await userEvent.click(screen.getByRole("radio", { name: "Apple" }));

    expect(
      screen.getByRole("radio", { name: "Apple" }).getAttribute("aria-checked")
    ).toBe("true");
    expect(screen.getByRole("radio", { name: "Carrot" }).dataset.status).toBe(
      "incorrect"
    );
  });

  it("opens a dialog from its trigger", async () => {
    render(
      <Dialog>
        <DialogTrigger render={<Button />}>Quit</DialogTrigger>
        <DialogContent>
          <DialogTitle>Quit the lesson?</DialogTitle>
        </DialogContent>
      </Dialog>
    );

    await userEvent.click(screen.getByRole("button", { name: "Quit" }));

    await expect(
      screen.findByRole("dialog", { name: "Quit the lesson?" })
    ).resolves.toBeTruthy();
  });

  it("opens a sheet from its trigger", async () => {
    render(
      <Sheet>
        <SheetTrigger render={<Button />}>Results</SheetTrigger>
        <SheetContent>
          <SheetTitle>Nice work!</SheetTitle>
        </SheetContent>
      </Sheet>
    );

    await userEvent.click(screen.getByRole("button", { name: "Results" }));

    await expect(
      screen.findByRole("dialog", { name: "Nice work!" })
    ).resolves.toBeTruthy();
  });

  it("stops a sheet at its snap point", async () => {
    // jsdom has no layout. Give the viewport and the popup the same height, like a long sheet.
    const offsetHeight = vi
      .spyOn(HTMLElement.prototype, "offsetHeight", "get")
      .mockReturnValue(800);

    render(
      <Sheet open snapPoints={[0.5, 1]} defaultSnapPoint={0.5}>
        <SheetContent>
          <SheetTitle>Lessons</SheetTitle>
        </SheetContent>
      </Sheet>
    );

    const sheet = await screen.findByRole("dialog", { name: "Lessons" });

    expect(sheet.style.getPropertyValue("--drawer-snap-point-offset")).toBe(
      "400px"
    );

    offsetHeight.mockRestore();
  });

  it("switches tabs", async () => {
    render(
      <Tabs defaultValue="learn">
        <TabsList>
          <TabsTab value="learn">Learn</TabsTab>
          <TabsTab value="practice">Practice</TabsTab>
        </TabsList>
        <TabsPanel value="learn">Learn panel</TabsPanel>
        <TabsPanel value="practice">Practice panel</TabsPanel>
      </Tabs>
    );

    await userEvent.click(screen.getByRole("tab", { name: "Practice" }));

    expect(screen.getByRole("tabpanel").textContent).toBe("Practice panel");
  });

  it("shows a toast", async () => {
    render(<Toaster />);

    act(() => {
      toast({ title: "Correct!", tone: "success" });
    });

    await expect(screen.findByText("Correct!")).resolves.toBeTruthy();
  });

  it("shows warning and destructive toasts", async () => {
    render(<Toaster />);

    act(() => {
      toast({ title: "Low on hearts", tone: "warning" });
      toast({ title: "Wrong answer", tone: "destructive" });
    });

    await expect(screen.findByText("Low on hearts")).resolves.toBeTruthy();
    await expect(screen.findByText("Wrong answer")).resolves.toBeTruthy();
  });

  it("marks the current tab bar item as the page", () => {
    render(
      <TabBar aria-label="Main">
        <TabBarItem icon="🏠" label="Learn" active />
        <TabBarItem icon="👤" label="Profile" />
      </TabBar>
    );

    expect(
      screen
        .getByRole("button", { name: /Learn/u })
        .getAttribute("aria-current")
    ).toBe("page");
  });

  it("renders a tab bar item as a link", () => {
    render(
      <TabBarItem
        icon="🏠"
        label="Learn"
        nativeButton={false}
        render={<a href="/learn">Learn</a>}
      />
    );

    expect(document.querySelector("a")?.getAttribute("href")).toBe("/learn");
  });
});
