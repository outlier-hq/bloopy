import type { ReactNode } from "react";

import { SearchIcon } from "./icons.tsx";

/** What the search input says. It is the same before and after the results load. */
export const searchInputProps = {
  "aria-label": "Search the docs",
  className: "ps-12",
  placeholder: "Button, sheet, streak…",
};

/** Puts the search icon inside the input. */
export const SearchInput = ({ children }: { children: ReactNode }) => (
  <div className="relative">
    <SearchIcon className="text-muted-foreground pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2" />
    {children}
  </div>
);
