import { Autocomplete } from "@base-ui/react/autocomplete";
import { useEffect, useMemo } from "react";
import type { RefObject } from "react";

import { Input } from "@/components/ui/field";
import { Mascot } from "@/components/ui/mascot";

import { searchDocs, searchEntries } from "../docs/search.ts";
import type { SearchEntry } from "../docs/search.ts";
import { SearchInput, searchInputProps } from "./search-input.tsx";

/**
 * The search input and its results, as a Base UI Autocomplete with an inline list. The arrow
 * keys move through the results, and Enter opens the highlighted page. It is in its own file, so
 * the site loads it in a separate chunk.
 */
export const SearchResults = ({
  inputRef,
  query,
  onQueryChange,
  onPick,
}: {
  inputRef: RefObject<HTMLInputElement | null>;
  query: string;
  onQueryChange: (query: string) => void;
  onPick: (to: string) => void;
}) => {
  // The first time, this input takes the place of a plain one that has the focus and may have text.
  // Focus it, with the caret after the text.
  useEffect(() => {
    const input = inputRef.current;

    input?.focus();
    input?.setSelectionRange(input.value.length, input.value.length);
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
      onValueChange={onQueryChange}
      itemToStringValue={(entry: SearchEntry) => entry.title}
      autoHighlight="always"
      keepHighlight
    >
      <SearchInput>
        <Autocomplete.Input
          ref={inputRef}
          render={<Input />}
          {...searchInputProps}
        />
      </SearchInput>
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
