import { createContext, use, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import { DirectionProvider } from "@/components/ui/direction";
import type { Direction } from "@/components/ui/direction";
import { FeedbackProvider } from "@/lib/feedback";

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

const prefersDark = () => window.matchMedia("(prefers-color-scheme: dark)");

/**
 * The site settings: color theme, sound, haptics, and reading direction. It also turns on Bloopy
 * feedback and gives Bloopy components the direction.
 */
export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState(readTheme);
  const [sound, setSound] = useState(() => read("sound") === "on");
  const [haptics, setHaptics] = useState(() => read("haptics") !== "off");

  const [direction, setDirection] = useState<Direction>(() =>
    read("direction") === "rtl" ? "rtl" : "ltr"
  );

  // The html element carries `dir`, so popups that render outside the app mirror too.
  useEffect(() => {
    document.documentElement.dir = direction;
  }, [direction]);

  useEffect(() => {
    const media = prefersDark();

    const apply = () => {
      const dark = theme === "dark" || (theme === "system" && media.matches);
      document.documentElement.classList.toggle("dark", dark);
      document.documentElement.style.colorScheme = dark ? "dark" : "light";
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
      setDirection: (next) => {
        // Flip the page before React renders, so tab indicators measure the mirrored layout.
        document.documentElement.dir = next;
        setDirection(next);
        write("direction", next);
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
      sound,
      theme,
    }),
    [theme, sound, haptics, direction]
  );

  return (
    <SettingsContext value={value}>
      <DirectionProvider direction={direction}>
        <FeedbackProvider sound={sound} haptics={haptics}>
          {children}
        </FeedbackProvider>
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
