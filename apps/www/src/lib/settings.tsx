import { createContext, use, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import { FeedbackProvider } from "@/lib/feedback";

type ThemeSetting = "light" | "dark" | "system";

interface Settings {
  theme: ThemeSetting;
  setTheme: (theme: ThemeSetting) => void;
  sound: boolean;
  setSound: (sound: boolean) => void;
  haptics: boolean;
  setHaptics: (haptics: boolean) => void;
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

/** The site settings: color theme, sound, and haptics. It also turns on Bloopy feedback. */
export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState(readTheme);
  const [sound, setSound] = useState(() => read("sound") === "on");
  const [haptics, setHaptics] = useState(() => read("haptics") !== "off");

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
      haptics,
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
    [theme, sound, haptics]
  );

  return (
    <SettingsContext value={value}>
      <FeedbackProvider sound={sound} haptics={haptics}>
        {children}
      </FeedbackProvider>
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
