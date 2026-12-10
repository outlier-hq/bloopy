import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
  Menu,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "../src/index.ts";

const QuitDialog = ({ onQuit }: { onQuit: () => void }) => (
  <AlertDialog>
    <AlertDialogTrigger asChild>
      <Button>Quit</Button>
    </AlertDialogTrigger>
    <AlertDialogContent>
      <AlertDialogTitle>Quit the lesson?</AlertDialogTitle>
      <AlertDialogDescription>
        You will lose your progress.
      </AlertDialogDescription>
      <AlertDialogFooter>
        <AlertDialogClose asChild>
          <Button>Keep going</Button>
        </AlertDialogClose>
        <AlertDialogClose asChild onClick={onQuit}>
          <Button variant="destructive">Quit lesson</Button>
        </AlertDialogClose>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
);

describe("alert dialog", () => {
  afterEach(cleanup);

  it("asks the question with no close button and focuses the safe answer", async () => {
    render(<QuitDialog onQuit={vi.fn<() => void>()} />);

    await userEvent.click(screen.getByRole("button", { name: "Quit" }));

    const dialog = await screen.findByRole("alertdialog", {
      name: "Quit the lesson?",
    });

    expect(dialog.getAttribute("aria-describedby")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
    await waitFor(() => {
      expect(document.activeElement).toBe(
        screen.getByRole("button", { name: "Keep going" })
      );
    });
  });

  it("runs the destructive action and closes", async () => {
    const onQuit = vi.fn<() => void>();
    render(<QuitDialog onQuit={onQuit} />);

    await userEvent.click(screen.getByRole("button", { name: "Quit" }));
    await userEvent.click(
      await screen.findByRole("button", { name: "Quit lesson" })
    );

    expect(onQuit).toHaveBeenCalledOnce();
    await waitFor(() => {
      expect(screen.queryByRole("alertdialog")).toBeNull();
    });
  });
});

const LessonMenu = ({
  sheet,
  onShare,
}: {
  sheet?: boolean;
  onShare: () => void;
}) => (
  <Menu sheet={sheet}>
    <MenuTrigger asChild>
      <Button>Lesson options</Button>
    </MenuTrigger>
    <MenuContent>
      <MenuGroup>
        <MenuGroupLabel>Lesson</MenuGroupLabel>
        <MenuItem onClick={onShare}>Share</MenuItem>
        <MenuItem>Report a problem</MenuItem>
      </MenuGroup>
      <MenuSeparator />
      <MenuItem variant="destructive" disabled>
        Reset progress
      </MenuItem>
    </MenuContent>
  </Menu>
);

const stubPhone = (matches: boolean) => {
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
      matches,
      removeEventListener: vi.fn<MediaQueryList["removeEventListener"]>(),
    }))
  );
};

describe("menu", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("drops down a menu that the arrow keys move through", async () => {
    const onShare = vi.fn<() => void>();
    render(<LessonMenu sheet={false} onShare={onShare} />);

    screen.getByRole("button", { name: "Lesson options" }).focus();
    await userEvent.keyboard("{Enter}");

    const menu = await screen.findByRole("menu");

    expect(screen.getByRole("group", { name: "Lesson" })).toBeTruthy();
    expect(
      screen
        .getByRole("menuitem", { name: "Reset progress" })
        .getAttribute("aria-disabled")
    ).toBe("true");

    await waitFor(() => {
      expect(document.activeElement).toBe(
        screen.getByRole("menuitem", { name: "Share" })
      );
    });
    await userEvent.keyboard("{ArrowDown}");
    expect(document.activeElement).toBe(
      screen.getByRole("menuitem", { name: "Report a problem" })
    );

    await userEvent.keyboard("{ArrowUp}{Enter}");

    expect(onShare).toHaveBeenCalledOnce();
    await waitFor(() => {
      expect(menu.isConnected).toBeFalsy();
    });
  });

  it("slides up as a sheet of buttons named by its trigger", async () => {
    const onShare = vi.fn<() => void>();
    render(<LessonMenu sheet onShare={onShare} />);

    await userEvent.click(
      screen.getByRole("button", { name: "Lesson options" })
    );

    await expect(
      screen.findByRole("dialog", { name: "Lesson options" })
    ).resolves.toBeTruthy();
    expect(screen.getByRole("group", { name: "Lesson" })).toBeTruthy();
    expect(
      screen
        .getByRole("button", { name: "Reset progress" })
        .hasAttribute("disabled")
    ).toBeTruthy();

    await userEvent.click(screen.getByRole("button", { name: "Share" }));

    expect(onShare).toHaveBeenCalledOnce();
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });

  it("is a sheet on a phone and a dropdown elsewhere", async () => {
    stubPhone(true);
    const { unmount } = render(<LessonMenu onShare={vi.fn<() => void>()} />);

    await userEvent.click(
      screen.getByRole("button", { name: "Lesson options" })
    );

    await expect(screen.findByRole("dialog")).resolves.toBeTruthy();

    unmount();
    stubPhone(false);
    render(<LessonMenu onShare={vi.fn<() => void>()} />);

    await userEvent.click(
      screen.getByRole("button", { name: "Lesson options" })
    );

    await expect(screen.findByRole("menu")).resolves.toBeTruthy();
  });
});
