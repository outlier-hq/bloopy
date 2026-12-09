import { Autocomplete } from "@base-ui/react/autocomplete";
import { useEffect, useMemo, useState } from "react";
import type { RefObject } from "react";

import { Input } from "@/components/ui/field";
import { Mascot } from "@/components/ui/mascot";

import { searchDocs, searchEntries } from "../docs/search.ts";
import type { SearchEntry } from "../docs/search.ts";
import { SearchIcon } from "./icons.tsx";

/**
 * The search input and its results, as a Base UI Autocomplete with an inline list. The arrow
 * keys move through the results, and Enter opens the highlighted page. It is in its own file, so
 * the site loads it in a separate chunk.
 */
export const SearchResults = ({
  inputRef,
  onPick,
}: {
  inputRef: RefObject<HTMLInputElement | null>;
  onPick: (to: string) => void;
}) => {
  const [query, setQuery] = useState("");

  // The first time, this chunk loads after the dialog has placed focus, so move it to the input.
  useEffect(() => {
    inputRef.current?.focus();
  }, [inputRef]);

  const results = useMemo(() => searchDocs(query), [query]);

  const snippets = useMemo(
    () => new Map(results.map((result) => [result.entry, result.snippet])),
    [results]
  );

  return (
    <Autocomplete.Root
      open
      inline
      items={searchEntries}
      filteredItems={results.map((result) => result.entry)}
      value={query}
      onValueChange={setQuery}
      itemToStringValue={(entry: SearchEntry) => entry.title}
      autoHighlight="always"
      keepHighlight
    >
      <div className="relative">
        <SearchIcon className="text-muted-foreground pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2" />
        <Autocomplete.Input
          ref={inputRef}
          render={<Input />}
          aria-label="Search the docs"
          placeholder="Button, sheet, streak…"
          className="ps-12"
        />
      </div>
      <div className="-mx-2 min-h-0 flex-1 [scroll-padding-block:0.5rem] overflow-y-auto overscroll-contain px-2">
        <Autocomplete.Empty>
          <div className="flex flex-col items-center gap-2 py-8 text-center">
            <Mascot mood="sleepy" className="size-16" />
            <p className="font-extrabold">No pages match “{query.trim()}”</p>
            <p className="text-muted-foreground text-sm font-semibold">
              Try a component name, such as “dialog” or “xp”.
            </p>
          </div>
        </Autocomplete.Empty>
        <Autocomplete.List className="flex flex-col gap-1 py-1">
          {(entry: SearchEntry) => (
            <Autocomplete.Item
              key={entry.to}
              value={entry}
              onClick={() => {
                onPick(entry.to);
              }}
              className="group data-highlighted:bg-primary-soft flex min-h-14 cursor-pointer [scroll-margin-block:0.5rem] items-center gap-3 rounded-lg px-3 py-2 outline-none"
            >
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="group-data-highlighted:text-primary-ink font-extrabold">
                  {entry.title}
                </span>
                <span className="text-muted-foreground line-clamp-2 text-sm font-semibold sm:line-clamp-1">
                  {snippets.get(entry)}
                </span>
              </span>
              <span className="text-muted-foreground group-data-highlighted:text-primary-ink hidden shrink-0 text-xs font-extrabold sm:block">
                {entry.group}
              </span>
            </Autocomplete.Item>
          )}
        </Autocomplete.List>
      </div>
    </Autocomplete.Root>
  );
};
