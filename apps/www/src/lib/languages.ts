import type { Direction } from "@/components/ui/direction";
import { enMessages } from "@/lib/locale";
import type { Messages } from "@/lib/locale";
import { arMessages } from "@/lib/locales/ar";
import { deMessages } from "@/lib/locales/de";
import { esMessages } from "@/lib/locales/es";
import { frMessages } from "@/lib/locales/fr";
import { idMessages } from "@/lib/locales/id";
import { jaMessages } from "@/lib/locales/ja";
import { ptBRMessages } from "@/lib/locales/pt-br";
import { zhCNMessages } from "@/lib/locales/zh-cn";

export interface Language {
  /** The BCP 47 tag, for `lang` and `LocaleProvider`. */
  code: string;
  /** The name of the language in that language. */
  name: string;
  messages: Messages;
  direction: Direction;
}

/** The languages that Bloopy ships, for the site's language menu. */
const english: Language = {
  code: "en",
  direction: "ltr",
  messages: enMessages,
  name: "English",
};

export const languages: Language[] = [
  english,
  {
    code: "id",
    direction: "ltr",
    messages: idMessages,
    name: "Bahasa Indonesia",
  },
  { code: "es", direction: "ltr", messages: esMessages, name: "Español" },
  {
    code: "pt-BR",
    direction: "ltr",
    messages: ptBRMessages,
    name: "Português (Brasil)",
  },
  { code: "fr", direction: "ltr", messages: frMessages, name: "Français" },
  { code: "de", direction: "ltr", messages: deMessages, name: "Deutsch" },
  { code: "ja", direction: "ltr", messages: jaMessages, name: "日本語" },
  { code: "zh-CN", direction: "ltr", messages: zhCNMessages, name: "简体中文" },
  { code: "ar", direction: "rtl", messages: arMessages, name: "العربية" },
];

export const findLanguage = (code: string | null) =>
  languages.find((language) => language.code === code) ?? english;
