import { createContext, use, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import { DirectionProvider } from "@/components/ui/direction";
import type { Direction } from "@/components/ui/direction";
import { FeedbackProvider } from "@/lib/feedback";
import { LocaleProvider, enMessages } from "@/lib/locale";
import type { Messages } from "@/lib/locale";

import { findLanguage } from "./languages.ts";
import type { Language } from "./languages.ts";
import { pageCss, parseChoice, stringifyChoice } from "./theme.ts";
import type { ThemeChoice } from "./theme.ts";

type ThemeSetting = "light" | "dark" | "system";

interface Settings {
  theme: ThemeSetting;
  setTheme: (theme: ThemeSetting) => void;
  sound: boolean;
  setSound: (sound: boolean) => void;
  haptics: boolean;
  setHaptics: (haptics: boolean) => void;
  direction: Direction;
  setDirection: (direction: Direction) => void;
  /** The language of the Bloopy components in the demos. The site's own text stays English. */
  language: Language;
  setLanguage: (code: string) => void;
  /** The theme preset and the editor's tweaks. */
  themeChoice: ThemeChoice;
  setThemeChoice: (choice: ThemeChoice) => void;
}

const SettingsContext = createContext<Settings | undefined>(undefined);

/* Storage can be missing or blocked, for example in a private window. Settings then last for the visit. */
const read = (key: string) => {
  try {
    return window.localStorage.getItem(`bloopy:${key}`);
  } catch {
    return null;
  }
};

const write = (key: string, value: string) => {
  try {
    window.localStorage.setItem(`bloopy:${key}`, value);
  } catch {
    // Keep the setting in memory only.
  }
};

const readTheme = (): ThemeSetting => {
  const value = read("theme");

  return value === "light" || value === "dark" ? value : "system";
};

const remove = (key: string) => {
  try {
    window.localStorage.removeItem(`bloopy:${key}`);
  } catch {
    // Nothing was stored.
  }
};

/* index.html adds this element before the first paint, from the CSS stored here. */
const applyThemeCss = (css: string) => {
  let style = document.querySelector<HTMLStyleElement>("style#bloopy-theme");

  if (style === null) {
    style = document.createElement("style");
    style.id = "bloopy-theme";
    document.head.append(style);
  }

  style.textContent = css;

  if (css === "") {
    remove("theme-css");
  } else {
    write("theme-css", css);
  }
};

const prefersDark = () => window.matchMedia("(prefers-color-scheme: dark)");

/**
 * The site settings: light or dark mode, the theme preset, sound, haptics, reading direction, and
 * the language of the components. It also turns on Bloopy feedback and gives Bloopy components the
 * direction and the language.
 */
export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState(readTheme);
  const [sound, setSound] = useState(() => read("sound") === "on");
  const [haptics, setHaptics] = useState(() => read("haptics") !== "off");

  const [themeChoice, setThemeChoice] = useState(() =>
    parseChoice(read("theme-choice"))
  );

  // Write the CSS again on load too, in case a preset changed since it was stored.
  useEffect(() => {
    applyThemeCss(pageCss(themeChoice));
  }, [themeChoice]);

  const [direction, setDirection] = useState<Direction>(() =>
    read("direction") === "rtl" ? "rtl" : "ltr"
  );

  // The html element carries `dir`, so popups that render outside the app mirror too.
  useEffect(() => {
    document.documentElement.dir = direction;
  }, [direction]);

  // The site's own text stays English, so `lang` on `html` stays "en". Only the components change.
  const [language, setLanguage] = useState(() =>
    findLanguage(read("language"))
  );

  // The words of the chosen language, loaded on demand. Until a pack arrives, the components keep
  // the language they had, so the locale and the words always change together.
  const [words, setWords] = useState<{ code: string; messages: Messages }>({
    code: "en",
    messages: enMessages,
  });

  useEffect(() => {
    let current = true;

    const load = async () => {
      const messages = await language.load();

      if (current) {
        setWords({ code: language.code, messages });
      }
    };

    void load();

    return () => {
      current = false;
    };
  }, [language]);

  useEffect(() => {
    const media = prefersDark();

    const apply = () => {
      const dark = theme === "dark" || (theme === "system" && media.matches);
      const root = document.documentElement;

      if (root.classList.contains("dark") === dark) {
        return;
      }

      // Switch every color at once. Otherwise each surface fades on its own transition.
      const pause = document.createElement("style");
      pause.textContent =
        "*, *::before, *::after { transition: none !important; }";
      document.head.append(pause);
      root.classList.toggle("dark", dark);
      root.style.colorScheme = dark ? "dark" : "light";
      // Read a style, so the browser applies the new colors, and bring transitions back after.
      getComputedStyle(document.body).getPropertyValue("color");
      window.setTimeout(() => {
        pause.remove();
      }, 1);
    };

    apply();
    media.addEventListener("change", apply);

    return () => {
      media.removeEventListener("change", apply);
    };
  }, [theme]);

  const value = useMemo<Settings>(
    () => ({
      direction,
      haptics,
      language,
      setDirection: (next) => {
        // Flip the page before React renders, so tab indicators measure the mirrored layout.
        document.documentElement.dir = next;
        setDirection(next);
        write("direction", next);
      },
      setLanguage: (code) => {
        const next = findLanguage(code);

        // Arabic reads right to left. Leaving it goes back to left to right.
        if (next.direction !== language.direction) {
          document.documentElement.dir = next.direction;
          setDirection(next.direction);
          write("direction", next.direction);
        }

        setLanguage(next);
        write("language", next.code);
      },
      setHaptics: (next) => {
        setHaptics(next);
        write("haptics", next ? "on" : "off");
      },
      setSound: (next) => {
        setSound(next);
        write("sound", next ? "on" : "off");
      },
      setTheme: (next) => {
        setTheme(next);
        write("theme", next);
      },
      setThemeChoice: (next) => {
        setThemeChoice(next);
        write("theme-choice", stringifyChoice(next));
      },
      sound,
      theme,
      themeChoice,
    }),
    [theme, sound, haptics, direction, language, themeChoice]
  );

  return (
    <SettingsContext value={value}>
      <DirectionProvider direction={direction}>
        <LocaleProvider locale={words.code} messages={words.messages}>
          <FeedbackProvider sound={sound} haptics={haptics}>
            {children}
          </FeedbackProvider>
        </LocaleProvider>
      </DirectionProvider>
    </SettingsContext>
  );
};

export const useSettings = () => {
  const settings = use(SettingsContext);

  if (settings === undefined) {
    throw new Error("useSettings needs a SettingsProvider.");
  }

  return settings;
};
