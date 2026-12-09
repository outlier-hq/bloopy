import { IconButton, buttonStyles } from "@/components/ui/button";
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuTrigger,
} from "@/components/ui/menu";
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

import { languages } from "../lib/languages.ts";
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

/* The language of the components in the demos. Arabic also turns right to left on. */
const LanguageMenu = () => {
  const { language, setLanguage } = useSettings();

  return (
    <Menu>
      <Tooltip>
        <TooltipTrigger
          render={
            <MenuTrigger
              render={
                <IconButton
                  aria-label="Component language"
                  variant={language.code === "en" ? "ghost" : "soft"}
                  size="sm"
                />
              }
            />
          }
        >
          <LanguageIcon />
        </TooltipTrigger>
        <TooltipContent>Components speak {language.name}</TooltipContent>
      </Tooltip>
      <MenuContent align="end">
        <MenuGroup>
          <MenuGroupLabel>Component language</MenuGroupLabel>
          {languages.map((item) => (
            <MenuItem
              key={item.code}
              lang={item.code}
              aria-current={item.code === language.code ? "true" : undefined}
              className="aria-[current=true]:text-primary-ink aria-[current=true]:font-extrabold"
              onClick={() => {
                setLanguage(item.code);
              }}
            >
              {item.name}
            </MenuItem>
          ))}
        </MenuGroup>
      </MenuContent>
    </Menu>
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
        <SoundToggle />
        <LanguageMenu />
        <DirectionToggle />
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
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};
