import { IconButton } from "@/components/ui/button";
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuTrigger,
} from "@/components/ui/menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { languages } from "../lib/languages.ts";
import { useSettings } from "../lib/settings.tsx";
import { LanguageIcon } from "./icons.tsx";

/* The language of the components in the demos. Arabic also turns right to left on. */
export const LanguageMenu = () => {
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
