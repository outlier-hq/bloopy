import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { useState } from "react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  CommandPalette,
  CommandPaletteContent,
  CommandPaletteEmpty,
  CommandPaletteFooter,
  CommandPaletteGroup,
  CommandPaletteInput,
  CommandPaletteItem,
  CommandPaletteList,
  CommandPaletteTrigger,
  ContextMenu,
  ContextMenuContent,
  ContextMenuTrigger,
  Kbd,
  KbdGroup,
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
  Menubar,
  MenubarContent,
  MenubarMenu,
  MenubarTrigger,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "../src/index.ts";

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

describe("kbd", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("nests keys in a group, as HTML marks a shortcut", () => {
    const { container } = render(
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    );

    expect(container.querySelectorAll("kbd > kbd")).toHaveLength(2);
    expect(container.textContent).toBe("CtrlK");
  });
});

describe("breadcrumb", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("is a named nav with an ordered list and the current page last", async () => {
    const onOpen = vi.fn<() => void>();

    render(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/courses">Courses</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <Menu sheet={false}>
              <MenuTrigger asChild>
                <BreadcrumbEllipsis />
              </MenuTrigger>
              <MenuContent>
                <MenuItem onClick={onOpen}>Spanish</MenuItem>
              </MenuContent>
            </Menu>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Food and drink</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    );

    const nav = screen.getByRole("navigation", { name: "Breadcrumb" });
    const list = nav.querySelector("ol");

    expect(list).toBeTruthy();
    // Separators are hidden, so a screen reader counts only the pages.
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByRole("link", { name: "Courses" })).toBeTruthy();
    expect(
      screen.getByText("Food and drink").getAttribute("aria-current")
    ).toBe("page");

    await userEvent.click(
      screen.getByRole("button", { name: "Show more pages" })
    );
    await userEvent.click(
      await screen.findByRole("menuitem", { name: "Spanish" })
    );

    expect(onOpen).toHaveBeenCalledOnce();
  });
});

describe("context menu", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("opens a menu of the same items on right-click", async () => {
    const onShare = vi.fn<() => void>();

    render(
      <ContextMenu>
        <ContextMenuTrigger>Lesson card</ContextMenuTrigger>
        <ContextMenuContent>
          <MenuItem onClick={onShare}>Share</MenuItem>
          <MenuItem>Save for later</MenuItem>
        </ContextMenuContent>
      </ContextMenu>
    );

    fireEvent.contextMenu(screen.getByText("Lesson card"), {
      clientX: 20,
      clientY: 20,
    });

    const menu = await screen.findByRole("menu");

    await userEvent.click(screen.getByRole("menuitem", { name: "Share" }));

    expect(onShare).toHaveBeenCalledOnce();
    await waitFor(() => {
      expect(menu.isConnected).toBeFalsy();
    });
  });

  it("stays a dropdown inside a menu that is a sheet", async () => {
    render(
      <Menu sheet defaultOpen>
        <MenuContent>
          <ContextMenu>
            <ContextMenuTrigger>Photo</ContextMenuTrigger>
            <ContextMenuContent>
              <MenuItem>Copy</MenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </MenuContent>
      </Menu>
    );

    fireEvent.contextMenu(await screen.findByText("Photo"));

    await expect(
      screen.findByRole("menuitem", { name: "Copy" })
    ).resolves.toBeTruthy();
  });
});

describe("menubar", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("moves between its menus with the arrow keys", async () => {
    const onNew = vi.fn<() => void>();

    render(
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenuItem onClick={onNew}>New lesson</MenuItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenuItem>Zoom in</MenuItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    );

    expect(screen.getByRole("menubar")).toBeTruthy();

    screen.getByRole("menuitem", { name: "File" }).focus();
    await userEvent.keyboard("{ArrowRight}");

    expect(document.activeElement).toBe(
      screen.getByRole("menuitem", { name: "View" })
    );

    await userEvent.keyboard("{ArrowLeft}{Enter}");
    await userEvent.click(
      await screen.findByRole("menuitem", { name: "New lesson" })
    );

    expect(onNew).toHaveBeenCalledOnce();
  });
});

describe("navigation menu", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("opens a panel of links from its trigger", async () => {
    render(
      <NavigationMenu aria-label="Site">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Courses</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="/spanish" active>
                <span>Spanish</span>
                <span>Start with greetings.</span>
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink variant="trigger" href="/pricing">
              Pricing
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    );

    expect(screen.getByRole("navigation", { name: "Site" })).toBeTruthy();

    const trigger = screen.getByRole("button", { name: "Courses" });

    await userEvent.click(trigger);

    const link = await screen.findByRole("link", { name: /Spanish/u });

    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(link.getAttribute("aria-current")).toBe("page");
    expect(screen.getByRole("link", { name: "Pricing" })).toBeTruthy();
  });
});

const AppSidebar = ({
  onOpenChange,
}: {
  onOpenChange?: (open: boolean) => void;
}) => (
  <SidebarProvider onOpenChange={onOpenChange}>
    <Sidebar>
      <SidebarContent>
        <SidebarGroup label="Learn">
          <SidebarItem href="#home" active icon={<svg />}>
            Home
          </SidebarItem>
          <SidebarItem href="#practice" icon={<svg />}>
            Practice
          </SidebarItem>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
    <main>
      <SidebarTrigger />
    </main>
  </SidebarProvider>
);

describe("sidebar", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("marks the current page in a named group", () => {
    stubPhone(false);
    render(<AppSidebar />);

    expect(screen.getByRole("group", { name: "Learn" })).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "Home" }).getAttribute("aria-current")
    ).toBe("page");
    expect(
      screen
        .getByRole("link", { name: "Practice" })
        .hasAttribute("aria-current")
    ).toBeFalsy();
  });

  it("collapses to icons on a wide screen and keeps the names", async () => {
    stubPhone(false);
    const onOpenChange = vi.fn<(open: boolean) => void>();
    render(<AppSidebar onOpenChange={onOpenChange} />);

    const nav = screen.getByRole("navigation", { name: "Main" });
    const trigger = screen.getByRole("button", { name: "Sidebar" });

    expect(trigger.getAttribute("aria-controls")).toBe(nav.id);

    await userEvent.click(trigger);

    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(nav.dataset.state).toBe("collapsed");
    expect(screen.getByRole("link", { name: "Home" })).toBeTruthy();
  });

  it("is a sheet on a phone that closes when people pick a page", async () => {
    stubPhone(true);
    render(<AppSidebar />);

    expect(screen.queryByRole("navigation", { name: "Main" })).toBeNull();

    await userEvent.click(screen.getByRole("button", { name: "Sidebar" }));

    await expect(
      screen.findByRole("dialog", { name: "Main" })
    ).resolves.toBeTruthy();

    await userEvent.click(screen.getByRole("link", { name: "Practice" }));

    await waitFor(() => {
      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });
});

const groups = [
  {
    items: [
      { label: "New lesson", value: "new-lesson" },
      { label: "Practice", value: "practice" },
    ],
    value: "Lessons",
  },
  {
    items: [{ label: "Dark mode", value: "dark-mode" }],
    value: "Settings",
  },
];

const Palette = ({ onRun }: { onRun: (command: string) => void }) => {
  const [open, setOpen] = useState(false);

  return (
    <CommandPalette open={open} onOpenChange={setOpen} sheet={false}>
      <CommandPaletteTrigger>Search</CommandPaletteTrigger>
      <CommandPaletteContent>
        <CommandPaletteInput placeholder="Search for a command" />
        <CommandPaletteList>
          <CommandPaletteEmpty />
          {groups.map((group) => (
            <CommandPaletteGroup key={group.value} heading={group.value}>
              {group.items.map((item) => (
                <CommandPaletteItem
                  key={item.value}
                  value={item.label}
                  onSelect={() => {
                    onRun(item.value);
                  }}
                >
                  {item.label}
                </CommandPaletteItem>
              ))}
            </CommandPaletteGroup>
          ))}
        </CommandPaletteList>
        <CommandPaletteFooter />
      </CommandPaletteContent>
    </CommandPalette>
  );
};

describe("command palette", () => {
  beforeEach(() => {
    // cmdk measures the list. jsdom has no layout, so the observer does nothing.
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe = vi.fn<() => void>();
        unobserve = vi.fn<() => void>();
        disconnect = vi.fn<() => void>();
      }
    );
    // cmdk scrolls the chosen command into view. jsdom does not scroll.
    Element.prototype.scrollIntoView = () => {
      // Nothing to scroll.
    };
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("filters commands as people type and runs one with Enter", async () => {
    const onRun = vi.fn<(command: string) => void>();
    render(<Palette onRun={onRun} />);

    await userEvent.click(screen.getByRole("button", { name: "Search" }));

    await expect(
      screen.findByRole("dialog", { name: "Command palette" })
    ).resolves.toBeTruthy();

    const input = screen.getByRole("combobox", { name: "Search commands" });

    await waitFor(() => {
      expect(document.activeElement).toBe(input);
    });
    expect(screen.getByRole("group", { name: "Lessons" })).toBeTruthy();
    expect(screen.getAllByRole("option")).toHaveLength(3);

    await userEvent.type(input, "dark");

    expect(screen.getAllByRole("option")).toHaveLength(1);

    await userEvent.keyboard("{Enter}");

    expect(onRun).toHaveBeenCalledWith("dark-mode");
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });

  it("says kindly when nothing matches", async () => {
    render(<Palette onRun={vi.fn<(command: string) => void>()} />);

    await userEvent.click(screen.getByRole("button", { name: "Search" }));
    await userEvent.type(
      await screen.findByRole("combobox", { name: "Search commands" }),
      "zzz"
    );

    expect(screen.queryAllByRole("option")).toHaveLength(0);
    expect(
      screen.getByText("No commands match that. Try another word.")
    ).toBeTruthy();
  });

  it("is a sheet on a phone", async () => {
    stubPhone(true);

    render(
      <CommandPalette defaultOpen>
        <CommandPaletteContent>
          <CommandPaletteInput />
        </CommandPaletteContent>
      </CommandPalette>
    );

    await expect(
      screen.findByRole("dialog", { name: "Command palette" })
    ).resolves.toBeTruthy();
    expect(
      screen.getByRole("combobox", { name: "Search commands" })
    ).toBeTruthy();
  });
});
