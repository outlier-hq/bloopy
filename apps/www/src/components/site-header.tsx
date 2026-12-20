import { Suspense, lazy } from "react";

import { IconButton, buttonStyles } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

import { Link, usePath } from "../lib/router.tsx";
import { useSettings } from "../lib/settings.tsx";
import {
  DirectionIcon,
  GitHubIcon,
  LanguageIcon,
  MenuIcon,
  MoonIcon,
  SoundOffIcon,
  SoundOnIcon,
  SunIcon,
} from "./icons.tsx";
import { Logo } from "./logo.tsx";
import { SiteSearch } from "./site-search.tsx";

const links = [
  { title: "Docs", to: "/docs" },
  { title: "Components", to: "/docs/button" },
  { title: "Blocks", to: "/blocks" },
  { title: "Themes", to: "/themes" },
  { title: "Demo", to: "/demo" },
  { title: "Changelog", to: "/changelog" },
];

const isDark = () => document.documentElement.classList.contains("dark");

const SoundToggle = () => {
  const { sound, setSound } = useSettings();
  const label = sound ? "Turn sound off" : "Turn sound on";

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <IconButton
            aria-label={label}
            aria-pressed={sound}
            variant={sound ? "soft" : "ghost"}
            size="sm"
            cue={sound ? "toggle-off" : "toggle-on"}
            onClick={() => {
              setSound(!sound);
            }}
          />
        }
      >
        {sound ? <SoundOnIcon /> : <SoundOffIcon />}
      </TooltipTrigger>
      <TooltipContent>{sound ? "Sound is on" : "Sound is off"}</TooltipContent>
    </Tooltip>
  );
};

const DirectionToggle = () => {
  const { direction, setDirection } = useSettings();
  const rtl = direction === "rtl";

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <IconButton
            aria-label="Right-to-left layout"
            aria-pressed={rtl}
            variant={rtl ? "soft" : "ghost"}
            size="sm"
            onClick={() => {
              setDirection(rtl ? "ltr" : "rtl");
            }}
          />
        }
      >
        <DirectionIcon />
      </TooltipTrigger>
      <TooltipContent>
        {rtl ? "Right to left is on" : "Right to left is off"}
      </TooltipContent>
    </Tooltip>
  );
};

/*
 * The language menu loads on its own, so Base UI's menu stays out of the main bundle. Until it
 * arrives, the same button shows without the menu.
 */
const LanguageMenu = lazy(async () => {
  const { LanguageMenu: Menu } = await import("./language-menu.tsx");

  return { default: Menu };
});

const LanguageMenuPlaceholder = () => {
  const { language } = useSettings();

  return (
    <IconButton
      aria-label="Component language"
      variant={language.code === "en" ? "ghost" : "soft"}
      size="sm"
      disabled
    >
      <LanguageIcon />
    </IconButton>
  );
};

const ThemeToggle = () => {
  const { setTheme } = useSettings();

  return (
    <IconButton
      aria-label="Switch between light and dark mode"
      variant="ghost"
      size="sm"
      onClick={() => {
        setTheme(isDark() ? "light" : "dark");
      }}
    >
      <SunIcon className="hidden dark:block" />
      <MoonIcon className="dark:hidden" />
    </IconButton>
  );
};

const GitHubLink = () => (
  <a
    href="https://github.com/outlier-hq/bloopy"
    aria-label="Bloopy on GitHub"
    className={buttonStyles({ size: "icon-sm", variant: "ghost" })}
  >
    <GitHubIcon />
  </a>
);

/* Small screens have no room for these in the header, so the menu sheet holds them there. */
const Settings = () => (
  <>
    <SoundToggle />
    <Suspense fallback={<LanguageMenuPlaceholder />}>
      <LanguageMenu />
    </Suspense>
    <DirectionToggle />
  </>
);

const menuItem = cn(
  buttonStyles({ block: true, size: "lg", variant: "secondary" }),
  "justify-start"
);

/** The sticky site header: logo, links, search, and the sound, direction, and theme settings. */
export const SiteHeader = () => {
  const path = usePath();

  return (
    <header className="border-border bg-background/85 sticky top-0 z-40 border-b-2 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4">
        <Logo className="me-auto" />
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              aria-current={path === link.to ? "page" : undefined}
              className="focus-ring text-muted-foreground hover:text-foreground aria-[current=page]:text-primary-ink rounded-lg px-3 py-2 text-sm font-extrabold transition-colors"
            >
              {link.title}
            </Link>
          ))}
        </nav>
        <SiteSearch />
        <span className="hidden items-center gap-2 sm:inline-flex">
          <Settings />
        </span>
        <ThemeToggle />
        <span className="hidden md:inline-flex">
          <GitHubLink />
        </span>
        <Sheet>
          <SheetTrigger
            render={
              <IconButton
                aria-label="Open the menu"
                variant="ghost"
                size="sm"
                className="md:hidden"
              />
            }
          >
            <MenuIcon />
          </SheetTrigger>
          <SheetContent>
            <SheetTitle>Menu</SheetTitle>
            <nav aria-label="Main" className="flex flex-col gap-2">
              {links.map((link) => (
                <SheetClose
                  key={link.to}
                  render={<Link to={link.to} />}
                  nativeButton={false}
                  className={menuItem}
                >
                  {link.title}
                </SheetClose>
              ))}
              <SheetClose
                render={
                  <a href="https://github.com/outlier-hq/bloopy">GitHub</a>
                }
                nativeButton={false}
                className={menuItem}
              />
            </nav>
            <fieldset className="mt-4 flex min-w-0 items-center gap-2 border-0 p-0 sm:hidden">
              <legend className="sr-only">Settings</legend>
              <Settings />
            </fieldset>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};
