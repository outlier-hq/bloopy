import type { Direction } from "@/components/ui/direction";
import { enMessages } from "@/lib/locale";
import type { Messages } from "@/lib/locale";

export interface Language {
  /** The BCP 47 tag, for `lang` and `LocaleProvider`. */
  code: string;
  /** The name of the language in that language. */
  name: string;
  /** Loads the words. Each pack is its own chunk, so the site's main bundle carries only English. */
  load: () => Promise<Messages>;
  direction: Direction;
}

/** The languages that Bloopy ships, for the site's language menu. */
const english: Language = {
  code: "en",
  direction: "ltr",
  load: async () => await Promise.resolve(enMessages),
  name: "English",
};

export const languages: Language[] = [
  english,
  {
    code: "id",
    direction: "ltr",
    load: async () => {
      const { idMessages } = await import("@/lib/locales/id");

      return idMessages;
    },
    name: "Bahasa Indonesia",
  },
  {
    code: "es",
    direction: "ltr",
    load: async () => {
      const { esMessages } = await import("@/lib/locales/es");

      return esMessages;
    },
    name: "Español",
  },
  {
    code: "pt-BR",
    direction: "ltr",
    load: async () => {
      const { ptBRMessages } = await import("@/lib/locales/pt-br");

      return ptBRMessages;
    },
    name: "Português (Brasil)",
  },
  {
    code: "fr",
    direction: "ltr",
    load: async () => {
      const { frMessages } = await import("@/lib/locales/fr");

      return frMessages;
    },
    name: "Français",
  },
  {
    code: "de",
    direction: "ltr",
    load: async () => {
      const { deMessages } = await import("@/lib/locales/de");

      return deMessages;
    },
    name: "Deutsch",
  },
  {
    code: "ja",
    direction: "ltr",
    load: async () => {
      const { jaMessages } = await import("@/lib/locales/ja");

      return jaMessages;
    },
    name: "日本語",
  },
  {
    code: "zh-CN",
    direction: "ltr",
    load: async () => {
      const { zhCNMessages } = await import("@/lib/locales/zh-cn");

      return zhCNMessages;
    },
    name: "简体中文",
  },
  {
    code: "ar",
    direction: "rtl",
    load: async () => {
      const { arMessages } = await import("@/lib/locales/ar");

      return arMessages;
    },
    name: "العربية",
  },
];

export const findLanguage = (code: string | null) =>
  languages.find((language) => language.code === code) ?? english;
