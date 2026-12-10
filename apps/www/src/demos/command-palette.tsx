import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  CommandPalette,
  CommandPaletteCollection,
  CommandPaletteContent,
  CommandPaletteEmpty,
  CommandPaletteFooter,
  CommandPaletteGroup,
  CommandPaletteGroupLabel,
  CommandPaletteInput,
  CommandPaletteItem,
  CommandPaletteList,
  CommandPaletteTrigger,
} from "@/components/ui/command-palette";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { toast } from "@/components/ui/toast";

interface Command {
  value: string;
  label: string;
  icon: string;
  keys?: string[];
}

interface Group {
  value: string;
  items: Command[];
}

const groups: Group[] = [
  {
    items: [
      {
        icon: "M12 5v14M5 12h14",
        keys: ["N"],
        label: "New lesson",
        value: "new-lesson",
      },
      {
        icon: "M5 4h10l4 4v12H5ZM9 12h6M9 16h6",
        keys: ["P"],
        label: "Practice mistakes",
        value: "practice",
      },
      {
        icon: "M7 4h10v5a5 5 0 0 1-10 0ZM12 14v4M8 20h8",
        label: "Open leagues",
        value: "leagues",
      },
    ],
    value: "Learn",
  },
  {
    items: [
      {
        icon: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z",
        label: "Turn on dark mode",
        value: "dark-mode",
      },
      {
        icon: "M5 9v6h4l5 4V5L9 9Z",
        label: "Turn on sound",
        value: "sound",
      },
      {
        icon: "M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8ZM4.5 20a7.5 7.5 0 0 1 15 0",
        label: "Edit profile",
        value: "profile",
      },
    ],
    value: "Settings",
  },
];

/* Macs say ⌘ K, and other computers Ctrl K. */
const mac = /Mac|iPhone|iPad/u.test(navigator.userAgent);

export const Demo = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Ctrl K, or ⌘ K on a Mac, opens and closes the palette from anywhere on the page.
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };

    // Listen in the capture phase, so the palette gets the keys before other shortcuts on the page.
    window.addEventListener("keydown", onKeyDown, { capture: true });

    return () => {
      window.removeEventListener("keydown", onKeyDown, { capture: true });
    };
  }, []);

  return (
    <CommandPalette open={open} onOpenChange={setOpen}>
      <CommandPaletteTrigger asChild>
        <Button variant="secondary">
          Search
          <KbdGroup className="pointer-coarse:hidden">
            {mac ? (
              <Kbd>
                <span aria-hidden="true">⌘</span>
                <span className="sr-only">Command</span>
              </Kbd>
            ) : (
              <Kbd>Ctrl</Kbd>
            )}
            <Kbd>K</Kbd>
          </KbdGroup>
        </Button>
      </CommandPaletteTrigger>
      <CommandPaletteContent
        items={groups}
        itemToStringValue={(item: Command) => item.label}
      >
        <CommandPaletteInput placeholder="Search for a command" />
        <CommandPaletteEmpty />
        <CommandPaletteList>
          {(group: Group) => (
            <CommandPaletteGroup key={group.value} items={group.items}>
              <CommandPaletteGroupLabel>{group.value}</CommandPaletteGroupLabel>
              <CommandPaletteCollection>
                {(item: Command) => (
                  <CommandPaletteItem
                    key={item.value}
                    value={item}
                    onClick={() => {
                      toast({ title: item.label });
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.75}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d={item.icon} />
                    </svg>
                    <span className="min-w-0 flex-1 truncate">
                      {item.label}
                    </span>
                    {item.keys === undefined ? null : (
                      <KbdGroup className="pointer-coarse:hidden">
                        {item.keys.map((key) => (
                          <Kbd key={key}>{key}</Kbd>
                        ))}
                      </KbdGroup>
                    )}
                  </CommandPaletteItem>
                )}
              </CommandPaletteCollection>
            </CommandPaletteGroup>
          )}
        </CommandPaletteList>
        <CommandPaletteFooter />
      </CommandPaletteContent>
    </CommandPalette>
  );
};
